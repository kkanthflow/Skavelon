import { useState } from "react";
import { Link } from "wouter";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SERVICES, type Service } from "@/content/services";
import { useCanHover } from "@/hooks/useCanHover";
import { ServiceDiagram } from "../visuals";
import { Annotation } from "../kit";
import { RevealText } from "../motion/Reveal";

/** Each discipline gets its own plate treatment inside the shared system. */
const PLATE: Record<Service["visual"], string> = {
  modules: "bg-obsidian text-bone",
  browser: "bg-bone-2 text-ink",
  device: "bg-coral text-obsidian",
  perimeter: "bg-ink text-bone",
  routes: "border border-ink/20 text-ink",
};

function Row({ s, i, active, expanded, onActivate }: { s: Service; i: number; active: boolean; expanded: boolean; onActivate: () => void }) {
  const flip = i % 2 === 1;
  return (
    <li className="border-b border-ink/15" onMouseEnter={onActivate} onFocus={onActivate}>
      <Link href={s.path} className="group block py-6 md:py-8" data-cursor="Explore">
        <div className="flex items-baseline gap-4 md:gap-8">
          <span className="t-mono w-10 shrink-0 text-coral">{s.index}</span>
          <h3 className="font-display text-[clamp(1.9rem,5.4vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.045em] transition-colors duration-300">
            <span className={active ? "text-ink" : "text-ink/35 group-hover:text-ink"}>{s.shortName}</span>
          </h3>
          <ArrowUpRight
            className={`ml-auto h-7 w-7 shrink-0 self-center transition-all duration-500 md:h-10 md:w-10 ${
              active ? "rotate-45 text-coral" : "text-ink/30"
            }`}
            aria-hidden
          />
        </div>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className={`grid gap-8 pt-8 md:grid-cols-12 md:gap-10 md:pl-[4.5rem] ${flip ? "" : ""}`}>
                <div className={`flex flex-col justify-between gap-6 md:col-span-5 ${flip ? "md:order-2 md:col-start-8" : ""}`}>
                  <div>
                    <p className="t-mono text-ink/50">{s.kicker}</p>
                    <p className="mt-4 text-lg leading-relaxed text-ink/80 md:text-xl">{s.summary}</p>
                  </div>
                  <ul className="flex flex-wrap gap-2">
                    {s.offerings.slice(0, 3).map((o) => (
                      <li key={o.title} className="t-mono rounded-full border border-ink/20 px-3 py-1 text-ink/70">{o.title}</li>
                    ))}
                  </ul>
                  <span className="inline-flex items-center gap-2 font-medium">
                    <span className="link-sweep">Explore {s.shortName.toLowerCase()}</span>
                    <ArrowUpRight className="h-4 w-4 text-coral" aria-hidden />
                  </span>
                </div>
                <div className={`relative aspect-[4/3] overflow-hidden rounded-sm p-6 md:col-span-6 ${flip ? "md:order-1 md:col-start-1" : "md:col-start-7"} ${PLATE[s.visual]}`}>
                  <span className="t-mono absolute left-4 top-4 opacity-50">FIG. {s.index}</span>
                  <ServiceDiagram kind={s.visual} active={active} />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Link>
    </li>
  );
}

export default function Capabilities() {
  const canHover = useCanHover();
  const [active, setActive] = useState(0);

  return (
    <section className="relative bg-bone text-ink" aria-labelledby="capabilities-title">
      <div className="frame py-28 md:py-40">
        <div className="grid-editorial items-end gap-y-8">
          <div className="col-span-4 md:col-span-7">
            <Annotation index="02">Capabilities</Annotation>
            <h2 id="capabilities-title" className="t-h1 mt-6">
              <RevealText text="Five disciplines." className="block" />
              <RevealText text="One engineering standard." className="t-serif block text-coral" delay={0.15} />
            </h2>
          </div>
          <p className="col-span-4 text-lg text-ink/70 md:col-span-4 md:col-start-9">
            Services are how we partner with you today. Each one is practised to the standard we hold our own products to.
          </p>
        </div>

        <ul className="mt-16 border-t border-ink/15 md:mt-24">
          {SERVICES.map((s, i) => (
            <Row
              key={s.slug}
              s={s}
              i={i}
              active={canHover ? active === i : true}
              expanded={canHover ? active === i : true}
              onActivate={() => setActive(i)}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
