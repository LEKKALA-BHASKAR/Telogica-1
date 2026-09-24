import { defineGroup } from "../types";

const drive =
  "Paste a Google Drive link to the image (Share → General access: Anyone with the link → Copy link).";

/** Logo and browser icon. Page photographs live with the page they belong to. */
export const brandingGroup = defineGroup({
  key: "branding",
  label: "Logo, browser icon & link preview",
  section: "Site",
  blurb: "The logo in the header, footer and search results, and the icon in the browser tab.",
  href: "/",
  defaults: {
    logo: "/logo-color.png",
    favicon: "/favicon.svg",
    shareCard: {
      eyebrow: "Telecom · Railways · Defence",
      headline: "Engineering the Networks That Keep India Moving",
      footnote: "ISO 9001:2015 · {bse}",
    },
  },
  hints: {
    logo: { label: "Logo", help: `A wide PNG with a transparent background works best. ${drive}` },
    favicon: { label: "Browser tab icon", help: `A square image, at least 512 × 512. ${drive}` },
    shareCard: {
      label: "Link preview card",
      help: "The image shown when a page is shared on WhatsApp, LinkedIn or email. The company name is added automatically.",
    },
    "shareCard.footnote": { label: "Bottom-right line", help: "{bse} is replaced with the BSE line from Company details." },
  },
});
