import { useEffect, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useLocation } from "wouter";
import { getRouteMeta } from "@/content/routes";

const EASE = [0.76, 0, 0.24, 1] as const;
let hasMounted = false;

/**
 * Route transition: an obsidian shutter with a coral signal line closes over
 * the outgoing page, then lifts off the incoming one. The very first page
 * load skips the shutter so it never delays first paint.
 * Reduced motion: a short cross-fade only.
 */
/** Reads the live location, so the outgoing page announces its destination. */
function Destination() {
  const [loc] = useLocation();
  const meta = getRouteMeta(loc);
  const name = meta.crumbs[meta.crumbs.length - 1]?.name ?? "Skavelon";
  return <span className="t-mono text-ash">→ {meta.noindex ? "Not found" : name}</span>;
}

export default function PageTransition({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const isFirst = !hasMounted;

  useEffect(() => {
    hasMounted = true;
    window.scrollTo(0, 0);
  }, []);

  if (reduce) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div className="relative" initial="initial" animate="enter" exit="exit">
      {children}

      {/* Lift-off shutter (incoming page) */}
      {!isFirst && (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-[150] flex items-end bg-graphite"
          style={{ transformOrigin: "top" }}
          variants={{ initial: { scaleY: 1 }, enter: { scaleY: 0, transition: { duration: 0.8, ease: EASE, delay: 0.1 } } }}
        >
          <div className="h-[2px] w-full bg-coral" />
        </motion.div>
      )}

      {/* Closing shutter (outgoing page) */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[150] flex flex-col justify-between bg-graphite"
        style={{ transformOrigin: "bottom" }}
        variants={{ initial: { scaleY: 0 }, enter: { scaleY: 0 }, exit: { scaleY: 1, transition: { duration: 0.55, ease: EASE } } }}
      >
        <div className="h-[2px] w-full bg-coral" />
        <div className="frame pb-10">
          <Destination />
        </div>
      </motion.div>
    </motion.div>
  );
}
