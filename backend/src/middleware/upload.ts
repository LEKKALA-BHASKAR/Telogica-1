import fs from "fs";
import path from "path";
import crypto from "crypto";
import multer from "multer";
import { DATASHEET_DIR, PDF_DIR, UPLOAD_DIR } from "../config/paths";
import { ApiError } from "../utils/ApiError";

/**
 * Admin uploads land in the Next.js public directory, so they are served as
 * plain static assets at /uploads/<file> with no extra routing.
 */
export { UPLOAD_DIR, PDF_DIR };
export const UPLOAD_URL_PREFIX = "/uploads";

fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const ALLOWED = new Set(["image/jpeg", "image/png", "image/webp", "image/avif", "image/svg+xml"]);

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOAD_DIR),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase() || ".bin";
    const stem = path
      .basename(file.originalname, path.extname(file.originalname))
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 40);
    cb(null, `${stem || "image"}-${crypto.randomBytes(6).toString("hex")}${ext}`);
  },
});

export const uploadImages = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024, files: 8 },
  fileFilter: (_req, file, cb) => {
    if (!ALLOWED.has(file.mimetype)) {
      cb(ApiError.badRequest("Only JPEG, PNG, WebP, AVIF or SVG images are allowed"));
      return;
    }
    cb(null, true);
  },
});

/**
 * Investor PDFs land in the repository's documents folder, not in `uploads/`:
 * they are committed alongside the code so a filing can never disappear with a
 * redeploy.
 *
 * The original filename is kept (sanitised, never randomised) because these
 * URLs are quoted in BSE filings and shareholder email — a name that changes on
 * re-upload breaks links that are already in circulation. Re-uploading the same
 * name deliberately overwrites, which is how a corrected filing replaces the
 * one it supersedes.
 */
fs.mkdirSync(PDF_DIR, { recursive: true });

const pdfStorage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, PDF_DIR),
  filename: (_req, file, cb) => {
    const stem = path
      .basename(file.originalname, path.extname(file.originalname))
      .replace(/[^A-Za-z0-9._-]+/g, "_")
      .replace(/^[._-]+|[._-]+$/g, "")
      .slice(0, 120);
    cb(null, `${stem || "document"}.pdf`);
  },
});

export const uploadPdf = multer({
  storage: pdfStorage,
  limits: { fileSize: 25 * 1024 * 1024, files: 1 },
  fileFilter: (_req, file, cb) => {
    if (file.mimetype !== "application/pdf") {
      cb(ApiError.badRequest("Only PDF files can be published as investor documents"));
      return;
    }
    cb(null, true);
  },
});

/**
 * Product datasheets. Same rules as investor PDFs: the sanitised original
 * filename is kept so a datasheet link stays stable, and where the host's disk
 * is not persistent the panel offers a Google Drive link instead.
 */
fs.mkdirSync(DATASHEET_DIR, { recursive: true });

export const DATASHEET_URL_PREFIX = "/datasheets";

const datasheetStorage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, DATASHEET_DIR),
  filename: (_req, file, cb) => {
    const stem = path
      .basename(file.originalname, path.extname(file.originalname))
      .replace(/[^A-Za-z0-9._-]+/g, "_")
      .replace(/^[._-]+|[._-]+$/g, "")
      .slice(0, 120);
    cb(null, `${stem || "datasheet"}.pdf`);
  },
});

export const uploadDatasheet = multer({
  storage: datasheetStorage,
  limits: { fileSize: 25 * 1024 * 1024, files: 1 },
  fileFilter: (_req, file, cb) => {
    if (file.mimetype !== "application/pdf") {
      cb(ApiError.badRequest("A datasheet must be a PDF file"));
      return;
    }
    cb(null, true);
  },
});
