import Link from "next/link";
import { contentGroups } from "@/content/registry";
import type { ContentGroup } from "@/content/types";
import { ArrowRight, Pencil } from "@/components/Icons";

const SECTIONS: ContentGroup["section"][] = [
  "Site",
  "Pages",
  "Industries",
  "Investors",
  "Shop & account",
  "Legal",
];

export default function AdminContentIndex() {
  return (
    <div>
      <h2 className="font-display text-xl font-bold text-white">Website content</h2>
      <p className="mt-1 max-w-2xl text-sm text-fog">
        Every heading, paragraph, list, link and image on the public site. Images are set by
        pasting a public Google Drive link. Anything you leave untouched keeps its original
        content, and saved changes appear on the live site within a minute. Products and
        investor documents have their own sections in the menu above.
      </p>

      {SECTIONS.map((section) => {
        const groups = contentGroups.filter((g) => g.section === section);
        if (!groups.length) return null;
        return (
          <div key={section} className="mt-10">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-fog-dim">{section}</h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {groups.map((g) => (
                <Link
                  key={g.key}
                  href={`/admin/content/${encodeURIComponent(g.key)}`}
                  className="group flex h-full flex-col rounded-2xl border border-line bg-base-800 p-5 transition-colors hover:border-teal/40"
                >
                  <Pencil className="h-4 w-4 text-teal" />
                  <span className="mt-4 font-semibold text-white">{g.label}</span>
                  <span className="mt-1.5 flex-1 text-xs leading-relaxed text-fog-dim">{g.blurb}</span>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-teal">
                    Edit
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
