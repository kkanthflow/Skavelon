/**
 * Route + SEO registry. Shared by the client (useSEO) and the build-time
 * prerender script (scripts/prerender.ts) so every route ships unique,
 * crawlable <head> metadata, JSON-LD and a sitemap entry.
 * Keep this file free of browser/React imports.
 */
import { SITE } from "./site";
import { SERVICES } from "./services";
import { PRODUCTS } from "./products";
import { CASE_STUDIES } from "./work";

export interface Crumb {
  name: string;
  path: string;
}

export interface RouteMeta {
  path: string;
  title: string; // without brand suffix
  description: string;
  h1: string;
  crumbs: Crumb[];
  priority: number;
  changefreq: "weekly" | "monthly" | "yearly";
  jsonLd?: Record<string, unknown>[];
  noindex?: boolean;
}

const HOME: Crumb = { name: "Home", path: "/" };
const abs = (p: string) => `${SITE.url}${p === "/" ? "" : p}`;

export const ORG_ID = `${SITE.url}/#organization`;

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE.legalName,
    alternateName: SITE.name,
    url: SITE.url,
    logo: `${SITE.url}/logo-new.png`,
    slogan: SITE.tagline,
    description: SITE.statement,
    foundingDate: SITE.founded,
    email: SITE.email,
    address: { "@type": "PostalAddress", addressRegion: "Puducherry", addressCountry: "IN" },
    sameAs: SITE.socials.map((s) => s.href),
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-6385582453",
      email: SITE.email,
      contactType: "sales",
      availableLanguage: ["English"],
    },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE.url}/#website`,
    url: SITE.url,
    name: SITE.name,
    publisher: { "@id": ORG_ID },
    inLanguage: "en",
  };
}

export function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: abs(c.path),
    })),
  };
}

function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

const STATIC_ROUTES: RouteMeta[] = [
  {
    path: "/",
    title: "Skavelon — Engineering the Future",
    description:
      "Skavelon engineers digital products, custom software, web and mobile applications and secure technology — and builds products of its own.",
    h1: "We engineer what comes next.",
    crumbs: [HOME],
    priority: 1,
    changefreq: "weekly",
    jsonLd: [organizationSchema(), websiteSchema()],
  },
  {
    path: "/services",
    title: "Services — Software, Web, Mobile, Cybersecurity & IT Consulting",
    description:
      "Custom software development, web application development, mobile app development, cybersecurity and IT consulting from Skavelon.",
    h1: "Five disciplines. One engineering standard.",
    crumbs: [HOME, { name: "Services", path: "/services" }],
    priority: 0.9,
    changefreq: "monthly",
  },
  {
    path: "/products",
    title: "Products — LeakGuard & Coreflow",
    description:
      "Skavelon's own technology products: LeakGuard for data loss prevention and Coreflow for business operations. Both currently in development.",
    h1: "We build products of our own.",
    crumbs: [HOME, { name: "Products", path: "/products" }],
    priority: 0.9,
    changefreq: "monthly",
  },
  {
    path: "/work",
    title: "Work & Case Studies",
    description:
      "Case studies from Skavelon's engineering programmes. Search and filter by discipline. Internal product work is clearly labelled.",
    h1: "Work",
    crumbs: [HOME, { name: "Work", path: "/work" }],
    priority: 0.7,
    changefreq: "monthly",
  },
  {
    path: "/approach",
    title: "Our Approach — Discovery to Evolution",
    description:
      "How Skavelon engineers software: discovery, strategy, design, engineering, deployment and evolution. A process built for clarity and long-term ownership.",
    h1: "How we engineer.",
    crumbs: [HOME, { name: "Approach", path: "/approach" }],
    priority: 0.7,
    changefreq: "monthly",
  },
  {
    path: "/about",
    title: "About Skavelon",
    description:
      "Skavelon is a product-driven technology company founded in 2026 in Puducherry, India. Our vision, mission and engineering philosophy.",
    h1: "A technology company that intends to build its own future.",
    crumbs: [HOME, { name: "About", path: "/about" }],
    priority: 0.7,
    changefreq: "monthly",
    jsonLd: [{ "@context": "https://schema.org", "@type": "AboutPage", url: abs("/about"), about: { "@id": ORG_ID } }],
  },
  {
    path: "/careers",
    title: "Careers",
    description: "Work with Skavelon. See current openings or introduce yourself to our engineering team.",
    h1: "Careers",
    crumbs: [HOME, { name: "Careers", path: "/careers" }],
    priority: 0.5,
    changefreq: "monthly",
  },
  {
    path: "/contact",
    title: "Contact — Start a Project",
    description:
      "Start a project with Skavelon. Tell us about your software, web, mobile, cybersecurity or consulting needs and we will respond within 24–48 business hours.",
    h1: "Have something worth building?",
    crumbs: [HOME, { name: "Contact", path: "/contact" }],
    priority: 0.8,
    changefreq: "yearly",
    jsonLd: [{ "@context": "https://schema.org", "@type": "ContactPage", url: abs("/contact"), about: { "@id": ORG_ID } }],
  },
  {
    path: "/privacy",
    title: "Privacy Policy",
    description: "How Skavelon collects, uses and protects personal information submitted through this website.",
    h1: "Privacy Policy",
    crumbs: [HOME, { name: "Privacy Policy", path: "/privacy" }],
    priority: 0.2,
    changefreq: "yearly",
  },
  {
    path: "/terms",
    title: "Terms and Conditions",
    description: "The terms that apply to your use of the Skavelon website.",
    h1: "Terms and Conditions",
    crumbs: [HOME, { name: "Terms and Conditions", path: "/terms" }],
    priority: 0.2,
    changefreq: "yearly",
  },
];

const SERVICE_ROUTES: RouteMeta[] = SERVICES.map((s) => {
  const crumbs = [HOME, { name: "Services", path: "/services" }, { name: s.name, path: s.path }];
  return {
    path: s.path,
    title: s.seoTitle,
    description: s.seoDescription,
    h1: `${s.headline} ${s.headlineAccent}`,
    crumbs,
    priority: 0.8,
    changefreq: "monthly" as const,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: s.name,
        serviceType: s.name,
        description: s.seoDescription,
        url: abs(s.path),
        provider: { "@id": ORG_ID },
        areaServed: "Worldwide",
      },
      faqSchema(s.faqs),
    ],
  };
});

const PRODUCT_ROUTES: RouteMeta[] = PRODUCTS.map((p) => ({
  path: `/products/${p.slug}`,
  title: `${p.name} — ${p.category}`,
  description: p.seoDescription,
  h1: p.name,
  crumbs: [HOME, { name: "Products", path: "/products" }, { name: p.name, path: `/products/${p.slug}` }],
  priority: 0.8,
  changefreq: "monthly" as const,
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: p.name,
      applicationCategory: "BusinessApplication",
      description: p.description,
      url: abs(`/products/${p.slug}`),
      publisher: { "@id": ORG_ID },
      creativeWorkStatus: p.status,
    },
  ],
}));

const WORK_ROUTES: RouteMeta[] = CASE_STUDIES.map((c) => ({
  path: `/work/${c.slug}`,
  title: `${c.title} — ${c.client}`,
  description: c.seoDescription,
  h1: c.title,
  crumbs: [HOME, { name: "Work", path: "/work" }, { name: c.title, path: `/work/${c.slug}` }],
  priority: 0.6,
  changefreq: "monthly" as const,
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: c.title,
      description: c.summary,
      author: { "@id": ORG_ID },
      publisher: { "@id": ORG_ID },
      url: abs(`/work/${c.slug}`),
    },
  ],
}));

export const NOT_FOUND_META: RouteMeta = {
  path: "/404",
  title: "Page not found",
  description: "This page does not exist. Find your way back to Skavelon.",
  h1: "Page not found",
  crumbs: [HOME],
  priority: 0,
  changefreq: "yearly",
  noindex: true,
};

export const ALL_ROUTES: RouteMeta[] = [...STATIC_ROUTES, ...SERVICE_ROUTES, ...PRODUCT_ROUTES, ...WORK_ROUTES];

export function getRouteMeta(path: string): RouteMeta {
  const clean = path.split(/[?#]/)[0].replace(/\/+$/, "") || "/";
  return ALL_ROUTES.find((r) => r.path === clean) ?? NOT_FOUND_META;
}

export function fullTitle(meta: RouteMeta) {
  return meta.path === "/" ? meta.title : `${meta.title} | Skavelon`;
}

export function canonical(meta: RouteMeta) {
  return abs(meta.path);
}

export function allJsonLd(meta: RouteMeta) {
  const blocks = [...(meta.jsonLd ?? [])];
  if (meta.crumbs.length > 1) blocks.push(breadcrumbSchema(meta.crumbs));
  return blocks;
}
