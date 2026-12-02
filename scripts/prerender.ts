/**
 * Build step (runs after `vite build`): writes one static HTML file per route
 * with route-specific <head> metadata, JSON-LD and crawlable fallback content,
 * plus sitemap.xml and a noindex 404.html. Vercel serves `about.html` for
 * `/about` via `cleanUrls`, so crawlers and social previews that do not run
 * JavaScript still receive correct, unique metadata.
 */
import fs from "node:fs";
import path from "node:path";
import { ALL_ROUTES, NOT_FOUND_META, allJsonLd, canonical, fullTitle, type RouteMeta } from "../client/src/content/routes";
import { SITE, NAV } from "../client/src/content/site";

const OUT = path.resolve(import.meta.dirname, "..", "dist", "public");
const template = fs.readFileSync(path.join(OUT, "index.html"), "utf8");

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
// JSON inside <script>: escape "<" so content can never close the tag.
const jsonForScript = (o: unknown) => JSON.stringify(o).replace(/</g, "\\u003c");

if (!template.includes("<!--SEO:START-->") || !template.includes("<!--PRERENDER-->")) {
  throw new Error("prerender: markers missing from dist/public/index.html");
}

function render(meta: RouteMeta) {
  const title = esc(fullTitle(meta));
  const desc = esc(meta.description);
  const url = canonical(meta);
  const head = [
    `<title>${title}</title>`,
    `<meta name="description" content="${desc}" />`,
    `<meta name="robots" content="${meta.noindex ? "noindex, follow" : "index, follow"}" />`,
    meta.noindex ? "" : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${desc}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${desc}" />`,
    ...allJsonLd(meta).map((b) => `<script type="application/ld+json" data-skv-ld>${jsonForScript(b)}</script>`),
  ]
    .filter(Boolean)
    .join("\n    ");

  const crumbs =
    meta.crumbs.length > 1
      ? `<nav aria-label="Breadcrumb">${meta.crumbs.map((c) => `<a href="${c.path}">${esc(c.name)}</a>`).join(" / ")}</nav>`
      : "";
  const body = `<div class="skv-prerender">${crumbs}<h1>${esc(meta.h1)}</h1><p>${desc}</p><nav aria-label="Primary">${NAV.map(
    (n) => `<a href="${n.href}">${esc(n.label)}</a>`,
  ).join("")}</nav></div>`;

  return template
    .replace(/<!--SEO:START-->[\s\S]*?<!--SEO:END-->/, head)
    .replace("<!--PRERENDER-->", body);
}

function outFile(p: string) {
  return p === "/" ? path.join(OUT, "index.html") : path.join(OUT, `${p.slice(1)}.html`);
}

for (const meta of ALL_ROUTES) {
  const file = outFile(meta.path);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, render(meta));
}
fs.writeFileSync(path.join(OUT, "404.html"), render(NOT_FOUND_META));

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ALL_ROUTES.filter((r) => !r.noindex)
  .map(
    (r) =>
      `  <url>\n    <loc>${canonical(r)}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${r.changefreq}</changefreq>\n    <priority>${r.priority.toFixed(1)}</priority>\n  </url>`,
  )
  .join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(OUT, "sitemap.xml"), sitemap);

console.log(`prerender: ${ALL_ROUTES.length} routes + 404.html + sitemap.xml written for ${SITE.url}`);
