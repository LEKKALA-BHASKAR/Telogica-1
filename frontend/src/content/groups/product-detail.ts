import { defineGroup } from "../types";

/**
 * Wording shared by every product page (/products/<slug>) — section headings,
 * the breadcrumb, the search-listing fallbacks and the closing call to action.
 * Each product's own name, description, photos, features and specifications
 * are edited in Admin → Products.
 */
export const productDetailGroup = defineGroup({
  key: "page:product-detail",
  label: "Product page (all products)",
  section: "Pages",
  blurb:
    "Headings, labels and the closing call to action shown on every product page — product details themselves are edited under Products.",
  href: "/products",
  defaults: {
    seo: {
      title: "{name} | {category} Test Equipment — Telogica",
      description:
        "{name} from Telogica Limited — designed and manufactured in India, ISO 9001:2015 certified, with nationwide calibration and repair support.",
    },
    breadcrumb: {
      home: "Home",
      products: "Products",
    },
    skuLabel: "SKU",
    featuresHeading: "Key features",
    specsHeading: "Specifications",
    applicationsHeading: "Applications",
    datasheetLabel: "Download datasheet (PDF)",
    related: {
      title: "Related instruments",
      linkLabel: "View {category}",
    },
    cta: {
      title: "Let's manufacture your next system — with precision.",
      intro:
        "Talk to our engineers about custom electronics manufacturing, assembly and test instrumentation for your telecom, railway or defence programme.",
      primary: { label: "Request a Quote", href: "/contact" },
      secondary: { label: "", href: "" },
    },
  },
  hints: {
    "seo.title": {
      label: "Browser / search title",
      help: "{name} is replaced with the product name and {category} with its sector.",
    },
    "seo.description": {
      label: "Search description (fallback)",
      help: "Used only when a product has no short description of its own. {name} is replaced with the product name.",
    },
    breadcrumb: { label: "Breadcrumb trail" },
    "breadcrumb.products": { label: "Products" },
    skuLabel: { label: "Label before the SKU" },
    related: { label: "Related instruments section" },
    "related.linkLabel": { label: "Link text", help: "{category} is replaced with the product's sector." },
    "cta.secondary": { label: "Second button", help: "Leave the label empty to hide it." },
  },
});
