import { useEffect, useState } from "react";
import { Link } from "wouter";
import { ArrowUp } from "lucide-react";
import { NAV, SITE } from "@/content/site";
import { SERVICES } from "@/content/services";
import { PRODUCTS } from "@/content/products";
import { Logo } from "../kit";

function LocalTime() {
  const [t, setT] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" });
    const tick = () => setT(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);
  return <span suppressHydrationWarning>{t || "--:--"} IST</span>;
}

function Col({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="t-mono mb-5 text-ash">{title}</p>
      <ul className="space-y-2.5 text-[0.95rem]">{children}</ul>
    </div>
  );
}

export default function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="grain relative overflow-hidden bg-obsidian text-bone" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">Site footer</h2>
      <div className="frame pt-20 md:pt-28">
        <div className="grid-editorial gap-y-14">
          <div className="col-span-4 md:col-span-5">
            <Logo size={44} />
            <p className="mt-8 max-w-sm text-mist">{SITE.statement}</p>
            <p className="t-serif mt-6 text-2xl text-coral">{SITE.tagline}</p>
          </div>

          <div className="col-span-4 grid grid-cols-2 gap-10 md:col-span-7 md:grid-cols-4">
            <Col title="Navigate">
              {NAV.map((n) => (
                <li key={n.href}><Link href={n.href} className="link-sweep opacity-80 hover:opacity-100">{n.label}</Link></li>
              ))}
            </Col>
            <Col title="Services">
              {SERVICES.map((s) => (
                <li key={s.slug}><Link href={s.path} className="link-sweep opacity-80 hover:opacity-100">{s.shortName}</Link></li>
              ))}
            </Col>
            <Col title="Products">
              {PRODUCTS.map((p) => (
                <li key={p.slug}><Link href={`/products/${p.slug}`} className="link-sweep opacity-80 hover:opacity-100">{p.name}</Link></li>
              ))}
              <li><Link href="/products" className="link-sweep opacity-80 hover:opacity-100">All products</Link></li>
            </Col>
            <Col title="Connect">
              <li><a href={`mailto:${SITE.email}`} className="link-sweep break-all opacity-80 hover:opacity-100">Email</a></li>
              <li><a href={SITE.phoneHref} className="link-sweep opacity-80 hover:opacity-100">{SITE.phoneDisplay}</a></li>
              {SITE.socials.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-sweep opacity-80 hover:opacity-100">
                    {s.label}<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </Col>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-6 border-t border-bone/10 py-6 md:flex-row md:items-center md:justify-between">
          <p className="t-mono text-ash">
            {SITE.location} — <LocalTime />
          </p>
          <ul className="t-mono flex flex-wrap gap-x-6 gap-y-2 text-ash">
            <li><Link href="/privacy" className="hover:text-bone">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-bone">Terms</Link></li>
            <li>© {year} {SITE.legalName}</li>
          </ul>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
            className="t-mono group inline-flex items-center gap-2 text-ash hover:text-bone"
          >
            Back to top <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>

      {/* Monumental wordmark */}
      <div aria-hidden className="pointer-events-none select-none overflow-hidden">
        <p className="font-display translate-y-[18%] whitespace-nowrap text-center text-[22.5vw] font-semibold leading-[0.8] tracking-[-0.07em] text-bone/[0.06]">
          SKAVELON
        </p>
      </div>
    </footer>
  );
}
