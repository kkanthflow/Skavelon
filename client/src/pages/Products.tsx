import { Link } from "wouter";
import { PRODUCTS } from "@/content/products";
import { getService } from "@/content/services";
import { getRouteMeta } from "@/content/routes";
import { Annotation, ClosingCTA, PageHero, StatusPill } from "@/components/kit";
import { ProductMark } from "@/components/visuals";
import { FadeIn, RevealText } from "@/components/motion/Reveal";

const STATUS_LEGEND = [
  { s: "In development", d: "Being designed and engineered. Not yet available to customers." },
  { s: "Early access", d: "Available to a limited group of partners for feedback." },
  { s: "Available", d: "Generally available." },
];

export default function Products() {
  const meta = getRouteMeta("/products");
  return (
    <>
      <PageHero
        crumbs={meta.crumbs}
        index="P"
        label="Product lab"
        title="We build products"
        accent="of our own."
        lede="Our services pay for today. Our products are how Skavelon intends to shape what comes next. Everything on this page is real — and shown honestly, at its current stage."
        aside={
          <p className="t-mono text-ash">
            {PRODUCTS.length} products — {PRODUCTS.filter((p) => p.status === "In development").length} in development
          </p>
        }
      />

      {/* Technical index */}
      <section className="bg-obsidian text-bone" aria-labelledby="index-title">
        <div className="frame pb-24">
          <h2 id="index-title" className="sr-only">Product index</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-t border-bone/15 text-left">
              <thead>
                <tr className="t-mono text-ash">
                  <th scope="col" className="py-4 font-normal">Product</th>
                  <th scope="col" className="py-4 font-normal">Category</th>
                  <th scope="col" className="py-4 font-normal">Discipline</th>
                  <th scope="col" className="py-4 text-right font-normal">Status</th>
                </tr>
              </thead>
              <tbody>
                {PRODUCTS.map((p) => (
                  <tr key={p.slug} className="group border-t border-bone/10">
                    <th scope="row" className="py-6 font-normal">
                      <Link href={`/products/${p.slug}`} className="font-display text-3xl font-semibold tracking-[-0.04em] transition-colors group-hover:text-coral md:text-4xl">
                        {p.name}
                      </Link>
                    </th>
                    <td className="py-6 text-mist">{p.category}</td>
                    <td className="py-6 text-mist">{getService(p.relatedService)?.shortName}</td>
                    <td className="py-6 text-right"><StatusPill status={p.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Spotlights */}
      {PRODUCTS.map((p, i) => (
        <section key={p.slug} className={`${i % 2 ? "bg-graphite" : "bg-graphite-2"} text-bone`} aria-labelledby={`spot-${p.slug}`}>
          <div className="frame grid-editorial items-center gap-y-12 py-24 md:py-32">
            <FadeIn className={`col-span-4 md:col-span-5 ${i % 2 ? "md:order-2 md:col-start-8" : ""}`}>
              <Link href={`/products/${p.slug}`} data-cursor="View" aria-hidden tabIndex={-1} className="block">
                <ProductMark code={p.code} tone={p.tone} />
              </Link>
            </FadeIn>
            <div className={`col-span-4 md:col-span-6 ${i % 2 ? "md:order-1" : "md:col-start-7"}`}>
              <p className="t-mono text-coral">{p.category}</p>
              <h2 id={`spot-${p.slug}`} className="mt-4 font-display text-[clamp(3.5rem,9vw,8rem)] font-semibold leading-[0.85] tracking-[-0.06em]">{p.name}</h2>
              <p className="t-serif mt-5 text-3xl leading-tight">{p.tagline}</p>
              <p className="mt-6 max-w-lg text-lg text-mist">{p.description}</p>
              <ul className="mt-8 grid grid-cols-1 border-t border-bone/10 sm:grid-cols-2">
                {p.capabilities.map((c) => (
                  <li key={c.title} className="border-b border-bone/10 py-3 pr-4">{c.title}</li>
                ))}
              </ul>
              <Link href={`/products/${p.slug}`} className="link-sweep mt-8 inline-block font-medium">Explore {p.name} →</Link>
            </div>
          </div>
        </section>
      ))}

      {/* Status legend + research */}
      <section className="bg-bone text-ink" aria-labelledby="status-title">
        <div className="frame grid-editorial gap-y-12 py-24 md:py-32">
          <div className="col-span-4 md:col-span-5">
            <Annotation index="→">How to read our status labels</Annotation>
            <h2 id="status-title" className="t-h2 mt-6">
              <RevealText text="No vapourware. No inflated launch claims." />
            </h2>
          </div>
          <dl className="col-span-4 border-t border-ink/15 md:col-span-6 md:col-start-7">
            {STATUS_LEGEND.map((l) => (
              <div key={l.s} className="grid grid-cols-1 gap-2 border-b border-ink/15 py-5 sm:grid-cols-[12rem_1fr]">
                <dt className="t-mono text-coral">{l.s}</dt>
                <dd className="text-ink/75">{l.d}</dd>
              </div>
            ))}
            <div className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-[12rem_1fr]">
              <dt className="t-mono text-ink/50">In research</dt>
              <dd className="text-ink/75">Further products are being explored. We will list them here when they are real.</dd>
            </div>
          </dl>
        </div>
      </section>

      <ClosingCTA
        title="Interested in early access?"
        body="If LeakGuard or Coreflow could solve a problem in your organisation, tell us. Your context helps shape what we build."
        href="/contact?service=products"
        cta="Register interest"
      />
    </>
  );
}
