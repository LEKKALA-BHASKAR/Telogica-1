import { z } from "zod";
import { normalizeImageUrl } from "../utils/images";

/** Group keys look like `company` or `page:investors` — lowercase, no spaces. */
export const contentKeyParam = z.object({
  key: z
    .string()
    .trim()
    .min(1, "A content key is required")
    .max(80)
    .regex(/^[a-z0-9][a-z0-9:_-]*$/, "Use lowercase letters, digits, ':', '_' or '-'"),
});

export const contentBody = z.object({
  value: z.record(z.string(), z.unknown()),
});

/**
 * A PDF filename that is safe to join onto the documents directory: no path
 * separators, no traversal, lowercase extension. Anything else is a link we
 * would not be able to serve anyway.
 */
const pdfFile = z
  .string()
  .trim()
  .max(160)
  .regex(/^[A-Za-z0-9][A-Za-z0-9._-]*\.pdf$/, "Use a .pdf filename with no spaces or slashes");

// Kept as a bare object so the PATCH variant can `.partial()` it — `.refine()`
// returns an effects wrapper, which cannot.
const investorDocShape = z.object({
  title: z.string().trim().min(2, "A document title is required").max(160),
  section: z.string().trim().min(1, "Pick a section").max(60),
  period: z.string().trim().max(60).optional().default(""),
  file: pdfFile.optional().or(z.literal("")),
  url: z.string().trim().url("Enter a full URL including https://").optional().or(z.literal("")),
  // Drive share links are stored as direct image links.
  cover: z
    .string()
    .trim()
    .max(2000)
    .transform((u) => (u ? normalizeImageUrl(u, 900) : ""))
    .optional(),
  date: z.coerce.date().optional(),
  order: z.coerce.number().int().min(0).max(9999).optional().default(0),
  isPublished: z.boolean().optional().default(true),
});

export const investorDocBody = investorDocShape.refine((d) => Boolean(d.file || d.url), {
  message: "Upload a PDF or paste a Google Drive / external link",
  path: ["file"],
});

export const investorDocPatch = investorDocShape.partial();

export const reorderBody = z.object({
  ids: z.array(z.string()).min(1, "Nothing to reorder").max(200),
});
