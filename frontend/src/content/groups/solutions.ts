import { defineGroup } from "../types";

/**
 * The /solutions overview. Each sector card's heading, intro, applications
 * and icon come from that sector's own industry group; this group holds the
 * page's hero, the card link wording and the closing call to action.
 */
export const solutionsGroup = defineGroup({
  key: "page:solutions",
  label: "Industries overview",
  section: "Industries",
  blurb:
    "The Industries overview page — introduction, the wording on each sector card and the closing call to action. Card headlines come from each industry's own page.",
  href: "/solutions",
  defaults: {
    seo: {
      title: "Industries | Telecom, Railway and Defence Solutions — Telogica",
      description:
        "Telecom, railway and defence solutions from Telogica — fibre and copper test instruments, railway OFC and signalling maintenance, and defence-grade RF power amplifiers.",
    },
    hero: {
      eyebrow: "Industries",
      title: "Engineered for the networks the country",
      titleAccent: "runs on",
      intro:
        "Three sectors where failure is not an option — telecommunications, railways, and defence & aerospace. Each served from the same Hyderabad design and manufacturing floor.",
    },
    sectorCards: {
      linkLabel: "{sector} solutions · {count} instruments",
      imageAlt: "{product} — {sector} test equipment",
    },
    cta: {
      title: "Have a requirement in telecom, railway or defence electronics?",
      intro: "Talk to our engineering team about standard products, custom builds or tender support.",
      primary: { label: "Contact Us", href: "/contact" },
      secondary: { label: "", href: "" },
    },
  },
  hints: {
    "hero.title": { label: "Heading", help: "Shown before the highlighted part." },
    sectorCards: {
      label: "Sector cards",
      help: "Each card's heading, intro and first three applications are edited on that industry's page.",
    },
    "sectorCards.linkLabel": {
      label: "Card link text",
      help: "{sector} is replaced with the sector name and {count} with its number of instruments.",
    },
    "sectorCards.imageAlt": {
      label: "Product photo description (for screen readers)",
      help: "{product} is replaced with the product name and {sector} with the sector name.",
      type: "text",
    },
    "cta.secondary": { label: "Second button", help: "Leave the label empty to hide it." },
  },
});
