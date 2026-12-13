import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { RowLink } from "@/components/pieces";
import { useLibrary } from "@/lib/catalog";
import { pageMeta } from "@/lib/meta";

export const Route = createFileRoute("/ingredients/")({
  head: () =>
    pageMeta(
      "성분심층",
      "제품에 들어 있는 성분을 하나씩 풀어 씁니다. 그 제품이 논문에 쓰였다는 뜻이 아닙니다.",
      "/ingredients",
    ),
  component: IngredientList,
});

function IngredientList() {
  const { ingredients } = useLibrary();
  const items = ingredients.slice().sort((a, b) => a.title.localeCompare(b.title, "ko"));
  return (
    <Shell title="성분심층">
      <h1 className="mt-4 text-2xl font-extrabold">성분심층</h1>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        제품에 들어 있는 성분을 하나씩 풀어 씁니다. 그 제품이 논문에 쓰였다는 뜻이 아닙니다.
      </p>
      <div className="mt-4 rounded-3xl border border-line bg-surface px-4">
        {items.map((item) => (
          <RowLink key={item.slug} to="/ingredients/$slug" params={{ slug: item.slug }} title={item.title} meta={item.category} />
        ))}
      </div>
    </Shell>
  );
}
