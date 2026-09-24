import { Reveal } from "@/components/Reveal";
import { fill } from "@/content/format";
import { uiCommonGroup } from "@/content/groups/ui-common";
import { getContent } from "@/content/server";
import { fileMeta, fmtDate } from "@/lib/document-meta";
import { documentHref, isLocalDocument, type InvestorDocument } from "@/lib/investor-documents";
import { driveDocumentLinks } from "@/lib/images";
import { FilePdf, ArrowUpRight, Warning } from "@/components/Icons";

/**
 * The filings list for one section. Server component — file size and date are
 * read off the PDF at build time rather than typed in alongside the upload.
 */
export async function DocumentList({ docs }: { docs: InvestorDocument[] }) {
  const t = (await getContent(uiCommonGroup)).documents;

  if (!docs.length) {
    return (
      <p className="rounded-2xl border border-dashed border-line px-6 py-16 text-center text-sm text-fog-dim">
        {t.emptyMessage}
      </p>
    );
  }

  return (
    <ul className="divide-y divide-line/60 overflow-hidden rounded-2xl border border-line bg-base-800">
      {docs.map((doc, i) => {
        const href = documentHref(doc)!;
        const meta = fileMeta(doc);
        const external = !isLocalDocument(doc);
        const missing = isLocalDocument(doc) && !meta;

        return (
          <li key={`${doc.title}-${doc.file ?? doc.url}`}>
            <Reveal delay={Math.min(i, 6) * 0.03}>
              <a
                href={href}
                // Opens in a new tab so the shareholder keeps the filings list
                // they were working through.
                target="_blank"
                rel={external ? "noopener noreferrer" : "noopener"}
                className="group flex items-center gap-4 px-5 py-4 transition-colors hover:bg-base-700 sm:px-6"
              >
                <span
                  className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                    missing
                      ? "border-amber-500/30 bg-amber-500/10 text-amber-400"
                      : "border-[#E03C31]/30 bg-[#E03C31]/10 text-[#E8544A]"
                  }`}
                >
                  {missing ? <Warning className="h-5 w-5" /> : <FilePdf className="h-6 w-6" />}
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-white">
                    {doc.title}
                    {doc.period && <span className="text-fog-bright"> · {doc.period}</span>}
                  </span>
                  <span className="mt-0.5 block text-xs text-fog-dim">
                    {missing ? (
                      <span className="text-amber-400">{t.notUploaded}</span>
                    ) : external ? (
                      driveDocumentLinks(doc.url) ? (
                        doc.date ? (
                          fill(t.driveWithDate, { date: fmtDate(doc.date) })
                        ) : (
                          t.driveNoDate
                        )
                      ) : (
                        t.external
                      )
                    ) : (
                      fill(t.local, { size: meta!.size, date: fmtDate(doc.date ?? meta!.modified) })
                    )}
                  </span>
                </span>

                <ArrowUpRight className="h-4 w-4 shrink-0 text-fog-dim transition-colors group-hover:text-teal" />
              </a>
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}
