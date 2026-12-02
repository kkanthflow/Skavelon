import { useRef } from "react";
import { Link } from "wouter";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { PRODUCTS, type Product } from "@/content/products";
import { Annotation, ButtonLink, StatusPill } from "../kit";
import { ProductMark } from "../visuals";
import { RevealText } from "../motion/Reveal";

/**
 * Full-bleed product panels that stack as you scroll (sticky), each one
 * scaling back slightly as the next arrives. Driven entirely by PRODUCTS, so
 * new products appear here automatically.
 */
function Panel({ p, i, total }: { p: Product; i: number; total: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduce || i === total - 1 ? 1 : 0.92]);
  const dim = useTransform(scrollYProgress, [0, 1], [0, reduce || i === total - 1 ? 0 : 0.5]);
  const coral = p.tone === "coral";

  return (
    <div ref={ref} className="h-auto md:h-[115vh]">
      <motion.article
        style={{ scale }}
        className={`relative overflow-hidden rounded-sm md:sticky md:top-[calc(var(--header-h)+1rem)] md:min-h-[calc(100vh-var(--header-h)-2rem)] ${
          coral ? "bg-graphite" : "bg-graphite-2"
        } text-bone`}
        aria-labelledby={`product-${p.slug}`}
      >
        <motion.div style={{ opacity: dim }} className="pointer-events-none absolute inset-0 z-10 bg-obsidian" aria-hidden />
        <div className="bg-drafting pointer-events-none absolute inset-0 opacity-70" aria-hidden />

        <div className="relative grid gap-10 p-6 md:grid-cols-12 md:p-12 lg:p-16">
          <div className="flex flex-col gap-8 md:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <span className="t-mono text-ash">Product {String(i + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</span>
              <StatusPill status={p.status} className="text-bone" />
            </div>
            <div>
              <p className="t-mono text-coral">{p.category}</p>
              <h3 id={`product-${p.slug}`} className="mt-3 font-display text-[clamp(3.5rem,10vw,10rem)] font-semibold leading-[0.85] tracking-[-0.06em]">
                {p.name}
              </h3>
              <p className="t-serif mt-5 text-[clamp(1.4rem,2.4vw,2.2rem)] leading-tight text-bone/90">{p.tagline}</p>
            </div>
            <p className="max-w-xl text-lg text-mist">{p.description}</p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={`/products/${p.slug}`}>Explore {p.name}</ButtonLink>
              {p.website && (
                <ButtonLink href={p.website} variant="ghost" external>Product website</ButtonLink>
              )}
            </div>
          </div>

          <div className="flex flex-col justify-between gap-10 md:col-span-5">
            <div className="mx-auto w-full max-w-[22rem] text-bone">
              <ProductMark code={p.code} tone={p.tone} />
            </div>
            <ol className="border-t border-bone/10">
              {p.capabilities.map((c, k) => (
                <li key={c.title} className="flex gap-4 border-b border-bone/10 py-3">
                  <span className="t-mono pt-1 text-coral">{String(k + 1).padStart(2, "0")}</span>
                  <span className="text-bone/85">{c.title}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export default function ProductEcosystem() {
  return (
    <section className="relative bg-obsidian text-bone" aria-labelledby="products-title">
      <div className="frame pt-28 md:pt-40">
        <div className="grid-editorial items-end gap-y-8">
          <div className="col-span-4 md:col-span-8">
            <Annotation index="03">Product ecosystem</Annotation>
            <h2 id="products-title" className="t-display mt-6">
              <RevealText text="Services build trust." className="block" />
              <RevealText text="Products build the future." className="t-serif block text-coral" delay={0.15} />
            </h2>
          </div>
          <p className="col-span-4 text-lg text-mist md:col-span-4">
            Skavelon's long-term ambition is to be a product company. These are the first products we are engineering in-house — shown as they are, in development.
          </p>
        </div>
      </div>

      <div className="frame mt-16 space-y-6 md:mt-24 md:space-y-0">
        {PRODUCTS.map((p, i) => (
          <Panel key={p.slug} p={p} i={i} total={PRODUCTS.length} />
        ))}
      </div>

      <div className="frame py-20 md:py-28">
        <div className="flex flex-col items-start justify-between gap-6 border-t border-bone/10 pt-8 md:flex-row md:items-center">
          <p className="t-mono text-ash">More products are in research. We announce them when they are real.</p>
          <Link href="/products" className="link-sweep font-medium">View all products →</Link>
        </div>
      </div>
    </section>
  );
}
