import type { Metadata } from "next";
import { privateMetadata } from "@/lib/seo";
import { getContent } from "@/content/server";
import { uiAccountGroup } from "@/content/groups/ui-account";
import { RequireAuth } from "@/components/commerce/AuthGuard";
import { OrderDetail } from "@/components/commerce/OrderDetail";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getContent(uiAccountGroup);
  return privateMetadata(t.pageTitles.orderConfirmed);
}

export default function OrderConfirmedPage({ params }: { params: { id: string } }) {
  return (
    <RequireAuth>
      <OrderDetail orderId={params.id} confirmation />
    </RequireAuth>
  );
}
