import { site } from "@/lib/site";
import { defineGroup } from "../types";

/**
 * Registered details — address, phones, emails, social links. Read by the
 * footer, contact page, investor pages and the structured data Google reads.
 */
const { url: _url, ...editable } = site;

export const companyGroup = defineGroup({
  key: "company",
  label: "Company details",
  section: "Site",
  blurb:
    "Registered name, address, phone numbers, emails and social links — used in the footer, contact page and search listings.",
  href: "/contact",
  defaults: {
    ...editable,
    footerTagline: "Engineering India's critical networks.",
    footerAbout:
      "Formerly Aishwarya Technologies and Telecom Ltd. A Hyderabad-based designer and manufacturer of telecom test & measurement equipment, railway communication solutions and defence-grade RF systems.",
  },
  hints: {
    name: { label: "Registered name" },
    shortName: { label: "Short name", help: "Used in browser tab titles, e.g. “About · Telogica”." },
    legalNote: { label: "Former name note" },
    description: { label: "Company description", help: "Default search description and the summary in structured data." },
    bse: { label: "BSE listing", help: "e.g. BSE: 532975" },
    iso: { label: "Certification line" },
    "email.sales": { label: "Sales email" },
    "email.support": { label: "Support email" },
    "email.investors": { label: "Investor relations email" },
    phones: { label: "Phone numbers", help: "One per line. The first is the primary number." },
    "address.line1": { label: "Address line 1" },
    "address.line2": { label: "Address line 2" },
    "address.city": { label: "Address line 3" },
    "address.street": { label: "Street address (for Google)", help: "The full street portion on one line." },
    "address.locality": { label: "City" },
    "address.region": { label: "State" },
    "address.postalCode": { label: "PIN code" },
    "address.country": { label: "Country code", help: "Two letters, e.g. IN." },
    hours: { label: "Business hours" },
    maps: { label: "Google Maps link" },
    footerTagline: { label: "Footer tagline" },
    footerAbout: { label: "Footer description" },
  },
});
