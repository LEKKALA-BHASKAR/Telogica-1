import { defineGroup } from "../types";

/**
 * The investor relations page and the hero of the document library. The share
 * price, ratios and LODR filings are fetched from BSE by a script and are not
 * editable here — only the wording around them. The IR email and phone come
 * from Company details.
 */
export const investorsGroup = defineGroup({
  key: "page:investors",
  label: "Investors page",
  section: "Investors",
  blurb:
    "Headings and wording around the live BSE share price, key financials and LODR filings, the IR contact cards, closing call to action and the document library header.",
  href: "/investors",
  defaults: {
    seo: {
      title: "Investor Relations | Telogica Limited (BSE: 532975)",
      description:
        "Investor information for Telogica Limited (BSE: 532975): annual reports, financial results, shareholding pattern, corporate governance and announcements.",
    },
    hero: {
      eyebrow: "Investor relations",
      title: "Financial transparency &",
      titleAccent: "LODR disclosures",
      intro:
        "Telogica Limited (formerly Aishwarya Technologies and Telecom Ltd) is listed on the Bombay Stock Exchange under scrip code 532975 (ISIN: INE778I01024). We are committed to transparent, timely disclosure and sound corporate governance. This section provides shareholders and prospective investors with statutory filings, financial results and company announcements.",
    },
    shareQuote: {
      exchangeLabel: "BSE:",
      isinLabel: "ISIN",
      groupLabel: "Group",
      statusFallback: "Listed",
      openLabel: "Open",
      highLabel: "High",
      lowLabel: "Low",
      prevCloseLabel: "Prev",
      asOfLabel: "As of",
      sourceLabel: "Source: BSE",
      bseLinkLabel: "View on BSE",
    },
    keyFinancials: {
      eyebrow: "Key financials",
      epsLabel: "EPS",
      peLabel: "P / E",
      pbLabel: "P / B",
      roeLabel: "RoE",
      netProfitMarginLabel: "Net Profit Margin",
      faceValueLabel: "Face Value",
      footnote: "Ratios as reported by BSE. Figures are indicative and may lag the latest filing.",
    },
    disclosures: {
      eyebrow: "LODR disclosures",
      title: "Statutory filings,",
      titleAccent: "live from BSE",
      intro:
        "Regulation 30, 33, 31 and PIT disclosures — financial results, board meetings, AGM/EGM notices, insider-trading and corporate announcements. Each links to the original document on BSE.",
      allTabLabel: "All",
      searchPlaceholder: "Search filings…",
      filingSingular: "filing",
      filingPlural: "filings",
      sourceNote: "sourced from BSE, scrip",
      untitledFiling: "Disclosure",
      emptyMessage: "No filings match your search.",
      showMoreLabel: "Show more",
      remainingLabel: "remaining",
    },
    library: {
      eyebrow: "Document library",
      title: "Statutory filings,",
      titleAccent: "section by section",
      intro:
        "Annual reports, quarterly results, shareholding patterns, governance reports, policies and codes of conduct are maintained in our full investor document library.",
    },
    bseFilings: {
      title: "Filings on BSE",
      body: "Every intimation Telogica has filed under the LODR framework is also available in full on the exchange’s own corporate announcements portal, alongside the documents published above.",
      buttonLabel: "View filings on BSE",
    },
    irContact: {
      title: "Investor relations contact",
      body: "For shareholder services, filings or investor queries, reach our compliance and IR team directly.",
    },
    cta: {
      title: "Have an investor query?",
      intro:
        "Our compliance and IR team is ready to assist with filings, shareholder services and disclosures.",
      primary: { label: "Contact IR team", href: "/contact" },
    },
    documentsHero: {
      eyebrow: "Investor relations",
      title: "Document",
      titleAccent: "library",
      intro:
        "Annual reports, quarterly results, shareholding patterns, governance reports, AGM proceedings, policies and codes — maintained section by section under SEBI LODR.",
    },
  },
  hints: {
    "hero.titleAccent": { label: "Title (highlighted end)", help: "Shown after the title in the brand gradient." },
    shareQuote: {
      label: "Share price card",
      help: "The price, scrip code, ISIN and group are fetched live from BSE; only these labels are editable.",
    },
    "shareQuote.exchangeLabel": { label: "Label before the scrip code" },
    "shareQuote.statusFallback": { label: "Status badge (when BSE gives none)" },
    "shareQuote.prevCloseLabel": { label: "Previous close label" },
    keyFinancials: { label: "Key financials card", help: "The figures are fetched live from BSE." },
    "keyFinancials.eyebrow": { label: "Card heading" },
    disclosures: { label: "LODR filings feed", help: "The filings themselves are fetched live from BSE." },
    "disclosures.titleAccent": { label: "Title (highlighted end)" },
    "disclosures.allTabLabel": { label: "“All” tab label" },
    "disclosures.filingSingular": { label: "Count word (one)", help: "e.g. “1 filing”." },
    "disclosures.filingPlural": { label: "Count word (many)", help: "e.g. “24 filings”." },
    "disclosures.sourceNote": { label: "Source note", help: "Shown after the count, followed by the scrip code." },
    "disclosures.untitledFiling": { label: "Title for a filing with no headline" },
    "disclosures.showMoreLabel": { label: "“Show more” button" },
    "disclosures.remainingLabel": { label: "Word after the remaining count" },
    library: { label: "Document library section" },
    "library.titleAccent": { label: "Title (highlighted end)" },
    bseFilings: { label: "“Filings on BSE” card", help: "The button opens the company’s BSE page." },
    irContact: { label: "IR contact card", help: "The email and phone come from Company details (investor email, second phone number)." },
    documentsHero: { label: "Document library — top of page", help: "Shown on /investors/documents and every section under it." },
    "documentsHero.titleAccent": { label: "Title (highlighted end)" },
  },
});
