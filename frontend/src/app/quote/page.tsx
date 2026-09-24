import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Suspense } from "react";
import { QuoteRequest } from "@/components/commerce/QuoteRequest";
import { Loading } from "@/components/commerce/Bits";
import { getCompany, getContent } from "@/content/server";
import { formsPagesGroup } from "@/content/groups/forms-pages";

export async function generateMetadata(): Promise<Metadata> {
  const { quote } = await getContent(formsPagesGroup);
  return pageMetadata({
    title: quote.seo.title,
    description: quote.seo.description,
    path: "/quote",
  });
}

export default async function QuotePage() {
  const [{ quote }, site] = await Promise.all([getContent(formsPagesGroup), getCompany()]);
  const copy = {
    eyebrow: quote.eyebrow,
    title: quote.title,
    intro: quote.intro,
    contactTitle: quote.contactTitle,
    successTitle: quote.successTitle,
    contact: { email: site.email.sales, phone: site.phones[0] ?? "", hours: site.hours },
  };

  return (
    <Suspense fallback={<Loading />}>
      <QuoteRequest copy={copy} />
    </Suspense>
  );
}
