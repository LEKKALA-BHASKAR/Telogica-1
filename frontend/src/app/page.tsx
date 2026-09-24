import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { Reveal } from "@/components/Reveal";
import { Button, SectionHeading } from "@/components/ui";
import { CTABand } from "@/components/CTABand";
import { ClientMarquee } from "@/components/ClientMarquee";
import { WhatWeDo, WhyTelogica, FeaturedProducts } from "@/components/HomeSections";
import { pageMetadata } from "@/lib/seo";
import { getCompany, getContent } from "@/content/server";
import { homeGroup } from "@/content/groups/home";

export async function generateMetadata(): Promise<Metadata> {
  const c = await getContent(homeGroup);
  return pageMetadata({ title: c.seo.title, description: c.seo.description, path: "" });
}

/** Heading with an optional gradient tail, as the section titles are edited. */
function accented(title: string, accent: string) {
  return accent ? <>{title} <span className="text-gradient">{accent}</span></> : <>{title}</>;
}

export default async function HomePage() {
  const [c, company] = await Promise.all([getContent(homeGroup), getCompany()]);
  const { whoWeAre, whatWeDo, whyTelogica, featuredProducts, clients, cta } = c;
  return (
    <>
      <Hero />

      {/* Who We Are */}
      <section className="container-x py-16 sm:py-24">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <span className="eyebrow justify-center">{whoWeAre.eyebrow}</span>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
              {whoWeAre.title}
            </h2>
            {whoWeAre.body.map((p) => (
              <p key={p.slice(0, 40)} className="mt-5 text-lg leading-relaxed text-fog">
                {p}
              </p>
            ))}
          </div>
        </Reveal>
      </section>

      {/* What We Do — three sectors */}
      <section className="border-y border-line/60 bg-base-900">
        <div className="container-x py-16 sm:py-24">
          <Reveal>
            <SectionHeading
              eyebrow={whatWeDo.eyebrow}
              title={accented(whatWeDo.title, whatWeDo.titleAccent)}
              intro={whatWeDo.intro}
            />
          </Reveal>
          <div className="mt-12">
            <WhatWeDo cards={whatWeDo.cards} linkPrefix={whatWeDo.linkPrefix} />
          </div>
        </div>
      </section>

      {/* Why Telogica */}
      <section className="container-x py-16 sm:py-24">
        <Reveal>
          <SectionHeading
            eyebrow={whyTelogica.eyebrow}
            title={accented(whyTelogica.title, whyTelogica.titleAccent)}
            intro={whyTelogica.intro}
          />
        </Reveal>
        <div className="mt-12">
          <WhyTelogica pillars={whyTelogica.pillars} />
        </div>
      </section>

      {/* Featured products */}
      <section className="border-y border-line/60 bg-base-900">
        <div className="container-x py-16 sm:py-24">
          <Reveal>
            <SectionHeading
              eyebrow={featuredProducts.eyebrow}
              title={accented(featuredProducts.title, featuredProducts.titleAccent)}
              intro={featuredProducts.intro}
            />
          </Reveal>
          <div className="mt-12">
            <FeaturedProducts items={featuredProducts.items} />
          </div>
          <div className="mt-10 text-center">
            <Button href={featuredProducts.button.href} variant="outline">
              {featuredProducts.button.label}
            </Button>
          </div>
        </div>
      </section>

      {/* Clients */}
      <section className="border-b border-line/60 bg-black py-16">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow={clients.eyebrow}
              title={accented(clients.title, clients.titleAccent)}
              intro={clients.intro}
            />
          </Reveal>
        </div>
        <div className="mt-12">
          <ClientMarquee />
        </div>
        <div className="container-x mt-10 text-center">
          <Button href={clients.button.href} variant="ghost">{clients.button.label}</Button>
        </div>
      </section>

      <CTABand
        title={cta.title}
        intro={cta.intro}
        primary={cta.primary}
        secondary={{ label: company.email.sales, href: `mailto:${company.email.sales}` }}
      />
    </>
  );
}
