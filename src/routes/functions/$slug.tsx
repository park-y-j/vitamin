import { createFileRoute } from "@tanstack/react-router";
import { GuideView, Missing } from "@/components/guide-view";
import { useLibrary } from "@/lib/catalog";

export const Route = createFileRoute("/functions/$slug")({ component: FunctionDetail });

function FunctionDetail() {
  const { slug } = Route.useParams();
  const { guides, products } = useLibrary();
  const guide = guides.find((item) => item.kind === "function" && item.slug === slug);
  if (!guide) return <Missing label="가이드" />;
  return <GuideView guide={guide} products={products} />;
}
