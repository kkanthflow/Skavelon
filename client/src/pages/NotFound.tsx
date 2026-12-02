import { useEffect } from "react";
import { Link, useLocation } from "wouter";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ButtonLink } from "@/components/kit";
import { SERVICES } from "@/content/services";

/**
 * 404 — the "4 0 4" tilts toward the pointer like a plate under inspection,
 * with a mono "trace" of the requested path. Ensures noindex via the SEO layer.
 */
export default function NotFound() {
  const [loc] = useLocation();
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-1, 1], [10, -10]), { stiffness: 120, damping: 14 });
  const ry = useSpring(useTransform(mx, [-1, 1], [-14, 14]), { stiffness: 120, damping: 14 });

  useEffect(() => {
    // Guarantee noindex even when this renders inside a known route (e.g. a bad slug).
    let m = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (!m) {
      m = document.createElement("meta");
      m.name = "robots";
      document.head.appendChild(m);
    }
    m.content = "noindex, follow";
    document.title = "Page not found | Skavelon";
  }, [loc]);

  return (
    <section
      className="grain relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-obsidian pt-[var(--header-h)] text-bone"
      onPointerMove={(e) => {
        if (reduce) return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(((e.clientX - r.left) / r.width) * 2 - 1);
        my.set(((e.clientY - r.top) / r.height) * 2 - 1);
      }}
      aria-labelledby="nf-title"
    >
      <div className="bg-drafting pointer-events-none absolute inset-0" aria-hidden />
      <div className="frame relative">
        <p className="t-mono text-ash">
          GET <span className="text-bone">{loc}</span> <span className="text-coral">→ 404 Not Found</span>
          <span className="animate-blink ml-1 inline-block h-3 w-2 translate-y-0.5 bg-coral" aria-hidden />
        </p>
        <motion.div style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }} aria-hidden className="my-8 select-none">
          <span className="block font-display text-[clamp(8rem,32vw,30rem)] font-semibold leading-[0.8] tracking-[-0.08em]">
            4<span className="t-serif font-normal text-coral">0</span>4
          </span>
        </motion.div>
        <div className="grid-editorial items-end gap-y-10">
          <div className="col-span-4 md:col-span-6">
            <h1 id="nf-title" className="t-h1">This page was never engineered.</h1>
            <p className="mt-5 max-w-md text-lg text-mist">The link may be outdated, or the address mistyped. Here are some routes that do exist.</p>
            <div className="mt-8"><ButtonLink href="/">Back to home</ButtonLink></div>
          </div>
          <ul className="col-span-4 border-t border-bone/10 md:col-span-5 md:col-start-8">
            {[{ name: "Services", path: "/services" }, ...SERVICES.slice(0, 3).map((s) => ({ name: s.name, path: s.path })), { name: "Products", path: "/products" }, { name: "Contact", path: "/contact" }].map((l) => (
              <li key={l.path} className="border-b border-bone/10">
                <Link href={l.path} className="flex justify-between py-3 transition-colors hover:text-coral">
                  {l.name} <span aria-hidden>→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
