import { createFileRoute } from "@tanstack/react-router";
import { GuideView, Missing } from "@/components/guide-view";
import { useLibrary } from "@/lib/catalog";
import { seedGuides } from "@/lib/content";
import { pageMeta } from "@/lib/meta";
import { vitaminFamily } from "@/lib/vitamin-groups";

export const Route = createFileRoute("/vitamins/$slug")({
  head: ({ params }) => {
    const guide = seedGuides.find((item) => item.kind === "vitamin" && item.slug === params.slug);
    const family = vitaminFamily(params.slug);
    const title = family?.member.name ?? guide?.title ?? "비타민";
    const description = family
      ? `${family.member.name}는 ${family.member.aka}입니다. ${guide?.summary ?? ""}`.trim()
      : (guide?.summary ?? "비타민 글을 찾지 못했습니다.");
    return pageMeta(title, description, `/vitamins/${params.slug}`);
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
