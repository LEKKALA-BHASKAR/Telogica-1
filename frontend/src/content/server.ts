import { cache } from "react";
import { getAllContent } from "@/lib/server-api";
import { imageSrc } from "@/lib/images";
import { site } from "@/lib/site";
import { mergeContent } from "./engine";
import type { ContentGroup } from "./types";
import { brandingGroup } from "./groups/branding";
import { bseGroup } from "./groups/bse";
import { companyGroup } from "./groups/company";
import { navigationGroup } from "./groups/navigation";
import { uiAccountGroup } from "./groups/ui-account";
import { uiCommonGroup } from "./groups/ui-common";
import { uiShopGroup } from "./groups/ui-shop";
import type { UiCopy } from "./ui";

/**
 * Reads editable content for server components.
 *
 * Every accessor merges what the admin panel has saved over the defaults that
 * ship in the code, so an empty database serves exactly what is committed, an
 * unreachable API degrades to the same, and a field nobody has edited keeps
 * tracking the code.
 *
 * `cache()` keeps it to one fetch per render, however many components ask.
 */
const loadOverrides = cache(async (): Promise<Record<string, unknown>> => {
  return (await getAllContent()) ?? {};
});

/** A group's content: the admin's edits over its defaults. */
export async function getContent<T extends Record<string, unknown>>(
  group: ContentGroup<T>
): Promise<T> {
  const overrides = await loadOverrides();
  return mergeContent(group.defaults, overrides[group.key]);
}

export type Company = (typeof companyGroup)["defaults"] & { url: string };

/** Company details, plus the canonical site URL (which is not editable). */
export async function getCompany(): Promise<Company> {
  return { ...(await getContent(companyGroup)), url: site.url };
}

/** Logo and favicon as links an <img> can load. */
export async function getBranding() {
  const b = await getContent(brandingGroup);
  return { logo: imageSrc(b.logo, 800), favicon: imageSrc(b.favicon, 512) };
}

export async function getNavigation() {
  return getContent(navigationGroup);
}

/** Interface text for client components, handed down by the root layout. */
export async function getUiCopy(): Promise<UiCopy> {
  const [common, shop, account, company] = await Promise.all([
    getContent(uiCommonGroup),
    getContent(uiShopGroup),
    getContent(uiAccountGroup),
    getCompany(),
  ]);
  return { common, shop, account, company };
}

/** Share price, fundamentals and filings for the Investors page. */
export async function getBse() {
  return getContent(bseGroup);
}
