import type { Metadata } from "next";
import { privateMetadata } from "@/lib/seo";
import { getContent } from "@/content/server";
import { uiShopGroup } from "@/content/groups/ui-shop";
import { CartView } from "@/components/commerce/CartView";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getContent(uiShopGroup);
  return privateMetadata(t.cart.pageTitle);
}

export default function CartPage() {
  return <CartView />;
}
