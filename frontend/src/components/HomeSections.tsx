import Link from "next/link";
import { Reveal } from "./Reveal";
import { IconByName } from "./IconByName";
import { ArrowRight } from "./Icons";
import type { homeGroup } from "@/content/groups/home";

type Home = (typeof homeGroup)["defaults"];

/** "What We Do" — three sector columns, each linking to its industry page. */
export function WhatWeDo({
  cards,
  linkPrefix,
}: {
  cards: Home["whatWeDo"]["cards"];
  linkPrefix: string;
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {cards.map((c, i) => {
        return (
          <Reveal key={`${c.title}-${i}`} delay={i * 0.08}>
            <Link
              href={c.href}
              className="group flex h-full flex-col rounded-2xl border border-line bg-base-800 p-7 shadow-card transition-all hover:-translate-y-1 hover:border-teal/40 hover:shadow-glow"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-gradient text-black">
                <IconByName name={c.icon} fallback="Signal" className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-display text-xl font-bold text-white">{c.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-fog">{c.text}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white group-hover:text-teal">
                {linkPrefix} {c.title}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </Reveal>
        );
      })}
    </div>
  );
}

/** "Why Telogica" — four differentiator pillars. */
export function WhyTelogica({ pillars }: { pillars: Home["whyTelogica"]["pillars"] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {pillars.map((w, i) => {
        return (
          <Reveal key={`${w.title}-${i}`} delay={i * 0.07}>
            <div className="h-full rounded-2xl border border-line bg-base-800 p-6 transition-colors hover:border-teal/40">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-teal/30 bg-teal/10 text-teal">
                <IconByName name={w.icon} fallback="Award" className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-display text-base font-semibold text-white">{w.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-fog">{w.text}</p>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}

/** Featured product families — a scroll strip on narrow screens, grid from sm. */
export function FeaturedProducts({ items }: { items: Home["featuredProducts"]["items"] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((p, i) => (
        <Reveal key={`${p.name}-${i}`} delay={(i % 3) * 0.06}>
          <Link
            href={p.href}
            className="group flex h-full items-center gap-4 rounded-2xl border border-line bg-base-800 p-5 transition-all hover:-translate-y-0.5 hover:border-teal/40"
          >
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-teal/30 bg-teal/10 text-teal">
              <IconByName name={p.icon} fallback="Waveform" className="h-5 w-5" />
            </span>
            <span className="min-w-0">
              <span className="block font-semibold leading-snug text-white">{p.name}</span>
              <span className="mt-0.5 block text-sm text-fog">{p.note}</span>
            </span>
            <ArrowRight className="ml-auto h-4 w-4 shrink-0 text-fog-dim transition-transform group-hover:translate-x-1 group-hover:text-teal" />
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
