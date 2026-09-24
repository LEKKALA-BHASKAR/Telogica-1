import { defineGroup } from "../types";

/**
 * Everything on the home page: hero, trust bar, the four content sections and
 * the closing call to action. The client logo strip is edited under
 * "Clients & logos"; the sales email on the CTA comes from Company details.
 */
export const homeGroup = defineGroup({
  key: "page:home",
  label: "Home page",
  section: "Pages",
  blurb:
    "The hero photograph and headline, trust bar, sector cards, why-Telogica pillars, featured products and the closing call to action.",
  href: "/",
  defaults: {
    seo: {
      title:
        "Telogica Limited | Telecom Test & Measurement, Railway Electronics and Defence RF Solutions",
      description:
        "Telogica Limited (BSE: 532975) designs and manufactures telecom test & measurement equipment, railway communication solutions, and defence-grade RF systems in India. ISO 9001:2015 certified. Trusted by BSNL, Indian Railways, DRDO and more.",
    },
    hero: {
      eyebrow: "Telecom · Railways · Defence",
      titleLines: ["Engineering the Networks", "That Keep India Moving,"],
      titleAccent: "Connected and Secure",
      intro:
        "For over two decades, Telogica has designed and manufactured mission-critical electronics for India's telecom operators, railways and defence forces — from fibre-optic test instruments to defence-grade RF power amplifiers.",
      primary: { label: "Explore Our Products", href: "/products" },
      secondary: { label: "Request a Quote", href: "/contact" },
      image: "/hero-pcb.webp",
      imageAlt:
        "Automated SMT pick-and-place machine populating a printed circuit board at Telogica's Hyderabad facility",
    },
    trustBar: [
      "ISO 9001:2015 Certified",
      "BSE Listed (532975)",
      "Made in India",
      "20+ Years of Engineering Excellence",
    ],
    whoWeAre: {
      eyebrow: "Who we are",
      title: "Three sectors where failure is not an option.",
      body: [
        "Telogica Limited (formerly Aishwarya Technologies and Telecom Ltd) is a Hyderabad-based design and manufacturing company serving three sectors where failure is not an option: telecommunications, railways and defence.",
        "We build the instruments that test and maintain the nation's fibre and copper networks, the communication systems that keep trains running safely, and the RF power amplifiers behind radar, electronic warfare and secure military communications.",
      ],
    },
    whatWeDo: {
      eyebrow: "What we do",
      title: "Three sectors, one",
      titleAccent: "engineering standard",
      intro:
        "Telecom, railways and defence — each served from the same Hyderabad design and manufacturing floor.",
      linkPrefix: "Explore",
      cards: [
        {
          icon: "Signal",
          title: "Telecom",
          text: "Test instruments that keep networks alive — OTDRs, cable fault locators, splicing machines, spectrum and network analyzers used daily by India's largest carriers.",
          href: "/solutions/telecommunication",
        },
        {
          icon: "Train",
          title: "Railways",
          text: "Communication and testing solutions for railway telecom and signalling infrastructure, supporting Indian Railways and RailTel's nationwide optical fibre network.",
          href: "/solutions/railway",
        },
        {
          icon: "Shield",
          title: "Defence & Aerospace",
          text: "Defence-grade RF power amplifiers and components from 100 MHz to 40 GHz, engineered for radar, electronic warfare, satellite and military communication platforms.",
          href: "/solutions/defence",
        },
      ],
    },
    whyTelogica: {
      eyebrow: "Why Telogica",
      title: "Built here, proven here, supported here",
      titleAccent: "",
      intro:
        "Design-to-delivery in India, with the accountability of a listed company and the support network instruments in the field depend on.",
      pillars: [
        {
          icon: "Factory",
          title: "Design-to-delivery in India",
          text: "Every product is designed, built and supported from our Hyderabad facility — with full control over quality and lead times.",
        },
        {
          icon: "ShieldCheck",
          title: "Proven with demanding customers",
          text: "Two decades supplying India's telecom operators, Indian Railways, and defence and space organisations.",
        },
        {
          icon: "Wrench",
          title: "Lifetime support",
          text: "Sales, calibration and repair support across India — instruments stay in the field, not in transit.",
        },
        {
          icon: "Award",
          title: "Listed and accountable",
          text: "BSE-listed with ISO 9001:2015 certified processes and transparent governance.",
        },
      ],
    },
    featuredProducts: {
      eyebrow: "Featured products",
      title: "Instruments engineered for",
      titleAccent: "precision",
      intro:
        "From RF power amplifiers to the fibre and copper toolkit India's network engineers carry every day.",
      items: [
        { icon: "Waveform", name: "RF Power Amplifiers", note: "100 MHz – 40 GHz", href: "/solutions/defence" },
        { icon: "Waveform", name: "Optical Time-Domain Reflectometers", note: "Fibre characterisation", href: "/products" },
        { icon: "Waveform", name: "Fusion Splicing Machines", note: "Low-loss fibre jointing", href: "/products" },
        { icon: "Waveform", name: "Cable Fault Locators", note: "Fibre · data · copper", href: "/products" },
        { icon: "Waveform", name: "Cable Route Locators", note: "Buried plant tracing", href: "/products" },
        { icon: "Waveform", name: "Spectrum Analyzers", note: "RF monitoring", href: "/products" },
      ],
      button: { label: "View the full catalogue", href: "/products" },
    },
    clients: {
      eyebrow: "Trusted by",
      title: "Powering India’s most demanding organisations",
      titleAccent: "",
      intro: "From space and defence research to national carriers and railways.",
      button: { label: "See all clients", href: "/clients" },
    },
    cta: {
      title: "Have a requirement in telecom, railway or defence electronics?",
      intro:
        "Talk to our engineering team about standard products, custom builds or tender support.",
      primary: { label: "Contact Us", href: "/contact" },
    },
  },
  hints: {
    "hero.titleLines": { label: "Headline lines", help: "One per line, shown in white." },
    "hero.titleAccent": { label: "Headline last line", help: "Shown in the brand gradient." },
    "hero.primary": { label: "Main button" },
    "hero.secondary": { label: "Second button" },
    "hero.image": { label: "Hero photograph" },
    "hero.imageAlt": { label: "Photograph description", help: "Read aloud by screen readers and shown if the image fails." },
    trustBar: { label: "Trust bar", help: "Short badges under the hero, one per line." },
    "whatWeDo.titleAccent": { label: "Title (highlighted end)", help: "Shown after the title in the brand gradient. Leave empty for none." },
    "whyTelogica.titleAccent": { label: "Title (highlighted end)", help: "Shown after the title in the brand gradient. Leave empty for none." },
    "featuredProducts.titleAccent": { label: "Title (highlighted end)", help: "Shown after the title in the brand gradient. Leave empty for none." },
    "clients.titleAccent": { label: "Title (highlighted end)", help: "Shown after the title in the brand gradient. Leave empty for none." },
    "whatWeDo.linkPrefix": { label: "Card link text", help: "Shown before the card title, e.g. “Explore Telecom”." },
    "whatWeDo.cards": { label: "Sector cards" },
    "whyTelogica.pillars": { label: "Pillars" },
    "featuredProducts.items": { label: "Products" },
    "featuredProducts.items.*.note": { label: "Subtitle" },
    clients: { label: "Clients strip", help: "Logos are edited under Clients & logos." },
    cta: { label: "Call to action", help: "The second button always shows the sales email from Company details." },
  },
});
