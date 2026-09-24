import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { CTABand } from "@/components/CTABand";
import { categoryMeta, categoryCounts, productsByCategory } from "@/lib/products";
import { cleanName } from "@/lib/format";
import { listProducts } from "@/lib/server-api";
import { imageSrc } from "@/lib/images";
import { ArrowRight, Check } from "@/components/Icons";
import { IconByName } from "@/components/IconByName";
import { BreadcrumbSchema } from "@/components/Seo";
import { getContent } from "@/content/server";
import { solutionsGroup } from "@/content/groups/solutions";
import { industryGroups } from "@/content/groups/industries";

export async function generateMetadata(): Promise<Metadata> {
  const c = await getContent(solutionsGroup);
  return pageMetadata({
    title: c.seo.title,
    description: c.seo.description,
    path: "/solutions",
  });
}

/** Product category → the industry group that sector's page reads from. */
const contentKey = {
  Telecommunication: "telecommunication",
  Railway: "railway",
  Defence: "defence",
} as const;

/** "{sector} solutions" → "Telecom solutions". */
function fill(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (token, name: string) =>
    name in values ? String(values[name]) : token
  );
}

type Sample = { key: string; name: string; image: string };

/**
 * Four photographed products per sector. Read from the live catalogue so an
 * image changed in Admin → Products shows here too; the bundled catalogue is
 * the fallback when the API is unreachable.
 */
async function sampleFor(
  cat: keyof typeof categoryMeta
): Promise<{ items: Sample[]; count: number }> {
  const live = await listProducts({ sector: cat, limit: 12, sort: "relevance" });
  const fromApi = (live?.items ?? [])
    .filter((p) => p.images[0])
    .map((p) => ({ key: p.slug, name: p.name, image: p.images[0] }));
  // The count follows the live catalogue, so products added in the admin panel
  // are counted without a redeploy.
  if (fromApi.length) {
    return { items: fromApi.slice(0, 4), count: live?.meta?.total ?? live?.items.length ?? 0 };
  }
  return {
    items: productsByCategory(cat)
      .filter((p) => p.images[0])
      .slice(0, 4)
      .map((p) => ({ key: p.id, name: p.name, image: p.images[0] })),
    count: categoryCounts[cat],
  };
}

export default async function SolutionsPage() {
  const cats = Object.keys(categoryMeta) as Array<keyof typeof categoryMeta>;
  const [c, samples, sectors] = await Promise.all([
    getContent(solutionsGroup),
    Promise.all(cats.map(sampleFor)),
    Promise.all(cats.map((cat) => getContent(industryGroups[contentKey[cat]]))),
  ]);
  return (
    <>
      <BreadcrumbSchema
        trail={[
          { name: "Home", href: "/" },
          { name: "Industries", href: "/solutions" },
        ]}
      />

      <PageHero
        eyebrow={c.hero.eyebrow}
        title={<>{c.hero.title}{c.hero.titleAccent && <>{" "}<span className="text-gradient">{c.hero.titleAccent}</span></>}</>}
        intro={c.hero.intro}
      />

      <section className="container-x space-y-8 py-16 sm:py-20">
        {cats.map((cat, i) => {
          const meta = categoryMeta[cat];
          const copy = sectors[i];
          const { items: sample, count } = samples[i];
          return (
            <Reveal key={cat} delay={i * 0.05}>
              <div className="overflow-hidden rounded-3xl border border-line bg-base-800 shadow-card">
                <div className="grid lg:grid-cols-[1fr_1.1fr]">
                  <div className="flex flex-col justify-center p-8 sm:p-10">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-gradient text-black">
                      <IconByName name={copy.icon} className="h-6 w-6" />
                    </span>
                    <h2 className="mt-5 font-display text-2xl font-bold text-white">
                      {copy.hero.title}
                    </h2>
                    <p className="mt-3 max-w-md text-fog">{copy.hero.intro}</p>
                    <ul className="mt-6 space-y-2.5">
                      {copy.applications.items.slice(0, 3).map((a) => (
                        <li key={a} className="flex items-start gap-2.5 text-sm text-fog-bright">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                          <span>{a}</span>
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={meta.href}
                      className="group mt-7 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-teal"
                    >
                      {fill(c.sectorCards.linkLabel, { sector: copy.label, count })}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                  <div className="grid grid-cols-2 gap-px bg-base-700 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
                    {sample.map((p) => (
                      <Link key={p.key} href={`/products/${p.key}`} className="group flex items-center justify-center bg-base-800 p-3 transition-colors hover:bg-base-700">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={imageSrc(p.image, 600)} alt={fill(c.sectorCards.imageAlt, { product: cleanName(p.name), sector: copy.label })} loading="lazy" decoding="async" className="h-24 w-full object-contain transition-transform group-hover:scale-105" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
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
