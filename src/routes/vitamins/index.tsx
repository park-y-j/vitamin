import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { RowLink } from "@/components/pieces";
import { useLibrary } from "@/lib/catalog";

export const Route = createFileRoute("/vitamins/")({ component: VitaminList });

function VitaminList() {
  const { guides } = useLibrary();
  const items = guides.filter((guide) => guide.kind === "vitamin");
  return (
    <Shell title="비타민">
      <h1 className="mt-4 text-2xl font-extrabold">비타민</h1>
      <p className="mt-2 text-sm text-muted">2020 한국인 영양소 섭취기준의 비타민 13종입니다. 판토텐산과 비오틴은 충분섭취량만 있습니다.</p>
      <div className="mt-4 rounded-3xl border border-line bg-surface px-4">
        {items.map((guide) => (
          <RowLink key={guide.slug} to="/vitamins/$slug" params={{ slug: guide.slug }} title={guide.title} meta={guide.english} />
        ))}
      </div>
    </Shell>
  );
}
