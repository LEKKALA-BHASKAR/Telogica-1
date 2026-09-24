import { defineGroup } from "../types";

/**
 * The privacy policy. Placeholders in curly braces are filled from Company
 * details, so the policy never drifts from the registered name or address.
 */
export const privacyGroup = defineGroup({
  key: "page:privacy",
  label: "Privacy policy",
  section: "Legal",
  blurb:
    "The privacy policy — heading, last-updated date and each section, which can be added, removed and reordered.",
  href: "/privacy-policy",
  defaults: {
    seo: {
      title: "Privacy Policy | Telogica Limited",
      description: "How Telogica Limited collects, uses and protects your information.",
    },
    hero: {
      eyebrow: "Legal",
      title: "Privacy Policy",
      intro: "How we collect, use and safeguard your information.",
    },
    lastUpdatedLabel: "Last updated:",
    lastUpdated: "",
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "{name} ({legalNote}) respects your privacy. This policy explains what information we collect through this website and how we use it. By using this site you consent to the practices described here.",
        ],
        bullets: [],
      },
      {
        heading: "Information we collect",
        paragraphs: [
          "We collect information you voluntarily provide — such as your name, email, phone number and message — when you contact us or request a quote. Our site also uses cookies and similar technologies to remember preferences, analyse performance and improve our services.",
        ],
        bullets: [],
      },
      {
        heading: "How we use information",
        paragraphs: [],
        bullets: [
          "To respond to enquiries, quotes and support requests.",
          "To process and fulfil orders and provide after-sales service.",
          "To improve our website, products and customer experience.",
          "To comply with legal and regulatory obligations.",
        ],
      },
      {
        heading: "Data sharing",
        paragraphs: [
          "We do not sell your personal information. We may share data with trusted service providers who assist in operating our website and business, subject to confidentiality obligations, or where required by law.",
        ],
        bullets: [],
      },
      {
        heading: "Contact",
        paragraphs: [
          "For privacy questions, email {supportEmail} or write to us at {address}.",
        ],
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
