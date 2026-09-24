import { docSections } from "@/lib/investor-documents";
import { defineGroup } from "../types";

/**
 * The libraries on /investors/documents — their names, descriptions, order and
 * layout. Documents themselves are filed from Admin → Documents.
 */
export const investorSectionsGroup = defineGroup({
  key: "investors:sections",
  label: "Investor document sections",
  section: "Investors",
  blurb: "Names, descriptions and order of the document libraries, and whether each shows as cards or a list.",
  href: "/investors/documents",
  defaults: {
    sections: docSections.map((s) => ({
      key: s.key as string,
      label: s.label,
      blurb: s.blurb,
      layout: s.key === "annual-reports" ? "cards" : "list",
    })),
  },
  hints: {
    sections: { label: "Sections" },
    "sections.*.key": {
      label: "Web address",
      help: "Lowercase words joined by hyphens, e.g. annual-reports. Documents are filed under this, so changing it hides the documents already filed under the old one.",
    },
    "sections.*.label": { label: "Name" },
    "sections.*.blurb": { label: "Description", type: "textarea" },
    "sections.*.layout": {
      label: "Layout",
      type: "select",
      options: [
        { value: "list", label: "List — one row per document" },
        { value: "cards", label: "Cards — cover, year, View and Download" },
      ],
    },
  },
});
