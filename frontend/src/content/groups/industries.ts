import { defineGroup, type FieldHint } from "../types";

/**
 * The three industry pages under /solutions/<sector>. All three share one
 * shape, so the page renders any of them the same way; their headline,
 * intro and first three applications also feed the Industries overview.
 */

const hints: Record<string, FieldHint> = {
  label: {
    label: "Sector name",
    help: "Short name used in breadcrumbs, the product count and the Industries overview, e.g. “Telecom”.",
  },
  icon: { help: "Shown on this sector's card on the Industries overview." },
  "hero.title": { label: "Heading" },
  "hero.primaryButton": { label: "Main button" },
  "hero.secondaryButton": { label: "Second button" },
  challenge: { label: "Left panel (challenge)" },
  answer: { label: "Right panel (our answer)" },
  applications: { label: "Applications" },
  "applications.items": {
    label: "Applications list",
    type: "lines",
    help: "One per line. The first three also appear on the Industries overview.",
  },
  whoWeServe: { label: "Who we serve panel" },
  catalogue: { label: "Product list" },
  "catalogue.countLabel": { label: "Product count line", help: "{count} is replaced with the number of products." },
  "catalogue.allProductsButton": { label: "All products button" },
  "catalogue.unavailableText": { label: "Message when the catalogue cannot load" },
  "catalogue.unavailableLink": { label: "Link in that message" },
  "catalogue.unavailableAfter": { label: "Text after the link" },
  "cta.secondary": {
    label: "Second button",
    help: "Leave the label empty to show “See all industries” instead.",
  },
};

export const telecomGroup = defineGroup({
  key: "industry:telecommunication",
  label: "Telecom",
  section: "Industries",
  blurb: "The Telecom industry page — hero, challenge and answer, applications, who we serve and the closing call to action.",
  href: "/solutions/telecommunication",
  defaults: {
    seo: {
      title: "Telecom Solutions | Fibre & Copper Network Test Equipment — Telogica",
      description:
        "Telogica equips India's telecom operators with OTDRs, splicers, fault locators and RF test instruments. Trusted by India's leading carriers and global OEMs for over two decades.",
    },
    label: "Telecom",
    icon: "Signal",
    hero: {
      eyebrow: "Industries · Telecom",
      title: "Keeping the Nation's Networks Alive",
      intro:
        "From the first copper pair to today's dense fibre and 5G rollouts, Telogica's instruments have been in the tool kits of India's network engineers for over twenty years.",
      primaryButton: { label: "Request a quote", href: "/contact" },
      secondaryButton: { label: "Browse products", href: "/products" },
    },
    challenge: {
      title: "The Challenge",
      text: "India operates one of the world's largest and fastest-growing telecom networks. Every kilometre of fibre and copper must be installed, certified, monitored and repaired — often in harsh field conditions, on tight timelines, and at a price point imported instruments struggle to meet.",
    },
    answer: {
      title: "Our Answer",
      text: "Telogica designs and manufactures the complete field-testing toolkit: OTDRs and fusion splicers for fibre rollout and repair, fault and route locators for the buried plant, spectrum and site analyzers for the radio network, and BTS and SDH testers for transmission. Because we design and build in India, operators get instruments matched to Indian field conditions, backed by local calibration and repair — at a fraction of imported cost.",
    },
    applications: {
      eyebrow: "Applications",
      title: "Where our equipment works",
      items: [
        "FTTH and backbone fibre rollout — splicing, certification and acceptance testing",
        "Fault location and restoration on copper and fibre routes",
        "Tower site installation and maintenance — antenna, feeder and BTS testing",
        "Spectrum monitoring and interference resolution",
      ],
    },
    whoWeServe: {
      eyebrow: "Who we serve",
      text: "Public and private telecom operators, infrastructure providers, and global OEMs deploying networks in India.",
    },
    catalogue: {
      countLabel: "{count} instruments in Telecom",
      allProductsButton: { label: "All products", href: "/products" },
      unavailableText: "The catalogue is unavailable right now.",
      unavailableLink: { label: "Contact our team", href: "/contact" },
      unavailableAfter: "and we’ll send the full telecom range.",
    },
    cta: {
      title: "Explore telecom products",
      intro: "Tell us your network, and we'll match the instruments to it — or arrange a demo.",
      primary: { label: "Request a demo", href: "/contact" },
      secondary: { label: "", href: "" },
    },
  },
  hints,
});

export const railwayGroup = defineGroup({
  key: "industry:railway",
  label: "Railways",
  section: "Industries",
  blurb: "The Railways industry page — hero, challenge and answer, applications, who we serve and the closing call to action.",
  href: "/solutions/railway",
  defaults: {
    seo: {
      title: "Railway Solutions | Telecom, OFC & Signalling Test Equipment — Telogica",
      description:
        "Telogica supports Indian Railways and RailTel with test and communication solutions for railway OFC networks, telecom and signalling infrastructure. Designed and made in India.",
    },
    label: "Railways",
    icon: "Train",
    hero: {
      eyebrow: "Industries · Railways",
      title: "Technology for the Lifeline of the Nation",
      intro:
        "Behind every safe train movement is a web of optical fibre, telecom circuits and signalling systems. Telogica builds the instruments and solutions that keep that web healthy.",
      primaryButton: { label: "Request a quote", href: "/contact" },
      secondaryButton: { label: "Browse products", href: "/products" },
    },
    challenge: {
      title: "The Challenge",
      text: "Indian Railways runs one of the world's largest rail networks, with tens of thousands of kilometres of optical fibre cable laid along its tracks and an expanding programme of signalling modernisation, station Wi-Fi and train communication systems. This infrastructure must be maintained around the clock, across every terrain in the country — and downtime directly affects safety and punctuality.",
    },
    answer: {
      title: "Our Answer",
      text: "Telogica's field instruments are used to install, certify and maintain railway communication infrastructure: OTDRs and fusion splicers for the trackside OFC backbone, cable fault and route locators for buried signalling and quad cables, and transmission analyzers for railway telecom circuits. Our equipment is engineered for the realities of trackside work — rugged, portable, battery-operated and serviceable within India.",
    },
    applications: {
      eyebrow: "Applications",
      title: "Where our equipment works",
      items: [
        "Trackside OFC installation, splicing and acceptance testing",
        "Fault location and restoration on signalling and telecom cables",
        "Maintenance of railway transmission and communication circuits",
        "Support for signalling modernisation and station connectivity projects",
      ],
    },
    whoWeServe: {
      eyebrow: "Who we serve",
      text: "Indian Railways zones and divisions, RailTel Corporation, railway PSUs, and contractors executing railway telecom and signalling projects.",
    },
    catalogue: {
      countLabel: "{count} instruments in Railways",
      allProductsButton: { label: "All products", href: "/products" },
      unavailableText: "The catalogue is unavailable right now.",
      unavailableLink: { label: "Contact our team", href: "/contact" },
      unavailableAfter: "and we’ll send the full railways range.",
    },
    cta: {
      title: "Discuss your railway project",
      intro:
        "Talk to our engineers about trackside OFC, signalling cable and railway telecom test requirements.",
      primary: { label: "Contact our team", href: "/contact" },
      secondary: { label: "", href: "" },
    },
  },
  hints,
});

export const defenceGroup = defineGroup({
  key: "industry:defence",
  label: "Defence & Aerospace",
  section: "Industries",
  blurb: "The Defence & Aerospace industry page — hero, opportunity and capabilities, applications, who we serve and the closing call to action.",
  href: "/solutions/defence",
  defaults: {
    seo: {
      title: "Defence & Aerospace | RF Power Amplifiers 100 MHz–40 GHz — Telogica",
      description:
        "Defence-grade RF power amplifiers and components for radar, electronic warfare, satellite and military communications. Designed and manufactured in India by Telogica Limited.",
    },
    label: "Defence & Aerospace",
    icon: "Shield",
    hero: {
      eyebrow: "Industries · Defence & Aerospace",
      title: "RF Power for Mission-Critical Platforms",
      intro:
        "From radar to electronic warfare, Telogica delivers indigenously designed RF power amplifiers spanning 100 MHz to 40 GHz — wide bandwidth, high linearity, high reliability.",
      primaryButton: { label: "Request a quote", href: "/contact" },
      secondaryButton: { label: "Browse products", href: "/products" },
    },
    challenge: {
      title: "The Opportunity",
      text: "India's defence modernisation and the Atmanirbhar Bharat initiative demand indigenous sources for critical RF technology that has traditionally been imported. Telogica answers that demand with a growing line of solid-state RF power amplifiers and components, designed and manufactured entirely in India.",
    },
    answer: {
      title: "Capabilities",
      text: "Solid-state RF power amplifiers from 100 MHz to 40 GHz in benchtop and module form factors, with wide instantaneous bandwidth, high linearity and high-reliability designs for continuous mission-critical operation. Custom engineering covers frequency band, output power, cooling, form factor and interface — tailored to platform requirements, with environmental screening and testing aligned to defence standards.",
    },
    applications: {
      eyebrow: "Applications",
      title: "Where our equipment works",
      items: [
        "Radar and sensing systems",
        "Electronic warfare and spectrum operations",
        "Satellite and military communications",
        "Missile and UAV platforms",
        "Test & measurement and EMC systems",
      ],
    },
    whoWeServe: {
      eyebrow: "Who we serve",
      text: "Defence research laboratories, public sector undertakings and system integrators, along with private defence manufacturers.",
    },
    catalogue: {
      countLabel: "{count} instruments in Defence & Aerospace",
      allProductsButton: { label: "All products", href: "/products" },
      unavailableText: "The catalogue is unavailable right now.",
      unavailableLink: { label: "Contact our team", href: "/contact" },
      unavailableAfter: "and we’ll send the full defence & aerospace range.",
    },
    cta: {
      title: "Request the RF capability document",
      intro:
        "Talk to our RF engineering team about frequency bands, power levels and platform integration.",
      primary: { label: "Talk to an RF engineer", href: "/contact" },
      secondary: { label: "Full RF capabilities", href: "/capabilities" },
    },
  },
  hints,
});

export type IndustrySlug = "telecommunication" | "railway" | "defence";

/** Industry groups by URL segment, in the order the overview lists them. */
export const industryGroups: Record<IndustrySlug, typeof telecomGroup> = {
  telecommunication: telecomGroup,
  railway: railwayGroup,
  defence: defenceGroup,
};
