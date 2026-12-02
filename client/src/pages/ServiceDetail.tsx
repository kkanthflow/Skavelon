import { useEffect, useState } from "react";
import { Link, useParams } from "wouter";
import { Plus } from "lucide-react";
import { getService, SERVICES } from "@/content/services";
import { PRODUCTS } from "@/content/products";
import { getRouteMeta } from "@/content/routes";
import { Annotation, Breadcrumbs, ButtonLink, ClosingCTA, StatusPill, TextLink } from "@/components/kit";
import { ProductMark, ServiceDiagram } from "@/components/visuals";
import { FadeIn, RevealText } from "@/components/motion/Reveal";
import NotFound from "./NotFound";

/** Per-discipline art direction inside the shared system. */
const THEME = {
  modules: { hero: "bg-obsidian text-bone", plate: "bg-graphite text-bone", grid: "bg-drafting" },
  browser: { hero: "bg-bone text-ink", plate: "bg-bone-2 text-ink", grid: "bg-drafting-light" },
  device: { hero: "bg-coral text-obsidian", plate: "bg-obsidian text-bone", grid: "bg-drafting-light" },
  perimeter: { hero: "bg-ink text-bone", plate: "bg-obsidian text-bone", grid: "bg-drafting" },
  routes: { hero: "bg-graphite text-bone", plate: "border border-bone/15 text-bone", grid: "bg-drafting" },
} as const;

export default function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>();
  const s = getService(slug ?? "");
  const [active, setActive] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setActive(true), 900);
    return () => window.clearTimeout(t);
  }, [slug]);

  if (!s) return <NotFound />;
  const meta = getRouteMeta(s.path);
  const theme = THEME[s.visual];
  const related = PRODUCTS.filter((p) => p.relatedService === s.slug);
  const i = SERVICES.findIndex((x) => x.slug === s.slug);
  const next = SERVICES[(i + 1) % SERVICES.length];

  return (
    <>
      <header className={`relative overflow-hidden pt-[calc(var(--header-h)+3rem)] ${theme.hero}`}>
        <div className={`pointer-events-none absolute inset-0 ${theme.grid} [mask-image:linear-gradient(to_bottom,black,transparent)]`} aria-hidden />
        <div className="frame relative">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Breadcrumbs crumbs={meta.crumbs} />
            <Annotation index={s.index}>{s.name}</Annotation>
          </div>
          <div className="grid-editorial mt-14 items-end gap-y-12 pb-16 md:mt-20 md:pb-24">
            <div className="col-span-4 md:col-span-7">
              <p className="t-mono opacity-70">{s.kicker}</p>
              <h1 className="t-display mt-6">
                <RevealText text={s.headline} immediate className="block" />
                <RevealText text={s.headlineAccent} immediate delay={0.2} className={`t-serif block ${s.visual === "device" ? "" : "text-coral"}`} />
              </h1>
              <p className="t-lede mt-10 max-w-2xl opacity-80">{s.lede}</p>
              <div className="mt-10 flex flex-wrap gap-3">
                <ButtonLink href={`/contact?service=${s.enquiryKey}`} variant={s.visual === "device" ? "dark" : "primary"}>
                  Discuss your project
                </ButtonLink>
              </div>
            </div>
            <div
              className="col-span-4 md:col-span-5"
              onMouseEnter={() => setActive(true)}
              onMouseLeave={() => setActive(false)}
            >
              <div className="relative aspect-square">
                <span className="t-mono absolute left-0 top-0 opacity-50">FIG. {s.index}</span>
                <ServiceDiagram kind={s.visual} active={active} />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* What we do */}
      <section className="bg-obsidian text-bone" aria-labelledby="offer-title">
        <div className="frame py-24 md:py-36">
          <div className="grid-editorial gap-y-10">
            <div className="col-span-4 md:col-span-4">
              <div className="md:sticky md:top-32">
                <Annotation index="A">What we do</Annotation>
                <h2 id="offer-title" className="t-h2 mt-6 max-w-[12ch]">Scope of the discipline</h2>
              </div>
            </div>
            <ol className="col-span-4 md:col-span-8">
              {s.offerings.map((o, k) => (
                <FadeIn as="li" key={o.title} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-bone/10 py-8 md:grid-cols-[5rem_1fr_1fr] md:gap-8">
                  <span className="t-mono pt-2 text-coral">{String(k + 1).padStart(2, "0")}</span>
                  <h3 className="t-h3">{o.title}</h3>
                  <p className="col-start-2 text-mist md:col-start-3">{o.body}</p>
                </FadeIn>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="bg-bone text-ink" aria-labelledby="principles-title">
        <div className="frame py-24 md:py-36">
          <Annotation index="B">How we think about it</Annotation>
          <h2 id="principles-title" className="sr-only">Principles</h2>
          <div className="mt-14 grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-0">
            {s.principles.map((p, k) => (
              <FadeIn key={p.title} delay={k * 0.08} className="md:border-l md:border-ink/15 md:px-8 md:first:border-l-0 md:first:pl-0">
                <p className="t-serif text-[clamp(1.8rem,3vw,2.8rem)] leading-[1.05] text-coral">{p.title}</p>
                <p className="mt-5 text-ink/75">{p.body}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverables spec sheet */}
      <section className="bg-graphite text-bone" aria-labelledby="deliver-title">
        <div className="frame grid-editorial gap-y-10 py-24 md:py-32">
          <div className="col-span-4 md:col-span-5">
            <Annotation index="C">Deliverables</Annotation>
            <h2 id="deliver-title" className="t-h2 mt-6">What you receive</h2>
            <p className="mt-6 max-w-md text-mist">Every engagement is tailored, but these are the artefacts you can typically expect — documented and yours to keep.</p>
          </div>
          <dl className="col-span-4 border-t border-bone/10 md:col-span-6 md:col-start-7">
            {s.deliverables.map((d, k) => (
              <div key={d} className="flex items-baseline justify-between gap-6 border-b border-bone/10 py-4">
                <dt className="t-mono text-ash">D.{String(k + 1).padStart(2, "0")}</dt>
                <dd className="text-right text-lg">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-obsidian text-bone" aria-labelledby="related-title">
          <div className="frame py-24 md:py-32">
            <Annotation index="D">From our product lab</Annotation>
            <h2 id="related-title" className="sr-only">Related products</h2>
            {related.map((p) => (
              <Link key={p.slug} href={`/products/${p.slug}`} data-cursor="View" className="group mt-10 grid items-center gap-10 rounded-sm bg-graphite p-8 md:grid-cols-12 md:p-12">
                <div className="md:col-span-3"><ProductMark code={p.code} tone={p.tone} className="max-w-[12rem]" /></div>
                <div className="md:col-span-8 md:col-start-5">
                  <StatusPill status={p.status} />
                  <p className="mt-5 font-display text-[clamp(2.5rem,5vw,4.5rem)] font-semibold leading-none tracking-[-0.05em] transition-colors group-hover:text-coral">{p.name}</p>
                  <p className="mt-4 max-w-xl text-mist">{p.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="bg-bone text-ink" aria-labelledby="faq-title">
        <div className="frame grid-editorial gap-y-10 py-24 md:py-32">
          <div className="col-span-4 md:col-span-4">
            <Annotation index="E">Questions</Annotation>
            <h2 id="faq-title" className="t-h2 mt-6">Asked often</h2>
          </div>
          <div className="col-span-4 border-t border-ink/15 md:col-span-8">
            {s.faqs.map((f) => (
              <details key={f.q} className="group border-b border-ink/15">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-lg font-medium md:text-xl [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <Plus className="mt-1 h-5 w-5 shrink-0 text-coral transition-transform duration-300 group-open:rotate-45" aria-hidden />
                </summary>
                <p className="max-w-2xl pb-8 text-ink/75">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Next discipline */}
      <section className="bg-obsidian text-bone">
        <Link href={next.path} className="frame group flex flex-col gap-4 py-16 md:flex-row md:items-end md:justify-between md:py-24" data-cursor="Next">
          <span className="t-mono text-ash">Next discipline — {next.index}</span>
          <span className="font-display text-[clamp(2.5rem,7vw,7rem)] font-semibold leading-none tracking-[-0.05em] transition-colors duration-300 group-hover:text-coral">
            {next.shortName} →
          </span>
        </Link>
        <div className="frame pb-10"><TextLink href="/services">All services</TextLink></div>
      </section>

      <ClosingCTA href={`/contact?service=${s.enquiryKey}`} cta="Discuss your project" />
    </>
  );
}
