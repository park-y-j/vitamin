import { articles } from "@/lib/articles";
import { compareBoards } from "@/lib/compares";
import { conditions } from "@/lib/conditions";
import { seedGuides, seedIngredients, seedProducts } from "@/lib/content";
import { site } from "@/lib/site";
import { situations } from "@/lib/situations";

function guidePath(kind: string, slug: string) {
  if (kind === "vitamin") return `/vitamins/${slug}`;
  if (kind === "mineral") return `/minerals/${slug}`;
  return `/functions/${slug}`;
}

export function publicPaths() {
  const paths = [
    "/",
    "/articles",
    "/vitamins",
    "/minerals",
    "/functions",
    "/products",
    "/compare",
    "/situations",
    "/conditions",
    "/ingredients",
    "/contents",
    "/about",
    "/contact",
    "/privacy",
    "/disclaimer",
    "/affiliate",
    "/sources",
  ];
  for (const item of articles) paths.push(`/articles/${item.slug}`);
  for (const item of seedGuides) paths.push(guidePath(item.kind, item.slug));
  for (const item of seedIngredients) paths.push(`/ingredients/${item.slug}`);
  for (const item of seedProducts) paths.push(`/products/${item.slug}`);
  for (const item of compareBoards) paths.push(`/compare/${item.slug}`);
  for (const item of situations) paths.push(`/situations/${item.slug}`);
  for (const item of conditions) paths.push(`/conditions/${item.slug}`);
  return [...new Set(paths)];
}

function escapeXml(value: string) {
  return value.replaceAll("&", "&").replaceAll("<", "<").replaceAll(">", ">");
}

export function sitemapXml() {
  const body = publicPaths()
    .map((path) => `  <url><loc>${escapeXml(site.origin + path)}</loc></url>`)
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
}

export function robotsTxt() {
  return `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /saved\n\nSitemap: ${site.origin}/sitemap.xml\n`;
}
