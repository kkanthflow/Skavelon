import { useEffect } from "react";
import { allJsonLd, canonical, fullTitle, getRouteMeta } from "@/content/routes";

function setMeta(attr: "name" | "property", key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", value);
}

function setLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

/**
 * Applies per-route metadata from the shared route registry on every client
 * navigation. The same data is written into static HTML at build time by
 * scripts/prerender.ts, so crawlers that do not run JavaScript see it too.
 */
export function useRouteSEO(path: string) {
  useEffect(() => {
    const meta = getRouteMeta(path);
    const title = fullTitle(meta);
    const url = canonical(meta);

    document.title = title;
    setMeta("name", "description", meta.description);
    setMeta("name", "robots", meta.noindex ? "noindex, follow" : "index, follow");
    setLink("canonical", url);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", meta.description);
    setMeta("property", "og:url", url);
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", meta.description);

    document.head.querySelectorAll('script[data-skv-ld]').forEach((n) => n.remove());
    for (const block of allJsonLd(meta)) {
      const s = document.createElement("script");
      s.type = "application/ld+json";
      s.setAttribute("data-skv-ld", "");
      s.textContent = JSON.stringify(block);
      document.head.appendChild(s);
    }
  }, [path]);
}
