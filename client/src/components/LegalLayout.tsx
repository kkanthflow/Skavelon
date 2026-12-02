import type { ReactNode } from "react";
import type { Crumb } from "@/content/routes";
import { Annotation, Breadcrumbs } from "./kit";

export interface LegalSection {
  id: string;
  title: string;
  body: ReactNode;
}

/** Light editorial reading layout for legal documents, with a sticky contents rail. */
export default function LegalLayout({
  crumbs,
  title,
  updated,
  intro,
  sections,
}: {
  crumbs: Crumb[];
  title: string;
  updated: string;
  intro: ReactNode;
  sections: LegalSection[];
}) {
  return (
    <div className="bg-bone text-ink">
      <header className="frame pb-12 pt-[calc(var(--header-h)+3rem)] md:pb-20">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Breadcrumbs crumbs={crumbs} />
          <Annotation index="§">Legal</Annotation>
        </div>
        <h1 className="t-display mt-16 md:mt-24">{title}</h1>
        <p className="t-mono mt-6 text-ink/55">Last updated — {updated}</p>
      </header>
      <div className="frame grid-editorial gap-y-12 border-t border-ink/15 pb-28 pt-12">
        <nav aria-label="Contents" className="col-span-4 md:col-span-3">
          <ol className="t-mono space-y-2 text-ink/55 md:sticky md:top-28">
            {sections.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="hover:text-coral">
                  {String(i + 1).padStart(2, "0")} {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="prose-skv col-span-4 md:col-span-8 md:col-start-5">
          <div className="t-lede mb-8 text-ink/80">{intro}</div>
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`}>
              <h2 id={`${s.id}-h`}>
                <span className="t-mono mr-3 align-middle text-coral">{String(i + 1).padStart(2, "0")}</span>
                {s.title}
              </h2>
              {s.body}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
