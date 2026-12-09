import { createFileRoute } from "@tanstack/react-router";
import { RowLink } from "@/components/pieces";
import { Shell } from "@/components/shell";
import { useLibrary } from "@/lib/catalog";
import { pageMeta } from "@/lib/meta";

export const Route = createFileRoute("/minerals/")({
  head: () => pageMeta("미네랄", "형태와 실제 함량, 밥으로 먹는 양과 알약 상한을 구분해 적었습니다.", "/minerals"),
  component: MineralList,
});

function MineralList() {
  const { guides } = useLibrary();
  const items = guides.filter((guide) => guide.kind === "mineral");
  return (
    <Shell title="미네랄">
      <h1 className="mt-4 text-2xl font-extrabold">미네랄</h1>
      <p className="mt-2 text-sm text-muted">성인 수치는 2020 한국인 영양소 섭취기준입니다. 불소·망간·크롬은 권장량이 아니라 충분섭취량입니다.</p>
      <div className="mt-4 rounded-3xl border border-line bg-surface px-4">
        {items.map((guide) => (
          <RowLink key={guide.slug} to="/minerals/$slug" params={{ slug: guide.slug }} title={guide.title} meta={guide.english} />
        ))}
      </div>
    </Shell>
  );
}
