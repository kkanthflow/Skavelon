import { getRouteMeta } from "@/content/routes";
import { SITE } from "@/content/site";
import { Annotation, ClosingCTA, Marquee, PageHero, TextLink } from "@/components/kit";
import { FadeIn, RevealText } from "@/components/motion/Reveal";

const BELIEFS = [
  { t: "Engineering is a craft", b: "Clear structure, careful naming, honest tests. The parts nobody sees decide whether software lasts." },
  { t: "Security is design", b: "It cannot be sprinkled on at the end. It is a property of how a system is shaped." },
  { t: "Simplicity is earned", b: "The simplest solution is usually the result of the most thinking. We do the thinking." },
  { t: "Products need owners", b: "Software is never finished. It needs people who care about it next year, not just at launch." },
];

export default function About() {
  const meta = getRouteMeta("/about");
  return (
    <>
      <PageHero
        crumbs={meta.crumbs}
        index="05"
        label="About Skavelon"
        title="A technology company"
        accent="building its own future."
        tone="light"
        lede={SITE.statement}
        aside={
          <dl className="t-mono space-y-2 text-ink/60">
            <div className="flex justify-between gap-4 border-b border-ink/15 pb-2"><dt>Founded</dt><dd className="text-ink">{SITE.founded}</dd></div>
            <div className="flex justify-between gap-4 border-b border-ink/15 pb-2"><dt>Based in</dt><dd className="text-ink">{SITE.location}</dd></div>
            <div className="flex justify-between gap-4"><dt>Focus</dt><dd className="text-right text-ink">Products & engineering</dd></div>
          </dl>
        }
      />

      <div className="border-y border-bone/10 bg-obsidian py-6 text-bone">
        <Marquee
          className="font-display text-[clamp(2rem,5vw,4.5rem)] font-semibold tracking-[-0.04em]"
          items={["Engineering the Future", "Product thinking", "Secure by design", "Built to last"]}
        />
      </div>

      {/* Why we exist — editorial spread */}
      <section className="bg-obsidian text-bone" aria-labelledby="why-title">
        <div className="frame grid-editorial gap-y-12 py-24 md:py-40">
          <div className="col-span-4 md:col-span-3">
            <Annotation index="01">Why we exist</Annotation>
          </div>
          <div className="col-span-4 md:col-span-8 md:col-start-5">
            <h2 id="why-title" className="font-display text-[clamp(1.9rem,4vw,4rem)] font-medium leading-[1.05] tracking-[-0.035em]">
              <RevealText text="Too much software is delivered, then abandoned. We think it deserves engineers who stay — and a company that intends to build products of its own." />
            </h2>
          </div>
        </div>
      </section>

      {/* Vision / Mission */}
      <section className="bg-graphite text-bone" aria-label="Vision and mission">
        <div className="frame grid grid-cols-1 md:grid-cols-2">
          <FadeIn className="border-b border-bone/10 py-20 md:border-b-0 md:border-r md:py-32 md:pr-16">
            <p className="t-mono text-coral">Vision</p>
            <p className="t-serif mt-8 text-[clamp(1.8rem,3.2vw,3rem)] leading-[1.08]">
              To become a recognised technology product company, trusted by the businesses that run on what we build.
            </p>
          </FadeIn>
          <FadeIn delay={0.1} className="py-20 md:py-32 md:pl-16">
            <p className="t-mono text-coral">Mission</p>
            <p className="t-serif mt-8 text-[clamp(1.8rem,3.2vw,3rem)] leading-[1.08]">
              To engineer digital products, software and secure systems with the rigour of a product company — for our clients and for ourselves.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Engineering philosophy */}
      <section className="bg-bone text-ink" aria-labelledby="beliefs-title">
        <div className="frame py-24 md:py-36">
          <Annotation index="02">Engineering philosophy</Annotation>
          <h2 id="beliefs-title" className="t-h1 mt-6 max-w-[14ch]"><RevealText text="What we believe about building software." /></h2>
          <ol className="mt-16">
            {BELIEFS.map((b, i) => (
              <FadeIn as="li" key={b.t} className="grid grid-cols-1 gap-4 border-t border-ink/15 py-10 md:grid-cols-12 md:gap-8">
                <span aria-hidden className="font-display text-6xl font-semibold leading-none tracking-[-0.06em] text-coral md:col-span-2">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="t-h2 md:col-span-4">{b.t}</h3>
                <p className="text-lg text-ink/75 md:col-span-5 md:col-start-8">{b.b}</p>
              </FadeIn>
            ))}
          </ol>
        </div>
      </section>

      {/* Verifiable facts */}
      <section className="bg-obsidian text-bone" aria-labelledby="facts-title">
        <div className="frame grid-editorial gap-y-10 py-24 md:py-32">
          <div className="col-span-4 md:col-span-5">
            <Annotation index="03">On the record</Annotation>
            <h2 id="facts-title" className="t-h2 mt-6">Small, new and honest about it.</h2>
            <p className="mt-6 max-w-md text-mist">
              We are an early-stage company. We would rather tell you exactly where we are than decorate this page with logos and numbers we have not earned yet.
            </p>
          </div>
          <dl className="col-span-4 border-t border-bone/10 md:col-span-6 md:col-start-7">
            {[
              ["Legal name", SITE.legalName],
              ["Registration", SITE.registration],
              ["Location", SITE.location],
              ["Products", "LeakGuard, Coreflow — in development"],
              ["Contact", SITE.email],
            ].map(([k, v]) => (
              <div key={k} className="grid grid-cols-1 gap-1 border-b border-bone/10 py-4 sm:grid-cols-[10rem_1fr]">
                <dt className="t-mono text-ash">{k}</dt>
                <dd className="break-words">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="frame flex flex-wrap gap-8 pb-24">
          <TextLink href="/approach">How we work</TextLink>
          <TextLink href="/careers">Careers</TextLink>
        </div>
      </section>

      <ClosingCTA />
    </>
  );
}
