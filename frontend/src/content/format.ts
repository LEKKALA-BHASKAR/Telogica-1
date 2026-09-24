/**
 * Fills `{name}` placeholders in admin-edited text: `fill("{count} items", { count: 3 })`.
 * An unknown placeholder is left as typed, so a typo shows on the page rather
 * than silently disappearing.
 */
export function fill(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in vars ? String(vars[key]) : match
  );
}
