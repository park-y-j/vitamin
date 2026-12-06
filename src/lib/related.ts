import type { Product } from "@/lib/content";
import type { SituationLink } from "@/lib/situations";

export function productsForSituation(products: Product[], links: SituationLink[]) {
  const guideSlugs = new Set(
    links
      .filter((link) => link.to === "/vitamins/$slug" || link.to === "/minerals/$slug" || link.to === "/functions/$slug")
      .map((link) => link.slug),
  );
  const ingredientSlugs = new Set(links.filter((link) => link.to === "/ingredients/$slug").map((link) => link.slug));
  return products.filter(
    (product) =>
      (product.guideSlug && guideSlugs.has(product.guideSlug)) ||
      product.lines.some((line) => line.ingredientSlug && ingredientSlugs.has(line.ingredientSlug)),
  );
}
