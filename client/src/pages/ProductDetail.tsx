import { Link, useParams } from "wouter";
import { motion, useReducedMotion } from "framer-motion";
import { getProduct, PRODUCTS } from "@/content/products";
import { getService } from "@/content/services";
import { CASE_STUDIES } from "@/content/work";
import { getRouteMeta } from "@/content/routes";
import { Annotation, Breadcrumbs, ButtonLink, ClosingCTA, StatusPill, TextLink } from "@/components/kit";
import { ProductMark } from "@/components/visuals";
import { FadeIn } from "@/components/motion/Reveal";
import NotFound from "./NotFound";

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const p = getProduct(slug ?? "");
  const reduce = useReducedMotion();
  if (!p) return <NotFound />;

  const meta = getRouteMeta(`/products/${p.slug}`);
  const service = getService(p.relatedService);
  const study = CASE_STUDIES.find((c) => c.productSlug === p.slug);
  const others = PRODUCTS.filter((x) => x.slug !== p.slug);

  return (
    <>
      <header className="grain relative overflow-hidden bg-obsidian pt-[calc(var(--header-h)+3rem)] text-bone">
        <div className="bg-drafting pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden />
        <div className="frame relative">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Breadcrumbs crumbs={meta.crumbs} />
            <StatusPill status={p.status} />
          </div>
          <p className="t-mono mt-16 text-coral md:mt-24">{p.category}</p>
        </div>
        {/* Full-bleed product name */}
        <h1 className="relative overflow-hidden px-[var(--gutter)]">
          <motion.span
            className="block font-display text-[clamp(4rem,19vw,22rem)] font-semibold leading-[0.82] tracking-[-0.075em]"
            initial={{ y: reduce ? 0 : "100%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          >
            {p.name}
          </motion.span>
        </h1>
        <div className="frame relative grid-editorial gap-y-10 pb-20 pt-10 md:pb-28">
          <p className="t-serif col-span-4 text-[clamp(1.6rem,3vw,2.8rem)] leading-[1.1] md:col-span-6">{p.tagline}</p>
          <div className="col-span-4 flex flex-col gap-6 md:col-span-5 md:col-start-8">
            <p className="text-lg text-mist">{p.description}</p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/contact?service=products">Register interest</ButtonLink>
              {p.website && <ButtonLink href={p.website} variant="ghost" external>Product website</ButtonLink>}
            </div>
          </div>
        </div>
      </header>

      {/* Why it exists */}
      <section className="bg-bone text-ink" aria-labelledby="why-title">
        <div className="frame grid-editorial items-center gap-y-12 py-24 md:py-36">
          <div className="col-span-4 md:col-span-4">
            <div className="mx-auto max-w-[20rem] text-ink"><ProductMark code={p.code} tone="coral" /></div>
          </div>
          <div className="col-span-4 md:col-span-7 md:col-start-6">
            <Annotation index="01">Why {p.name}</Annotation>
            <h2 id="why-title" className="sr-only">Why {p.name} exists</h2>
            <p className="mt-8 font-display text-[clamp(1.6rem,3vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.03em]">{p.longDescription}</p>
          </div>
        </div>
      </section>

      {/* Capability spec sheet */}
      <section className="bg-obsidian text-bone" aria-labelledby="caps-title">
        <div className="frame py-24 md:py-36">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Annotation index="02">Capabilities</Annotation>
              <h2 id="caps-title" className="t-h1 mt-6">What it is designed to do</h2>
            </div>
            <p className="t-mono max-w-xs text-ash">Planned capabilities. Scope may evolve during development.</p>
          </div>
          <div className="mt-16 grid grid-cols-1 gap-px bg-bone/10 md:grid-cols-2">
            {p.capabilities.map((c, k) => (
              <FadeIn key={c.title} delay={k * 0.06} className="bg-obsidian p-8 md:p-12">
                <div className="flex items-start justify-between gap-6">
                  <span className="t-mono text-coral">M.{String(k + 1).padStart(2, "0")}</span>
                  <span aria-hidden className="font-display text-6xl font-semibold leading-none tracking-[-0.06em] text-bone/[0.06]">{p.code}</span>
                </div>
                <h3 className="t-h2 mt-10">{c.title}</h3>
                <p className="mt-4 max-w-md text-mist">{c.body}</p>
              </FadeIn>
            ))}
          </div>
          <ul className="mt-12 flex flex-wrap gap-3">
            {p.principles.map((x) => (
              <li key={x} className="t-mono rounded-full border border-bone/15 px-4 py-2 text-bone/80">{x}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Status & context */}
      <section className="bg-graphite text-bone" aria-labelledby="status-title">
        <div className="frame grid-editorial gap-y-10 py-24 md:py-32">
          <div className="col-span-4 md:col-span-5">
            <Annotation index="03">Current status</Annotation>
            <h2 id="status-title" className="t-h2 mt-6">{p.status}</h2>
            <p className="mt-6 max-w-md text-mist">
              {p.name} is being engineered in-house by Skavelon. We do not publish launch dates, customer numbers or performance figures until they are real.
            </p>
          </div>
          <div className="col-span-4 space-y-px md:col-span-6 md:col-start-7">
            {study && (
              <Link href={`/work/${study.slug}`} className="group block border-t border-bone/10 py-6" data-cursor="Read">
                <p className="t-mono text-ash">Case study</p>
                <p className="t-h3 mt-2 transition-colors group-hover:text-coral">{study.title} →</p>
              </Link>
            )}
            {service && (
              <Link href={service.path} className="group block border-y border-bone/10 py-6">
                <p className="t-mono text-ash">Related discipline</p>
                <p className="t-h3 mt-2 transition-colors group-hover:text-coral">{service.name} →</p>
              </Link>
            )}
          </div>
        </div>
      </section>

      {others.length > 0 && (
        <section className="bg-obsidian text-bone">
          <div className="frame py-16 md:py-20">
            <p className="t-mono text-ash">Other products</p>
            <ul className="mt-6">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`/products/${o.slug}`} className="font-display text-[clamp(2.5rem,7vw,6.5rem)] font-semibold leading-none tracking-[-0.05em] transition-colors hover:text-coral" data-cursor="View">
                    {o.name} →
                  </Link>
                </li>
              ))}
            </ul>
            <TextLink href="/products" className="mt-10">All products</TextLink>
          </div>
        </section>
      )}

      <ClosingCTA
        title={`Could ${p.name} help you?`}
        body="Tell us about your organisation and the problem you are facing. We will keep you informed as development progresses."
        href="/contact?service=products"
        cta="Register interest"
      />
    </>
  );
}
