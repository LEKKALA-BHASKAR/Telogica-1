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
  | "investor-grievance"
  | "other-information"
  | "closure-of-trading-window"
  | "integrated-governance"
  | "new-and-old-name"
  | "independent-directors-terms"
  | "related-party-transactions-policy"
  | "grievance-email"
  | "egm-notices"
  | "secretarial-compliance-reports"
  | "annual-returns"
  | "familiarisation"
  | "rsca"
  | "open-offer"
  | "registered-office-address"
  | "board-of-directors"
  | "company-secretary-compliance-officer"
  | "name-of-rta"
  | "code-of-ethics"
  | "code-of-conduct"
  | "investor-queries"
  | "newspaper-publication"
  | "details-of-agreements-entered-into-with-the-media-companies-and-or-their-associates";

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
  {
    key: "other-information",
    label: "Other Information",
    blurb: "Other statutory information and disclosures for shareholders.",
  },
  {
    key: "closure-of-trading-window",
    label: "Closure of Trading Window",
    blurb: "Trading window closure intimations under the SEBI insider trading regulations.",
  },
  {
    key: "integrated-governance",
    label: "Integrated Governance",
    blurb: "Integrated filing on governance and related disclosures.",
  },
  {
    key: "new-and-old-name",
    label: "New Name and Old Name of the Listed Entity",
    blurb: "Details of the change of name of the company.",
  },
  {
    key: "independent-directors-terms",
    label: "Terms and Conditions of Appointment of Independent Directors",
    blurb: "Terms of appointment of the independent directors of the company.",
  },
  {
    key: "related-party-transactions-policy",
    label: "Policy on Dealing with Related Party Transactions",
    blurb: "Policy governing materiality of and dealing with related party transactions.",
  },
  {
    key: "grievance-email",
    label: "Email Address for Grievance Redressal",
    blurb: "Email address and other details for investor grievance redressal.",
  },
  {
    key: "egm-notices",
    label: "EGM Notices",
    blurb: "Notices and proceedings of extraordinary general meetings.",
  },
  {
    key: "secretarial-compliance-reports",
    label: "Secretarial Compliance Reports",
    blurb: "Annual secretarial compliance reports filed under Regulation 24A.",
  },
  {
    key: "annual-returns",
    label: "Annual Returns",
    blurb: "Annual returns of the company filed under the Companies Act.",
  },
  {
    key: "familiarisation",
    label: "Familiarisation",
    blurb: "Familiarisation programme for independent directors.",
  },
  {
    key: "rsca",
    label: "RSCA",
    blurb: "Reconciliation of Share Capital Audit reports.",
  },
  {
    key: "open-offer",
    label: "Open Offer",
    blurb: "Documents relating to open offers for the shares of the company.",
  },
  {
    key: "registered-office-address",
    label: "Registered Office Address",
    blurb: "Registered office address of the company.",
  },
  {
    key: "board-of-directors",
    label: "Board of Directors",
    blurb: "Composition of the Board of Directors.",
  },
  {
    key: "company-secretary-compliance-officer",
    label: "Company Secretary and Compliance Officer",
    blurb: "Contact details of the Company Secretary and Compliance Officer.",
  },
  {
    key: "name-of-rta",
    label: "Name of RTA",
    blurb: "Registrar and Transfer Agent details.",
  },
  {
    key: "code-of-ethics",
    label: "Code of Ethics",
    blurb: "Code of ethics for directors and employees.",
  },
  {
    key: "code-of-conduct",
    label: "Code of Conduct",
    blurb: "Code of conduct for the Board and senior management.",
  },
  {
    key: "investor-queries",
    label: "Investor Queries",
    blurb: "Contact details for investor queries.",
  },
  {
    key: "details-of-agreements-entered-into-with-the-media-companies-and-or-their-associates",
    label: "Details of Agreements Entered into with the Media Companies and/or their Associates",
    blurb: "Disclosure of agreements entered into with media companies and/or their associates.",
  },
  {
    key: "newspaper-publication",
    label: "Newspaper Publication",
    blurb: "Notices and results published in newspapers.",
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
    title: "Details of agreements entered into with the media companies and/or their associates",
    section: "details-of-agreements-entered-into-with-the-media-companies-and-or-their-associates",
    file: "Details_of_agreements_entered_into_with_the_media_companies_andor_their_associates.pdf",
  },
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
