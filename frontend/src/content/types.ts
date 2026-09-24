/**
 * Shapes shared by every editable content group.
 *
 * A group is one admin screen: a key it is stored under, the content the site
 * ships with (`defaults`), and optional hints that refine how the form renders
 * individual fields. The form itself is generated from the *shape* of the
 * defaults — see `engine.ts` — so making something editable is a matter of
 * moving it into a group's defaults, not of writing form code.
 */

export type FieldKind =
  | "text"
  | "textarea"
  /** Link — a site path like `/contact` or a full https:// URL. */
  | "link"
  | "email"
  /** Image link, usually a public Google Drive share link. */
  | "image"
  /** Document link (PDF), usually a public Google Drive share link. */
  | "file"
  /** One of the icons in `components/Icons.tsx`. */
  | "icon"
  /** An array of short strings, edited one per line. */
  | "lines"
  /** An array of strings, each edited in its own paragraph box. */
  | "paragraphs"
  /** One of `hint.options`, as a dropdown. */
  | "select"
  | "number"
  | "boolean";

export interface FieldHint {
  label?: string;
  help?: string;
  /** Overrides the kind inferred from the key and value. */
  type?: FieldKind;
  /** Soft character budget, shown as a counter. */
  max?: number;
  /** Keep in the stored content but leave off the form. */
  hidden?: boolean;
  /** Choices for a `select` field: stored value and the label shown. */
  options?: { value: string; label: string }[];
}

export interface ContentGroup<T extends Record<string, unknown> = Record<string, unknown>> {
  /** Storage key, also the admin URL segment. Lowercase, `:`, `-` allowed. */
  key: string;
  label: string;
  /** One sentence shown on the admin index. */
  blurb: string;
  /** Heading the group is listed under on the admin index. */
  section: "Site" | "Pages" | "Industries" | "Investors" | "Shop & account" | "Legal";
  /** Page to open from the editor's "View page" button. */
  href?: string;
  defaults: T;
  /**
   * Per-field refinements, keyed by dotted path with `*` standing for any list
   * index: `hero.intro`, `cards.*.icon`.
   */
  hints?: Record<string, FieldHint>;
  /**
   * An extra button on the editor that asks the API to do something for this
   * group (e.g. re-fetch data from BSE). The API saves the result itself.
   */
  action?: { label: string; endpoint: string; help: string };
}

/** Identity helper that keeps the defaults' literal type for `getContent`. */
export function defineGroup<T extends Record<string, unknown>>(group: ContentGroup<T>) {
  return group;
}
