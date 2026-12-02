import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { Annotation } from "../kit";

const STATEMENT =
  "Most software is built to be delivered. We build it to be depended on — with the patience of a product company, the rigour of a security team and the conviction that the best systems are the ones nobody has to think about.";

const EMPHASIS = new Set(["depended", "on", "product", "security", "nobody"]);

const PRINCIPLES = [
  { k: "Mindset", v: "Engineers first. We think in systems, failure modes and trade-offs." },
  { k: "Problem-solving", v: "We fall in love with the problem, not with a favourite technology." },
  { k: "Excellence", v: "Tested, reviewed, documented. Quality you can audit." },
  { k: "Long-term", v: "Every decision is weighed against the next five years, not the next demo." },
];

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const clean = word.replace(/[^a-z]/gi, "").toLowerCase();
  const em = EMPHASIS.has(clean);
  return (
    <motion.span style={{ opacity }} className={em ? "t-serif text-coral" : undefined}>
      {word}{" "}
    </motion.span>
  );
}

export default function Philosophy() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.75", "end 0.65"] });
  const words = STATEMENT.split(" ");

  return (
    <section ref={ref} className="relative bg-graphite text-bone" aria-labelledby="philosophy-title">
      <div className="frame py-28 md:py-44">
        <div className="grid-editorial gap-y-10">
          <div className="col-span-4 md:col-span-3">
            <div className="md:sticky md:top-32">
              <Annotation index="01">Philosophy</Annotation>
              <h2 id="philosophy-title" className="sr-only">Our philosophy</h2>
            </div>
          </div>
          <p className="col-span-4 font-display text-[clamp(1.9rem,4.2vw,4.25rem)] font-medium leading-[1.06] tracking-[-0.035em] md:col-span-9" aria-label={STATEMENT}>
            <span aria-hidden>
              {words.map((w, i) => (
                <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
              ))}
            </span>
          </p>
        </div>

        <dl className="mt-24 grid grid-cols-1 border-t border-bone/10 sm:grid-cols-2 lg:grid-cols-4 md:mt-36">
          {PRINCIPLES.map((p, i) => (
            <div key={p.k} className="border-b border-bone/10 py-8 sm:pr-8 lg:border-b-0 lg:border-r lg:last:border-r-0 lg:px-8 lg:first:pl-0">
              <dt className="t-mono flex items-center gap-3 text-ash">
                <span className="text-coral">0{i + 1}</span> {p.k}
              </dt>
              <dd className="mt-4 text-lg leading-snug text-bone/85">{p.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
