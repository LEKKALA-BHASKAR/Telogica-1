import { defineGroup } from "../types";

/**
 * Interface text for interactive (client) components. These cannot fetch
 * content themselves, so the root layout loads this group and hands it down
 * through `UiCopyProvider` — read it with `useUi().common`.
 */
export const uiCommonGroup = defineGroup({
  key: "ui:common",
  label: "Header, footer & shared labels",
  section: "Shop & account",
  blurb: "Buttons in the header, product card badges, empty-state messages and other labels used across the site.",
  defaults: {
    /** Order, quote and message status pills. Keys are fixed; labels are yours. */
    statusLabels: {
      pending: "Pending",
      processing: "Processing",
      packed: "Packed",
      shipped: "Shipped",
      delivered: "Delivered",
      cancelled: "Cancelled",
      refunded: "Refunded",
      new: "New",
      in_review: "In Review",
      quoted: "Quoted",
      won: "Won",
      lost: "Lost",
      read: "Read",
      replied: "Replied",
      archived: "Archived",
    },
    brand: {
      logoAlt: "Telogica",
      homeLabel: "Telogica home",
    },
    header: {
      signIn: "Sign in",
      createAccount: "Create an account",
      requestQuote: "Request a Quote",
      adminPanel: "Admin panel",
      signOut: "Sign out",
      signedOutToast: "Signed out",
      cartLabel: "Cart — {count} items",
      cartLabelSingular: "Cart — {count} item",
      toggleMenu: "Toggle menu",
      accountLinks: [
        { label: "My orders", href: "/account/orders" },
        { label: "Quote requests", href: "/account/quotes" },
        { label: "Wishlist", href: "/account/wishlist" },
        { label: "Addresses", href: "/account/addresses" },
        { label: "Profile", href: "/account" },
      ],
    },
    footer: {
      contactHeading: "Get in touch",
      copyright: "© {year} {company}. All rights reserved. {bse}",
    },
    cta: {
      title: "Let's manufacture your next system — with precision.",
      intro:
        "Talk to our engineers about custom electronics manufacturing, assembly and test instrumentation for your telecom, railway or defence programme.",
      primary: { label: "Request a Quote", href: "/contact" },
    },
    productCard: {
      noImage: "No image",
      quoteOnly: "Quote only",
      outOfStock: "Out of stock",
      lowStock: "Only {count} left",
      warranty: "{months}-month warranty",
    },
    gallery: {
      noImage: "No image available",
      thumbnailAlt: "{name} view {number}",
    },
    price: {
      onRequest: "Price on request",
      discount: "{percent}% off",
    },
    rating: {
      noReviews: "No reviews",
    },
    pagination: {
      label: "Pagination",
      previous: "Previous page",
      next: "Next page",
    },
    loading: {
      default: "Loading…",
      checkingSession: "Checking your session…",
      redirectingToSignIn: "Redirecting to sign in…",
      redirecting: "Redirecting…",
    },
    documents: {
      emptyMessage: "Documents for this section will be published here as they are filed.",
      notUploaded: "File not yet uploaded",
      driveWithDate: "PDF · {date} · opens in Google Drive",
      driveNoDate: "PDF · opens in Google Drive",
      external: "External filing — opens on BSE",
      local: "PDF · {size} · Updated {date}",
      navLabel: "Document sections",
      browseSections: "Browse sections",
      summary:
        "{count} documents published across {sections} sections. Filings are added as they are submitted to the exchange.",
      summarySingular:
        "{count} document published across {sections} sections. Filings are added as they are submitted to the exchange.",
      open: "Open",
    },
    annualReports: {
      emptyMessage: "Annual reports will be published here as they are filed.",
      pdfSize: "PDF · {size}",
      pdf: "PDF",
      published: "Published {date}",
      updated: "Updated {date}",
      viewLabel: "View {report}",
      view: "View",
      download: "Download",
      coverAlt: "{report} — cover",
      coverFallback: "Annual Report",
    },
  },
  hints: {
    "brand.logoAlt": { label: "Logo description", help: "Read aloud by screen readers in place of the logo." },
    "brand.homeLabel": { label: "Logo link label", help: "Read aloud by screen readers for the logo's link to the home page." },
    "header.signedOutToast": { label: "Signed-out message", help: "Pop-up shown after signing out." },
    "header.cartLabel": { label: "Cart button label (screen readers)", help: "{count} is the number of items in the cart." },
    "header.cartLabelSingular": { label: "Cart button label, one item (screen readers)", help: "{count} is the number of items in the cart." },
    "header.toggleMenu": { label: "Mobile menu button label (screen readers)" },
    "header.accountLinks": { label: "Account menu links", help: "Shown in the signed-in account menu." },
    "footer.contactHeading": { label: "Contact column heading" },
    "footer.copyright": {
      label: "Copyright line",
      help: "{year} is the current year, {company} the company name and {bse} the BSE listing, both from Company details.",
    },
    cta: {
      label: "Default call-to-action band",
      help: "Used on pages that do not set their own call to action.",
    },
    "productCard.lowStock": { label: "Low stock badge", help: "{count} is the number of units left." },
    "productCard.warranty": { help: "{months} is the warranty length in months." },
    gallery: { label: "Product photo gallery" },
    "gallery.noImage": { label: "No image message" },
    "gallery.thumbnailAlt": {
      label: "Thumbnail description",
      help: "{name} is the product name, {number} the photo's position.",
    },
    price: { label: "Prices" },
    "price.discount": { label: "Discount badge", help: "{percent} is the discount off the MRP." },
    rating: { label: "Star ratings" },
    pagination: { label: "Page navigation (screen readers)" },
    "pagination.label": { label: "Navigation label" },
    loading: { label: "Loading messages" },
    "loading.default": { label: "General loading message" },
    documents: { label: "Investor documents" },
    "documents.emptyMessage": { label: "Empty section message" },
    "documents.driveWithDate": {
      label: "Google Drive file details",
      help: "{date} is the filing date.",
    },
    "documents.driveNoDate": { label: "Google Drive file details (no date)" },
    "documents.external": { label: "External filing details" },
    "documents.local": {
      label: "Uploaded file details",
      help: "{size} is the file size and {date} the date it was updated.",
    },
    "documents.navLabel": { label: "Section menu label (screen readers)" },
    "documents.browseSections": { label: "Section menu button (phones)" },
    "documents.summary": {
      label: "Investors page summary",
      help: "{count} is the number of documents and {sections} the number of sections.",
    },
    "documents.summarySingular": {
      label: "Investors page summary (one document)",
      help: "{count} is the number of documents and {sections} the number of sections.",
    },
    "documents.open": { label: "Section card link" },
    annualReports: { label: "Annual report cards" },
    "annualReports.pdfSize": { label: "File size", help: "{size} is the PDF's file size." },
    "annualReports.pdf": { label: "Google Drive file label" },
    "annualReports.published": { label: "Published date", help: "{date} is the filing date." },
    "annualReports.updated": { label: "Updated date", help: "{date} is when the file was last updated." },
    "annualReports.viewLabel": {
      label: "Cover link label (screen readers)",
      help: "{report} is the report title and financial year.",
    },
    "annualReports.view": { label: "View button" },
    "annualReports.download": { label: "Download button" },
    "annualReports.coverAlt": {
      label: "Cover image description",
      help: "{report} is the report title and financial year.",
    },
    "annualReports.coverFallback": {
      label: "Placeholder cover text",
      help: "Shown on the typeset cover when a report has no financial year.",
    },
  },
});
