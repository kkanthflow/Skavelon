import { useRef } from "react";
import { Link, useParams } from "wouter";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { CASE_STUDIES, getCaseStudy } from "@/content/work";
import { getService } from "@/content/services";
import { getProduct } from "@/content/products";
import { getRouteMeta } from "@/content/routes";
import { Annotation, Breadcrumbs, ClosingCTA, TextLink } from "@/components/kit";
import { FadeIn, RevealText } from "@/components/motion/Reveal";
import WorkPlate from "@/components/WorkPlate";
import NotFound from "./NotFound";

export default function CaseStudy() {
  const { slug } = useParams<{ slug: string }>();
  const c = getCaseStudy(slug ?? "");
  const plateRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: plateRef, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.5], [reduce ? 1 : 0.88, 1]);

  if (!c) return <NotFound />;
  const meta = getRouteMeta(`/work/${c.slug}`);
  const product = c.productSlug ? getProduct(c.productSlug) : undefined;
  const idx = CASE_STUDIES.findIndex((x) => x.slug === c.slug);
  const next = CASE_STUDIES.length > 1 ? CASE_STUDIES[(idx + 1) % CASE_STUDIES.length] : undefined;

  const facts: [string, React.ReactNode][] = [
    ["Client", c.client],
    ["Type", c.kind],
    ["Year", c.year],
    ["Status", c.status],
    ["Disciplines", c.services.map((s) => getService(s)?.shortName).filter(Boolean).join(", ")],
  ];

  return (
    <article>
      <header className="relative bg-bone pt-[calc(var(--header-h)+3rem)] text-ink">
        <div className="frame">
          <Breadcrumbs crumbs={meta.crumbs} />
          <div className="grid-editorial mt-16 gap-y-12 pb-16 md:mt-24">
            <div className="col-span-4 md:col-span-8">
              <p className="t-mono text-coral">Case study — {c.categories.join(" · ")}</p>
              <h1 className="t-display mt-6">
                <RevealText text={c.title} immediate />
              </h1>
              <p className="t-lede mt-8 max-w-2xl text-ink/75">{c.summary}</p>
            </div>
            <dl className="col-span-4 self-end border-t border-ink/15 md:col-span-4">
              {facts.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-6 border-b border-ink/15 py-3">
                  <dt className="t-mono text-ink/50">{k}</dt>
                  <dd className="text-right">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </header>

      <div className="bg-bone pb-2">
        <motion.div ref={plateRef} style={{ scale }} className="mx-auto aspect-[16/9] w-full max-w-[1680px] overflow-hidden">
          <WorkPlate c={c} eager />
        </motion.div>
      </div>

      <section className="bg-obsidian text-bone" aria-labelledby="context-title">
        <div className="frame grid-editorial gap-y-10 py-24 md:py-36">
          <div className="col-span-4 md:col-span-3">
            <Annotation index="01">Context</Annotation>
            <h2 id="context-title" className="sr-only">Context</h2>
          </div>
          <p className="col-span-4 font-display text-[clamp(1.5rem,2.8vw,2.6rem)] font-medium leading-[1.15] tracking-[-0.025em] md:col-span-8 md:col-start-5">
            {c.context}
          </p>
        </div>
      </section>

      <section className="bg-graphite text-bone" aria-labelledby="challenge-title">
        <div className="frame grid-editorial gap-y-10 py-24 md:py-36">
          <div className="col-span-4 md:col-span-3">
            <Annotation index="02">The challenge</Annotation>
            <h2 id="challenge-title" className="sr-only">The challenge</h2>
          </div>
          <blockquote className="col-span-4 md:col-span-8 md:col-start-5">
            <p className="t-serif text-[clamp(1.8rem,3.6vw,3.4rem)] leading-[1.1] text-bone">{c.challenge}</p>
          </blockquote>
        </div>
      </section>

      <section className="bg-obsidian text-bone" aria-labelledby="approach-title">
        <div className="frame py-24 md:py-36">
          <Annotation index="03">Engineering approach</Annotation>
          <h2 id="approach-title" className="t-h1 mt-6 max-w-[14ch]">How it is being built</h2>
          <ol className="mt-16 grid grid-cols-1 gap-px bg-bone/10 md:grid-cols-3">
            {c.approach.map((a, k) => (
              <FadeIn as="li" key={a.title} delay={k * 0.08} className="bg-obsidian p-8 md:p-10">
                <span className="t-mono text-coral">{String(k + 1).padStart(2, "0")}</span>
                <h3 className="t-h3 mt-8">{a.title}</h3>
                <p className="mt-4 text-mist">{a.body}</p>
              </FadeIn>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-bone text-ink" aria-labelledby="now-title">
        <div className="frame grid-editorial gap-y-8 py-20 md:py-28">
          <div className="col-span-4 md:col-span-3">
            <Annotation index="04">Where it stands</Annotation>
          </div>
          <div className="col-span-4 md:col-span-8 md:col-start-5">
            <h2 id="now-title" className="t-h2">{c.status}</h2>
            <p className="mt-4 max-w-2xl text-lg text-ink/75">{c.current}</p>
            {product && <TextLink href={`/products/${product.slug}`} className="mt-8">Explore {product.name}</TextLink>}
          </div>
        </div>
      </section>

      {next && (
        <Link href={`/work/${next.slug}`} className="group block bg-obsidian text-bone" data-cursor="Next">
          <div className="frame flex flex-col gap-6 py-20 md:flex-row md:items-end md:justify-between md:py-28">
            <span className="t-mono text-ash">Next case study</span>
            <span className="font-display text-[clamp(2.5rem,7vw,7rem)] font-semibold leading-none tracking-[-0.05em] transition-colors group-hover:text-coral">
              {next.title} →
            </span>
          </div>
        </Link>
      )}

      <ClosingCTA />
    </article>
  );
}
