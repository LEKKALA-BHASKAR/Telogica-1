import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { LegalText } from "@/components/LegalText";
import { getCompany, getContent } from "@/content/server";
import { privacyGroup } from "@/content/groups/privacy";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getContent(privacyGroup);
  return pageMetadata({
    title: seo.title,
    description: seo.description,
    path: "/privacy-policy",
  });
}

export default async function PrivacyPage() {
  const [c, site] = await Promise.all([getContent(privacyGroup), getCompany()]);

  return (
    <>
      <PageHero eyebrow={c.hero.eyebrow} title={c.hero.title} intro={c.hero.intro} />
      <article className="container-x prose-legal max-w-3xl py-14">
        {c.lastUpdated && <p className="text-sm text-fog-dim">{c.lastUpdatedLabel} {c.lastUpdated}</p>}
        {c.sections.map((s, i) => (
          <Section key={`${s.heading}-${i}`} title={s.heading}>
            {s.paragraphs.filter(Boolean).map((p, j) => (
              <p key={j}>
                <LegalText text={p} company={site} />
              </p>
            ))}
            {s.bullets.some(Boolean) && (
              <ul>
                {s.bullets.filter(Boolean).map((b, j) => (
                  <li key={j}>
                    <LegalText text={b} company={site} />
                  </li>
                ))}
              </ul>
            )}
          </Section>
        ))}
      </article>
    </>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-8 first:mt-0">
      <h2 className="font-display text-xl font-bold text-white">{title}</h2>
      <div className="mt-3 space-y-3 text-fog [&_a]:font-medium [&_a]:text-teal [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-1.5">
        {children}
      </div>
    </section>
  );
}
