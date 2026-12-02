import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { APPROACH } from "@/content/approach";

function useIsDesktop() {
  const [d, setD] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const u = () => setD(mq.matches);
    u();
    mq.addEventListener("change", u);
    return () => mq.removeEventListener("change", u);
  }, []);
  return d;
}

function Step({ s, active }: { s: (typeof APPROACH)[number]; active: boolean }) {
  return (
    <article className="flex h-full flex-col justify-between gap-10 border-l border-bone/10 px-6 py-8 md:px-10" aria-label={`${s.n} ${s.name}`}>
      <div>
        <span className={`t-mono transition-colors duration-500 ${active ? "text-coral" : "text-ash"}`}>Step {s.n}</span>
        <h3 className="mt-6 font-display text-[clamp(2.5rem,4.5vw,4.5rem)] font-semibold leading-none tracking-[-0.045em]">{s.name}</h3>
        <p className="t-serif mt-4 text-2xl leading-tight text-bone/90">{s.line}</p>
      </div>
      <div>
        <p className="max-w-sm text-mist">{s.body}</p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {s.outputs.map((o) => (
            <li key={o} className="t-mono rounded-full border border-bone/15 px-3 py-1 text-bone/70">{o}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

/**
 * Discovery → Evolution. On desktop the section pins and the steps travel
 * horizontally with scroll, with a progress rail that names the current
 * step. On touch / small screens / reduced motion it is a vertical sequence.
 */
export default function ApproachTrack() {
  const desktop = useIsDesktop();
  const reduce = useReducedMotion();
  const pinned = desktop && !reduce;

  const outer = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!pinned) return;
    const measure = () => {
      if (track.current) setDist(Math.max(0, track.current.scrollWidth - window.innerWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [pinned]);

  const { scrollYProgress } = useScroll({ target: outer, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist]);
  const rail = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  useMotionValueEvent(scrollYProgress, "change", (v) => setCurrent(Math.min(APPROACH.length - 1, Math.floor(v * APPROACH.length))));

  if (!pinned) {
    return (
      <ol className="border-t border-bone/10">
        {APPROACH.map((s) => (
          <li key={s.n} className="border-b border-bone/10 [&>article]:border-l-0 [&>article]:px-0">
            <Step s={s} active />
          </li>
        ))}
      </ol>
    );
  }

  return (
    <div ref={outer} style={{ height: `${APPROACH.length * 65}vh` }} className="relative">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="frame mb-8 flex items-center gap-6">
          <ol className="t-mono flex gap-6" aria-hidden>
            {APPROACH.map((s, i) => (
              <li key={s.n} className={`transition-colors duration-300 ${i === current ? "text-coral" : i < current ? "text-bone/60" : "text-bone/25"}`}>
                {s.name}
              </li>
            ))}
          </ol>
        </div>
        <div className="frame">
          <div className="relative h-px w-full bg-bone/10">
            <motion.div style={{ width: rail }} className="absolute inset-y-0 left-0 bg-coral" />
          </div>
        </div>
        <motion.div ref={track} style={{ x }} className="mt-10 flex h-[58vh] min-h-[420px] w-max pl-[var(--gutter)] pr-[20vw]">
          <ol className="flex h-full">
            {APPROACH.map((s, i) => (
              <li key={s.n} className="h-full w-[min(34rem,42vw)] shrink-0">
                <Step s={s} active={i === current} />
              </li>
            ))}
          </ol>
        </motion.div>
      </div>
    </div>
  );
}
