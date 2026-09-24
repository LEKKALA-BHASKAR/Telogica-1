import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Button, SectionHeading, Eyebrow, Divider } from "@/components/ui";
import { CTABand } from "@/components/CTABand";
import { Microscope, Factory, Boxes, Check, ShieldCheck } from "@/components/Icons";
import { BreadcrumbSchema } from "@/components/Seo";
import { getCompany, getContent } from "@/content/server";
import { manufacturingGroup } from "@/content/groups/manufacturing";

export async function generateMetadata(): Promise<Metadata> {
  const c = await getContent(manufacturingGroup);
  return pageMetadata({
    title: c.seo.title,
    description: c.seo.description,
    path: "/manufacturing",
  });
}

export default async function ManufacturingPage() {
  const [c, company] = await Promise.all([getContent(manufacturingGroup), getCompany()]);

  return (
    <>
      <BreadcrumbSchema
        trail={[
          { name: "Home", href: "/" },
          { name: "Manufacturing & R&D", href: "/manufacturing" },
        ]}
      />

      <PageHero
        eyebrow={c.hero.eyebrow}
        title={<Accented title={c.hero.title} accent={c.hero.titleAccent} />}
        intro={c.hero.intro}
      >
        <div className="mt-7 flex flex-wrap gap-3">
          <Button href={c.hero.primary.href} variant="gradient">{c.hero.primary.label}</Button>
          <Button href={c.hero.secondary.href} variant="outline">{c.hero.secondary.label}</Button>
        </div>
      </PageHero>

      {/* Lifecycle strip */}
      <section className="border-b border-line/60 bg-base-900">
        <div className="container-x py-12">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-wider text-fog">
              {c.lifecycle.heading}
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {c.lifecycle.stages.map((stage) => (
                <span
                  key={stage}
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-base-800 px-3.5 py-1.5 text-sm font-medium text-white"
                >
                  <Check className="h-3.5 w-3.5 text-teal" />
                  {stage}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* R&D */}
      <section className="container-x py-16 sm:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <Eyebrow>{c.rnd.eyebrow}</Eyebrow>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-white">
              {c.rnd.title}
            </h2>
            <p className="mt-5 leading-relaxed text-fog">{c.rnd.body}</p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="gradient-ring relative overflow-hidden rounded-2xl bg-base-900 p-8">
              <div className="bg-grid absolute inset-0 opacity-40" />
              <div className="glow-teal absolute -right-10 -top-10 h-56 w-56 opacity-40" />
              <div className="relative">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-gradient text-black">
                  <Microscope className="h-6 w-6" />
                </span>
                <p className="mt-6 text-sm font-semibold uppercase tracking-wider text-teal">
                  {c.rnd.disciplinesHeading}
                </p>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {c.rnd.disciplines.map((d) => (
                    <div
                      key={d}
                      className="rounded-lg border border-line bg-base-800 px-4 py-3 text-sm font-medium text-fog-bright"
                    >
                      {d}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Production & quality */}
      <section className="border-y border-line/60 bg-base-900">
        <div className="container-x py-16 sm:py-20">
          <Reveal>
            <SectionHeading
              eyebrow={c.production.eyebrow}
              title={<Accented title={c.production.title} accent={c.production.titleAccent} />}
              intro={c.production.intro}
            />
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {c.production.points.map((p, i) => (
              <Reveal key={p} delay={(i % 2) * 0.06}>
                <div className="flex h-full items-start gap-3.5 rounded-2xl border border-line bg-base-800 p-6">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-teal/30 bg-teal/10 text-teal">
                    <ShieldCheck className="h-5 w-5" />
                  </span>
                  <p className="text-sm leading-relaxed text-fog-bright">{p}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* EMS */}
      <section className="container-x py-16 sm:py-20">
        <Reveal>
          <div className="grid items-center gap-10 rounded-3xl border border-line bg-base-800 p-8 shadow-card sm:p-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-gradient text-black">
                <Factory className="h-6 w-6" />
              </span>
              <h2 className="mt-5 font-display text-2xl font-bold leading-tight text-white">
                {c.ems.title}
              </h2>
            </div>
            <div>
              <p className="leading-relaxed text-fog">{c.ems.body}</p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Button href={c.ems.button.href} variant="primary">
                  {c.ems.button.label}
                </Button>
                <a
                  href={`mailto:${company.email.sales}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-fog hover:text-white"
                >
                  <Boxes className="h-4 w-4 text-teal" />
                  {company.email.sales}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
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
