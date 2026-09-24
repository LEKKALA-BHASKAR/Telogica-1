import type { Metadata } from "next";
import { privateMetadata } from "@/lib/seo";
import { Suspense } from "react";
import { ResetPasswordForm } from "@/components/commerce/AuthForms";
import { Loading } from "@/components/commerce/Bits";
import { getContent } from "@/content/server";
import { formsPagesGroup } from "@/content/groups/forms-pages";

export async function generateMetadata(): Promise<Metadata> {
  const { resetPassword: page } = await getContent(formsPagesGroup);
  return privateMetadata(page.pageTitle);
}

export default async function ResetPasswordPage() {
  const { resetPassword: page } = await getContent(formsPagesGroup);

  return (
    <Suspense fallback={<Loading />}>
      <ResetPasswordForm heading={page} />
    </Suspense>
  );
}
