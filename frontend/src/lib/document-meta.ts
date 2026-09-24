import { statSync } from "node:fs";
import path from "node:path";
import { PDF_DIR, isLocalDocument, type InvestorDocument } from "./investor-documents";

/**
 * File facts read straight off the PDF, so size and last-modified date never
 * have to be maintained by hand alongside the upload.
 *
 * These pages are statically generated, so this runs at build time — a missing
 * file surfaces in the UI and fails `check:docs` before it can 404 a
 * shareholder who followed a link out of a BSE filing.
 */
export interface FileMeta {
  size: string;
  modified: string;
}

export function fileMeta(doc: InvestorDocument): FileMeta | null {
  if (!isLocalDocument(doc) || !doc.file) return null;
  try {
    const s = statSync(path.join(process.cwd(), PDF_DIR, doc.file));
    const mb = s.size / 1024 / 1024;
    return {
      size: mb >= 1 ? `${mb.toFixed(1)} MB` : `${Math.max(1, Math.round(s.size / 1024))} KB`,
      modified: s.mtime.toISOString().slice(0, 10),
    };
  } catch {
    // Registered but not uploaded.
    return null;
  }
}

/** `2026-08-25` → `25 Aug 2026`. */
export function fmtDate(iso: string) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}
