import { createFileRoute } from "@tanstack/react-router";
import { GuideView, Missing } from "@/components/guide-view";
import { useLibrary } from "@/lib/catalog";
import { seedGuides } from "@/lib/content";
import { pageMeta } from "@/lib/meta";

export const Route = createFileRoute("/functions/$slug")({
  head: ({ params }) => {
    const guide = seedGuides.find((item) => item.kind === "function" && item.slug === params.slug);
    return pageMeta(guide?.title ?? "기능성 성분", guide?.summary ?? "성분 글을 찾지 못했습니다.", `/functions/${params.slug}`);
  },
  component: FunctionDetail,
});

function FunctionDetail() {
  const { slug } = Route.useParams();
  const { guides, products } = useLibrary();
  const guide = guides.find((item) => item.kind === "function" && item.slug === slug);
  if (!guide) return <Missing label="가이드" />;
  return <GuideView guide={guide} products={products} />;
}
