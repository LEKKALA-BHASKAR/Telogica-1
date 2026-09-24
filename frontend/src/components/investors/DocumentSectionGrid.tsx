import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { fill } from "@/content/format";
import { uiCommonGroup } from "@/content/groups/ui-common";
import { getContent } from "@/content/server";
import { getGroupedDocuments } from "@/lib/investor-documents.server";
import { FolderOpen, ArrowRight } from "@/components/Icons";

const DOCS_BASE = "/investors/documents";

/**
 * Section index for the Investors page — one card per library, each linking
 * into the full filings browser rather than repeating its contents here.
 */
export async function DocumentSectionGrid() {
  const [groups, { documents: t }] = await Promise.all([
    getGroupedDocuments(),
    getContent(uiCommonGroup),
  ]);
  const total = groups.reduce((n, g) => n + g.docs.length, 0);

  return (
    <div>
      <p className="text-sm text-fog">
        {fill(total === 1 ? t.summarySingular : t.summary, { count: total, sections: groups.length })}
      </p>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map((g, i) => (
          <Reveal key={g.section.key} delay={(i % 3) * 0.05}>
            <Link
              href={`${DOCS_BASE}/${g.section.key}`}
              className="group flex h-full flex-col rounded-2xl border border-line bg-base-800 p-5 transition-colors hover:border-teal/40"
            >
              <span className="flex items-center justify-between">
                <FolderOpen className="h-5 w-5 text-teal" />
                <span className="rounded-full bg-base-700 px-2 py-0.5 text-[11px] font-semibold tabular-nums text-fog-dim">
                  {g.docs.length}
                </span>
              </span>
              <span className="mt-4 font-semibold leading-snug text-white">
                {g.section.label}
              </span>
              <span className="mt-1.5 flex-1 text-xs leading-relaxed text-fog-dim">
                {g.section.blurb}
              </span>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-teal">
                {t.open}
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
