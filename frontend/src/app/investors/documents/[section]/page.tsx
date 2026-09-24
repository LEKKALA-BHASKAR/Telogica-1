import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import { BreadcrumbSchema } from "@/components/Seo";
import { DocumentList } from "@/components/investors/DocumentList";
import { AnnualReportCards } from "@/components/investors/AnnualReportCards";
import { getGroupedDocuments } from "@/lib/investor-documents.server";
import { DOCS_BASE } from "../sections";

type Params = { section: string };

/** Pre-renders one page per section, so the whole library ships as static HTML. */
/**
 * Pre-renders one page per section. Sections added in the admin panel after a
 * build render on first request (dynamicParams), then stay cached like the rest.
 */
export async function generateStaticParams(): Promise<Params[]> {
  return (await getGroupedDocuments()).map((g) => ({ section: g.section.key }));
}

export const dynamicParams = true;
// Explicit so a "not found" for a section that does not exist yet is retried
// once a minute — otherwise Next keeps that 404 until the next deploy.
export const revalidate = 60;

/**
 * Annual reports read newest year first. Most carry no filing date, so the
 * financial-year label ("FY 2025-26") breaks the tie.
 */
function byYear<T extends { date?: string; period?: string }>(docs: T[]): T[] {
  return docs
    .slice()
    .sort(
      (a, b) =>
        (b.period ?? "").localeCompare(a.period ?? "", undefined, { numeric: true }) ||
        (b.date ?? "").localeCompare(a.date ?? "")
    );
}

async function findGroup(key: string) {
  return (await getGroupedDocuments()).find((g) => g.section.key === key) ?? null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { section } = await params;
  const group = await findGroup(section);
  if (!group) return {};
  return pageMetadata({
    title: `${group.section.label} | Telogica Limited Investor Relations`,
    description: group.section.blurb,
    path: `${DOCS_BASE}/${section}`,
  });
}

export default async function DocumentSectionPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { section } = await params;
  const group = await findGroup(section);
  if (!group) notFound();

  const { section: meta, docs } = group;

  return (
    <>
      <BreadcrumbSchema
        trail={[
          { name: "Home", href: "/" },
          { name: "Investor Relations", href: "/investors" },
          { name: "Documents", href: DOCS_BASE },
          { name: meta.label, href: `${DOCS_BASE}/${section}` },
        ]}
      />

      {/* Section header — the grey title bar from the filings layout, in theme. */}
      <div className="rounded-2xl border border-line bg-base-900 px-6 py-5">
        <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
          {meta.label}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-fog">{meta.blurb}</p>
      </div>

      <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-fog-dim">
        {docs.length || "No"} document{docs.length === 1 ? "" : "s"}
      </p>

      <div className="mt-4">
        {meta.layout === "cards" ? (
          <AnnualReportCards docs={byYear(docs)} />
        ) : (
          <DocumentList docs={docs} />
        )}
      </div>
    </>
  );
}
