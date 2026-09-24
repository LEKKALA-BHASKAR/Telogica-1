import { ApiError } from "./ApiError";

/**
 * Pulls Telogica's public quote, fundamentals and corporate announcements from
 * BSE's open JSON endpoints (the same ones bseindia.com calls). Port of the
 * old `fetch_bse.py` script, so the admin panel can refresh the Investors
 * page without a developer.
 *
 * BSE sits behind Akamai and refuses some server IPs outright. That surfaces
 * as a clear error the panel shows, and the admin can type the figures in.
 */
const BASE = "https://api.bseindia.com/BseIndiaAPI/api";
const ATTACH = "https://www.bseindia.com/xml-data/corpfiling/AttachLive/";
const HEADERS = {
  "User-Agent":
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36",
  Referer: "https://www.bseindia.com/",
  Origin: "https://www.bseindia.com",
  Accept: "application/json, text/plain, */*",
};

type Json = Record<string, unknown>;

async function get(url: string): Promise<Json> {
  let res: Response;
  try {
    res = await fetch(url, { headers: HEADERS, signal: AbortSignal.timeout(30_000) });
  } catch {
    throw new ApiError(502, "Could not reach BSE. Try again later, or update the figures by hand.");
  }
  const text = await res.text();
  try {
    return JSON.parse(text) as Json;
  } catch {
    throw new ApiError(
      502,
      "BSE refused the request (it blocks automated access from some servers). Update the figures by hand below."
    );
  }
}

const str = (v: unknown) => (v === undefined || v === null ? null : String(v));
const clean = (v: unknown) =>
  String(v ?? "").replace(/''/g, "'").replace(/[\r\n]+/g, " ").trim();

export async function fetchBse(scrip: string) {
  const header = await get(`${BASE}/getScripHeaderData/w?Debtflag=&scripcode=${scrip}&seriesid=`);
  const curr = (header.CurrRate ?? {}) as Json;
  const head = (header.Header ?? {}) as Json;
  const name = (header.Cmpname ?? {}) as Json;

  const fundamentals = await get(`${BASE}/ComHeadernew/w?quotetype=EQ&scripcode=${scrip}&seriesid=`);

  const announcements: Json[] = [];
  const seen = new Set<unknown>();
  for (let page = 1; page <= 6; page++) {
    const q = new URLSearchParams({
      pageno: String(page),
      strCat: "-1",
      strPrevDate: "20200101",
      strScrip: scrip,
      strSearch: "P",
      strToDate: "20301231",
      strType: "C",
      subcategory: "-1",
    });
    let table: Json[] | undefined;
    try {
      table = (await get(`${BASE}/AnnSubCategoryGetData/w?${q}`)).Table as Json[] | undefined;
    } catch {
      break; // keep what earlier pages returned
    }
    if (!table?.length) break;
    for (const r of table) {
      if (seen.has(r.NEWSID)) continue;
      seen.add(r.NEWSID);
      const att = clean(r.ATTACHMENTNAME);
      announcements.push({
        date: String(r.NEWS_DT ?? "").slice(0, 10),
        category: clean(r.CATEGORYNAME) || "Other",
        subcategory: clean(r.SUBCATNAME),
        headline: clean(r.HEADLINE) || clean(r.NEWSSUB),
        pdf: att ? ATTACH + att : "",
        sizeKb: Math.round(Number(r.Fld_Attachsize ?? 0) / 1024) || null,
      });
    }
  }
  announcements.sort((a, b) => String(b.date).localeCompare(String(a.date)));

  const now = new Date();
  return {
    scrip,
    fetchedAt: `${now.toISOString().slice(0, 16).replace("T", " ")} UTC`,
    quote: {
      name: clean(name.FullN) || "Telogica Ltd",
      scrip,
      category: clean(name.Category),
      bseUrl: `https://www.bseindia.com${
        str(name.SEOUrlEQ) ?? `/stock-share-price/telogica-ltd/telogica/${scrip}/`
      }`,
      ltp: str(curr.LTP),
      chg: str(curr.Chg),
      pcChg: str(curr.PcChg),
      prevClose: str(head.PrevClose),
      open: str(head.Open),
      high: str(head.High),
      low: str(head.Low),
    },
    company: {
      isin: str(fundamentals.ISIN),
      faceValue: str(fundamentals.FaceVal),
      industry: clean(fundamentals.Industry) || null,
      sector: str(fundamentals.Sector),
      group: str(fundamentals.Group),
      eps: str(fundamentals.EPS),
      pe: str(fundamentals.PE),
      pb: str(fundamentals.PB),
      roe: str(fundamentals.ROE),
      npm: str(fundamentals.NPM),
      opm: str(fundamentals.OPM),
    },
    // Only replace the feed when BSE actually returned one.
    ...(announcements.length ? { announcements } : {}),
  };
}
