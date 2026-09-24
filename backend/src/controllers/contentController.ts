import fs from "fs";
import type { Request, Response } from "express";
import { PDF_DIR } from "../config/paths";
import { InvestorDoc } from "../models/InvestorDoc";
import { SiteContent } from "../models/SiteContent";
import { ApiError } from "../utils/ApiError";
import { asyncHandler } from "../utils/asyncHandler";
import { refreshStoreSettings } from "../utils/pricing";
import { fetchBse } from "../utils/bse";

/** Filenames present on disk right now, for flagging dead registrations. */
function filesOnDisk(): string[] {
  try {
    return fs.readdirSync(PDF_DIR).filter((f) => f.toLowerCase().endsWith(".pdf"));
  } catch {
    return [];
  }
}

/* ------------------------------------------------------------------ */
/* Content groups                                                      */
/* ------------------------------------------------------------------ */

/**
 * Every stored override, as `{ [key]: value }`.
 *
 * Public and uncached on purpose: the website merges this over the defaults it
 * ships with, so an empty result is a valid answer meaning "no overrides yet",
 * not an error.
 */
export const getAllContent = asyncHandler(async (_req: Request, res: Response) => {
  const rows = await SiteContent.find().select("key value updatedAt").lean();
  const data: Record<string, unknown> = {};
  for (const row of rows) data[row.key] = row.value;
  res.json({ success: true, data });
});

export const getContent = asyncHandler(async (req: Request, res: Response) => {
  const row = await SiteContent.findOne({ key: req.params.key }).lean();
  res.json({ success: true, data: row?.value ?? {} });
});

/** Upsert — the admin form always sends the whole group, so this replaces it. */
export const putContent = asyncHandler(async (req: Request, res: Response) => {
  const row = await SiteContent.findOneAndUpdate(
    { key: req.params.key },
    { value: req.body.value, updatedBy: req.user?._id },
    { new: true, upsert: true, setDefaultsOnInsert: true }
  ).lean();
  // Prices must follow a store-settings edit immediately, not a minute later.
  if (req.params.key === "store") await refreshStoreSettings();

  res.json({ success: true, message: "Saved", data: row?.value ?? {} });
});

export const deleteContent = asyncHandler(async (req: Request, res: Response) => {
  await SiteContent.deleteOne({ key: req.params.key });
  if (req.params.key === "store") await refreshStoreSettings();
  // Removing the override is how you revert a group to the built-in default.
  res.json({ success: true, message: "Reset to default" });
});

/**
 * Re-fetches share data from BSE into the `investors:bse` group. The scrip
 * code comes from that group if the admin set one, else from the BSE line in
 * Company details, else Telogica's own.
 */
export const refreshBse = asyncHandler(async (req: Request, res: Response) => {
  const [row, company] = await Promise.all([
    SiteContent.findOne({ key: "investors:bse" }).lean(),
    SiteContent.findOne({ key: "company" }).lean(),
  ]);
  const current = (row?.value ?? {}) as Record<string, unknown>;
  const fromCompany = String((company?.value as Record<string, unknown> | undefined)?.bse ?? "").match(/\d{6}/)?.[0];
  const scrip = String(current.scrip ?? "").match(/^\d{6}$/)?.[0] ?? fromCompany ?? "532975";

  const fresh = await fetchBse(scrip);
  const saved = await SiteContent.findOneAndUpdate(
    { key: "investors:bse" },
    { value: { ...current, ...fresh }, updatedBy: req.user?._id },
    { new: true, upsert: true, setDefaultsOnInsert: true }
  ).lean();

  res.json({ success: true, message: "Refreshed from BSE", data: saved?.value ?? {} });
});

/* ------------------------------------------------------------------ */
/* Investor documents                                                  */
/* ------------------------------------------------------------------ */

/** Published filings only — what the website renders. */
export const listPublicDocs = asyncHandler(async (_req: Request, res: Response) => {
  const items = await InvestorDoc.find({ isPublished: true })
    .sort({ order: 1, date: -1, createdAt: -1 })
    .lean();
  res.json({ success: true, data: { items } });
});

/** Everything, published or not, plus which PDFs are actually on disk. */
export const adminListDocs = asyncHandler(async (_req: Request, res: Response) => {
  const items = await InvestorDoc.find().sort({ order: 1, date: -1, createdAt: -1 }).lean();
  const onDisk = filesOnDisk();
  const registered = new Set(items.map((d) => d.file).filter(Boolean) as string[]);

  res.json({
    success: true,
    data: {
      items: items.map((d) => ({
        ...d,
        // Lets the panel warn before a shareholder hits a 404.
        fileMissing: Boolean(d.file) && !onDisk.includes(d.file as string),
      })),
      // PDFs sitting in the folder that nothing links to yet.
      unregisteredFiles: onDisk.filter((f) => !registered.has(f)),
    },
  });
});

export const createDoc = asyncHandler(async (req: Request, res: Response) => {
  const doc = await InvestorDoc.create({ ...req.body, updatedBy: req.user?._id });
  res.status(201).json({ success: true, message: "Document added", data: doc.toObject() });
});

export const updateDoc = asyncHandler(async (req: Request, res: Response) => {
  const doc = await InvestorDoc.findByIdAndUpdate(
    req.params.id,
    { ...req.body, updatedBy: req.user?._id },
    { new: true, runValidators: true }
  ).lean();
  if (!doc) throw ApiError.notFound("Document not found");
  res.json({ success: true, message: "Document updated", data: doc });
});

export const deleteDoc = asyncHandler(async (req: Request, res: Response) => {
  const doc = await InvestorDoc.findByIdAndDelete(req.params.id).lean();
  if (!doc) throw ApiError.notFound("Document not found");
  // The PDF stays on disk — it is version controlled, and un-registering a
  // filing should never delete the filing itself.
  res.json({ success: true, message: "Document removed from the website" });
});

/** Applies the order the admin dragged them into. */
export const reorderDocs = asyncHandler(async (req: Request, res: Response) => {
  const { ids } = req.body as { ids: string[] };
  await InvestorDoc.bulkWrite(
    ids.map((id, index) => ({
      updateOne: { filter: { _id: id }, update: { $set: { order: index } } },
    }))
  );
  res.json({ success: true, message: "Order saved" });
});

/* ------------------------------------------------------------------ */
/* PDF upload                                                          */
/* ------------------------------------------------------------------ */

/**
 * Writes an uploaded PDF into the repository's documents folder.
 *
 * Only usable where the checkout is writable — a local development machine, or
 * a host with a persistent disk. On Vercel and on Render's free tier the
 * filesystem is read-only or wiped on redeploy, so this reports the failure
 * plainly and the panel falls back to "hand this filename to a developer".
 */
export const uploadDoc = asyncHandler(async (req: Request, res: Response) => {
  if (!req.file) throw ApiError.badRequest("No PDF was received");

  res.status(201).json({
    success: true,
    message: `${req.file.filename} saved. Commit it to the repository to publish it.`,
    data: { file: req.file.filename, size: req.file.size },
  });
});

/** Tells the panel up front whether uploading is possible on this host. */
export const uploadCapability = asyncHandler(async (_req: Request, res: Response) => {
  let writable = false;
  try {
    fs.accessSync(PDF_DIR, fs.constants.W_OK);
    writable = true;
  } catch {
    writable = false;
  }
  res.json({ success: true, data: { writable, files: filesOnDisk() } });
});
