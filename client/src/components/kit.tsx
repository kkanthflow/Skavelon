import { Link } from "wouter";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Crumb } from "@/content/routes";
import { RevealText } from "./motion/Reveal";
import type { ProductStatus } from "@/content/products";

/* ---------------------------------------------------------------------------
   Brand mark: the existing Skavelon badge + a typeset wordmark.
--------------------------------------------------------------------------- */
export function Logo({ size = 36, wordmark = true, className = "" }: { size?: number; wordmark?: boolean; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <img
        src="/brand/logo-64.webp"
        srcSet="/brand/logo-64.webp 64w, /brand/logo-128.webp 128w"
        sizes={`${size}px`}
        width={size}
        height={size}
        alt=""
        className="rounded-full"
        decoding="async"
      />
      {wordmark && (
        <span className="font-display text-[1.05rem] font-semibold tracking-[0.32em] uppercase leading-none">
          Skavelon
        </span>
      )}
    </span>
  );
}

/* ---------------------------------------------------------------------------
   Annotation: the mono "engineering drawing" label used across the system.
--------------------------------------------------------------------------- */
export function Annotation({ index, children, className = "" }: { index?: string; children: ReactNode; className?: string }) {
  return (
    <p className={`t-mono flex items-center gap-3 ${className}`}>
      {index && <span className="text-coral">[{index}]</span>}
      <span className="opacity-70">{children}</span>
    </p>
  );
}

/* ---------------------------------------------------------------------------
   Buttons / links
--------------------------------------------------------------------------- */
type BtnVariant = "primary" | "ghost" | "dark";
const btnBase =
  "group relative inline-flex items-center gap-4 overflow-hidden rounded-full pl-6 pr-2 py-2 text-[0.95rem] font-medium tracking-tight transition-colors duration-300";
const btnVariants: Record<BtnVariant, string> = {
  primary: "bg-coral text-obsidian hover:bg-bone",
  ghost: "border border-current/25 hover:border-current",
  dark: "bg-obsidian text-bone hover:bg-coral hover:text-obsidian",
};

function BtnInner({ children, variant }: { children: ReactNode; variant: BtnVariant }) {
  return (
    <>
      <span>{children}</span>
      <span
        className={`flex h-9 w-9 items-center justify-center overflow-hidden rounded-full ${
          variant === "primary" ? "bg-obsidian text-bone" : variant === "dark" ? "bg-bone text-obsidian" : "bg-current/10"
        }`}
      >
        <span className="relative block h-4 w-4">
          <ArrowUpRight className="absolute inset-0 h-4 w-4 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-5 group-hover:-translate-y-5" />
          <ArrowUpRight className="absolute inset-0 h-4 w-4 -translate-x-5 translate-y-5 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0 group-hover:translate-y-0" />
        </span>
      </span>
    </>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  external = false,
}: {
  href: string;
  children: ReactNode;
  variant?: BtnVariant;
  className?: string;
  external?: boolean;
}) {
  const cls = `${btnBase} ${btnVariants[variant]} ${className}`;
  if (external || href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("http")) {
    return (
      <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        <BtnInner variant={variant}>{children}</BtnInner>
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      <BtnInner variant={variant}>{children}</BtnInner>
    </Link>
  );
}

export function TextLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={`group inline-flex items-center gap-2 font-medium ${className}`}>
      <span className="link-sweep pb-0.5">{children}</span>
      <ArrowUpRight className="h-4 w-4 text-coral transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </Link>
  );
}

/* ---------------------------------------------------------------------------
   Breadcrumbs (visible; JSON-LD is emitted by the SEO layer)
--------------------------------------------------------------------------- */
export function Breadcrumbs({ crumbs, className = "" }: { crumbs: Crumb[]; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="t-mono flex flex-wrap items-center gap-x-2 gap-y-1">
        {crumbs.map((c, i) => {
          const last = i === crumbs.length - 1;
          return (
            <li key={c.path} className="flex items-center gap-2">
              {last ? (
                <span aria-current="page" className="opacity-90">{c.name}</span>
              ) : (
                <>
                  <Link href={c.path} className="opacity-50 transition-opacity hover:opacity-100">{c.name}</Link>
                  <span className="opacity-30" aria-hidden>/</span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/* ---------------------------------------------------------------------------
   Marquee
--------------------------------------------------------------------------- */
export function Marquee({ items, className = "", separator = "✳" }: { items: string[]; className?: string; separator?: string }) {
  const row = (hidden: boolean) => (
    <div className="marquee__track" aria-hidden={hidden || undefined}>
      {items.map((it, i) => (
        <span key={i} className="flex items-center gap-12 whitespace-nowrap">
          <span>{it}</span>
          <span className="text-coral" aria-hidden>{separator}</span>
        </span>
      ))}
    </div>
  );
  return (
    <div className={`marquee ${className}`}>
      {row(false)}
      {row(true)}
    </div>
  );
}

/* ---------------------------------------------------------------------------
   Status pill (product / case study status)
--------------------------------------------------------------------------- */
export function StatusPill({ status, className = "" }: { status: ProductStatus | string; className?: string }) {
  return (
    <span className={`t-mono inline-flex items-center gap-2 rounded-full border border-current/20 px-3 py-1 ${className}`}>
      <span className="relative flex h-1.5 w-1.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-coral opacity-60" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-coral" />
      </span>
      {status}
    </span>
  );
}

/* ---------------------------------------------------------------------------
   Page hero — interior pages share the skeleton; each page passes its own
   composition through `aside` and `children` so no two heroes look alike.
--------------------------------------------------------------------------- */
export function PageHero({
  crumbs,
  index,
  label,
  title,
  accent,
  lede,
  aside,
  children,
  tone = "dark",
}: {
  crumbs: Crumb[];
  index: string;
  label: string;
  title: string;
  accent?: string;
  lede?: string;
  aside?: ReactNode;
  children?: ReactNode;
  tone?: "dark" | "light";
}) {
  const light = tone === "light";
  return (
    <header
      className={`relative overflow-hidden pt-[calc(var(--header-h)+3rem)] pb-16 md:pb-24 ${
        light ? "bg-bone text-ink" : "grain bg-obsidian text-bone"
      }`}
    >
      <div className={`pointer-events-none absolute inset-0 ${light ? "bg-drafting-light" : "bg-drafting"} [mask-image:linear-gradient(to_bottom,black,transparent_85%)]`} aria-hidden />
      <div className="frame relative z-[2]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Breadcrumbs crumbs={crumbs} />
          <Annotation index={index}>{label}</Annotation>
        </div>
        <div className="grid-editorial mt-14 md:mt-24 items-end gap-y-10">
          <div className="col-span-4 md:col-span-8">
            <h1 className="t-display">
              <RevealText text={title} immediate className="block" />
              {accent && <RevealText text={accent} immediate delay={0.2} className="t-serif block text-coral" />}
            </h1>
          </div>
          {aside && <div className="col-span-4 md:col-span-4 md:pb-3">{aside}</div>}
        </div>
        {lede && (
          <div className="grid-editorial mt-10 md:mt-16">
            <p className={`t-lede col-span-4 md:col-span-6 md:col-start-7 ${light ? "text-ink/75" : "text-mist"}`}>{lede}</p>
          </div>
        )}
        {children}
      </div>
    </header>
  );
}

/* ---------------------------------------------------------------------------
   Closing call-to-action — shared final beat of every page.
--------------------------------------------------------------------------- */
export function ClosingCTA({
  title = "Have something worth building?",
  body = "Tell us what you are working on. We will reply within 24–48 business hours with honest next steps — even if that means pointing you somewhere else.",
  href = "/contact",
  cta = "Start a project",
}: {
  title?: string;
  body?: string;
  href?: string;
  cta?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-coral text-obsidian" aria-labelledby="closing-cta">
      <div className="frame py-24 md:py-36">
        <Annotation index="→" className="text-obsidian">Next step</Annotation>
        <h2 id="closing-cta" className="t-display mt-8 max-w-[14ch]">
          <RevealText text={title} />
        </h2>
        <div className="mt-12 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p className="t-lede max-w-xl text-obsidian/80">{body}</p>
          <ButtonLink href={href} variant="dark">{cta}</ButtonLink>
        </div>
      </div>
    </section>
  );
}
