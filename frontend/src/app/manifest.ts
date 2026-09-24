import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { getBranding } from "@/content/server";

export const dynamic = "force-static";

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const { favicon, logo } = await getBranding();
  return {
    name: `${site.name} — ${site.tagline}`,
    short_name: site.shortName,
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#05070a",
    theme_color: "#05070a",
    lang: "en-IN",
    categories: ["business", "technology"],
    icons: [
      { src: favicon, sizes: "any", purpose: "any" },
      { src: logo, sizes: "512x512" },
    ],
  };
}
