/**
 * Investor document library.
 *
 * ─── How to publish a document ──────────────────────────────────────────────
 * 1. Drop the PDF into `public/images/pdf/`.
 * 2. Add an entry to `investorDocuments` below with its exact `file` name.
 *
 * The public URL is derived, never hand-written:
 *     public/images/pdf/AnnualReport_2025-2026.pdf
 *       → https://telogica.com/images/pdf/AnnualReport_2025-2026.pdf
 *
 * Change `PDF_BASE` alone to move the whole library to a different path; every
 * link on the site follows. Filenames should avoid spaces and non-ASCII
 * characters — those get percent-encoded in the URL and read badly in search
 * results and email clients.
 *
 * A document may instead carry an absolute `url` — a public Google Drive link
 * or a filing hosted on BSE — in which case nothing needs to live in `public/`.
 * Documents are normally managed from Admin → Documents; this list is only the
 * fallback shown when the API is unreachable.
 */

import { driveDocumentLinks } from "./images";

/** Public path prefix for locally hosted investor PDFs. */
export const PDF_BASE = "/images/pdf";

/** Filesystem directory backing PDF_BASE, relative to the project root. */
export const PDF_DIR = `public${PDF_BASE}`;

export type DocSectionKey =
  | "annual-reports"
  | "financial-results"
  | "shareholding-pattern"
  | "corporate-governance"
  | "agm"
  | "announcements"
  | "board-committees"
  | "policies-codes"
  | "investor-grievance";

export interface DocSection {
  /** URL segment, and the key documents are filed under. */
  key: string;
  label: string;
  blurb: string;
  /** "cards" renders cover cards (annual reports); "list" one row per document. */
  layout?: string;
}

/**
 * The libraries SEBI LODR expects a listed company to maintain — the defaults
 * for Admin → Content → Investor document sections, which is what the site reads.
 */
export const docSections: DocSection[] = [
  {
    key: "annual-reports",
    label: "Annual Reports",
    blurb: "Year-wise archive of the statutory annual report and accounts.",
  },
  {
    key: "financial-results",
    label: "Quarterly Financial Results",
    blurb: "Audited and unaudited results filed under Regulation 33.",
  },
  {
    key: "shareholding-pattern",
    label: "Shareholding Pattern",
    blurb: "Quarterly shareholding disclosures filed under Regulation 31.",
  },
  {
    key: "corporate-governance",
    label: "Corporate Governance Reports",
    blurb: "Quarterly governance reports filed under Regulation 27(2).",
  },
  {
    key: "agm",
    label: "AGM",
    blurb:
      "Notices, proceedings, scrutinizer reports and voting results of general meetings.",
  },
  {
    key: "announcements",
    label: "Stock Exchange Announcements & Intimations",
    blurb: "Regulation 30 intimations and corporate announcements.",
  },
  {
    key: "board-committees",
    label: "Board of Directors & Committees",
    blurb: "Board composition, committee constitution and related disclosures.",
  },
  {
    key: "policies-codes",
    label: "Policies & Codes",
    blurb: "Code of Conduct, Insider Trading, Whistle Blower and allied policies.",
  },
  {
    key: "investor-grievance",
    label: "Investor Grievance / Registrar & Transfer Agent",
    blurb: "Grievance redressal, RTA contact details and shareholder services.",
  },
];

export interface InvestorDocument {
  /** Link text. Keep it scannable — the period is rendered separately. */
  title: string;
  /** Key of a section in Admin → Content → Investor document sections. */
  section: string;
  /** Financial year or period label, e.g. "FY 2025-26" or "Q1 FY 2025-26". */
  period?: string;
  /** Filename inside `public/images/pdf`. Ignored when `url` is set. */
  file?: string;
  /** Absolute URL — a public Google Drive link, or a filing hosted on BSE. */
  url?: string;
  /** Cover image link, shown on the annual report cards. */
  cover?: string;
  /** ISO date (YYYY-MM-DD) of filing or publication. Drives ordering. */
  date?: string;
}

/**
 * Published documents. Newest first within each section — `groupedDocuments()`
 * sorts by `date` where present, so adding a dated entry anywhere is fine.
 */
export const investorDocuments: InvestorDocument[] = [
  {
    title: "Annual Report",
    section: "annual-reports",
    period: "FY 2025-26",
    file: "AnnualReport_2025-2026.pdf",
  },
  {
    title: "31st AGM Proceedings",
    section: "agm",
    period: "25 August 2026",
    file: "31st_AGM_Proceedings_25-08-2026.pdf",
    date: "2026-08-25",
  },
];

/** Resolves a document to its public href. */
export function documentHref(doc: Pick<InvestorDocument, "url" | "file">): string | null {
  if (doc.url) return driveDocumentLinks(doc.url)?.view ?? doc.url;
  if (doc.file) return `${PDF_BASE}/${doc.file}`;
  return null;
}

/** True when the document is served from our own `public/` directory. */
export function isLocalDocument(doc: InvestorDocument): boolean {
  return !doc.url && Boolean(doc.file);
}

/** Documents bucketed by section, newest first, with empty sections retained. */
export function groupedDocuments(): { section: DocSection; docs: InvestorDocument[] }[] {
  return docSections.map((section) => ({
    section,
    docs: investorDocuments
      .filter((d) => d.section === section.key && documentHref(d))
      .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? "")),
  }));
}
