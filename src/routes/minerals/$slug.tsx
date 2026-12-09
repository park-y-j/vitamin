import { createFileRoute } from "@tanstack/react-router";
import { GuideView, Missing } from "@/components/guide-view";
import { useLibrary } from "@/lib/catalog";
import { seedGuides } from "@/lib/content";
import { pageMeta } from "@/lib/meta";

export const Route = createFileRoute("/minerals/$slug")({
  head: ({ params }) => {
    const guide = seedGuides.find((item) => item.kind === "mineral" && item.slug === params.slug);
    return pageMeta(guide?.title ?? "미네랄", guide?.summary ?? "미네랄 글을 찾지 못했습니다.", `/minerals/${params.slug}`);
  },
  component: MineralDetail,
});

function MineralDetail() {
  const { slug } = Route.useParams();
  const { guides, products } = useLibrary();
  const guide = guides.find((item) => item.kind === "mineral" && item.slug === slug);
  if (!guide) return <Missing label="가이드" />;
  return <GuideView guide={guide} products={products} />;
}
