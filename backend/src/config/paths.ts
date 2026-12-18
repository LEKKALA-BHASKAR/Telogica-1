import path from "path";

/**
 * Where the backend reaches into the frontend project.
 *
 * The two apps live side by side (`frontend/`, `backend/`), and a few things
 * still cross that line: static product images served when the API runs on
 * its own, investor PDFs committed to the site, and the product catalogue the
 * seed reads. Every such path is resolved here so a move only touches one file.
 *
 * `__dirname` is `backend/src/config` under tsx and `backend/dist/config` once
 * built — the same depth, so one relative path serves both. Set
 * `FRONTEND_DIR` when the frontend is checked out somewhere else.
 */
export const FRONTEND_DIR = process.env.FRONTEND_DIR
  ? path.resolve(process.env.FRONTEND_DIR)
  : path.resolve(__dirname, "../../../frontend");

export const FRONTEND_PUBLIC_DIR = path.join(FRONTEND_DIR, "public");

/** Admin image uploads, served by Next at /uploads/<file>. */
export const UPLOAD_DIR = path.join(FRONTEND_PUBLIC_DIR, "uploads");

/** Investor PDFs, served by Next at /images/pdf/<file>. */
export const PDF_DIR = path.join(FRONTEND_PUBLIC_DIR, "images", "pdf");

/** Product datasheet PDFs, served by Next at /datasheets/<file>. */
export const DATASHEET_DIR = path.join(FRONTEND_PUBLIC_DIR, "datasheets");

/** Product photos committed to the site. */
export const PRODUCT_IMAGE_DIR = path.join(FRONTEND_PUBLIC_DIR, "products");

/** The catalogue the seed script loads. */
export const CATALOGUE_PATH = path.join(FRONTEND_DIR, "src", "data", "products.json");
