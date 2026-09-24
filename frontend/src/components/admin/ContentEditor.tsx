"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import toast from "react-hot-toast";
import { apiDelete, apiGet, apiPost, apiPut, refreshSite, toApiError } from "@/lib/api";
import {
  blankLike,
  diffContent,
  fieldKind,
  getAt,
  hintFor,
  isObject,
  itemTitle,
  labelFor,
  mergeContent,
  setAt,
  type Path,
} from "@/content/engine";
import type { ContentGroup, FieldHint, FieldKind } from "@/content/types";
import { iconNames, IconByName } from "@/components/IconByName";
import { ErrorNote, Loading } from "@/components/commerce/Bits";
import { ArrowUpRight, Check, ChevronDown, Plus, Trash } from "@/components/Icons";
import { ImageLinkField } from "./ImageFields";
import { imageLinkProblem } from "@/lib/images";

/**
 * The one editor behind every content group.
 *
 * It has no per-page form code: it walks the group's default content and
 * renders a control for whatever it finds — a text box for a short string, a
 * paragraph box for a long one, a reorderable list for an array, an image
 * picker for keys like `image` or `logo`. Hints in the group refine labels and
 * help text. Only what differs from the defaults is saved.
 */

const inputClass =
  "w-full rounded-xl border border-line bg-base-800 px-4 py-2.5 text-sm text-white outline-none transition-colors focus:border-teal";

type Ctx = {
  group: ContentGroup;
  value: unknown;
  set: (path: Path, next: unknown) => void;
};

export function ContentEditor({ group }: { group: ContentGroup }) {
  const [value, setValue] = useState<Record<string, unknown>>(group.defaults);
  const [saved, setSaved] = useState<unknown>(undefined);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [acting, setActing] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const override = await apiGet<Record<string, unknown>>(
        `/content/${encodeURIComponent(group.key)}`
      );
      const merged = mergeContent(group.defaults, override);
      setValue(merged);
      setSaved(diffContent(group.defaults, merged));
      setError(null);
    } catch (err) {
      setError(toApiError(err).message);
      setValue(group.defaults);
    } finally {
      setLoading(false);
    }
  }, [group]);

  useEffect(() => {
    void load();
  }, [load]);

  const patch = useMemo(() => diffContent(group.defaults, value), [group, value]);
  const dirty = JSON.stringify(patch) !== JSON.stringify(saved);

  // Leaving with unsaved edits loses them; say so.
  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const ctx: Ctx = {
    group,
    value,
    set: (path, next) => setValue((v) => setAt(v, path, next)),
  };

  async function save() {
    setSaving(true);
    try {
      if (patch === undefined) {
        await apiDelete(`/admin/content/${encodeURIComponent(group.key)}`);
      } else {
        await apiPut(`/admin/content/${encodeURIComponent(group.key)}`, { value: patch });
      }
      setSaved(patch);
      await refreshSite();
      toast.success("Saved — live on the site now");
    } catch (err) {
      toast.error(toApiError(err).message);
    } finally {
      setSaving(false);
    }
  }

  async function reset() {
    if (!confirm(`Reset every field in "${group.label}" to the original website content?`)) return;
    try {
      await apiDelete(`/admin/content/${encodeURIComponent(group.key)}`);
      setValue(group.defaults);
      setSaved(undefined);
      await refreshSite();
      toast.success("Reset to the original content");
    } catch (err) {
      toast.error(toApiError(err).message);
    }
  }

  async function runAction() {
    if (!group.action) return;
    if (dirty && !confirm("You have unsaved changes that this will overwrite. Continue?")) return;
    setActing(true);
    try {
      await apiPost(group.action.endpoint, {});
      await refreshSite();
      toast.success("Done — refreshed");
      await load();
    } catch (err) {
      toast.error(toApiError(err).message);
    } finally {
      setActing(false);
    }
  }

  if (loading) return <Loading />;

  return (
    <div>
      {error && <ErrorNote message={error} />}

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Link href="/admin/content" className="text-xs font-semibold text-fog hover:text-white">
            ← All content
          </Link>
          <h2 className="mt-2 font-display text-xl font-bold text-white">{group.label}</h2>
          <p className="mt-1 max-w-2xl text-sm text-fog">{group.blurb}</p>
        </div>
        {group.href && (
          <a
            href={group.href}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-base-800 px-4 py-2 text-xs font-semibold text-fog-bright hover:border-teal/50 hover:text-white"
          >
            View page <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        )}
      </div>

      {group.action && (
        <div className="mt-6 flex flex-wrap items-center gap-4 rounded-2xl border border-teal/30 bg-teal/5 p-4">
          <button
            type="button"
            onClick={runAction}
            disabled={acting}
            className="rounded-full bg-teal px-5 py-2 text-sm font-semibold text-black hover:opacity-90 disabled:opacity-40"
          >
            {acting ? "Working…" : group.action.label}
          </button>
          <p className="flex-1 text-xs text-fog">{group.action.help}</p>
        </div>
      )}

      <div className="mt-8 space-y-5">
        {Object.keys(group.defaults).map((key) => (
          <Node key={key} ctx={ctx} path={[key]} top />
        ))}
      </div>

      <div className="sticky bottom-0 z-10 mt-8 flex flex-wrap items-center gap-3 border-t border-line bg-base-900/95 py-4 backdrop-blur">
        <button
          type="button"
          onClick={save}
          disabled={saving || !dirty}
          className="inline-flex items-center gap-2 rounded-full bg-teal px-6 py-2.5 text-sm font-semibold text-black transition-opacity hover:opacity-90 disabled:opacity-40"
        >
          <Check className="h-4 w-4" />
          {saving ? "Saving…" : "Save changes"}
        </button>
        <button
          type="button"
          onClick={reset}
          className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-fog hover:border-line-strong hover:text-white"
        >
          Reset to original
        </button>
        <span className="text-xs text-fog-dim">{dirty ? "Unsaved changes" : "All changes saved"}</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Recursive node                                                      */
/* ------------------------------------------------------------------ */

function Node({ ctx, path, top = false }: { ctx: Ctx; path: Path; top?: boolean }) {
  const hint = hintFor(ctx.group, path);
  if (hint?.hidden) return null;

  const value = getAt(ctx.value, path);
  const fallback = getAt(ctx.group.defaults, path);
  const sample = value ?? fallback;
  const key = String(path[path.length - 1]);
  const kind = fieldKind(key, sample, hint);
  const label = labelFor(path, hint);

  if (kind) {
    const edited = JSON.stringify(value) !== JSON.stringify(fallback) && fallback !== undefined;
    const field = <Leaf ctx={ctx} path={path} kind={kind} hint={hint} label={label} edited={edited} />;
    return top ? <Card>{field}</Card> : field;
  }

  if (Array.isArray(sample)) {
    const list = <ListEditor ctx={ctx} path={path} label={label} hint={hint} />;
    return top ? <Card>{list}</Card> : list;
  }

  if (isObject(sample)) {
    const children = Object.keys(sample).map((k) => <Node key={k} ctx={ctx} path={[...path, k]} />);
    if (top) {
      return (
        <Card title={label} help={hint?.help}>
          <div className="space-y-4">{children}</div>
        </Card>
      );
    }
    return (
      <fieldset className="space-y-4 rounded-xl border border-line/70 p-4">
        <legend className="px-1 text-xs font-semibold uppercase tracking-wider text-fog">{label}</legend>
        {hint?.help && <p className="text-xs text-fog-dim">{hint.help}</p>}
        {children}
      </fieldset>
    );
  }

  return null;
}

function Card({ title, help, children }: { title?: string; help?: string; children: ReactNode }) {
  return (
    <section className="rounded-2xl border border-line bg-base-900 p-5 sm:p-6">
      {title && <h3 className="font-display text-base font-bold text-white">{title}</h3>}
      {help && <p className="mt-1 text-xs text-fog-dim">{help}</p>}
      <div className={title ? "mt-4" : ""}>{children}</div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Leaves                                                              */
/* ------------------------------------------------------------------ */

function Leaf({
  ctx,
  path,
  kind,
  hint,
  label,
  edited,
}: {
  ctx: Ctx;
  path: Path;
  kind: FieldKind;
  hint?: FieldHint;
  label: string;
  edited: boolean;
}) {
  const id = path.join(".");
  const raw = getAt(ctx.value, path);
  const str = typeof raw === "string" ? raw : "";
  const set = (next: unknown) => ctx.set(path, next);

  let control: ReactNode;
  switch (kind) {
    case "textarea":
      control = (
        <textarea
          id={id}
          rows={Math.min(10, Math.max(3, Math.ceil(str.length / 90)))}
          value={str}
          onChange={(e) => set(e.target.value)}
          className={inputClass}
        />
      );
      break;
    case "lines":
      control = (
        <textarea
          id={id}
          rows={Math.max(3, (Array.isArray(raw) ? raw.length : 0) + 1)}
          value={Array.isArray(raw) ? raw.join("\n") : ""}
          // Blank lines are kept while typing and dropped on save by the page.
          onChange={(e) => set(e.target.value.split("\n"))}
          onBlur={(e) =>
            set(
              e.target.value
                .split("\n")
                .map((l) => l.trim())
                .filter(Boolean)
            )
          }
          className={inputClass}
        />
      );
      break;
    case "image":
      control = <ImageLinkField id={id} value={str} onChange={set} />;
      break;
    case "file":
      control = (
        <>
          <input
            id={id}
            type="url"
            placeholder="https://drive.google.com/file/d/…/view?usp=sharing"
            value={str}
            onChange={(e) => set(e.target.value)}
            className={inputClass}
          />
          {imageLinkProblem(str) && (
            <p className="mt-1.5 text-xs text-amber-400">{imageLinkProblem(str)}</p>
          )}
        </>
      );
      break;
    case "icon":
      control = (
        <div className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-base-800 text-teal">
            <IconByName name={str} className="h-5 w-5" />
          </span>
          <select id={id} value={str} onChange={(e) => set(e.target.value)} className={inputClass}>
            {!iconNames.includes(str) && <option value={str}>{str || "Choose an icon"}</option>}
            {iconNames.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>
      );
      break;
    case "select":
      control = (
        <select id={id} value={str} onChange={(e) => set(e.target.value)} className={inputClass}>
          {!hint?.options?.some((o) => o.value === str) && <option value={str}>{str}</option>}
          {hint?.options?.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      );
      break;
    case "number":
      control = (
        <input
          id={id}
          type="number"
          value={typeof raw === "number" ? raw : 0}
          onChange={(e) => set(Number(e.target.value))}
          className={inputClass}
        />
      );
      break;
    case "boolean":
      control = (
        <input
          id={id}
          type="checkbox"
          checked={raw === true}
          onChange={(e) => set(e.target.checked)}
          className="h-5 w-5 accent-teal"
        />
      );
      break;
    default:
      control = (
        <input
          id={id}
          type={kind === "email" ? "email" : "text"}
          placeholder={kind === "link" ? "/contact or https://…" : undefined}
          value={str}
          onChange={(e) => set(e.target.value)}
          className={inputClass}
        />
      );
  }

  return (
    <div>
      <label htmlFor={id} className="flex flex-wrap items-center gap-2 text-sm font-semibold text-white">
        {label}
        {edited && (
          <span className="rounded-full bg-teal/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-teal">
            Edited
          </span>
        )}
        {hint?.max && (
          <span
            className={`ml-auto text-[11px] font-medium tabular-nums ${
              str.length > hint.max ? "text-amber-400" : "text-fog-dim"
            }`}
          >
            {str.length} / {hint.max}
          </span>
        )}
      </label>
      <div className="mt-2">{control}</div>
      {hint?.help && <p className="mt-1.5 text-xs text-fog-dim">{hint.help}</p>}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Lists                                                               */
/* ------------------------------------------------------------------ */

function ListEditor({
  ctx,
  path,
  label,
  hint,
}: {
  ctx: Ctx;
  path: Path;
  label: string;
  hint?: FieldHint;
}) {
  const items = (getAt(ctx.value, path) as unknown[]) ?? [];
  const defaults = (getAt(ctx.group.defaults, path) as unknown[]) ?? [];
  const [open, setOpen] = useState<number | null>(null);

  const replace = (next: unknown[]) => ctx.set(path, next);
  const move = (i: number, by: -1 | 1) => {
    const j = i + by;
    if (j < 0 || j >= items.length) return;
    const next = items.slice();
    [next[i], next[j]] = [next[j], next[i]];
    replace(next);
    setOpen(open === i ? j : open);
  };
  const add = () => {
    replace([...items, blankLike(items[0] ?? defaults[0] ?? "")]);
    setOpen(items.length);
  };

  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-sm font-semibold text-white">{label}</p>
        <span className="text-[11px] tabular-nums text-fog-dim">{items.length} items</span>
      </div>
      {hint?.help && <p className="mt-1 text-xs text-fog-dim">{hint.help}</p>}

      <ol className="mt-3 space-y-2">
        {items.map((item, i) => {
          const itemPath = [...path, i];
          const isOpen = open === i;
          const simple = typeof item === "string";
          return (
            <li key={i} className="rounded-xl border border-line bg-base-800/60">
              <div className="flex items-center gap-2 px-3 py-2">
                {simple ? (
                  <textarea
                    aria-label={`${label} ${i + 1}`}
                    rows={Math.min(8, Math.max(2, Math.ceil((item as string).length / 90)))}
                    value={item as string}
                    onChange={(e) => ctx.set(itemPath, e.target.value)}
                    className={inputClass}
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex min-w-0 flex-1 items-center gap-2 text-left text-sm text-fog-bright hover:text-white"
                  >
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 transition-transform ${isOpen ? "" : "-rotate-90"}`}
                    />
                    <span className="truncate">{itemTitle(item, i)}</span>
                  </button>
                )}
                <div className="flex shrink-0 gap-1">
                  <IconButton label="Move up" disabled={i === 0} onClick={() => move(i, -1)}>
                    <ChevronDown className="h-4 w-4 rotate-180" />
                  </IconButton>
                  <IconButton
                    label="Move down"
                    disabled={i === items.length - 1}
                    onClick={() => move(i, 1)}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </IconButton>
                  <IconButton
                    label="Remove"
                    danger
                    onClick={() => {
                      if (!confirm(`Remove "${itemTitle(item, i)}"?`)) return;
                      replace(items.filter((_, index) => index !== i));
                      setOpen(null);
                    }}
                  >
                    <Trash className="h-4 w-4" />
                  </IconButton>
                </div>
              </div>
              {!simple && isOpen && (
                <div className="space-y-4 border-t border-line/70 p-4">
                  {isObject(item) ? (
                    Object.keys(item).map((k) => <Node key={k} ctx={ctx} path={[...itemPath, k]} />)
                  ) : (
                    <Node ctx={ctx} path={itemPath} />
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ol>

      <button
        type="button"
        onClick={add}
        className="mt-3 inline-flex items-center gap-2 rounded-full border border-dashed border-line px-4 py-2 text-xs font-semibold text-fog hover:border-teal/50 hover:text-white"
      >
        <Plus className="h-4 w-4" /> Add
      </button>
    </div>
  );
}

function IconButton({
  label,
  onClick,
  disabled,
  danger,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  danger?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      disabled={disabled}
      className={`rounded-lg border border-line p-1.5 text-fog disabled:opacity-30 ${
        danger ? "hover:border-red-400/50 hover:text-red-300" : "hover:text-white"
      }`}
    >
      {children}
    </button>
  );
}
