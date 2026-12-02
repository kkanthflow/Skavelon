import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import SignalField from "./SignalField";
import { Annotation, ButtonLink, Marquee } from "../kit";
import { SITE } from "@/content/site";
import { SERVICES } from "@/content/services";

const EASE = [0.16, 1, 0.3, 1] as const;

function Line({ children, delay, className = "" }: { children: React.ReactNode; delay: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <span className="block overflow-hidden pb-[0.06em]">
      <motion.span
        className={`block will-change-transform ${className}`}
        initial={{ y: reduce ? 0 : "105%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 1.25, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/** The badge orbited by the tagline — the brand's "seal". */
function Seal() {
  return (
    <div className="relative h-36 w-36 md:h-44 md:w-44" aria-hidden>
      <svg viewBox="0 0 200 200" className="animate-spin-slow absolute inset-0 h-full w-full text-bone/70">
        <defs>
          <path id="seal-circle" d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0" />
        </defs>
        <text className="font-mono" fontSize="11.5" letterSpacing="4.2" fill="currentColor">
          <textPath href="#seal-circle">ENGINEERING THE FUTURE ✳ SKAVELON ✳ EST. 2026 ✳</textPath>
        </text>
      </svg>
      <img
        src="/brand/logo-128.webp"
        srcSet="/brand/logo-128.webp 128w, /brand/logo-256.webp 256w"
        sizes="96px"
        width={96}
        height={96}
        alt=""
        className="absolute left-1/2 top-1/2 h-[54%] w-[54%] -translate-x-1/2 -translate-y-1/2 rounded-full"
        fetchPriority="high"
      />
    </div>
  );
}

export default function HomeHero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, reduce ? 1 : 0.2]);

  return (
    <section ref={ref} className="grain relative flex min-h-[100svh] flex-col overflow-hidden bg-obsidian text-bone" aria-labelledby="hero-title">
      <SignalField />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,rgba(216,90,48,0.10),transparent_55%)]" aria-hidden />

      <motion.div style={{ y, opacity: fade }} className="frame relative z-[2] flex flex-1 flex-col pt-[calc(var(--header-h)+2rem)]">
        <motion.div
          className="flex items-start justify-between gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 1 }}
        >
          <div className="space-y-2">
            <Annotation index="SKV">{SITE.tagline}</Annotation>
            <p className="t-mono text-ash">{SITE.location} — Est. {SITE.founded}</p>
          </div>
          <div className="hidden md:block">
            <Seal />
          </div>
        </motion.div>

        <div className="mt-auto pb-10 pt-16 md:pb-14">
          <h1 id="hero-title" className="t-mega">
            <Line delay={0.15}>We engineer</Line>
            <Line delay={0.27}>what comes</Line>
            <Line delay={0.39}>
              <span className="t-serif font-normal tracking-[-0.03em] text-coral">next.</span>
            </Line>
          </h1>

          <div className="grid-editorial mt-10 items-end gap-y-8 md:mt-14">
            <motion.p
              className="t-lede col-span-4 max-w-xl text-mist md:col-span-6"
              initial={{ opacity: 0, y: reduce ? 0 : 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 1, ease: EASE }}
            >
              Engineering digital products, software and secure technology for a world that never stands still.
            </motion.p>
            <motion.div
              className="col-span-4 flex flex-wrap gap-3 md:col-span-6 md:justify-end"
              initial={{ opacity: 0, y: reduce ? 0 : 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.95, duration: 1, ease: EASE }}
            >
              <ButtonLink href="/contact">Start a project</ButtonLink>
              <ButtonLink href="/products" variant="ghost">Explore our products</ButtonLink>
            </motion.div>
          </div>
        </div>
      </motion.div>

      <div className="relative z-[2] border-y border-bone/10 py-4 text-bone/70">
        <Marquee
          className="t-mono text-[0.8rem]"
          items={[...SERVICES.map((s) => s.name), "Products: LeakGuard", "Products: Coreflow"]}
        />
      </div>
    </section>
  );
}
