"use client";

import { useState } from "react";
import { FilePdf } from "@/components/Icons";

/**
 * Cover art for an annual report card. Tries each candidate in turn — the
 * admin's cover image, then the first page Drive renders for the PDF — and
 * falls back to a typeset cover when none loads, so a card never shows a
 * broken image.
 */
export function ReportCover({
  sources,
  period,
  title,
  alt,
  fallback,
}: {
  sources: string[];
  period?: string;
  title: string;
  /** Image description, already filled in by the server (Admin → Header, footer & shared labels). */
  alt: string;
  /** Shown on the typeset cover when the report has no financial year. */
  fallback: string;
}) {
  const [index, setIndex] = useState(0);
  const src = sources[index];

  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onError={() => setIndex((i) => i + 1)}
        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
      />
    );
  }

  return (
    <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-base-700 via-base-800 to-black p-6">
      <FilePdf className="h-8 w-8 text-[#E8544A]" />
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal">{title}</p>
        <p className="mt-2 font-display text-3xl font-extrabold leading-none text-white">
          {period || fallback}
        </p>
        <span className="mt-4 block h-1 w-12 rounded-full bg-gradient-to-r from-teal to-grass" />
      </div>
    </div>
  );
}
