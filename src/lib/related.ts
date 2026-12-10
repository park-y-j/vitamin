import type { Product } from "@/lib/content";
import type { SituationLink } from "@/lib/situations";

function sameKind(product: Product) {
  if (product.guideSlug) return `guide:${product.guideSlug}`;
  const line = product.lines.find((item) => item.ingredientSlug);
  if (line?.ingredientSlug) return `ingredient:${line.ingredientSlug}`;
  return `product:${product.slug}`;
}

export function productsForSituation(products: Product[], links: SituationLink[]) {
  const guideSlugs = new Set(
    links
      .filter((link) => link.to === "/vitamins/$slug" || link.to === "/minerals/$slug" || link.to === "/functions/$slug")
      .map((link) => link.slug),
  );
  const ingredientSlugs = new Set(links.filter((link) => link.to === "/ingredients/$slug").map((link) => link.slug));
  const matched = products.filter(
    (product) =>
      (product.guideSlug && guideSlugs.has(product.guideSlug)) ||
      product.lines.some((line) => line.ingredientSlug && ingredientSlugs.has(line.ingredientSlug)),
  );
  const seen = new Set<string>();
  return matched.filter((product) => {
    const key = sameKind(product);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
