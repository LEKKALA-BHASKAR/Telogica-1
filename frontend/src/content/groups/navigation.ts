import { nav } from "@/lib/site";
import { defineGroup } from "../types";

/** Header menu, footer link columns and the legal links under the footer. */
export const navigationGroup = defineGroup({
  key: "navigation",
  label: "Menus",
  section: "Site",
  blurb: "The main menu in the header, the link columns in the footer and the small links beneath it.",
  href: "/",
  defaults: {
    header: nav,
    footerColumns: [
      {
        title: "Products",
        links: [
          { label: "RF Power Amplifiers", href: "/solutions/defence" },
          { label: "Optical Fibre Test", href: "/products" },
          { label: "Copper & Cable Testing", href: "/products" },
          { label: "RF & Transmission Testing", href: "/products" },
          { label: "All Products", href: "/products" },
        ],
      },
      {
        title: "Industries",
        links: [
          { label: "Telecom", href: "/solutions/telecommunication" },
          { label: "Railways", href: "/solutions/railway" },
          { label: "Defence & Aerospace", href: "/solutions/defence" },
        ],
      },
      {
        title: "Company",
        links: [
          { label: "About Us", href: "/about" },
          { label: "Manufacturing & R&D", href: "/manufacturing" },
          { label: "Clients", href: "/clients" },
          { label: "Investor Relations", href: "/investors" },
          { label: "Contact", href: "/contact" },
        ],
      },
    ],
    legalLinks: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Use", href: "/terms" },
    ],
  },
  hints: {
    header: { label: "Header menu" },
    footerColumns: { label: "Footer columns" },
    legalLinks: { label: "Links under the footer" },
  },
});
