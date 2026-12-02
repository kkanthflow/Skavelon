import { useRef, useState } from "react";
import { Link } from "wouter";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { CASE_STUDIES } from "@/content/work";
import { getProduct } from "@/content/products";
import { useCanHover } from "@/hooks/useCanHover";
import { Annotation, ButtonLink } from "../kit";
import { ProductMark } from "../visuals";
import { RevealText } from "../motion/Reveal";

/**
 * Editorial index of case studies with a floating preview plate that follows
 * the pointer on desktop. On touch, the plate is shown inline.
 */
export default function SelectedWork() {
  const canHover = useCanHover();
  const [hover, setHover] = useState<number | null>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 24 });
  const sy = useSpring(y, { stiffness: 200, damping: 24 });

  const onMove = (e: React.PointerEvent) => {
    const r = listRef.current?.getBoundingClientRect();
    if (!r) return;
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
  };

  return (
    <section className="relative bg-bone text-ink" aria-labelledby="work-title">
      <div className="frame py-28 md:py-40">
        <div className="grid-editorial items-end gap-y-8">
          <div className="col-span-4 md:col-span-8">
            <Annotation index="04">Selected work</Annotation>
            <h2 id="work-title" className="t-display mt-6">
              <RevealText text="Our first client" className="block" />
              <RevealText text="is ourselves." className="t-serif block text-coral" delay={0.15} />
            </h2>
          </div>
          <p className="col-span-4 text-lg text-ink/70 md:col-span-4">
            Skavelon was founded in 2026. Until client engagements are complete and approved for publication, our case studies document the products we are engineering in-house.
          </p>
        </div>

        <ul ref={listRef} className="relative mt-16 border-t border-ink/15 md:mt-24" onPointerMove={canHover ? onMove : undefined} onPointerLeave={() => setHover(null)}>
          {CASE_STUDIES.map((c, i) => {
            const product = c.productSlug ? getProduct(c.productSlug) : undefined;
            return (
              <li key={c.slug} className="border-b border-ink/15" onPointerEnter={() => setHover(i)}>
                <Link href={`/work/${c.slug}`} className="group grid grid-cols-12 items-baseline gap-4 py-8 md:py-10" data-cursor="Read">
                  <span className="t-mono col-span-2 text-coral md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                  <span className="col-span-10 md:col-span-6">
                    <span className="block font-display text-[clamp(1.8rem,4vw,3.75rem)] font-semibold leading-none tracking-[-0.04em] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-3">
                      {c.title}
                    </span>
                    <span className="mt-3 block text-ink/60">{c.client}</span>
                  </span>
                  <span className="t-mono col-span-12 flex flex-wrap gap-2 text-ink/60 md:col-span-3 md:col-start-8">
                    {c.categories.join(" · ")}
                  </span>
                  <span className="t-mono col-span-12 text-ink/60 md:col-span-2 md:text-right">
                    {c.kind} — {c.status}
                  </span>
                  {!canHover && product && (
                    <span className="col-span-12 mt-4 block aspect-[16/9] overflow-hidden rounded-sm bg-obsidian p-8 text-bone">
                      <span className="mx-auto block h-full max-w-[12rem]"><ProductMark code={product.code} tone={product.tone} /></span>
                    </span>
                  )}
                </Link>
              </li>
            );
          })}

          {canHover && (
            <motion.div
              aria-hidden
              className="pointer-events-none absolute left-0 top-0 z-10 hidden md:block"
              style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
            >
              <AnimatePresence>
                {hover !== null && (
                  <motion.div
                    key={hover}
                    initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="h-60 w-80 overflow-hidden rounded-sm bg-obsidian p-6 text-bone shadow-2xl"
                  >
                    {(() => {
                      const c = CASE_STUDIES[hover];
                      const p = c.productSlug ? getProduct(c.productSlug) : undefined;
                      return (
                        <div className="relative h-full">
                          <span className="t-mono absolute left-0 top-0 text-ash">{c.year}</span>
                          <div className="mx-auto h-full max-w-[11rem]">{p && <ProductMark code={p.code} tone={p.tone} />}</div>
                        </div>
                      );
                    })()}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </ul>

        <div className="mt-14 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <p className="t-mono text-ink/55">Client case studies will be published as engagements conclude.</p>
          <ButtonLink href="/work" variant="dark">Open the work library</ButtonLink>
        </div>
      </div>
    </section>
  );
}
