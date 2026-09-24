import { Schema, model, type Model, type Types } from "mongoose";

/**
 * A published investor filing.
 *
 * The PDF itself lives in the repository at `frontend/public/images/pdf/` — only the
 * registration lives here, so the admin panel can retitle, re-date, reorder or
 * withdraw a document without a deploy, while the binary stays version
 * controlled alongside the code. A row whose `file` is missing from that folder
 * renders as "not yet uploaded" rather than a dead link, and fails the build
 * check, because a 404 on a statutory filing is a compliance problem.
 */
export interface IInvestorDoc {
  _id: Types.ObjectId;
  title: string;
  /** Section key — matches a section in the `docSections` content group. */
  section: string;
  /** Financial year or period label, e.g. "FY 2025-26". */
  period?: string;
  /** Filename inside `frontend/public/images/pdf`. Ignored when `url` is set. */
  file?: string;
  /** Absolute URL — a public Google Drive link, or a filing hosted on BSE. */
  url?: string;
  /** Cover image link (Drive), shown on the annual report cards. */
  cover?: string;
  /** Date of filing or publication. Drives ordering within a section. */
  date?: Date;
  /** Manual ordering override; lower sorts first, ties fall back to `date`. */
  order: number;
  /** Unpublished rows stay in the admin panel but vanish from the website. */
  isPublished: boolean;
  updatedBy?: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const investorDocSchema = new Schema<IInvestorDoc, Model<IInvestorDoc>>(
  {
    title: { type: String, required: [true, "A document title is required"], trim: true },
    section: { type: String, required: true, index: true, trim: true },
    period: { type: String, trim: true },
    file: { type: String, trim: true },
    url: { type: String, trim: true },
    cover: { type: String, trim: true },
    date: { type: Date },
    order: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: true, index: true },
    updatedBy: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

// A document with neither a file nor a URL has nothing to link to.
investorDocSchema.pre("validate", function requireTarget(next) {
  if (!this.file && !this.url) {
    this.invalidate("file", "Upload a PDF or paste a Google Drive / external link");
  }
  next();
});

// Newest first within a section, matching how filings are read.
investorDocSchema.index({ section: 1, order: 1, date: -1 });

export const InvestorDoc = model<IInvestorDoc, Model<IInvestorDoc>>(
  "InvestorDoc",
  investorDocSchema
);
