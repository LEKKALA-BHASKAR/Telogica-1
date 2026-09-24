import { defineGroup } from "../types";

/**
 * Everything on /capabilities, the defence RF deep-dive: hero, capability
 * stats, the two supply tiers, mission areas, the flagship amplifier, the
 * at-a-glance table and the why-Telogica pillars. Telogica is framed as a
 * supplier of RF power amplifiers (100 MHz–40 GHz) and the components that go
 * INTO defence systems — not a builder of complete weapons systems.
 */
export const capabilitiesGroup = defineGroup({
  key: "page:capabilities",
  label: "RF capabilities page",
  section: "Pages",
  blurb:
    "The defence RF deep-dive — frequency coverage, supply tiers, mission areas, the flagship amplifier line and the capability table.",
  href: "/capabilities",
  defaults: {
    seo: {
      title: "RF Capabilities | Power Amplifiers 100 MHz–40 GHz — Telogica",
      description:
        "Telogica's defence-grade RF capabilities — RF power amplifiers 100 MHz–40 GHz and components for radar, electronic warfare, SATCOM, military communications, and missile and UAV platforms.",
    },
    hero: {
      eyebrow: "Capabilities",
      title: "Defence RF systems and the",
      titleAccent: "components that power them",
      intro:
        "Telogica supplies defence-grade RF equipment and the components inside it — across radar, electronic warfare, secure communications, and the platforms that carry them.",
      primary: { label: "Discuss your programme", href: "/contact" },
      secondary: { label: "Defence & Aerospace", href: "/solutions/defence" },
    },
    stats: [
      { value: "100 MHz–40 GHz", label: "Frequency coverage" },
      { value: "Benchtop · Module", label: "Form factors" },
      { value: "Multi-level", label: "Output power" },
      { value: "Wide-band · Linear", label: "High-reliability RF" },
    ],
    tiers: {
      eyebrow: "What we supply",
      title: "Two tiers, one partner",
      intro:
        "Programs can source the amplifier or the parts inside it from the same house — one point of accountability across the RF chain.",
      items: [
        {
          icon: "Boxes",
          tag: "Tier 1",
          title: "RF Power Amplifiers",
          text: "Benchtop and module amplifiers spanning 100 MHz to 40 GHz in multiple output-power levels — the flagship of our defence RF line.",
          points: ["100 MHz – 40 GHz", "Benchtop & module", "Multiple power levels", "Wide bandwidth & linearity"],
        },
        {
          icon: "Layers",
          tag: "Tier 2",
          title: "RF Components & Subsystems",
          text: "The RF building blocks that populate defence systems — selected and engineered for bandwidth, linearity and reliability in the applications we serve.",
          points: ["Components into primes' systems", "Characterized & proven", "Single accountable partner", "Lifecycle support"],
        },
      ],
    },
    domains: {
      eyebrow: "Domains we serve",
      title: "Thirteen applications,",
      titleAccent: "four mission areas",
      intro: "Where wideband, linear, reliable RF directly drives mission outcomes.",
      // The 13 applications grouped into four mission areas so buyers self-identify.
      areas: [
        {
          icon: "Radar",
          title: "Radar & Sensing",
          text: "Wideband, linear, reliable RF that directly drives detection range and tracking accuracy.",
          apps: [
            "Radar Systems",
            "Modern Tracking Radar Seekers",
            "Solid-State Active Phased Array Systems with Electronic Beam Steering",
          ],
        },
        {
          icon: "Bolt",
          title: "Electronic Warfare & Spectrum Dominance",
          text: "Power and fidelity across broad, contested bandwidths for offensive and defensive spectrum operations.",
          apps: [
            "Electronic Warfare (EW) Systems",
            "RF Jammers",
            "Active Missile Decoy Systems",
            "Electronic Intelligence (ELINT)",
            "Signal Intelligence (SIGINT)",
          ],
        },
        {
          icon: "Satellite",
          title: "Secure Communications & Connectivity",
          text: "Linearity and reliability that protect link integrity across the full operational envelope.",
          apps: ["Satellite Communication (SATCOM)", "Military Communication Systems"],
        },
        {
          icon: "Rocket",
          title: "Platforms, Weapons & Test",
          text: "RF for the platforms our amplifiers help enable — and the benches that qualify every subsystem.",
          apps: ["Missile Systems", "UAV & Aerospace Systems", "RF Test & Measurement"],
        },
      ],
    },
    amplifier: {
      eyebrow: "Flagship line",
      title: "RF Power Amplifiers,",
      titleAccent: "100 MHz to 40 GHz",
      summary:
        "A comprehensive range of benchtop and module RF power amplifiers spanning 100 MHz to 40 GHz, in output-power levels to meet diverse defence, aerospace, communication, electronic-warfare and RF-test requirements.",
      performance: [
        "Wide instantaneous bandwidth",
        "Excellent linearity",
        "High output power, multiple levels",
        "High reliability for mission-critical use",
        "Benchtop and module form factors",
        "100 MHz to 40 GHz coverage",
      ],
      primary: { label: "Request a Quote", href: "/contact" },
      secondary: { label: "Full capabilities", href: "/capabilities" },
      panelTag: "RF / µW",
      panelStats: [
        { value: "40", unit: "GHz", label: "max frequency" },
        { value: "2", unit: "", label: "form factors" },
        { value: "13", unit: "", label: "applications" },
      ],
    },
    snapshot: {
      eyebrow: "Capability snapshot",
      title: "At a glance",
      rows: [
        { attribute: "Offering", detail: "RF power amplifiers · RF components & subsystems" },
        { attribute: "Frequency range", detail: "100 MHz – 40 GHz" },
        { attribute: "Form factors", detail: "Benchtop · Module" },
        { attribute: "Output power", detail: "Multiple levels to suit the application" },
        { attribute: "Performance", detail: "Wide bandwidth · High linearity · High reliability" },
        { attribute: "Domains", detail: "Radar · EW · SATCOM · Military Comms · Missile / UAV · RF Test" },
      ],
    },
    why: {
      eyebrow: "Why Telogica",
      title: "Measured rigor, mission fit",
      pillars: [
        {
          icon: "Layers",
          title: "Component to subsystem",
          text: "One partner across the RF chain — the amplifiers and the components that populate them, from a single accountable source.",
        },
        {
          icon: "Wave",
          title: "100 MHz – 40 GHz coverage",
          text: "Broad spectrum coverage in benchtop and module form factors means fewer suppliers to qualify.",
        },
        {
          icon: "Microscope",
          title: "Measured, not asserted",
          text: "A test-and-measurement foundation means performance is characterized and proven, not merely claimed.",
        },
        {
          icon: "Shield",
          title: "Built for the environment",
          text: "Wide bandwidth, high linearity and high reliability engineered for demanding defence and aerospace conditions.",
        },
      ],
    },
    cta: {
      title: "Whatever your program needs across the spectrum.",
      intro:
        "The system or the components inside it — Telogica delivers the RF behind it. Request a capabilities brief or talk to an engineer.",
      primary: { label: "Request Capabilities Brief", href: "/contact" },
      secondary: { label: "Talk to an Engineer", href: "/contact" },
    },
  },
  hints: {
    stats: { label: "Capability stats", help: "The strip of four figures under the top of the page." },
    tiers: { label: "Supply tiers" },
    "tiers.items": { label: "Tiers" },
    "tiers.items.*.tag": { label: "Badge" },
    "tiers.items.*.points": { help: "One per line." },
    domains: { label: "Mission areas" },
    "domains.areas.*.apps": { label: "Applications", help: "One per line." },
    amplifier: { label: "Flagship amplifier" },
    "amplifier.summary": { label: "Introduction" },
    "amplifier.performance": { label: "Performance points", help: "One per line." },
    "amplifier.panelTag": { label: "Panel label", help: "Small label in the corner of the spectrum panel." },
    "amplifier.panelStats": { label: "Panel figures" },
    "amplifier.panelStats.*.unit": { help: "Optional, shown small after the value." },
    snapshot: { label: "At-a-glance table" },
    "snapshot.rows.*.attribute": { label: "Row heading" },
    why: { label: "Why Telogica" },
  },
});
