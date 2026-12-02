import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "wouter";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { Logo, ButtonLink } from "../kit";
import { NAV, SITE } from "@/content/site";
import { SERVICES } from "@/content/services";
import { PRODUCTS } from "@/content/products";

const EASE = [0.76, 0, 0.24, 1] as const;
const PRIMARY = NAV.filter((n) => ["Services", "Products", "Work", "About"].includes(n.label));

export default function SiteHeader() {
  const [location] = useLocation();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const reduce = useReducedMotion();
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(!open && y > 320 && y > prev);
  });

  // Close on navigation
  useEffect(() => setOpen(false), [location]);

  // Lock scroll, trap focus, Esc to close
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const first = menuRef.current?.querySelector<HTMLElement>("a, button");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
      if (e.key === "Tab" && menuRef.current) {
        const f = Array.from(menuRef.current.querySelectorAll<HTMLElement>("a, button"));
        const all = [toggleRef.current!, ...f];
        const i = all.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey && i <= 0) {
          e.preventDefault();
          all[all.length - 1].focus();
        } else if (!e.shiftKey && i === all.length - 1) {
          e.preventDefault();
          all[0].focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => location === href || location.startsWith(`${href}/`);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:rounded focus:bg-coral focus:px-4 focus:py-2 focus:text-obsidian">
        Skip to content
      </a>

      <motion.header
        className={`fixed inset-x-0 top-0 z-[120] transition-colors duration-500 ${
          scrolled && !open ? "bg-obsidian/80 backdrop-blur-md" : "bg-transparent"
        }`}
        animate={{ y: hidden && !reduce ? "-100%" : "0%" }}
        transition={{ duration: 0.45, ease: EASE }}
      >
        <div className="frame flex h-[var(--header-h)] items-center justify-between gap-6 text-bone">
          <Link href="/" aria-label="Skavelon — home" className="relative z-[2]">
            <Logo size={34} />
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {PRIMARY.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    aria-current={isActive(n.href) ? "page" : undefined}
                    className="group relative flex items-center gap-1.5 px-4 py-2 text-[0.95rem]"
                  >
                    <span className="t-mono text-[0.6rem] text-coral opacity-0 transition-opacity group-hover:opacity-100 group-aria-[current=page]:opacity-100">
                      {n.index}
                    </span>
                    <span className="opacity-75 transition-opacity group-hover:opacity-100 group-aria-[current=page]:opacity-100">{n.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="relative z-[2] flex items-center gap-3">
            <ButtonLink href="/contact" className="hidden md:inline-flex !py-1.5 !text-sm">
              Start a project
            </ButtonLink>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="site-menu"
              className="group flex h-11 items-center gap-3 rounded-full border border-bone/20 pl-4 pr-3 text-sm transition-colors hover:border-bone/60"
            >
              <span className="t-mono">{open ? "Close" : "Menu"}</span>
              <span className="relative block h-3 w-5" aria-hidden>
                <motion.span className="absolute left-0 top-0 h-px w-5 bg-current" animate={open ? { y: 6, rotate: 45 } : { y: 2, rotate: 0 }} />
                <motion.span className="absolute left-0 top-0 h-px w-5 bg-current" animate={open ? { y: 6, rotate: -45 } : { y: 10, rotate: 0 }} />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-[110] overflow-y-auto bg-graphite text-bone"
            initial={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "inset(0 0 0% 0)" }}
            exit={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <div className="bg-drafting pointer-events-none absolute inset-0 opacity-60" aria-hidden />
            <div className="frame relative grid min-h-full grid-cols-1 gap-12 pb-12 pt-[calc(var(--header-h)+2rem)] lg:grid-cols-12">
              <nav aria-label="Menu" className="lg:col-span-7">
                <ul className="border-t border-bone/10">
                  {NAV.map((n, i) => (
                    <motion.li
                      key={n.href}
                      className="border-b border-bone/10"
                      initial={{ opacity: 0, y: reduce ? 0 : 40 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.25 + i * 0.05, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <Link
                        href={n.href}
                        aria-current={isActive(n.href) ? "page" : undefined}
                        className="group flex items-baseline gap-5 py-3 md:py-4"
                      >
                        <span className="t-mono w-8 text-coral">{n.index}</span>
                        <span className="font-display text-[clamp(2.2rem,6vw,4.75rem)] font-semibold leading-none tracking-[-0.04em] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-4 group-aria-[current=page]:text-coral">
                          {n.label}
                        </span>
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              <motion.div
                className="flex flex-col gap-10 lg:col-span-4 lg:col-start-9"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.6 }}
              >
                <div>
                  <p className="t-mono mb-4 text-ash">Services</p>
                  <ul className="space-y-2">
                    {SERVICES.map((s) => (
                      <li key={s.slug}>
                        <Link href={s.path} className="link-sweep text-lg opacity-80 hover:opacity-100">{s.name}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="t-mono mb-4 text-ash">Products</p>
                  <ul className="space-y-2">
                    {PRODUCTS.map((p) => (
                      <li key={p.slug}>
                        <Link href={`/products/${p.slug}`} className="link-sweep text-lg opacity-80 hover:opacity-100">
                          {p.name} <span className="t-mono ml-2 text-ash">{p.status}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="t-mono mb-4 text-ash">Contact</p>
                  <a href={`mailto:${SITE.email}`} className="link-sweep text-lg break-all">{SITE.email}</a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
