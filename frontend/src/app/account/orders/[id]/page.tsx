import type { Metadata } from "next";
import { getContent } from "@/content/server";
import { uiAccountGroup } from "@/content/groups/ui-account";
import { RequireAuth } from "@/components/commerce/AuthGuard";
import { OrderDetail } from "@/components/commerce/OrderDetail";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getContent(uiAccountGroup);
  return {
    title: t.pageTitles.orderDetails,
    robots: { index: false, follow: false },
  };
}

export default function OrderPage({ params }: { params: { id: string } }) {
  return (
    <RequireAuth>
      <OrderDetail orderId={params.id} />
    </RequireAuth>
  );
}
