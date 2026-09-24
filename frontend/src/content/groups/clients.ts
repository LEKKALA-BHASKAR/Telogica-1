import { defineGroup } from "../types";

/**
 * The Clients page and the logo strip on the home page. Logos are grouped by
 * sector here; the home page strip shows every logo across all groups.
 */
export const clientsGroup = defineGroup({
  key: "clients",
  label: "Clients & logos",
  section: "Pages",
  blurb:
    "Client logos grouped by sector, the Clients page heading and its closing call to action. The home page logo strip shows every client listed here.",
  href: "/clients",
  defaults: {
    seo: {
      title: "Our Clients | Telecom, Railway and Defence Organisations — Telogica",
      description:
        "Telogica instruments are trusted across India's defence and space research bodies, public sector undertakings, railway organisations and telecom carriers.",
    },
    hero: {
      eyebrow: "Our clients",
      title: "Trusted where",
      titleAccent: "reliability is non-negotiable",
      intro:
        "From space and defence research to national carriers and railways, leading organisations rely on Telogica instrumentation.",
    },
    countSuffix: "organisations",
    logoAltSuffix: "— Telogica client",
    categories: [
      {
        title: "Defence, Space & Research",
        clients: [
          { name: "Bhabha atomic research centre", logo: "https://res.cloudinary.com/dysefabih/image/upload/v1781695600/clients/g36drjha6g3xwqclrwlk.jpg" },
          { name: "DEFENSE RESEARCH LAB", logo: "https://res.cloudinary.com/dysefabih/image/upload/v1781695676/clients/tpgv6u8blakqfeaavaye.png" },
          { name: "BHAVINI", logo: "https://res.cloudinary.com/dysefabih/image/upload/v1781695727/clients/jflcjcegi6e08ppetohy.jpg" },
          { name: "9achl", logo: "https://res.cloudinary.com/dysefabih/image/upload/v1781695747/clients/j0gsnzrg3unrjmlkwmdf.png" },
          { name: "Bharat Electronics ltd", logo: "https://res.cloudinary.com/dysefabih/image/upload/v1781695774/clients/eukymwble748t7moatel.jpg" },
          { name: "HAL", logo: "https://res.cloudinary.com/dysefabih/image/upload/v1781695806/clients/uuycy99mrxg3wylpd95r.jpg" },
          { name: "NOPNAVAL-DOCKYARD", logo: "https://res.cloudinary.com/dysefabih/image/upload/v1781695835/clients/hmt1k7ldtturlzjusxjj.jpg" },
          { name: "ISRO", logo: "https://res.cloudinary.com/dysefabih/image/upload/v1781696014/clients/ttpuvltmhwgsy6e1qcoi.jpg" },
          { name: "Ministry defense", logo: "https://res.cloudinary.com/dysefabih/image/upload/v1781696041/clients/m0eoj6sqlijdhvxhyr9r.jpg" },
        ],
      },
      {
        title: "Government & Public Sector",
        clients: [
          { name: "HCL GROUP", logo: "https://res.cloudinary.com/dysefabih/image/upload/v1781695639/clients/wchjflvthbo9mw8rbpbk.jpg" },
          { name: "GAIL INDIA", logo: "https://res.cloudinary.com/dysefabih/image/upload/v1781695660/clients/ajiteaqqrlctdrkghvm2.jpg" },
          { name: "NTPC", logo: "https://res.cloudinary.com/dysefabih/image/upload/v1781695869/clients/ayasrwtjbbeszzdz1tbu.jpg" },
          { name: "RAILTEL", logo: "https://res.cloudinary.com/dysefabih/image/upload/v1781696065/clients/huqhs59stp8zh7cltlic.jpg" },
          { name: "JRP-INDIAN RAILWAY", logo: "https://res.cloudinary.com/dysefabih/image/upload/v1781696100/clients/rclpeyf6wwzk17t2egsf.jpg" },
        ],
      },
      {
        title: "Telecom Carriers & OEMs",
        clients: [
          { name: "tyco electronics", logo: "https://res.cloudinary.com/dysefabih/image/upload/v1781695430/clients/j2owopjylnfflzstlrsn.jpg" },
          { name: "BBC", logo: "https://res.cloudinary.com/dysefabih/image/upload/v1781695493/clients/sxz8ossw9hkx6k7eewap.png" },
          { name: "TATA COMMUNICATIONS", logo: "https://res.cloudinary.com/dysefabih/image/upload/v1781695708/clients/xupyfyi6vymdrglwar2p.jpg" },
          { name: "HUAWEI", logo: "https://res.cloudinary.com/dysefabih/image/upload/v1781696153/clients/sqzgfo9xrcshac38z0nk.jpg" },
          { name: "ZTE", logo: "https://res.cloudinary.com/dysefabih/image/upload/v1781696174/clients/bxrfevmrsxzxtzvy3v2r.jpg" },
          { name: "ALCATEL - LUCENT", logo: "https://res.cloudinary.com/dysefabih/image/upload/v1781696191/clients/fszeu8vxinotoihmzrn1.jpg" },
          { name: "ERICSSON", logo: "https://res.cloudinary.com/dysefabih/image/upload/v1781696215/clients/efracxfjoiij2noymcnz.jpg" },
          { name: "NOKIA SIEMENS", logo: "https://res.cloudinary.com/dysefabih/image/upload/v1781696231/clients/fxiambmpdqku8yp2g1aj.jpg" },
          { name: "TATA TELESERVICES LTD", logo: "https://res.cloudinary.com/dysefabih/image/upload/v1781696251/clients/d6fygrohdlofbvnisgav.png" },
          { name: "AIRTEL", logo: "https://res.cloudinary.com/dysefabih/image/upload/v1781696310/clients/uexgkwziml5lmvoycbay.jpg" },
          { name: "BSNL", logo: "https://res.cloudinary.com/dysefabih/image/upload/v1781696377/clients/ljhvhsqknyp9bvylgi23.jpg" },
          { name: "Vodafoneidea", logo: "https://res.cloudinary.com/dysefabih/image/upload/v1781849681/clients/rbgvxwdcos73bw7bjykb.jpg" },
        ],
      },
    ],
    cta: {
      title: "Join the organisations that trust Telogica",
      intro: "Talk to us about supplying, servicing and calibrating your test & measurement fleet.",
    },
  },
  hints: {
    "hero.titleAccent": { label: "Title (highlighted end)", help: "Shown after the title in the brand gradient." },
    countSuffix: { label: "Count label", help: "Shown above each group after the number of logos, e.g. “9 organisations”." },
    logoAltSuffix: { label: "Logo description ending", help: "Added after the client name in each logo's description on the Clients page." },
    categories: { label: "Client groups" },
    "categories.*.title": { label: "Group name" },
    "categories.*.clients": { label: "Clients" },
    "categories.*.clients.*.name": { label: "Client name", help: "Used as the logo's description; not shown as text." },
    "categories.*.clients.*.logo": { label: "Logo" },
    cta: { label: "Call to action" },
  },
});
