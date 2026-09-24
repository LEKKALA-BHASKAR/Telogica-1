import { defineGroup } from "../types";

/**
 * Everything on /manufacturing: hero, the lifecycle strip, R&D, production &
 * quality, the EMS offer and the closing call to action. The EMS contact email
 * comes from Company details.
 */
export const manufacturingGroup = defineGroup({
  key: "page:manufacturing",
  label: "Manufacturing & R&D page",
  section: "Pages",
  blurb:
    "The Hyderabad facility story — product lifecycle, R&D, production and quality, and the electronics manufacturing services offer.",
  href: "/manufacturing",
  defaults: {
    seo: {
      title: "Manufacturing & R&D | Telogica Limited, Hyderabad",
      description:
        "Inside Telogica's Hyderabad facility: in-house R&D, PCB assembly, testing and calibration on ISO 9001:2015 certified lines. Electronics manufacturing services for OEM partners.",
    },
    hero: {
      eyebrow: "Manufacturing & R&D",
      title: "Designed and Built",
      titleAccent: "Under One Roof",
      intro:
        "Telogica's Hyderabad facility houses the complete product lifecycle: research and development, hardware and firmware design, prototyping, production, testing, calibration and repair. This integration is why our instruments reach the field faster, cost less, and are supported for years after sale.",
      primary: { label: "Enquire about EMS", href: "/contact" },
      secondary: { label: "View products", href: "/products" },
    },
    lifecycle: {
      heading: "The complete product lifecycle, in Hyderabad",
      stages: [
        "Research & development",
        "Hardware & firmware design",
        "Prototyping",
        "Production",
        "Testing",
        "Calibration",
        "Repair & field support",
      ],
    },
    rnd: {
      eyebrow: "Research & development",
      title: "R&D driven by field feedback",
      body: "Our engineering team spans RF, optical, analog, digital and embedded design, with experience drawn from India's leading telecom operators and technology institutions. Development is driven by field feedback — the engineers who repair instruments sit beside the engineers who design the next generation.",
      disciplinesHeading: "Engineering disciplines",
      disciplines: ["RF", "Optical", "Analog", "Digital", "Embedded", "Production"],
    },
    production: {
      eyebrow: "Production & quality",
      title: "Built to",
      titleAccent: "documented acceptance criteria",
      intro:
        "Every instrument is tested and calibrated before dispatch, on lines certified to ISO 9001:2015.",
      points: [
        "ISO 9001:2015 certified manufacturing and quality management system",
        "PCB assembly, integration and box build",
        "100% functional testing and calibration against documented acceptance criteria",
        "Inspection and documentation support for defence, railway and PSU procurement",
      ],
    },
    ems: {
      title: "Electronics Manufacturing Services",
      body: "We offer contract manufacturing for IoT and telecom electronics — from build-to-print assembly to full product development partnerships. If you need a reliable Indian manufacturing partner with genuine engineering depth, talk to us.",
      button: { label: "Enquire about EMS partnership", href: "/contact" },
    },
    cta: {
      title: "Build your product on proven lines.",
      intro:
        "From build-to-print assembly to full product development partnerships — talk to a manufacturing partner with genuine engineering depth.",
      primary: { label: "Enquire about EMS partnership", href: "/contact" },
      secondary: { label: "About Telogica", href: "/about" },
    },
  },
  hints: {
    lifecycle: { label: "Lifecycle strip" },
    "lifecycle.stages": { help: "One stage per line." },
    rnd: { label: "R&D" },
    "rnd.disciplines": { help: "One per line, shown as tiles." },
    "production.points": { label: "Quality points" },
    ems: {
      label: "Electronics manufacturing services",
      help: "The sales email beside the button comes from Company details.",
    },
  },
});
