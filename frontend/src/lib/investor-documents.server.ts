import { listInvestorDocs } from "./server-api";
import { getContent } from "@/content/server";
import { investorSectionsGroup } from "@/content/groups/investor-sections";
import {
  docSections,
  documentHref,
  investorDocuments,
  type DocSection,
  type InvestorDocument,
} from "./investor-documents";

/**
 * Server-side view of the filings library.
 *
 * Documents come from the admin panel when the API answers, and from the list
 * committed in `investor-documents.ts` when it does not. The fallback is the
 * point: a filings page that 500s because a database is unreachable is a
 * compliance problem, so an outage degrades to the documents in the repository
 * rather than to an error.
 *
 * Kept apart from `investor-documents.ts` so that module stays importable from
 * client components — the admin panel needs its section list.
 */

/** Entries registered in the panel, mapped onto the shape the pages render. */
async function fromDatabase(): Promise<InvestorDocument[] | null> {
  const rows = await listInvestorDocs();
  if (!rows) return null;

  return rows.map((r) => ({
    title: r.title,
    section: r.section,
    period: r.period || undefined,
    file: r.file || undefined,
    url: r.url || undefined,
    cover: r.cover || undefined,
    date: r.date ? r.date.slice(0, 10) : undefined,
  }));
}

/**
 * The published list. Panel entries replace the committed ones outright rather
 * than merging: once a document is registered in the panel, that registration
 * is the record, and a stale duplicate from the repository would be worse than
 * no duplicate at all.
 */
export async function getInvestorDocuments(): Promise<InvestorDocument[]> {
  const live = await fromDatabase();
  if (!live) return investorDocuments;

  // Committed documents the panel has not taken over yet stay visible, keyed by
  // the file or URL they point at.
  const claimed = new Set(live.map((d) => d.file ?? d.url));
  const untouched = investorDocuments.filter((d) => !claimed.has(d.file ?? d.url));

  return [...live, ...untouched];
}

/** Documents bucketed by section, newest first, with empty sections retained. */
export async function getGroupedDocuments(): Promise<
  { section: DocSection; docs: InvestorDocument[] }[]
> {
  const [docs, { sections }] = await Promise.all([
    getInvestorDocuments(),
    getContent(investorSectionsGroup),
  ]);

  return sections.filter((s) => s.key && s.label).map((section) => ({
    section,
    docs: docs
      .filter((d) => d.section === section.key && documentHref(d))
      .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? "")),
  }));
}
