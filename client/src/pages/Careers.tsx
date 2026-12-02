import { getRouteMeta } from "@/content/routes";
import { SITE } from "@/content/site";
import { Annotation, ButtonLink, PageHero } from "@/components/kit";
import { FadeIn, RevealText } from "@/components/motion/Reveal";

const TRAITS = [
  { t: "You care how things are built", b: "Not just that they work today, but that someone can understand and change them next year." },
  { t: "You think about security", b: "You consider how something could fail or be misused before it ships." },
  { t: "You communicate in writing", b: "Clear notes, clear pull requests, clear decisions." },
  { t: "You want to build products", b: "You are excited by the idea of a company that owns what it makes." },
];

export default function Careers() {
  const meta = getRouteMeta("/careers");
  const subject = encodeURIComponent("Introduction — Careers at Skavelon");
  return (
    <>
      <PageHero
        crumbs={meta.crumbs}
        index="06"
        label="Careers"
        title="Build what comes next"
        accent="with us."
        lede="Skavelon is a young company with long-term ambitions. When we grow the team, we look for engineers and designers who want to build things that last."
      />

      {/* Openings — honest empty state */}
      <section className="bg-obsidian text-bone" aria-labelledby="open-title">
        <div className="frame pb-24 md:pb-32">
          <div className="border border-dashed border-bone/20 p-8 md:p-16">
            <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
              <div>
                <Annotation index="00">Open positions</Annotation>
                <h2 id="open-title" className="t-h1 mt-6">No open roles right now.</h2>
                <p className="mt-6 max-w-xl text-lg text-mist">
                  We are not actively hiring at the moment. If you believe you would be a strong fit, introduce yourself — we keep thoughtful introductions on file and reply when there is a genuine opportunity.
                </p>
              </div>
              <ButtonLink href={`mailto:${SITE.email}?subject=${subject}`}>Introduce yourself</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-bone text-ink" aria-labelledby="traits-title">
        <div className="frame py-24 md:py-36">
          <Annotation index="→">Who thrives here</Annotation>
          <h2 id="traits-title" className="t-display mt-6 max-w-[12ch]">
            <RevealText text="Engineers who" className="block" />
            <RevealText text="stay curious." className="t-serif block text-coral" delay={0.15} />
          </h2>
          <div className="mt-20 grid grid-cols-1 gap-x-16 gap-y-12 md:grid-cols-2">
            {TRAITS.map((t, i) => (
              <FadeIn key={t.t} delay={i * 0.06} className="border-t border-ink/15 pt-6">
                <span className="t-mono text-coral">0{i + 1}</span>
                <h3 className="t-h3 mt-4">{t.t}</h3>
                <p className="mt-3 text-ink/70">{t.b}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-graphite text-bone" aria-labelledby="how-title">
        <div className="frame grid-editorial gap-y-10 py-24 md:py-32">
          <div className="col-span-4 md:col-span-5">
            <Annotation index="✳">When you write to us</Annotation>
            <h2 id="how-title" className="t-h2 mt-6">What to include</h2>
          </div>
          <ul className="col-span-4 border-t border-bone/10 md:col-span-6 md:col-start-7">
            {["A few lines about you and what you want to build", "Links to work you are proud of — code, products or writing", "The kind of role you are looking for", "Where you are based and your availability"].map((x, i) => (
              <li key={x} className="flex gap-6 border-b border-bone/10 py-4">
                <span className="t-mono pt-1 text-coral">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-lg">{x}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
