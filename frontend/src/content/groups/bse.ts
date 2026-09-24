import bseData from "@/data/bse.json";
import type { BseData } from "@/lib/bse";
import { defineGroup } from "../types";

/**
 * Share price, company fundamentals and the exchange-filings feed shown on the
 * Investors page. "Refresh from BSE" asks the API to pull the latest figures;
 * BSE blocks some servers, so every figure can also be typed in by hand. The
 * filings feed is only replaced by a refresh — it is BSE's record, not ours.
 */
export const bseGroup = defineGroup({
  key: "investors:bse",
  label: "Share price & BSE filings",
  section: "Investors",
  blurb: "Share price, ISIN, ratios and the filings feed on the Investors page — refresh from BSE or edit by hand.",
  href: "/investors",
  defaults: bseData as BseData as unknown as Record<string, unknown> & BseData,
  action: {
    label: "Refresh from BSE",
    endpoint: "/admin/content/bse/refresh",
    help: "Pulls the latest price, fundamentals and filings from bseindia.com. BSE sometimes refuses requests from servers — if it does, update the figures below by hand.",
  },
  hints: {
    scrip: { label: "BSE scrip code", help: "Also used by Refresh. Six digits, e.g. 532975." },
    fetchedAt: { label: "Last updated", help: "Shown under the share price, e.g. 2026-07-15 04:46 UTC." },
    quote: { label: "Share price" },
    "quote.ltp": { label: "Last traded price" },
    "quote.chg": { label: "Change" },
    "quote.pcChg": { label: "Change %" },
    "quote.bseUrl": { label: "Link to the BSE page" },
    company: { label: "Company fundamentals" },
    "company.isin": { label: "ISIN" },
    "company.eps": { label: "EPS" },
    "company.pe": { label: "P/E" },
    "company.pb": { label: "P/B" },
    "company.roe": { label: "ROE %" },
    "company.npm": { label: "Net profit margin %" },
    "company.opm": { label: "Operating profit margin %" },
    announcements: { hidden: true },
  },
});
