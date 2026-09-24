/**
 * Every image on the site can be set from the admin panel by pasting a link —
 * in practice a public Google Drive share link.
 *
 * A Drive share link (`drive.google.com/file/d/<id>/view?usp=sharing`) opens
 * Drive's viewer page, not the image, so it cannot go in an <img> as-is. The
 * old `uc?export=view` trick is also unreliable now: Google serves it with an
 * interstitial or blocks it cross-site. `lh3.googleusercontent.com/d/<id>`
 * returns the image bytes directly for any file shared as "Anyone with the
 * link", and takes a `=w<px>` suffix to cap the width.
 *
 * Anything that is not a Drive link (a path under /public, a CDN URL) passes
 * through untouched, so this is safe to run over every image source.
 */

const DRIVE_HOSTS = /(^|\.)(drive|docs)\.google\.com$/;

/** The file id inside any of the shapes Drive hands out, or null. */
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

  // /file/d/<id>/view, /file/d/<id>/preview, /u/0/file/d/<id>/…
  const fromPath = parsed.pathname.match(/\/d\/([\w-]{10,})/)?.[1];
  if (fromPath) return fromPath;

  // /open?id=<id>, /uc?id=<id>&export=view, /thumbnail?id=<id>
  const fromQuery = parsed.searchParams.get("id");
  return fromQuery && /^[\w-]{10,}$/.test(fromQuery) ? fromQuery : null;
}

/** Drive *folder* links look valid but can never render as an image. */
export function isDriveFolderLink(url: string): boolean {
  return /drive\.google\.com\/(drive\/)?(u\/\d+\/)?folders\//.test(url);
}

/**
 * A URL an <img> can load. Drive links become direct image links; everything
 * else is returned as given. `width` caps the size Google serves — product
 * photos never need the 6000px original a phone camera produces.
 */
export function imageSrc(url: string | null | undefined, width = 1600): string {
  if (!url) return "";
  const trimmed = url.trim();
  const id = driveFileId(trimmed);
  return id ? `https://lh3.googleusercontent.com/d/${id}=w${width}` : trimmed;
}

/**
 * Checks a link an admin pasted before it is saved. Returns a message to show,
 * or null when the link is usable.
 */
export function imageLinkProblem(url: string): string | null {
  const trimmed = url.trim();
  if (!trimmed) return null;
  if (isDriveFolderLink(trimmed)) {
    return "That is a Drive folder. Open the image itself, then Share → Copy link.";
  }
  if (trimmed.startsWith("/")) return null;
  try {
    const { protocol } = new URL(trimmed);
    if (protocol !== "https:" && protocol !== "http:") return "Use an https:// link.";
  } catch {
    return "That does not look like a link. Paste the full https:// address.";
  }
  if (/google\.com/.test(trimmed) && !driveFileId(trimmed)) {
    return "Could not find the file in that Google link. Use Share → Copy link on the image.";
  }
  return null;
}

/**
 * Links for a document (PDF) given as a Drive share link: Drive's viewer, a
 * direct download, and a first-page thumbnail Drive renders for the cover.
 * Returns null for anything that is not a Drive link.
 */
export function driveDocumentLinks(url: string | null | undefined) {
  const id = url ? driveFileId(url) : null;
  if (!id) return null;
  return {
    view: `https://drive.google.com/file/d/${id}/view`,
    download: `https://drive.google.com/uc?export=download&id=${id}`,
    thumbnail: `https://lh3.googleusercontent.com/d/${id}=w600`,
  };
}
