import type { Metadata } from "next";
import { privateMetadata } from "@/lib/seo";
import { getContent } from "@/content/server";
import { uiShopGroup } from "@/content/groups/ui-shop";
import { Checkout } from "@/components/commerce/Checkout";
import { RequireAuth } from "@/components/commerce/AuthGuard";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getContent(uiShopGroup);
  return privateMetadata(t.checkout.pageTitle);
}

export default function CheckoutPage() {
  return (
    <RequireAuth>
      <Checkout />
    </RequireAuth>
  );
}
