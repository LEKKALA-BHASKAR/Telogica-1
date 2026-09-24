import { Reveal } from "@/components/Reveal";
import { fill } from "@/content/format";
import { uiCommonGroup } from "@/content/groups/ui-common";
import { getContent } from "@/content/server";
import { fileMeta, fmtDate } from "@/lib/document-meta";
import { driveDocumentLinks, imageSrc } from "@/lib/images";
import { PDF_BASE, documentHref, type InvestorDocument } from "@/lib/investor-documents";
import { ArrowUpRight } from "@/components/Icons";
import { ReportCover } from "./ReportCover";

/** A download arrow — Icons has no dedicated one. */
function DownloadIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className={className} aria-hidden="true">
      <path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Year-wise annual report cards: cover, financial year, and View / Download.
 *
 * Every link is derived from how the PDF is hosted — a file committed to the
 * site, a public Google Drive link, or a filing on BSE — so the admin only ever
 * pastes one link and the buttons follow.
 */
export async function AnnualReportCards({ docs }: { docs: InvestorDocument[] }) {
  const t = (await getContent(uiCommonGroup)).annualReports;

  if (!docs.length) {
    return (
      <p className="rounded-2xl border border-dashed border-line px-6 py-16 text-center text-sm text-fog-dim">
        {t.emptyMessage}
      </p>
    );
  }

  return (
    <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {docs.map((doc, i) => {
        const drive = driveDocumentLinks(doc.url);
        const view = documentHref(doc)!;
        const download = drive?.download ?? (doc.file ? `${PDF_BASE}/${doc.file}` : null);
        const meta = fileMeta(doc);
        const covers = [doc.cover ? imageSrc(doc.cover, 900) : "", drive?.thumbnail ?? ""].filter(Boolean);
        const report = `${doc.title}${doc.period ? ` ${doc.period}` : ""}`;
        const details = [
          meta?.size && fill(t.pdfSize, { size: meta.size }),
          drive && t.pdf,
          doc.date
            ? fill(t.published, { date: fmtDate(doc.date) })
            : meta && fill(t.updated, { date: fmtDate(meta.modified) }),
        ].filter(Boolean);

        return (
          <li key={`${doc.title}-${doc.file ?? doc.url}`}>
            <Reveal delay={Math.min(i, 6) * 0.05} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-base-800 shadow-card transition-all hover:-translate-y-1 hover:border-teal/40 hover:shadow-glow">
                <a
                  href={view}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative block aspect-[4/5] overflow-hidden border-b border-line bg-base-900"
                  aria-label={fill(t.viewLabel, { report })}
                >
                  <ReportCover
                    sources={covers}
                    period={doc.period}
                    title={doc.title}
                    alt={fill(t.coverAlt, { report })}
                    fallback={t.coverFallback}
                  />
                  {doc.period && (
                    <span className="absolute left-3 top-3 rounded-full bg-black/75 px-3 py-1 text-xs font-bold tracking-wide text-white backdrop-blur">
                      {doc.period}
                    </span>
                  )}
                </a>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-lg font-bold leading-snug text-white">{doc.title}</h3>
                  {details.length > 0 && <p className="mt-1 text-xs text-fog-dim">{details.join(" · ")}</p>}

                  <div className="mt-auto flex gap-2 pt-5">
                    <a
                      href={view}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-line px-4 py-2 text-sm font-semibold text-fog-bright transition-colors hover:border-teal/50 hover:text-white"
                    >
                      {t.view} <ArrowUpRight className="h-4 w-4" />
                    </a>
                    {download && (
                      <a
                        href={download}
                        download={doc.file || undefined}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-teal px-4 py-2 text-sm font-semibold text-black transition-opacity hover:opacity-90"
                      >
                        {t.download} <DownloadIcon className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}
