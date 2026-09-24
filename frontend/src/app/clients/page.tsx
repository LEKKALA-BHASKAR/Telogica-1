import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { CTABand } from "@/components/CTABand";
import { SectionHeading } from "@/components/ui";
import { getContent } from "@/content/server";
import { clientsGroup } from "@/content/groups/clients";
import { imageSrc } from "@/lib/images";
import { BreadcrumbSchema } from "@/components/Seo";

export async function generateMetadata(): Promise<Metadata> {
  const c = await getContent(clientsGroup);
  return pageMetadata({ title: c.seo.title, description: c.seo.description, path: "/clients" });
}

export default async function ClientsPage() {
  const c = await getContent(clientsGroup);
  const byGroup = c.categories.map((g) => ({
    title: g.title,
    items: g.clients
      .filter((client) => client.logo)
      .map((client) => ({ label: client.name, src: imageSrc(client.logo, 400) })),
  }));

  return (
    <>
      <BreadcrumbSchema
        trail={[
          { name: "Home", href: "/" },
          { name: "Clients", href: "/clients" },
        ]}
      />

      <PageHero
        eyebrow={c.hero.eyebrow}
        title={
          c.hero.titleAccent ? (
            <>{c.hero.title} <span className="text-gradient">{c.hero.titleAccent}</span></>
          ) : (
            c.hero.title
          )
        }
        intro={c.hero.intro}
      />

      <section className="container-x space-y-16 py-16 sm:py-20">
        {byGroup.map((g, gi) =>
          g.items.length ? (
            <div key={`${g.title}-${gi}`}>
              <Reveal>
                <SectionHeading eyebrow={`${g.items.length} ${c.countSuffix}`} title={g.title} />
              </Reveal>
              <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {g.items.map((logo, i) => (
                  <Reveal key={`${logo.label}-${i}`} delay={(i % 4) * 0.05 + gi * 0.02}>
                    <div className="group flex h-28 items-center justify-center rounded-2xl border border-line bg-white/95 p-6 shadow-card transition-all hover:-translate-y-1 hover:border-teal/40 hover:shadow-glow">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={logo.src}
                        alt={`${logo.label} ${c.logoAltSuffix}`}
                        loading="lazy"
                        decoding="async"
                        className="max-h-16 max-w-full object-contain"
                      />
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          ) : null
        )}
      </section>

      <CTABand
        title={c.cta.title}
        intro={c.cta.intro}
      />
    </>
  );
}
