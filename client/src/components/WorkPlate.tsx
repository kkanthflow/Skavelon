import type { CaseStudy } from "@/content/work";
import { getProduct } from "@/content/products";
import { ProductMark } from "./visuals";

/** Visual plate for a case study: cover image for client work, identity mark for internal products. */
export default function WorkPlate({ c, className = "", eager = false }: { c: CaseStudy; className?: string; eager?: boolean }) {
  if (c.cover) {
    return (
      <img
        src={c.cover.src}
        alt={c.cover.alt}
        width={c.cover.width}
        height={c.cover.height}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }
  const p = c.productSlug ? getProduct(c.productSlug) : undefined;
  return (
    <div className={`relative flex h-full w-full items-center justify-center bg-obsidian text-bone ${className}`}>
      <div className="bg-drafting absolute inset-0 opacity-70" aria-hidden />
      <span className="t-mono absolute left-5 top-5 text-ash">{c.kind}</span>
      <span className="t-mono absolute bottom-5 right-5 text-ash">{c.year}</span>
      <div className="relative w-[46%] max-w-[16rem]">{p && <ProductMark code={p.code} tone={p.tone} />}</div>
    </div>
  );
}
