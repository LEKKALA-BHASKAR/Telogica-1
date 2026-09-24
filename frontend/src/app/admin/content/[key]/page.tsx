import { notFound } from "next/navigation";
import { ContentEditor } from "@/components/admin/ContentEditor";
import { contentGroups, groupByKey } from "@/content/registry";

export function generateStaticParams() {
  return contentGroups.map((g) => ({ key: g.key }));
}

export default async function AdminContentGroupPage({
  params,
}: {
  params: Promise<{ key: string }>;
}) {
  const { key } = await params;
  const group = groupByKey(decodeURIComponent(key));
  if (!group) notFound();

  return <ContentEditor group={group} />;
}
