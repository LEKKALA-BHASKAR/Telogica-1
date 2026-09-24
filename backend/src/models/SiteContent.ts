import { Schema, model, type Model, type Types } from "mongoose";

/**
 * Editable site content, one document per group (`company`, `page:about`, …).
 *
 * Deliberately a key/value store rather than a column per field: the marketing
 * copy this backs changes shape far more often than it changes value, and a
 * schema migration every time a page gains a heading is not a trade worth
 * making. The *shape* of each group is declared once on the client, in
 * `frontend/src/lib/cms-schema.ts`, which is what drives both the admin form and the
 * merge into the built-in defaults.
 *
 * Nothing here is required for the site to render. Every read falls back to the
 * constants in `frontend/src/lib/site.ts` and `frontend/src/lib/content.ts`, so an empty database
 * — or an unreachable one — serves exactly what ships in the repo.
 */
export interface ISiteContent {
  _id: Types.ObjectId;
  /** Group identifier, e.g. `company` or `page:investors`. */
  key: string;
  /** Partial override, merged over the built-in defaults. */
  value: Record<string, unknown>;
  /** Who last saved it — an investor site needs an answer to "who changed this?". */
  updatedBy?: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const siteContentSchema = new Schema<ISiteContent, Model<ISiteContent>>(
  {
    key: { type: String, required: true, unique: true, index: true, trim: true },
    value: { type: Schema.Types.Mixed, default: {} },
    updatedBy: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

export const SiteContent = model<ISiteContent, Model<ISiteContent>>(
  "SiteContent",
  siteContentSchema
);
