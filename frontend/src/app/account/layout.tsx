import type { Metadata } from "next";
import { privateMetadata } from "@/lib/seo";
import { getContent } from "@/content/server";
import { uiAccountGroup } from "@/content/groups/ui-account";
import type { ReactNode } from "react";
import { RequireAuth } from "@/components/commerce/AuthGuard";
import { AccountShell } from "@/components/commerce/AccountShell";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getContent(uiAccountGroup);
  return privateMetadata(t.pageTitles.account);
}

export default function AccountLayout({ children }: { children: ReactNode }) {
  return (
    <RequireAuth>
      <AccountShell>{children}</AccountShell>
    </RequireAuth>
  );
}
