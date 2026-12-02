import { getRouteMeta } from "@/content/routes";
import { APPROACH } from "@/content/approach";
import { Annotation, ClosingCTA, PageHero } from "@/components/kit";
import ApproachTrack from "@/components/ApproachTrack";
import { FadeIn, RevealText } from "@/components/motion/Reveal";

const COMMITMENTS = [
  { t: "You always see working software", b: "Progress is demonstrated with real, running increments — not status reports." },
  { t: "Decisions are written down", b: "Architecture and trade-off decisions are recorded with their reasoning, so nothing depends on memory." },
  { t: "Security from the first commit", b: "Threat modelling, dependency hygiene and least-privilege access are part of the build, not an audit at the end." },
  { t: "You own what we build", b: "Code, documentation and infrastructure access are handed over cleanly, as agreed in writing." },
];

export default function Approach() {
  const meta = getRouteMeta("/approach");
  return (
    <>
      <PageHero
        crumbs={meta.crumbs}
        index="A"
        label="Our approach"
        title="How we"
        accent="engineer."
        lede="Six stages, from the first conversation to years of evolution. Simple to describe, demanding to practise — and designed so you always know where your project stands."
        aside={
          <ol className="t-mono flex flex-wrap gap-x-3 gap-y-1 text-ash">
            {APPROACH.map((s, i) => (
              <li key={s.n}>{s.name}{i < APPROACH.length - 1 && <span className="ml-3 text-coral">→</span>}</li>
            ))}
          </ol>
        }
      />

      <section className="bg-graphite pt-16 text-bone" aria-label="The six stages">
        <div className="frame lg:max-w-none lg:px-0">
          <ApproachTrack />
        </div>
        <div className="h-16" />
      </section>

      {/* Detailed stage index (editorial, always readable) */}
      <section className="bg-bone text-ink" aria-labelledby="detail-title">
        <div className="frame py-24 md:py-36">
          <Annotation index="→">Stage by stage</Annotation>
          <h2 id="detail-title" className="t-h1 mt-6 max-w-[16ch]"><RevealText text="What happens, and what you receive." /></h2>
          <div className="mt-16 border-t border-ink/15">
            {APPROACH.map((s) => (
              <FadeIn key={s.n} className="grid grid-cols-1 gap-4 border-b border-ink/15 py-10 md:grid-cols-12 md:gap-8">
                <span className="t-mono text-coral md:col-span-1">{s.n}</span>
                <h3 className="t-h2 md:col-span-3">{s.name}</h3>
                <p className="text-lg text-ink/75 md:col-span-5">{s.body}</p>
                <ul className="t-mono space-y-1 text-ink/60 md:col-span-3">
                  {s.outputs.map((o) => <li key={o}>— {o}</li>)}
                </ul>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="grain bg-obsidian text-bone" aria-labelledby="commit-title">
        <div className="frame py-24 md:py-36">
          <Annotation index="✳">Commitments</Annotation>
          <h2 id="commit-title" className="t-display mt-6 max-w-[12ch]">
            <RevealText text="Things we will" className="block" />
            <RevealText text="always do." className="t-serif block text-coral" delay={0.15} />
          </h2>
          <div className="mt-20 grid grid-cols-1 gap-x-16 gap-y-14 md:grid-cols-2">
            {COMMITMENTS.map((c, i) => (
              <FadeIn key={c.t} delay={i * 0.06} className="border-t border-bone/15 pt-6">
                <h3 className="t-h3">{c.t}</h3>
                <p className="mt-3 text-mist">{c.b}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <ClosingCTA />
    </>
  );
}
