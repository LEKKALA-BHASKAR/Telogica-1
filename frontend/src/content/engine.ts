import type { ContentGroup, FieldHint, FieldKind } from "./types";

/**
 * The pure half of the content system — merge, diff, and "what kind of field
 * is this?" — shared by the server (rendering pages) and the admin form.
 */

type Obj = Record<string, unknown>;

export const isObject = (v: unknown): v is Obj =>
  typeof v === "object" && v !== null && !Array.isArray(v);

/* ------------------------------------------------------------------ */
/* Merge and diff                                                      */
/* ------------------------------------------------------------------ */

/**
 * Deep-merges a stored override over the built-in defaults. Arrays replace
 * rather than concatenate — an admin editing a list means "this is the list
 * now", not "add these to the ones in the code". Keys the override lacks keep
 * their default, so a field added to the code later shows up on its own.
 */
export function mergeContent<T>(defaults: T, override: unknown): T {
  if (override === null || override === undefined) return defaults;
  if (Array.isArray(defaults) || Array.isArray(override)) {
    return (Array.isArray(override) ? override : defaults) as T;
  }
  if (!isObject(defaults) || !isObject(override)) {
    // A stored value of the wrong type (a string where the code now expects an
    // object) is ignored rather than allowed to break the page.
    return (typeof override === typeof defaults ? override : defaults) as T;
  }
  const out: Obj = { ...defaults };
  for (const [k, v] of Object.entries(override)) {
    out[k] = k in out ? mergeContent(out[k], v) : v;
  }
  return out as T;
}

/**
 * The smallest override that turns `defaults` into `value`: only changed
 * leaves are kept, and a changed list is kept whole. Returns undefined when
 * nothing differs. Storing a sparse patch is what lets untouched copy keep
 * tracking the code.
 */
export function diffContent(defaults: unknown, value: unknown): unknown {
  if (isObject(defaults) && isObject(value)) {
    const out: Obj = {};
    for (const [k, v] of Object.entries(value)) {
      const d = diffContent(defaults[k], v);
      if (d !== undefined) out[k] = d;
    }
    return Object.keys(out).length ? out : undefined;
  }
  return JSON.stringify(defaults) === JSON.stringify(value) ? undefined : value;
}

/* ------------------------------------------------------------------ */
/* Paths                                                               */
/* ------------------------------------------------------------------ */

export type Path = (string | number)[];

export function getAt(obj: unknown, path: Path): unknown {
  return path.reduce<unknown>(
    (acc, part) => (acc !== null && typeof acc === "object" ? (acc as Obj)[part] : undefined),
    obj
  );
}

/** Immutable set — returns a copy with `value` at `path`. */
export function setAt<T>(obj: T, path: Path, value: unknown): T {
  if (!path.length) return value as T;
  const [head, ...rest] = path;
  if (Array.isArray(obj)) {
    const copy = obj.slice();
    copy[head as number] = setAt(copy[head as number], rest, value);
    return copy as T;
  }
  const base: Obj = isObject(obj) ? obj : {};
  return { ...base, [head]: setAt(base[head as string], rest, value) } as T;
}

/** `["cards", 2, "icon"]` → `cards.*.icon`, the form hints are keyed by. */
export const hintKey = (path: Path) =>
  path.map((p) => (typeof p === "number" ? "*" : p)).join(".");

/* ------------------------------------------------------------------ */
/* Field inference                                                     */
/* ------------------------------------------------------------------ */

const LONG_KEYS = new Set([
  "body",
  "intro",
  "text",
  "description",
  "lead",
  "answer",
  "challenge",
  "content",
  "paragraph",
  "summary",
  "note",
  "whoWeServe",
]);

/** Kind of an editable leaf, from its hint, key and default value. */
export function fieldKind(key: string, sample: unknown, hint?: FieldHint): FieldKind | null {
  // A paragraph list renders as a repeater, not a leaf.
  if (hint?.type === "paragraphs") return null;
  if (hint?.type) return hint.type;
  // Imported data leaves some figures null; they are still plain text fields.
  if (sample === null) return "text";
  if (typeof sample === "number") return "number";
  if (typeof sample === "boolean") return "boolean";
  if (Array.isArray(sample)) {
    // Short strings read best one per line; paragraphs get a repeater instead.
    const strings = sample.every((s) => typeof s === "string");
    return strings && sample.every((s) => (s as string).length <= 90) ? "lines" : null;
  }
  if (typeof sample !== "string") return null;

  const k = key.toLowerCase();
  if (k === "icon") return "icon";
  if (/(image|img|src|logo|cover|photo|favicon|background|thumbnail)$/.test(k)) return "image";
  if (/(pdf|file|document)$/.test(k)) return "file";
  if (/email/.test(k)) return "email";
  if (k === "href" || k === "url" || k === "link" || k === "maps" || /(url|href|link)$/.test(k)) {
    return "link";
  }
  if (LONG_KEYS.has(key) || sample.length > 90) return "textarea";
  return "text";
}

/* ------------------------------------------------------------------ */
/* Labels                                                              */
/* ------------------------------------------------------------------ */

const LABELS: Record<string, string> = {
  seo: "Search listing (Google)",
  "seo.title": "Browser / search title",
  "seo.description": "Search description",
  cta: "Call-to-action band",
  href: "Link",
  url: "Link",
  eyebrow: "Small label above the heading",
  titleAccent: "Highlighted part of the heading",
  titleLines: "Heading lines",
  primary: "Main button",
  secondary: "Second button",
  hero: "Top of page",
  intro: "Introduction",
  icon: "Icon",
};

/** "heroTitle" → "Hero title", with a few friendlier names for common keys. */
export function labelFor(path: Path, hint?: FieldHint): string {
  if (hint?.label) return hint.label;
  const key = String(path[path.length - 1]);
  const joined = hintKey(path);
  if (LABELS[joined]) return LABELS[joined];
  if (LABELS[key]) return LABELS[key];
  const words = key
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/[_-]+/g, " ")
    .toLowerCase();
  return words.charAt(0).toUpperCase() + words.slice(1);
}

/** The text a collapsed list item is titled with. */
export function itemTitle(item: unknown, index: number): string {
  if (typeof item === "string") return item.slice(0, 80) || `Item ${index + 1}`;
  if (isObject(item)) {
    for (const k of ["title", "label", "name", "heading", "year", "value", "question"]) {
      const v = item[k];
      if (typeof v === "string" && v.trim()) return v.slice(0, 80);
    }
  }
  return `Item ${index + 1}`;
}

/**
 * A blank item for "Add" on a list: the shape of the first existing (or
 * default) item with every leaf emptied.
 */
export function blankLike(sample: unknown): unknown {
  if (typeof sample === "string") return "";
  if (typeof sample === "number") return 0;
  if (typeof sample === "boolean") return false;
  if (Array.isArray(sample)) return [];
  if (isObject(sample)) {
    const out: Obj = {};
    for (const [k, v] of Object.entries(sample)) out[k] = blankLike(v);
    return out;
  }
  return "";
}

export function hintFor(group: ContentGroup, path: Path): FieldHint | undefined {
  return group.hints?.[hintKey(path)];
}
