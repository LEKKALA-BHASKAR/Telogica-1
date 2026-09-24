import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading, Button, Divider } from "@/components/ui";
import { CTABand } from "@/components/CTABand";
import {
  CapabilitySnapshot, MissionAreas, AmplifierHighlight, WhyDefense,
} from "@/components/DefenseSections";
import { IconByName } from "@/components/IconByName";
import { Check } from "@/components/Icons";
import { BreadcrumbSchema } from "@/components/Seo";
import { getContent } from "@/content/server";
import { capabilitiesGroup } from "@/content/groups/capabilities";

export async function generateMetadata(): Promise<Metadata> {
  const c = await getContent(capabilitiesGroup);
  return pageMetadata({
    title: c.seo.title,
    description: c.seo.description,
    path: "/capabilities",
  });
}

export default async function CapabilitiesPage() {
  const c = await getContent(capabilitiesGroup);

  return (
    <>
      <BreadcrumbSchema
        trail={[
          { name: "Home", href: "/" },
          { name: "RF Capabilities", href: "/capabilities" },
        ]}
      />

      <PageHero
        eyebrow={c.hero.eyebrow}
        title={<Accented title={c.hero.title} accent={c.hero.titleAccent} />}
        intro={c.hero.intro}
      >
        <div className="mt-7 flex flex-wrap gap-3">
          <Button href={c.hero.primary.href} variant="primary">{c.hero.primary.label}</Button>
          <Button href={c.hero.secondary.href} variant="outline">{c.hero.secondary.label}</Button>
        </div>
      </PageHero>

      <CapabilitySnapshot stats={c.stats} />

      {/* Two tiers */}
      <section className="container-x py-16 sm:py-20">
        <Reveal>
          <SectionHeading
            eyebrow={c.tiers.eyebrow}
            title={c.tiers.title}
            intro={c.tiers.intro}
          />
        </Reveal>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {c.tiers.items.map((t, i) => (
            <Reveal key={t.title} delay={i * 0.08}>
              <div className="flex h-full flex-col rounded-2xl border border-line bg-base-800 p-8">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-gradient text-black">
                    <IconByName name={t.icon} className="h-6 w-6" />
                  </span>
                  <span className="rounded-full border border-teal/30 bg-teal/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-teal">
                    {t.tag}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-white">{t.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-fog">{t.text}</p>
                <ul className="mt-5 grid gap-2.5 border-t border-line/60 pt-5 sm:grid-cols-2">
                  {t.points.map((p) => (
                    <li key={p} className="flex items-center gap-2 text-sm text-fog-bright">
                      <Check className="h-4 w-4 shrink-0 text-teal" />{p}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Domains */}
      <section className="border-y border-line/60 bg-base-900">
        <div className="container-x py-16 sm:py-24">
          <Reveal>
            <SectionHeading
              eyebrow={c.domains.eyebrow}
              title={<Accented title={c.domains.title} accent={c.domains.titleAccent} />}
              intro={c.domains.intro}
            />
          </Reveal>
          <div className="mt-12">
            <MissionAreas areas={c.domains.areas} />
          </div>
        </div>
      </section>

      {/* Flagship amplifier */}
      <AmplifierHighlight amplifier={c.amplifier} />

      {/* Capability snapshot table */}
      <section className="border-t border-line/60 bg-base-900">
        <div className="container-x py-16 sm:py-24">
          <Reveal>
            <SectionHeading eyebrow={c.snapshot.eyebrow} title={c.snapshot.title} />
          </Reveal>
          <Reveal>
            <div className="mt-10 overflow-hidden rounded-2xl border border-line">
              {c.snapshot.rows.map((row, i) => (
                <div
                  key={row.attribute}
                  className={`grid grid-cols-1 gap-1 px-6 py-5 sm:grid-cols-[240px_1fr] sm:gap-6 ${
                    i % 2 ? "bg-base-800/50" : "bg-base-800"
                  }`}
                >
                  <div className="text-sm font-semibold uppercase tracking-wider text-teal">{row.attribute}</div>
                  <div className="text-sm text-fog-bright">{row.detail}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Why */}
      <section className="container-x py-16 sm:py-24">
        <Reveal>
          <SectionHeading eyebrow={c.why.eyebrow} title={c.why.title} />
        </Reveal>
        <div className="mt-12">
          <WhyDefense pillars={c.why.pillars} />
        </div>
      </section>

      <Divider />

      <CTABand
        title={c.cta.title}
        intro={c.cta.intro}
        primary={c.cta.primary}
        secondary={c.cta.secondary}
      />
    </>
  );
}

/** A heading whose trailing phrase is set in the brand gradient. */
function Accented({ title, accent }: { title: string; accent: string }) {
  return (
    <>
      {title}
      {accent && (
        <>
          {" "}
          <span className="text-gradient">{accent}</span>
        </>
      )}
    </>
  );
}
