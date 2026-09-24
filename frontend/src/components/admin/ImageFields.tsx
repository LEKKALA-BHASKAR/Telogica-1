"use client";

import { useEffect, useState } from "react";
import { imageLinkProblem, imageSrc } from "@/lib/images";
import { Plus, Warning } from "@/components/Icons";

/**
 * Admin controls for images managed by link — in practice public Google Drive
 * share links. Nothing is uploaded: the admin pastes a link, sees the image
 * render straight away, and the site loads it from Drive.
 */

const fieldClass =
  "w-full rounded-xl border border-line bg-base-800 px-4 py-3 text-sm text-white outline-none transition-colors focus:border-teal";

/**
 * The image as the site will show it. A failed load almost always means the
 * Drive file is not shared publicly, so that is what the message says.
 */
export function ImagePreview({ src, className = "h-24 w-24" }: { src: string; className?: string }) {
  const [failed, setFailed] = useState(false);
  const resolved = imageSrc(src, 400);
  useEffect(() => setFailed(false), [resolved]);

  return (
    <div
      className={`flex shrink-0 items-center justify-center overflow-hidden rounded-xl border border-line bg-white/95 ${className}`}
    >
      {!resolved ? (
        <span className="px-2 text-center text-[10px] text-base-700">No image</span>
      ) : failed ? (
        <span className="flex flex-col items-center gap-1 px-2 text-center text-[10px] leading-tight text-red-600">
          <Warning className="h-4 w-4" />
          Not loading — is it shared as “Anyone with the link”?
        </span>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={resolved}
          alt=""
          onError={() => setFailed(true)}
          className="h-full w-full object-contain p-2"
        />
      )}
    </div>
  );
}

function LinkProblem({ url }: { url: string }) {
  const problem = imageLinkProblem(url);
  if (!problem) return null;
  return (
    <p className="mt-1.5 flex items-start gap-1.5 text-xs text-amber-400">
      <Warning className="mt-0.5 h-3.5 w-3.5 shrink-0" />
      {problem}
    </p>
  );
}

/** One image: a link box with a live preview beside it. */
export function ImageLinkField({
  id,
  value,
  onChange,
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="flex items-start gap-4">
      <ImagePreview src={value} />
      <div className="min-w-0 flex-1">
        <input
          id={id}
          type="url"
          inputMode="url"
          placeholder="https://drive.google.com/file/d/…/view?usp=sharing"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={fieldClass}
        />
        <LinkProblem url={value} />
      </div>
    </div>
  );
}

/**
 * "Paste a link, press Add" — for lists where the order is the gallery order
 * and each image needs no name (product photos).
 */
export function AddImageLink({ onAdd }: { onAdd: (url: string) => void }) {
  const [url, setUrl] = useState("");
  const problem = imageLinkProblem(url);

  function add() {
    const trimmed = url.trim();
    if (!trimmed || problem) return;
    onAdd(trimmed);
    setUrl("");
  }

  return (
    <div className="mt-3">
      <div className="flex gap-2">
        <input
          type="url"
          inputMode="url"
          placeholder="Paste a Google Drive image link"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          onKeyDown={(e) => {
            // Enter would submit the whole product form.
            if (e.key === "Enter") {
              e.preventDefault();
              add();
            }
          }}
          className={fieldClass}
        />
        <button
          type="button"
          onClick={add}
          disabled={!url.trim() || Boolean(problem)}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-teal px-4 text-sm font-semibold text-black transition-opacity hover:opacity-90 disabled:opacity-40"
        >
          <Plus className="h-4 w-4" /> Add
        </button>
      </div>
      <LinkProblem url={url} />
      <p className="mt-1.5 text-xs text-fog-dim">
        In Google Drive: right-click the image → Share → General access: “Anyone with the
        link” → Copy link.
      </p>
    </div>
  );
}
