import { createFileRoute } from "@tanstack/react-router";
import { GuideView, Missing } from "@/components/guide-view";
import { useLibrary } from "@/lib/catalog";
import { seedGuides } from "@/lib/content";
import { pageMeta } from "@/lib/meta";

export const Route = createFileRoute("/vitamins/$slug")({
  head: ({ params }) => {
    const guide = seedGuides.find((item) => item.kind === "vitamin" && item.slug === params.slug);
    return pageMeta(guide?.title ?? "비타민", guide?.summary ?? "비타민 글을 찾지 못했습니다.", `/vitamins/${params.slug}`);
  },
  component: VitaminDetail,
});

function VitaminDetail() {
  const { slug } = Route.useParams();
  const { guides, products } = useLibrary();
  const guide = guides.find((item) => item.kind === "vitamin" && item.slug === slug);
  if (!guide) return <Missing label="가이드" />;
  return <GuideView guide={guide} products={products} />;
}
