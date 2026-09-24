/**
 * Google Drive share links → direct image links.
 *
 * Admins manage images by pasting public Drive links. A share link opens
 * Drive's viewer, not the image, so it is rewritten on save to the
 * `lh3.googleusercontent.com/d/<id>` form, which serves the bytes for any file
 * shared as "Anyone with the link". Non-Drive values pass through unchanged.
 *
 * Mirrors `frontend/src/lib/images.ts`, which does the same for the admin
 * preview and for values that never pass through this API.
 */
const DRIVE_HOSTS = /(^|\.)(drive|docs)\.google\.com$/;

export function driveFileId(url: string): string | null {
  let parsed: URL;
  try {
    parsed = new URL(url.trim());
  } catch {
    return null;
  }
  if (parsed.hostname === "lh3.googleusercontent.com") {
    return parsed.pathname.match(/^\/d\/([\w-]{10,})/)?.[1] ?? null;
  }
  if (!DRIVE_HOSTS.test(parsed.hostname)) return null;
  const fromPath = parsed.pathname.match(/\/d\/([\w-]{10,})/)?.[1];
  if (fromPath) return fromPath;
  const fromQuery = parsed.searchParams.get("id");
  return fromQuery && /^[\w-]{10,}$/.test(fromQuery) ? fromQuery : null;
}

export function normalizeImageUrl(url: string, width = 1600): string {
  const id = driveFileId(url);
  return id ? `https://lh3.googleusercontent.com/d/${id}=w${width}` : url.trim();
}
