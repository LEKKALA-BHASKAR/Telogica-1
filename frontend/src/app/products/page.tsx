import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { ProductCatalog } from "@/components/ProductCatalog";
import { CTABand } from "@/components/CTABand";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/ui";
import { BreadcrumbSchema, ItemListSchema } from "@/components/Seo";
import { Check, ArrowRight } from "@/components/Icons";
import { IconByName } from "@/components/IconByName";
import { getContent } from "@/content/server";
import { productsPageGroup } from "@/content/groups/products-page";

export async function generateMetadata(): Promise<Metadata> {
  const c = await getContent(productsPageGroup);
  return pageMetadata({
    title: c.seo.title,
    description: c.seo.description,
    path: "/products",
  });
}

export default async function ProductsPage() {
  const c = await getContent(productsPageGroup);
  return (
    <>
      <BreadcrumbSchema
        trail={[
          { name: "Home", href: "/" },
          { name: "Products", href: "/products" },
        ]}
      />
      <ItemListSchema
        name="Telogica product categories"
        items={c.categories.map((c) => ({ name: c.title, href: c.href }))}
      />

      <PageHero
        eyebrow={c.hero.eyebrow}
        title={
          <>
            {c.hero.title}
            {c.hero.titleAccent && (
              <>
                {" "}
                <span className="text-gradient">{c.hero.titleAccent}</span>
              </>
            )}
          </>
        }
        intro={c.hero.intro}
      />

      {/* Six categories */}
      <section className="border-b border-line/60 bg-base-900">
        <div className="container-x py-16 sm:py-20">
          <Reveal>
            <SectionHeading
              eyebrow={c.categoriesSection.eyebrow}
              title={c.categoriesSection.title}
              intro={c.categoriesSection.intro}
            />
          </Reveal>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {c.categories.map((cat, i) => {
              return (
                <Reveal key={`${cat.title}-${i}`} delay={(i % 2) * 0.07}>
                  <div className="flex h-full flex-col rounded-2xl border border-line bg-base-800 p-7 transition-colors hover:border-teal/40">
                    <div className="flex items-center gap-4">
                      <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-black">
                        <IconByName name={cat.icon} fallback="Waveform" className="h-6 w-6" />
                      </span>
                      <h3 className="font-display text-lg font-bold leading-snug text-white">
                        {cat.title}
                      </h3>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-fog">{cat.lead}</p>
                    {cat.items.length > 0 && (
                      <ul className="mt-5 space-y-2.5 border-t border-line/60 pt-5">
                        {cat.items.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-sm text-fog-bright">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    <Link
                      href={cat.href}
                      className="group mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-white hover:text-teal"
                    >
                      {c.categoriesSection.linkLabel}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Live catalogue */}
      <section className="container-x py-14 sm:py-16">
        <Reveal>
          <SectionHeading
            eyebrow={c.catalogueSection.eyebrow}
            title={c.catalogueSection.title}
            intro={c.catalogueSection.intro}
          />
        </Reveal>
        <div className="mt-10">
          <ProductCatalog copy={c.catalogue} />
        </div>
      </section>

      <CTABand
        title={c.cta.title}
        intro={c.cta.intro}
        primary={c.cta.primary}
        secondary={c.cta.secondary.label ? c.cta.secondary : undefined}
      />
    </>
  );
}
