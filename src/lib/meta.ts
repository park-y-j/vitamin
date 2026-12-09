import { site } from "@/lib/site";

export function pageMeta(title: string, description: string, path: string) {
  const documentTitle = path === "/" ? title : `${title} | ${site.name}`;
  const href = `${site.origin}${path}`;
  return {
    meta: [
      { title: documentTitle },
      { name: "description", content: description },
      { property: "og:title", content: documentTitle },
      { property: "og:description", content: description },
      { property: "og:url", content: href },
    ],
    links: [{ rel: "canonical", href }],
  };
}

export function noIndexMeta(title: string, path: string) {
  return {
    meta: [
      { title: `${title} | ${site.name}` },
      { name: "robots", content: "noindex" },
    ],
    links: [{ rel: "canonical", href: `${site.origin}${path}` }],
  };
}
