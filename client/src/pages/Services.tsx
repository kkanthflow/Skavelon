import { useState } from "react";
import { Link } from "wouter";
import { SERVICES } from "@/content/services";
import { getRouteMeta } from "@/content/routes";
import { Annotation, ClosingCTA, PageHero, TextLink } from "@/components/kit";
import { ServiceDiagram } from "@/components/visuals";
import { FadeIn, RevealText } from "@/components/motion/Reveal";

const PLATES = ["bg-graphite", "bg-bone-2 text-ink", "bg-coral text-obsidian", "bg-ink", "border border-bone/15"];

function Spread({ i }: { i: number }) {
  const s = SERVICES[i];
  const [hover, setHover] = useState(false);
  const flip = i % 2 === 1;
  return (
    <article
      className="grid-editorial items-center gap-y-10 border-t border-bone/10 py-20 md:py-28"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      aria-labelledby={`svc-${s.slug}`}
    >
      <div className={`col-span-4 md:col-span-6 ${flip ? "md:order-2 md:col-start-7" : ""}`}>
        <span aria-hidden className="block font-display text-[clamp(5rem,12vw,11rem)] font-semibold leading-[0.8] tracking-[-0.07em] text-bone/[0.07]">
          {s.index}
        </span>
        <h2 id={`svc-${s.slug}`} className="t-h1 -mt-6 md:-mt-12">
          <Link href={s.path} className="hover:text-coral transition-colors">{s.name}</Link>
        </h2>
        <p className="t-mono mt-5 text-coral">{s.kicker}</p>
        <p className="mt-6 max-w-lg text-lg text-mist">{s.summary}</p>
        <ul className="mt-8 grid grid-cols-1 border-t border-bone/10 sm:grid-cols-2">
          {s.offerings.map((o) => (
            <li key={o.title} className="border-b border-bone/10 py-3 pr-4 text-bone/85">{o.title}</li>
          ))}
        </ul>
        <TextLink href={s.path} className="mt-8">Explore {s.shortName.toLowerCase()}</TextLink>
      </div>
      <FadeIn className={`col-span-4 md:col-span-5 ${flip ? "md:order-1 md:col-start-1" : "md:col-start-8"}`}>
        <Link href={s.path} data-cursor="Open" aria-hidden tabIndex={-1} className={`relative block aspect-[4/3] rounded-sm p-8 ${PLATES[i]}`}>
          <span className="t-mono absolute left-4 top-4 opacity-50">FIG. {s.index} — {s.shortName}</span>
          <ServiceDiagram kind={s.visual} active={hover} />
        </Link>
      </FadeIn>
    </article>
  );
}

export default function Services() {
  const meta = getRouteMeta("/services");
  return (
    <>
      <PageHero
        crumbs={meta.crumbs}
        index="S"
        label="Services"
        title="Five disciplines."
        accent="One engineering standard."
        lede="From a single critical system to a product built from scratch, every engagement is designed, engineered and secured by the same team — with the same care we give our own products."
        aside={
          <ol className="t-mono space-y-2 text-ash">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <a href={`#svc-${s.slug}`} className="hover:text-bone"><span className="text-coral">{s.index}</span> — {s.shortName}</a>
              </li>
            ))}
          </ol>
        }
      />

      <section className="bg-obsidian text-bone" aria-label="Service overview">
        <div className="frame">
          {SERVICES.map((s, i) => (
            <Spread key={s.slug} i={i} />
          ))}
        </div>
      </section>

      <section className="bg-bone text-ink" aria-labelledby="models-title">
        <div className="frame py-24 md:py-36">
          <Annotation index="→">Ways to work together</Annotation>
          <h2 id="models-title" className="t-h1 mt-6 max-w-[16ch]">
            <RevealText text="Shaped around the work, not a rate card." />
          </h2>
          <div className="mt-16 grid grid-cols-1 gap-px bg-ink/15 md:grid-cols-3">
            {[
              { t: "Defined project", b: "A fixed scope with clear deliverables and milestones — suited to a new product, a system or a review." },
              { t: "Ongoing partnership", b: "A continuing engineering relationship for products that evolve: features, maintenance and security." },
              { t: "Advisory", b: "Independent technical guidance — architecture, strategy and decisions — without a build commitment." },
            ].map((m, i) => (
              <FadeIn key={m.t} delay={i * 0.08} className="bg-bone p-8 md:p-10">
                <p className="t-mono text-coral">0{i + 1}</p>
                <h3 className="t-h3 mt-6">{m.t}</h3>
                <p className="mt-4 text-ink/70">{m.b}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <ClosingCTA />
    </>
  );
}
