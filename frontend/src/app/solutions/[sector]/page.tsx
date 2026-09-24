import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { ProductCard } from "@/components/ProductCard";
import { CTABand } from "@/components/CTABand";
import { Button, SectionHeading, Eyebrow } from "@/components/ui";
import { type Category } from "@/lib/products";
import { listProducts } from "@/lib/server-api";
import { pageMetadata } from "@/lib/seo";
import { BreadcrumbSchema, ItemListSchema } from "@/components/Seo";
import { cleanName } from "@/lib/format";
import { Check, Target, Sparkle, Users } from "@/components/Icons";
import { getContent } from "@/content/server";
import { industryGroups, type IndustrySlug } from "@/content/groups/industries";

// Prices and stock come from the API on every request.
export const dynamic = "force-dynamic";

type Sector = IndustrySlug;

const slugToCat: Record<Sector, Category> = {
  telecommunication: "Telecommunication",
  railway: "Railway",
  defence: "Defence",
};

function resolve(slug: string): Sector | null {
  // hasOwnProperty, not `in` — `in` would match inherited keys like "constructor".
  return Object.prototype.hasOwnProperty.call(industryGroups, slug) ? (slug as Sector) : null;
}

export async function generateMetadata({
  params,
}: {
  params: { sector: string };
}): Promise<Metadata> {
  const sector = resolve(params.sector);
  // An unresolved slug 404s in the page body; noindex keeps the soft-404 out
  // of the index in the window before the 404 status is seen.
  if (!sector) return { title: "Industries", robots: { index: false, follow: true } };
  const { seo } = await getContent(industryGroups[sector]);
  return pageMetadata({
    title: seo.title,
    description: seo.description,
    path: `/solutions/${sector}`,
  });
}

export default async function SectorPage({ params }: { params: { sector: string } }) {
  const sector = resolve(params.sector);
  if (!sector) notFound();

  const cat = slugToCat[sector];
  const [copy, result] = await Promise.all([
    getContent(industryGroups[sector]),
    listProducts({ sector: cat, limit: 48, sort: "relevance" }),
  ]);
  const products = result?.items ?? [];

  return (
    <>
      <BreadcrumbSchema
        trail={[
          { name: "Home", href: "/" },
          { name: "Industries", href: "/solutions" },
          { name: copy.label, href: `/solutions/${sector}` },
        ]}
      />
      {products.length > 0 && (
        <ItemListSchema
          name={`${copy.label} instruments`}
          items={products.map((p) => ({
            name: cleanName(p.name),
            href: `/products/${p.slug}`,
          }))}
        />
      )}

      <PageHero eyebrow={copy.hero.eyebrow} title={copy.hero.title} intro={copy.hero.intro}>
        <div className="mt-7 flex flex-wrap gap-3">
          {copy.hero.primaryButton.label && (
            <Button href={copy.hero.primaryButton.href} variant="gradient">
              {copy.hero.primaryButton.label}
            </Button>
          )}
          {copy.hero.secondaryButton.label && (
            <Button href={copy.hero.secondaryButton.href} variant="outline">
              {copy.hero.secondaryButton.label}
            </Button>
          )}
        </div>
      </PageHero>

      {/* Challenge / answer */}
      <section className="container-x py-16 sm:py-20">
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="flex h-full flex-col rounded-2xl border border-line bg-base-800 p-8">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-teal/30 bg-teal/10 text-teal">
                <Target className="h-6 w-6" />
              </span>
              <h2 className="mt-5 font-display text-2xl font-bold text-white">
                {copy.challenge.title}
              </h2>
              <p className="mt-3 leading-relaxed text-fog">{copy.challenge.text}</p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="gradient-ring flex h-full flex-col rounded-2xl bg-base-900 p-8">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-gradient text-black">
                <Sparkle className="h-6 w-6" />
              </span>
              <h2 className="mt-5 font-display text-2xl font-bold text-white">
                {copy.answer.title}
              </h2>
              <p className="mt-3 leading-relaxed text-fog">{copy.answer.text}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Applications + who we serve */}
      <section className="border-y border-line/60 bg-base-900">
        <div className="container-x grid gap-12 py-16 sm:py-20 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <SectionHeading eyebrow={copy.applications.eyebrow} title={copy.applications.title} />
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {copy.applications.items.map((a) => (
                <li
                  key={a}
                  className="flex items-start gap-2.5 rounded-xl border border-line bg-base-800 px-4 py-3.5 text-sm leading-relaxed text-fog-bright"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="h-full rounded-2xl border border-line bg-base-800 p-8">
              <Eyebrow>{copy.whoWeServe.eyebrow}</Eyebrow>
              <span className="mt-5 inline-flex h-11 w-11 items-center justify-center rounded-lg border border-teal/30 bg-teal/10 text-teal">
                <Users className="h-5 w-5" />
              </span>
              <p className="mt-4 leading-relaxed text-fog">{copy.whoWeServe.text}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Catalogue */}
      <section className="container-x py-14 sm:py-20">
        <div className="mb-8 flex items-center justify-between">
          <p className="text-sm font-semibold text-fog">
            {copy.catalogue.countLabel.replace("{count}", String(products.length))}
          </p>
          {copy.catalogue.allProductsButton.label && (
            <Button href={copy.catalogue.allProductsButton.href} variant="ghost">
              {copy.catalogue.allProductsButton.label}
            </Button>
          )}
        </div>
        {products.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((p, i) => (
              <Reveal key={p._id} delay={(i % 4) * 0.05}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        ) : (
          <p className="rounded-2xl border border-dashed border-line px-6 py-16 text-center text-sm text-fog">
            {copy.catalogue.unavailableText}{" "}
            <a href={copy.catalogue.unavailableLink.href} className="font-semibold text-teal">
              {copy.catalogue.unavailableLink.label}
            </a>{" "}
            {copy.catalogue.unavailableAfter}
          </p>
        )}
      </section>

      <CTABand
        title={copy.cta.title}
        intro={copy.cta.intro}
        primary={copy.cta.primary}
        secondary={
          copy.cta.secondary.label
            ? copy.cta.secondary
            : { label: "See all industries", href: "/solutions" }
        }
      />
    </>
  );
}
