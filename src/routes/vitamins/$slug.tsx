import { createFileRoute } from "@tanstack/react-router";
import { GuideView, Missing } from "@/components/guide-view";
import { useLibrary } from "@/lib/catalog";

export const Route = createFileRoute("/vitamins/$slug")({ component: VitaminDetail });

function VitaminDetail() {
  const { slug } = Route.useParams();
  const { guides, products } = useLibrary();
  const guide = guides.find((item) => item.kind === "vitamin" && item.slug === slug);
  if (!guide) return <Missing label="가이드" />;
  return <GuideView guide={guide} products={products} />;
}
