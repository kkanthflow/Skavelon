import HomeHero from "@/components/home/HomeHero";
import Philosophy from "@/components/home/Philosophy";
import Capabilities from "@/components/home/Capabilities";
import ProductEcosystem from "@/components/home/ProductEcosystem";
import SelectedWork from "@/components/home/SelectedWork";
import ApproachTrack from "@/components/ApproachTrack";
import { Annotation, ClosingCTA, TextLink } from "@/components/kit";
import { FadeIn, RevealText } from "@/components/motion/Reveal";
import { SITE } from "@/content/site";

function ApproachSection() {
  return (
    <section className="relative bg-graphite text-bone" aria-labelledby="approach-title">
      <div className="frame pt-28 md:pt-40">
        <div className="grid-editorial items-end gap-y-8 pb-12 lg:pb-0">
          <div className="col-span-4 md:col-span-8">
            <Annotation index="05">Engineering approach</Annotation>
            <h2 id="approach-title" className="t-display mt-6">
              <RevealText text="Six steps." className="block" />
              <RevealText text="No surprises." className="t-serif block text-coral" delay={0.15} />
            </h2>
          </div>
          <div className="col-span-4 space-y-6 md:col-span-4">
            <p className="text-lg text-mist">A process designed so you always know what is happening, why, and what comes next.</p>
            <TextLink href="/approach">The full approach</TextLink>
          </div>
        </div>
      </div>
      <div className="frame lg:px-0 lg:max-w-none">
        <ApproachTrack />
      </div>
      <div className="h-20 lg:h-0" />
    </section>
  );
}

function Story() {
  const blocks = [
    { k: "Who we are", v: "A technology company founded in 2026 in Puducherry, India — engineers who design, build and secure software." },
    { k: "Why we exist", v: "Because too much software is delivered and abandoned. We think it should be engineered to last, and owned with care." },
    { k: "Vision", v: "To become a recognised technology product company whose products are trusted by the businesses that run on them." },
    { k: "Mission", v: "Engineer digital products, software and secure systems with the rigour of a product company — for our clients and for ourselves." },
  ];
  return (
    <section className="grain relative bg-obsidian text-bone" aria-labelledby="story-title">
      <div className="frame py-28 md:py-44">
        <Annotation index="06">Company story</Annotation>
        <h2 id="story-title" className="mt-10 max-w-[18ch] font-display text-[clamp(2.2rem,5.5vw,5.75rem)] font-medium leading-[1] tracking-[-0.04em]">
          <RevealText text="A services company today." className="block" />
          <RevealText text="A product company by design." className="t-serif block text-coral" delay={0.2} />
        </h2>
        <div className="grid-editorial mt-20 gap-y-12 md:mt-28">
          {blocks.map((b, i) => (
            <FadeIn key={b.k} delay={i * 0.08} className={`col-span-4 md:col-span-3 ${i % 2 ? "md:mt-16" : ""}`}>
              <p className="t-mono text-coral">{b.k}</p>
              <p className="mt-4 text-lg leading-snug text-bone/85">{b.v}</p>
            </FadeIn>
          ))}
        </div>
        <div className="mt-20 flex flex-col justify-between gap-6 border-t border-bone/10 pt-8 md:flex-row md:items-center">
          <p className="t-mono text-ash">{SITE.registration}</p>
          <TextLink href="/about">More about Skavelon</TextLink>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <HomeHero />
      <Philosophy />
      <Capabilities />
      <ProductEcosystem />
      <SelectedWork />
      <ApproachSection />
      <Story />
      <ClosingCTA />
    </>
  );
}
