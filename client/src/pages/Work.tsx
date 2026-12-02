import { useEffect, useMemo, useState } from "react";
import { Link, useSearch, useLocation } from "wouter";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { CASE_STUDIES, WORK_CATEGORIES, type WorkCategory } from "@/content/work";
import { getRouteMeta } from "@/content/routes";
import { ClosingCTA, PageHero } from "@/components/kit";
import WorkPlate from "@/components/WorkPlate";

/**
 * Searchable, filterable work library. Filter + query are reflected in the URL
 * (?type=&q=) so results are shareable and survive refresh.
 */
export default function Work() {
  const meta = getRouteMeta("/work");
  const search = useSearch();
  const [, navigate] = useLocation();
  const params = new URLSearchParams(search);
  const initialType = (params.get("type") as WorkCategory | null) ?? null;
  const [type, setType] = useState<WorkCategory | null>(WORK_CATEGORIES.includes(initialType as WorkCategory) ? initialType : null);
  const [q, setQ] = useState(params.get("q") ?? "");

  useEffect(() => {
    const next = new URLSearchParams();
    if (type) next.set("type", type);
    if (q.trim()) next.set("q", q.trim());
    const qs = next.toString();
    const target = `/work${qs ? `?${qs}` : ""}`;
    if (`/work${search ? `?${search}` : ""}` !== target) navigate(target, { replace: true });
  }, [type, q]); // eslint-disable-line react-hooks/exhaustive-deps

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    return CASE_STUDIES.filter((c) => {
      if (type && !c.categories.includes(type)) return false;
      if (!term) return true;
      return [c.title, c.client, c.summary, c.categories.join(" "), c.kind].join(" ").toLowerCase().includes(term);
    });
  }, [type, q]);

  const count = (cat: WorkCategory) => CASE_STUDIES.filter((c) => c.categories.includes(cat)).length;

  return (
    <>
      <PageHero
        crumbs={meta.crumbs}
        index="W"
        label="Work library"
        title="Work, documented"
        accent="honestly."
        lede="Skavelon was founded in 2026. Our library currently documents the products we are engineering in-house; client case studies will be added as engagements conclude and are approved for publication."
      />

      <section className="bg-obsidian text-bone" aria-labelledby="library-title">
        <h2 id="library-title" className="sr-only">Case study library</h2>
        <div className="frame pb-28">
          {/* Controls */}
          <div className="sticky top-[var(--header-h)] z-20 -mx-[var(--gutter)] border-y border-bone/10 bg-obsidian/90 px-[var(--gutter)] py-4 backdrop-blur-md">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div role="group" aria-label="Filter by discipline" className="flex flex-wrap gap-2">
                <button
                  type="button"
                  aria-pressed={type === null}
                  onClick={() => setType(null)}
                  className="t-mono rounded-full border border-bone/15 px-4 py-2 transition-colors aria-pressed:border-coral aria-pressed:bg-coral aria-pressed:text-obsidian hover:border-bone/50"
                >
                  All <span className="opacity-60">{CASE_STUDIES.length}</span>
                </button>
                {WORK_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={type === cat}
                    onClick={() => setType(type === cat ? null : cat)}
                    className="t-mono rounded-full border border-bone/15 px-4 py-2 transition-colors aria-pressed:border-coral aria-pressed:bg-coral aria-pressed:text-obsidian hover:border-bone/50"
                  >
                    {cat} <span className="opacity-60">{count(cat)}</span>
                  </button>
                ))}
              </div>
              <div className="relative w-full lg:w-80">
                <label htmlFor="work-search" className="sr-only">Search work</label>
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ash" aria-hidden />
                <input
                  id="work-search"
                  type="search"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search projects and products"
                  className="w-full rounded-full border border-bone/15 bg-transparent py-2.5 pl-11 pr-10 text-sm text-bone placeholder:text-ash focus:border-coral focus:outline-none"
                />
                {q && (
                  <button type="button" onClick={() => setQ("")} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-ash hover:text-bone">
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </div>

          <p className="t-mono mt-8 text-ash" role="status" aria-live="polite">
            {results.length} {results.length === 1 ? "entry" : "entries"}
            {type ? ` in ${type}` : ""}
            {q.trim() ? ` matching “${q.trim()}”` : ""}
          </p>

          {results.length === 0 ? (
            <div className="mt-10 border border-dashed border-bone/15 px-6 py-24 text-center">
              <p className="t-h2">Nothing here — yet.</p>
              <p className="mx-auto mt-4 max-w-md text-mist">
                {type === "Mobile"
                  ? "We have no published mobile case studies at the moment. Published work will appear here as soon as it is approved."
                  : "No entries match these filters. Try another discipline or clear your search."}
              </p>
              <button type="button" onClick={() => { setType(null); setQ(""); }} className="link-sweep mt-8 font-medium">
                Reset filters
              </button>
            </div>
          ) : (
            <ul className="mt-10 grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-2">
              <AnimatePresence mode="popLayout">
                {results.map((c, i) => (
                  <motion.li
                    key={c.slug}
                    layout
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className={i % 2 === 1 ? "md:mt-24" : ""}
                  >
                    <Link href={`/work/${c.slug}`} className="group block" data-cursor="Read">
                      <div className="aspect-[4/5] overflow-hidden rounded-sm">
                        <div className="h-full w-full transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]">
                          <WorkPlate c={c} />
                        </div>
                      </div>
                      <div className="mt-6 flex items-start justify-between gap-6">
                        <div>
                          <h3 className="t-h2 transition-colors group-hover:text-coral">{c.title}</h3>
                          <p className="mt-2 text-mist">{c.client}</p>
                        </div>
                        <span className="t-mono shrink-0 pt-2 text-ash">{c.status}</span>
                      </div>
                      <p className="t-mono mt-4 text-ash">{c.categories.join(" · ")}</p>
                    </Link>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          )}
        </div>
      </section>

      <ClosingCTA title="Could your project be next?" />
    </>
  );
}
