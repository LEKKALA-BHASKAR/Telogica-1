import type { Metadata } from "next";
import { privateMetadata } from "@/lib/seo";
import { ForgotPasswordForm } from "@/components/commerce/AuthForms";
import { getContent } from "@/content/server";
import { formsPagesGroup } from "@/content/groups/forms-pages";

export async function generateMetadata(): Promise<Metadata> {
  const { forgotPassword: page } = await getContent(formsPagesGroup);
  return privateMetadata(page.pageTitle);
}

export default async function ForgotPasswordPage() {
  const { forgotPassword: page } = await getContent(formsPagesGroup);
  return <ForgotPasswordForm heading={page} />;
}
