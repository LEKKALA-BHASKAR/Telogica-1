import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading, Button } from "@/components/ui";
import { CTABand } from "@/components/CTABand";
import { InvestorDisclosures } from "@/components/InvestorDisclosures";
import { DocumentSectionGrid } from "@/components/investors/DocumentSectionGrid";
import { getBse, getCompany, getContent } from "@/content/server";
import { investorsGroup } from "@/content/groups/investors";
import { Mail, Phone, ArrowUpRight } from "@/components/Icons";
import { BreadcrumbSchema } from "@/components/Seo";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getContent(investorsGroup);
  return pageMetadata({
    title: seo.title,
    description: seo.description,
    path: "/investors",
  });
}

const metric = (label: string, value: string | null, suffix = "") =>
  ({ label, value: value && value !== "0.00" ? value + suffix : "—" });

export default async function InvestorsPage() {
  const [c, site, bse] = await Promise.all([getContent(investorsGroup), getCompany(), getBse()]);
  const { quote, company, fetchedAt } = bse;
  const up = parseFloat(quote.pcChg || "0") >= 0;
  const q = c.shareQuote;
  const k = c.keyFinancials;
  const irPhone = site.phones[1] ?? site.phones[0] ?? "";

  const keyMetrics = [
    metric(k.epsLabel, company.eps),
    metric(k.peLabel, company.pe),
    metric(k.pbLabel, company.pb),
    metric(k.roeLabel, company.roe, "%"),
    metric(k.netProfitMarginLabel, company.npm, "%"),
    metric(k.faceValueLabel, company.faceValue ? `₹${company.faceValue}` : null),
  ];

  return (
    <>
      <BreadcrumbSchema
        trail={[
          { name: "Home", href: "/" },
          { name: "Investor Relations", href: "/investors" },
        ]}
      />

      <PageHero
        eyebrow={c.hero.eyebrow}
        title={<>{c.hero.title} <span className="text-gradient">{c.hero.titleAccent}</span></>}
        intro={c.hero.intro}
      />

      {/* Live market snapshot + key metrics */}
      <section className="container-x py-14">
        <div className="grid gap-6 lg:grid-cols-[1fr_1.15fr]">
          {/* Quote card */}
          <Reveal>
            <div className="gradient-ring relative h-full overflow-hidden rounded-2xl bg-base-900 p-7">
              <div className="bg-dots absolute inset-0 opacity-30" />
              <div className="relative">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-display text-xl font-bold text-white">{quote.name}</p>
                    <p className="mt-1 text-sm text-fog">
                      {q.exchangeLabel} {quote.scrip} · {q.isinLabel} {company.isin} · {q.groupLabel} {company.group}
                    </p>
                  </div>
                  <span className="rounded-full border border-teal/30 bg-teal/10 px-3 py-1 text-xs font-semibold text-teal">
                    {quote.category || q.statusFallback}
                  </span>
                </div>

                <div className="mt-6 flex items-end gap-3">
                  <span className="font-display text-4xl font-bold text-white">₹{quote.ltp}</span>
                  <span className={`pb-1 text-sm font-semibold ${up ? "text-grass" : "text-red-400"}`}>
                    {up ? "▲" : "▼"} {quote.chg} ({quote.pcChg}%)
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-4">
                  {[
                    [q.openLabel, quote.open],
                    [q.highLabel, quote.high],
                    [q.lowLabel, quote.low],
                    [q.prevCloseLabel, quote.prevClose],
                  ].map(([l, v]) => (
                    <div key={l} className="bg-base-800 px-3 py-3 text-center">
                      <p className="text-[11px] uppercase tracking-wider text-fog-dim">{l}</p>
                      <p className="mt-0.5 text-sm font-semibold text-white">₹{v}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-xs text-fog-dim">
                  <span>{q.asOfLabel} {fetchedAt} · {q.sourceLabel}</span>
                  <a href={quote.bseUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-teal hover:text-teal-400">
                    {q.bseLinkLabel} <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Key metrics */}
          <Reveal delay={0.08}>
            <div className="h-full rounded-2xl border border-line bg-base-800 p-7">
              <p className="text-sm font-semibold uppercase tracking-wider text-teal">{k.eyebrow}</p>
              <p className="mt-1 text-sm text-fog">{company.industry}</p>
              <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
                {keyMetrics.map((m) => (
                  <div key={m.label} className="rounded-xl border border-line bg-base-900 px-4 py-4">
                    <p className="font-display text-2xl font-bold text-white">{m.value}</p>
                    <p className="mt-1 text-xs font-medium text-fog">{m.label}</p>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-xs text-fog-dim">{k.footnote}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* LODR disclosures feed */}
      <section className="border-y border-line/60 bg-base-900">
        <div className="container-x py-16 sm:py-20">
          <Reveal>
            <SectionHeading
              eyebrow={c.disclosures.eyebrow}
              title={<>{c.disclosures.title} <span className="text-gradient">{c.disclosures.titleAccent}</span></>}
              intro={c.disclosures.intro}
            />
          </Reveal>
          <div className="mt-10">
            <InvestorDisclosures copy={c.disclosures} bse={bse} />
          </div>
        </div>
      </section>

      {/* Document libraries required under SEBI LODR */}
      <section className="container-x py-16 sm:py-20">
        <Reveal>
          <SectionHeading
            eyebrow={c.library.eyebrow}
            title={<>{c.library.title} <span className="text-gradient">{c.library.titleAccent}</span></>}
            intro={c.library.intro}
          />
        </Reveal>
        <div className="mt-10">
          <DocumentSectionGrid />
        </div>
      </section>

      {/* IR contact */}
      <section className="container-x pb-16 sm:pb-20">
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="flex h-full flex-col rounded-2xl border border-line bg-base-800 p-8">
              <h3 className="font-display text-xl font-bold text-white">{c.bseFilings.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-fog">{c.bseFilings.body}</p>
              <div className="mt-6">
                <Button href={quote.bseUrl} variant="outline">{c.bseFilings.buttonLabel}</Button>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="flex h-full flex-col rounded-2xl border border-line bg-base-800 p-8">
              <h3 className="font-display text-xl font-bold text-white">{c.irContact.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-fog">{c.irContact.body}</p>
              <div className="mt-6 space-y-3">
                <a href={`mailto:${site.email.investors}`} className="flex items-center gap-3 rounded-xl border border-line bg-base-900 px-4 py-3 text-sm text-fog-bright hover:border-teal/50 hover:text-white">
                  <Mail className="h-4 w-4 text-teal" /> {site.email.investors}
                </a>
                <a href={`tel:${irPhone.replace(/[^\d+]/g, "")}`} className="flex items-center gap-3 rounded-xl border border-line bg-base-900 px-4 py-3 text-sm text-fog-bright hover:border-teal/50 hover:text-white">
                  <Phone className="h-4 w-4 text-teal" /> {irPhone}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CTABand
        title={c.cta.title}
        intro={c.cta.intro}
        primary={c.cta.primary}
      />
    </>
  );
}
