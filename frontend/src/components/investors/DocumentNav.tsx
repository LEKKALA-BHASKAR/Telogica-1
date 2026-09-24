"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronDown } from "@/components/Icons";
import { useUi } from "@/content/ui";

export interface NavSection {
  key: string;
  label: string;
  count: number;
}

/**
 * The filings sidebar. Client-side only because the active item is derived from
 * the URL — everything else on the documents pages is server-rendered.
 *
 * On phones the same list collapses into a disclosure, so a shareholder is not
 * scrolling past twenty section names to reach the documents themselves.
 */
export function DocumentNav({
  sections,
  basePath,
}: {
  sections: NavSection[];
  basePath: string;
}) {
  const t = useUi().common.documents;
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const active = sections.find((s) => pathname === `${basePath}/${s.key}`);

  return (
    <nav aria-label={t.navLabel}>
      {/* Mobile: collapsed to the current section until tapped. */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between rounded-xl border border-line bg-base-800 px-4 py-3 text-left text-sm font-semibold text-white lg:hidden"
      >
        {active?.label ?? t.browseSections}
        <ChevronDown
          className={`h-4 w-4 text-fog transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      <ul
        className={`${open ? "block" : "hidden"} mt-2 overflow-hidden rounded-xl border border-line bg-base-800 lg:mt-0 lg:block lg:sticky lg:top-24`}
      >
        {sections.map((s) => {
          const current = active?.key === s.key;
          return (
            <li key={s.key} className="border-b border-line/60 last:border-b-0">
              <Link
                href={`${basePath}/${s.key}`}
                aria-current={current ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={`flex items-center justify-between gap-3 border-l-2 px-4 py-3 text-sm transition-colors ${
                  current
                    ? "border-teal bg-teal/10 font-semibold text-white"
                    : "border-transparent text-fog hover:border-teal/40 hover:bg-base-700 hover:text-white"
                }`}
              >
                <span className="min-w-0">{s.label}</span>
                <span
                  className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums ${
                    current ? "bg-teal/20 text-teal" : "bg-base-700 text-fog-dim"
                  }`}
                >
                  {s.count}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
