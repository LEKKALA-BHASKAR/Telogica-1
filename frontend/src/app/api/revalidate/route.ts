import { revalidatePath } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";

/**
 * Called by the admin panel right after it saves anything, so the change is
 * live immediately instead of on the next 60-second refresh — and so a page
 * that was a 404 (a document section that did not exist yet) is rebuilt.
 *
 * Only administrators may trigger it: the caller's session cookie is checked
 * against the API, which is the authority on who is signed in.
 *
 * Served by Next itself — app routes take precedence over the /api rewrite to
 * the Express server in next.config.mjs.
 */
const API =
  process.env.API_INTERNAL_URL ??
  `${process.env.API_PROXY_TARGET ?? "http://localhost:5001"}/api/v1`;

export async function POST(req: NextRequest) {
  try {
    const me = await fetch(`${API}/auth/me`, {
      headers: { cookie: req.headers.get("cookie") ?? "", Accept: "application/json" },
      cache: "no-store",
    });
    const body = (await me.json()) as { data?: { user?: { role?: string } } };
    if (!me.ok || body.data?.user?.role !== "admin") {
      return NextResponse.json({ success: false, message: "Not allowed" }, { status: 403 });
    }
  } catch {
    return NextResponse.json({ success: false, message: "API unreachable" }, { status: 502 });
  }

  // Every page reads admin content through the root layout, so refreshing from
  // the layout down covers the whole site, including cached 404s.
  revalidatePath("/", "layout");
  return NextResponse.json({ success: true, revalidated: true });
}
