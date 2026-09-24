import { defineGroup } from "../types";

/**
 * The /products page: hero, the six product-family cards, the headings and
 * filter labels around the live catalogue, and the closing call to action.
 * The products themselves are managed in Admin → Products.
 */
export const productsPageGroup = defineGroup({
  key: "page:products",
  label: "Products page",
  section: "Pages",
  blurb:
    "The product catalogue page — introduction, the six product-family cards, catalogue headings and filter labels, and the closing call to action.",
  href: "/products",
  defaults: {
    seo: {
      title: "Products | RF Amplifiers, OTDRs, Cable Fault Locators & Test Equipment — Telogica",
      description:
        "Browse Telogica's product range: RF power amplifiers (100 MHz–40 GHz), OTDRs, fusion splicers, cable fault locators, spectrum analyzers and railway test solutions. Designed and made in India.",
    },
    hero: {
      eyebrow: "Product catalogue",
      title: "Everything we sell,",
      titleAccent: "we engineer",
      intro:
        "Everything we sell, we engineer. Telogica's product range spans precision optical and copper test instruments, RF systems and manufacturing services — designed in-house, built in Hyderabad, and supported for life. Browse by category below, or contact us for custom configurations and OEM requirements.",
    },
    categoriesSection: {
      eyebrow: "Browse by category",
      title: "Six product families",
      intro:
        "Precision optical and copper test instruments, RF systems and manufacturing services — designed in-house and built in Hyderabad.",
      linkLabel: "Learn more",
    },
    categories: [
      {
        icon: "Waveform",
        title: "RF Power Amplifiers & Components",
        lead: "Defence-grade RF power amplifiers covering 100 MHz to 40 GHz, in benchtop and module form factors. Engineered for wide bandwidth, high linearity and high reliability in mission-critical applications: radar and sensing, electronic warfare and spectrum operations, satellite and military communications, missile and UAV platforms, and test & measurement systems.",
        items: [
          "Broadband solid-state power amplifiers (benchtop) for EMC testing, labs and integration",
          "Compact amplifier modules for airborne, shipborne and vehicular platforms",
          "Custom frequency bands, power levels and form factors on request",
        ],
        href: "/solutions/defence",
      },
      {
        icon: "Wave",
        title: "Optical Fibre Test & Measurement",
        lead: "Instruments for building, certifying and maintaining optical fibre across access, metro and long-haul networks.",
        items: [
          "Optical Time-Domain Reflectometers (OTDR) — characterise fibre links, locate breaks and certify installations",
          "Fusion Splicing Machines — field-ready splicers for fast, low-loss jointing in FTTH, backbone and railway OFC deployments",
          "Optical Power Meters & Light Sources — handheld source-and-meter sets for loss measurement and routine maintenance",
        ],
        href: "/solutions/telecommunication",
      },
      {
        icon: "Target",
        title: "Copper & Cable Network Testing",
        lead: "The buried-plant toolkit — the instruments that built our reputation.",
        items: [
          "Cable Fault Locators (fibre, data and copper) — pinpoint opens, shorts and insulation faults",
          "Cable Route Locators — trace buried cable paths and depths before excavation or maintenance",
          "Electronic Markers & Locating Systems — mark and later re-locate buried joints, splices and assets",
        ],
        href: "/products",
      },
      {
        icon: "Radar",
        title: "RF, Transmission & Wireless Testing",
        lead: "Radio and transmission network commissioning, monitoring and maintenance.",
        items: [
          "Spectrum Analyzers — portable RF spectrum monitoring and interference hunting",
          "Vector Network Analyzers — component and antenna characterisation",
          "Signal Generators — stable RF sources for lab and production testing",
          "Site Analyzers — antenna and feeder line testing for tower sites",
          "BTS Testers and SDH/PDH Analyzers — base station and transmission network commissioning",
        ],
        href: "/products",
      },
      {
        icon: "Train",
        title: "Railway Solutions",
        lead: "Test and communication solutions supporting railway telecom, OFC and signalling maintenance — detailed on the Railways industry page.",
        items: [] as string[],
        href: "/solutions/railway",
      },
      {
        icon: "Factory",
        title: "Electronics Manufacturing Services (EMS)",
        lead: "Contract design and manufacturing for IoT and telecom electronics: PCB assembly, box build, testing and calibration. Partner with Telogica to build your product on proven, ISO 9001:2015 certified lines.",
        items: [] as string[],
        href: "/manufacturing",
      },
    ],
    catalogueSection: {
      eyebrow: "Full catalogue",
      title: "Search, filter and order",
      intro:
        "Filter by sector, search by model, and buy online — or request a quote for defence and bespoke lines.",
    },
    catalogue: {
      sectorLabels: {
        all: "All",
        telecommunication: "Telecom",
        railway: "Railway",
        defence: "Defence",
      },
      searchPlaceholder: "Search instruments…",
      sortLabels: {
        relevance: "Recommended",
        priceAsc: "Price: low to high",
        priceDesc: "Price: high to low",
        rating: "Best rated",
        popular: "Best selling",
        name: "Name A–Z",
        newest: "Newest",
      },
      buyOnlineLabel: "Buy online only",
      inStockLabel: "In stock only",
      priceRange: "Prices from {min} to {max}",
      resultCount: "Showing {shown} of {total} instruments",
      resultCountOne: "Showing {shown} of {total} instrument",
      multiSectorNote: "· many instruments serve more than one sector",
      loadingText: "Loading catalogue…",
      retryLabel: "Try again",
      empty: {
        title: "No instruments match your search",
        intro:
          "Try a different keyword or clear the filters — we supply a far wider range than the catalogue shows.",
        action: { label: "Request a quote", href: "/contact" },
      },
    },
    cta: {
      title: "Need a custom configuration or OEM build?",
      intro:
        "We supply a far wider range than shown here. Tell us your requirement and we'll recommend the right instrument — or engineer one.",
      primary: { label: "Request a quote", href: "/contact" },
      secondary: { label: "Manufacturing & R&D", href: "/manufacturing" },
    },
  },
  hints: {
    "hero.title": { label: "Heading", help: "Shown before the highlighted part." },
    categoriesSection: { label: "Product families heading" },
    "categoriesSection.linkLabel": { label: "Card link text" },
    categories: { label: "Product family cards" },
    "categories.*.lead": { label: "Description" },
    "categories.*.items": { label: "Bullet points", type: "lines", help: "One per line. Leave empty for no list." },
    catalogueSection: { label: "Catalogue heading" },
    catalogue: { label: "Catalogue filters and messages" },
    "catalogue.sectorLabels": { label: "Sector filter buttons" },
    "catalogue.sortLabels": { label: "Sort menu options" },
    "catalogue.sortLabels.priceAsc": { label: "Price: low to high" },
    "catalogue.sortLabels.priceDesc": { label: "Price: high to low" },
    "catalogue.priceRange": { label: "Price range line", help: "{min} and {max} are replaced with the lowest and highest price." },
    "catalogue.resultCount": { label: "Result count", help: "{shown} and {total} are replaced with numbers." },
    "catalogue.resultCountOne": { label: "Result count (when there is exactly one)", help: "{shown} and {total} are replaced with numbers." },
    "catalogue.multiSectorNote": { label: "Note shown when “All” is selected" },
    "catalogue.retryLabel": { label: "Retry button (when loading fails)" },
    "catalogue.empty": { label: "No results message" },
  },
});

export type ProductCatalogCopy = (typeof productsPageGroup)["defaults"]["catalogue"];
