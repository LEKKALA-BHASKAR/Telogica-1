import type { ReactNode } from "react";
import { PageHero } from "@/components/PageHero";
import { DocumentNav } from "@/components/investors/DocumentNav";
import { getGroupedDocuments } from "@/lib/investor-documents.server";
import { getContent } from "@/content/server";
import { investorsGroup } from "@/content/groups/investors";
import { DOCS_BASE } from "./sections";

/**
 * Shell shared by every filings section: hero, sticky sidebar, content well.
 * The sidebar counts come from the same grouping the pages render, so a section
 * can never advertise a document count it does not show.
 */
export default async function DocumentsLayout({ children }: { children: ReactNode }) {
  const [{ documentsHero: hero }, grouped] = await Promise.all([
    getContent(investorsGroup),
    getGroupedDocuments(),
  ]);
  const sections = grouped.map((g) => ({
    key: g.section.key,
    label: g.section.label,
    count: g.docs.length,
  }));

  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        title={
          <>
            {hero.title} <span className="text-gradient">{hero.titleAccent}</span>
          </>
        }
        intro={hero.intro}
      />

      <section className="container-x py-12 sm:py-16">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] lg:gap-10">
          <DocumentNav sections={sections} basePath={DOCS_BASE} />
          <div className="min-w-0">{children}</div>
        </div>
      </section>
    </>
  );
}
