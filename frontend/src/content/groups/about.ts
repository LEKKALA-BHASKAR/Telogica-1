import { defineGroup } from "../types";

/**
 * Everything on /about: hero, our story, mission & vision, what sets us
 * apart, quality, the milestones timeline and the closing call to action.
 *
 * Headings with a gradient phrase are split into `title` (plain) and
 * `titleAccent` (the gradient part that follows it).
 */
export const aboutGroup = defineGroup({
  key: "page:about",
  label: "About page",
  section: "Pages",
  blurb:
    "The company story, mission and vision, what sets Telogica apart, quality certifications and the milestones timeline.",
  href: "/about",
  defaults: {
    seo: {
      title: "About Telogica Limited | Electronics Design & Manufacturing, Hyderabad, India",
      description:
        "Learn about Telogica Limited — a BSE-listed, ISO 9001:2015 certified designer and manufacturer of telecom test equipment, railway solutions and defence RF systems, headquartered in Hyderabad.",
    },
    hero: {
      eyebrow: "Who we are",
      title: "Designed and manufactured in India,",
      titleAccent: "for India and the world",
      intro:
        "A BSE-listed, ISO 9001:2015 certified designer and manufacturer of telecom test equipment, railway solutions and defence RF systems — headquartered in Hyderabad.",
    },
    story: {
      eyebrow: "Our story",
      title: "From telecom test benches to defence-grade RF.",
      paragraphs: [
        "Telogica Limited began its journey as Aishwarya Technologies and Telecom Ltd (ATTL), building test and measurement instruments at a time when India's telecom revolution was gathering pace. As the country laid millions of kilometres of copper and optical fibre, our fault locators, OTDRs and splicing machines became everyday tools for the engineers maintaining those networks.",
        "Over the years, the same engineering discipline carried us into new territory. Indian Railways and RailTel adopted our instruments to maintain the optical fibre and communication backbone that runs alongside the nation's tracks. Defence laboratories and public sector undertakings brought us requirements that pushed our RF capabilities further — culminating in today's line of defence-grade RF power amplifiers operating from 100 MHz to 40 GHz.",
        "We became Telogica Limited: a new name reflecting a broader mission, built on the same foundation of designing and manufacturing in India, for India and the world. Telogica is listed on the Bombay Stock Exchange (BSE: 532975) and certified to ISO 9001:2015.",
      ],
      stats: [
        { value: "BSE", label: "Scrip {bse}" },
        { value: "ISO", label: "9001:2015 certified" },
        { value: "3", label: "Sectors served" },
        { value: "40 GHz", label: "Top of our RF range" },
      ],
    },
    missionVision: [
      {
        icon: "Target",
        label: "Mission",
        text: "To design and manufacture reliable, precise and affordable electronic systems that keep critical national infrastructure — communication networks, railways and defence platforms — performing at their best.",
      },
      {
        icon: "Globe",
        label: "Vision",
        text: "To be India's most trusted partner for test & measurement and RF technology, and a recognised name in global markets for indigenously engineered electronics.",
      },
    ],
    apart: {
      eyebrow: "What sets us apart",
      title: "Engineering depth, end to end",
      cards: [
        {
          icon: "Factory",
          title: "Complete in-house cycle",
          text: "R&D, design, prototyping, manufacturing, testing, calibration and after-sales support under one roof in Hyderabad.",
        },
        {
          icon: "Users",
          title: "A multidisciplinary team",
          text: "RF, optical, embedded and production engineers drawn from India's leading telecom operators and institutions.",
        },
        {
          icon: "FileText",
          title: "Procurement fluency",
          text: "Deep familiarity with government and PSU procurement — tenders, inspections, acceptance testing and documentation.",
        },
        {
          icon: "Award",
          title: "Long-standing relationships",
          text: "Sustained partnerships across India's telecom carriers, railway organisations, and defence and space establishments.",
        },
      ],
    },
    quality: {
      eyebrow: "Quality",
      title: "Quality & Certifications",
      body: "Telogica operates an ISO 9001:2015 certified quality management system covering design, manufacture and servicing. Every instrument is calibrated and tested against documented acceptance criteria before dispatch, and our processes support the inspection and audit requirements of defence and railway customers.",
      tags: ["Made in India"],
    },
    milestones: {
      eyebrow: "Milestones",
      title: "Two decades of",
      titleAccent: "engineering in India",
      // `year` is blank for entries awaiting confirmation — the timeline
      // renders the marker without a date rather than a guessed one.
      items: [
        { year: "", title: "Founded as Aishwarya Technologies and Telecom Ltd." },
        { year: "", title: "Listed on the Bombay Stock Exchange." },
        { year: "", title: "Instruments deployed across Indian telecom networks at scale." },
        { year: "", title: "Entered the railway telecom & signalling test segment with Indian Railways / RailTel." },
        { year: "", title: "Launched the defence-grade RF power amplifier line (100 MHz – 40 GHz)." },
        { year: "", title: "Renamed Telogica Limited." },
      ],
    },
    cta: {
      title: "Visit our Hyderabad facility",
      intro:
        "See the full product lifecycle — R&D, manufacturing, testing and calibration — under one roof in Hyderabad.",
      primary: { label: "Get in touch", href: "/contact" },
      secondary: { label: "Manufacturing & R&D", href: "/manufacturing" },
    },
  },
  hints: {
    "story.stats": { label: "Stat tiles" },
    "story.stats.*.label": {
      help: "{bse} is replaced by the scrip code from Company details.",
    },
    missionVision: { label: "Mission & vision" },
    "missionVision.*.label": { label: "Heading" },
    apart: { label: "What sets us apart" },
    "quality.tags": {
      label: "Extra badges",
      help: "Shown after the ISO certification and BSE listing from Company details. One per line.",
    },
    "milestones.items": { label: "Timeline" },
    "milestones.items.*.year": { help: "Leave blank to show the entry without a date." },
    "milestones.items.*.title": { label: "Milestone" },
  },
});
