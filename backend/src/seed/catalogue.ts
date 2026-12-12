/**
 * Commerce overlay for the catalogue in src/data/products.json.
 *
 * The static site had no prices — it was quote-only throughout. These are
 * realistic INR placeholders so the storefront is usable from the first seed;
 * edit them here, or from Admin → Products once the app is running.
 *
 * `requiresQuote: true` keeps a line out of the cart entirely (defence RF,
 * bespoke monitoring systems) and routes buyers to the RFQ flow instead.
 */
export interface CommerceOverlay {
  sku: string;
  price: number;
  mrp: number;
  stock: number;
  requiresQuote?: boolean;
  isFeatured?: boolean;
  tags?: string[];
  /** Product family shown as the Category filter on defence lines. */
  subCategory?: string;
  applications?: string[];
  specs?: { key: string; value: string }[];
}

export const commerceOverlay: Record<string, CommerceOverlay> = {
  /* ── Quote-only: defence RF and bespoke systems ───────────────────────── */
  "rf-power-amplifiers": {
    sku: "TLG-RF-AMP-40G",
    price: 0,
    mrp: 0,
    stock: 0,
    requiresQuote: true,
    isFeatured: true,
    tags: ["rf", "amplifier", "defence", "radar", "ew", "satcom"],
  },
  "6a324bde5f4ee08b5af9f0d5": {
    sku: "TLG-ALM-FMS",
    price: 0,
    mrp: 0,
    stock: 0,
    requiresQuote: true,
    tags: ["fiber monitoring", "alm", "network"],
  },

  /* ── Fusion splicers ──────────────────────────────────────────────────── */
  "6a324be05f4ee08b5af9f105": {
    sku: "TLG-FS-60S",
    price: 145000,
    mrp: 172000,
    stock: 14,
    isFeatured: true,
    tags: ["fusion splicer", "ftth", "fiber"],
  },
  "6a324be05f4ee08b5af9f0fc": {
    sku: "TLG-FS-70S",
    price: 185000,
    mrp: 215000,
    stock: 9,
    tags: ["fusion splicer", "fiber"],
  },
  "6a324be05f4ee08b5af9f0ff": {
    sku: "TLG-FS-80S",
    price: 225000,
    mrp: 264000,
    stock: 7,
    tags: ["fusion splicer", "fiber"],
  },
  "6a324be05f4ee08b5af9f102": {
    sku: "TLG-FS-90R",
    price: 495000,
    mrp: 575000,
    stock: 4,
    isFeatured: true,
    tags: ["fusion splicer", "ribbon", "backbone"],
  },

  /* ── OTDRs ────────────────────────────────────────────────────────────── */
  "6a324be05f4ee08b5af9f0f6": {
    sku: "TLG-OTDR-321A",
    price: 165000,
    mrp: 195000,
    stock: 11,
    tags: ["otdr", "fiber", "testing"],
  },
  "6a324be05f4ee08b5af9f0f9": {
    sku: "TLG-OTDR-321J",
    price: 195000,
    mrp: 229000,
    stock: 8,
    isFeatured: true,
    tags: ["otdr", "fiber", "testing"],
  },
  "6a324bdf5f4ee08b5af9f0ea": {
    sku: "TLG-OTDR-ATL1315",
    price: 245000,
    mrp: 289000,
    stock: 6,
    tags: ["otdr", "atl", "fiber"],
  },
  "6a324bdf5f4ee08b5af9f0db": {
    sku: "TLG-OTDR-C6PRO",
    price: 325000,
    mrp: 379000,
    stock: 5,
    isFeatured: true,
    tags: ["otdr", "comet", "multifunction"],
  },
  "6a324bde5f4ee08b5af9f0cc": {
    sku: "TLG-OTDR-COMET1",
    price: 135000,
    mrp: 159000,
    stock: 12,
    tags: ["otdr", "comet", "fiber"],
  },

  /* ── Optical test accessories ─────────────────────────────────────────── */
  "6a324be05f4ee08b5af9f0f3": {
    sku: "TLG-OPT-LLS",
    price: 28500,
    mrp: 34000,
    stock: 40,
    tags: ["laser source", "optical", "testing"],
  },
  "6a324bdf5f4ee08b5af9f0f0": {
    sku: "TLG-OPT-OPM",
    price: 22500,
    mrp: 26500,
    stock: 52,
    isFeatured: true,
    tags: ["power meter", "optical", "testing"],
  },
  "6a324bdf5f4ee08b5af9f0ed": {
    sku: "TLG-OPT-PMVFL",
    price: 26900,
    mrp: 31500,
    stock: 36,
    tags: ["power meter", "vfl", "optical"],
  },
  "6a324bde5f4ee08b5af9f0cf": {
    sku: "TLG-VFL-04T",
    price: 3200,
    mrp: 4200,
    stock: 120,
    tags: ["vfl", "visual fault locator", "fiber"],
  },

  /* ── Cable & pipe location ────────────────────────────────────────────── */
  "6a324bdf5f4ee08b5af9f0e7": {
    sku: "TLG-LOC-AG309",
    price: 125000,
    mrp: 148000,
    stock: 10,
    tags: ["cable locator", "pipe locator", "utility"],
  },
  "6a324bdf5f4ee08b5af9f0e4": {
    sku: "TLG-CFL-FM111",
    price: 155000,
    mrp: 182000,
    stock: 7,
    tags: ["cable fault locator", "utility"],
  },
  "6a324bdf5f4ee08b5af9f0d8": {
    sku: "TLG-LOC-RTK",
    price: 395000,
    mrp: 459000,
    stock: 3,
    tags: ["cable locator", "rtk", "gnss", "survey"],
  },

  /* ── RFID route markers ───────────────────────────────────────────────── */
  "6a324bdf5f4ee08b5af9f0e1": {
    sku: "TLG-RFID-TL9000",
    price: 115000,
    mrp: 136000,
    stock: 9,
    tags: ["rfid", "route marker", "railway"],
  },
  "6a324bdf5f4ee08b5af9f0de": {
    sku: "TLG-RFID-RW",
    price: 4500,
    mrp: 5600,
    stock: 200,
    tags: ["rfid", "marker", "railway"],
  },
  "6a324bde5f4ee08b5af9f0d2": {
    sku: "TLG-MKR-TLD",
    price: 1850,
    mrp: 2400,
    stock: 340,
    tags: ["passive marker", "utility", "railway"],
  },

  /* ── Precision optical instrumentation (defence programmes) ───────────── */
  "6a0c3b71e22c1efb88e593f3": {
    sku: "TLG-OSA-HR",
    price: 0,
    mrp: 0,
    stock: 0,
    requiresQuote: true,
    tags: ["optical spectrum analyzer", "defence", "instrumentation"],
  },
  "6a0c3bfde22c1efb88e59421": {
    sku: "TLG-OCSA-HR",
    price: 0,
    mrp: 0,
    stock: 0,
    requiresQuote: true,
    tags: ["complex spectrum", "defence", "instrumentation"],
  },
  "6a0c3c71e22c1efb88e59455": {
    sku: "TLG-OFDR",
    price: 0,
    mrp: 0,
    stock: 0,
    requiresQuote: true,
    tags: ["ofdr", "reflectometer", "defence"],
  },
  "6a0c3cbae22c1efb88e59483": {
    sku: "TLG-TLS",
    price: 0,
    mrp: 0,
    stock: 0,
    requiresQuote: true,
    tags: ["tunable laser", "defence", "instrumentation"],
  },
  "6a0c400ae22c1efb88e594e7": {
    sku: "TLG-ASE-BB",
    price: 425000,
    mrp: 495000,
    stock: 3,
    tags: ["ase source", "broadband", "instrumentation"],
  },
  "6a0c4063e22c1efb88e59515": {
    sku: "TLG-POL-FC",
    price: 585000,
    mrp: 665000,
    stock: 2,
    tags: ["polarimeter", "fiber-coupled", "instrumentation"],
  },
  "6a0c40b1e22c1efb88e59543": {
    sku: "TLG-OMT-PLAT",
    price: 0,
    mrp: 0,
    stock: 0,
    requiresQuote: true,
    tags: ["multitest platform", "defence", "instrumentation"],
  },
};

/** Applied to any catalogue entry that has no explicit overlay above. */
export const defaultOverlay: Omit<CommerceOverlay, "sku"> = {
  price: 0,
  mrp: 0,
  stock: 0,
  requiresQuote: true,
};

/**
 * Category, applications and specifications for the defence lines, taken from
 * the product descriptions. Keyed by catalogue id. The seed only fills a field
 * that is still empty, so anything edited in Admin → Products is kept.
 */
export const defenceDetails: Record<
  string,
  Pick<CommerceOverlay, "subCategory" | "applications" | "specs">
> = {
  "rf-power-amplifiers": {
    subCategory: "RF Power Amplifiers",
    applications: [
      "Radar systems",
      "Modern tracking radar seekers",
      "Electronic Warfare (EW) systems",
      "RF jammers",
      "Satellite Communication (SATCOM)",
      "Military communication systems",
      "Missile systems",
      "RF test & measurement",
      "Solid-state active phased array systems",
      "Electronic Intelligence (ELINT)",
      "Signal Intelligence (SIGINT)",
      "UAV and aerospace systems",
      "Active missile decoy systems",
    ],
    specs: [
      { key: "Frequency range", value: "100 MHz to 40 GHz" },
      { key: "Form factor", value: "Benchtop and module" },
      { key: "Output power", value: "Available in multiple power levels" },
      { key: "Bandwidth", value: "Wide instantaneous bandwidth" },
      { key: "Linearity", value: "Excellent" },
    ],
  },
  "6a0c40b1e22c1efb88e59543": {
    subCategory: "Optical Instruments",
    applications: ["Measuring and evaluating optical devices"],
    specs: [
      {
        key: "Measurement modules",
        value:
          "Tunable laser sources, polarimeter, optical amplifiers (EDFA), power meters, variable optical attenuators (VOA), optical tunable filters, optical switches",
      },
    ],
  },
  "6a0c4063e22c1efb88e59515": {
    subCategory: "Optical Instruments",
    applications: ["Real-time polarization monitoring in fiber"],
    specs: [
      { key: "Form factor", value: "Stand-alone benchtop, fiber-coupled" },
      { key: "Measures", value: "State of polarization (SOP), degree of polarization (DOP), polarization extinction ratio (PER), power" },
      { key: "Monitoring", value: "Real time" },
    ],
  },
  "6a0c400ae22c1efb88e594e7": {
    subCategory: "Optical Instruments",
    applications: ["Optical component characterization", "Optical sensing"],
    specs: [
      { key: "Output power", value: "Up to +23 dBm, stable" },
      { key: "Spectrum", value: "Broad and flat" },
      { key: "Bands", value: "C+L band, O band or T band" },
    ],
  },
  "6a0c3cbae22c1efb88e59483": {
    subCategory: "Optical Instruments",
    applications: ["Optical test & measurement"],
    specs: [
      { key: "Wavelength range", value: "843 nm to 1630 nm" },
      { key: "Tuning", value: "Mode-hop-free, up to 110 nm depending on model" },
      { key: "Sweep", value: "Continuous sweeping" },
      { key: "Output", value: "High output power, high SMSR, narrow linewidth" },
      { key: "Options", value: "Wavelength etalon" },
      { key: "Control interfaces", value: "GPIB, Ethernet, RS-232 and USB" },
    ],
  },
  "6a0c3c71e22c1efb88e59455": {
    subCategory: "Optical Instruments",
    applications: ["Testing fiber optic and waveguide components"],
    specs: [
      { key: "Technology", value: "Optical Backscatter Reflectometry (OFDR)" },
      { key: "Measurements", value: "Reflection (return loss, phase derivative) and transmission (insertion loss, group delay)" },
      { key: "Spatial resolution", value: "< 8 µm" },
      { key: "Dynamic range", value: "Highest in the market" },
      { key: "Wavelength ranges", value: "Multiple ranges available" },
    ],
  },
  "6a0c3bfde22c1efb88e59421": {
    subCategory: "Optical Instruments",
    applications: ["Optical signal and modulation analysis"],
    specs: [
      { key: "Modulation analyzer bandwidth", value: "3 THz" },
      { key: "T band", value: "1030 – 1075 nm" },
      { key: "O band", value: "1260 – 1360 nm" },
      { key: "E band", value: "1345 – 1450 nm" },
      { key: "S band", value: "1445 – 1520 nm" },
      { key: "C+L band", value: "1525 – 1630 nm" },
    ],
  },
  "6a0c3b71e22c1efb88e593f3": {
    subCategory: "Optical Instruments",
    applications: ["High-resolution optical spectrum analysis"],
    specs: [
      { key: "Resolution", value: "Up to 5 MHz (0.04 pm @ 1550 nm)" },
      { key: "Absolute accuracy", value: "±2 pm" },
      { key: "Close-in dynamic range", value: "> 60 dB @ ±0.3 pm from the peak" },
      { key: "Spurious-free dynamic range", value: "55 dB (typical)" },
      { key: "Power levels", value: "−79 dBm to +10 dBm" },
    ],
  },
};
