import { redirect } from "next/navigation";
import { getContent } from "@/content/server";
import { investorSectionsGroup } from "@/content/groups/investor-sections";
import { DOCS_BASE } from "./sections";

/** `/investors/documents` has no content of its own — land on the first section. */
export default async function DocumentsIndex() {
  const { sections } = await getContent(investorSectionsGroup);
  redirect(`${DOCS_BASE}/${sections[0]?.key ?? "annual-reports"}`);
}
