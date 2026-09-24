import { defineGroup } from "../types";

/**
 * The terms & conditions. Placeholders in curly braces are filled from
 * Company details, so the terms never drift from the registered name.
 */
export const termsGroup = defineGroup({
  key: "page:terms",
  label: "Terms & conditions",
  section: "Legal",
  blurb:
    "The terms & conditions — heading, last-updated date and each section, which can be added, removed and reordered.",
  href: "/terms",
  defaults: {
    seo: {
      title: "Terms of Use | Telogica Limited",
      description: "Terms and conditions governing the use of the Telogica Limited website and services.",
    },
    hero: {
      eyebrow: "Legal",
      title: "Terms & Conditions",
      intro: "The terms governing your use of this website and our services.",
    },
    lastUpdatedLabel: "Last updated:",
    lastUpdated: "",
    sections: [
      {
        heading: "Acceptance of terms",
        paragraphs: [
          "These Terms & Conditions describe how {name} ({legalNote}) operates this website and the services offered through it. By accessing or using this site, you agree to be bound by these terms.",
        ],
        bullets: [],
      },
      {
        heading: "Products & quotations",
        paragraphs: [
          "Product specifications, availability and images are provided for information and may change without notice. Many instruments are supplied on a quotation basis; prices and lead times are confirmed in a formal quotation issued by our sales team.",
        ],
        bullets: [],
      },
      {
        heading: "Intellectual property",
        paragraphs: [
          "All content on this site — including text, graphics, logos and the Telogica brand — is the property of {name} and protected by applicable laws. It may not be reproduced without written permission.",
        ],
        bullets: [],
      },
      {
        heading: "Limitation of liability",
        paragraphs: [
          "This website is provided on an “as is” basis. To the extent permitted by law, {name} is not liable for any indirect or consequential loss arising from use of this website.",
        ],
        bullets: [],
      },
      {
        heading: "Governing law",
        paragraphs: [
          "These terms are governed by the laws of India and subject to the exclusive jurisdiction of the courts of Hyderabad, Telangana.",
        ],
        bullets: [],
      },
      {
        heading: "Contact",
        paragraphs: ["Questions about these terms? Email {salesEmail}."],
        bullets: [],
      },
    ],
  },
  hints: {
    lastUpdated: {
      label: "Last updated",
      help: "e.g. “1 September 2026”. Leave empty to hide the line.",
    },
    lastUpdatedLabel: { label: "Text before the date" },
    sections: {
      label: "Sections",
      help: "Placeholders filled from Company details: {name}, {legalNote}, {salesEmail}, {supportEmail}, {investorsEmail}, {address}. Emails become links.",
    },
    "sections.*.paragraphs": { label: "Paragraphs", type: "paragraphs" },
    "sections.*.bullets": { label: "Bullet points", help: "One per line, shown after the paragraphs. Leave empty for none.", type: "lines" },
  },
});
