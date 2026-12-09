import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { RowLink } from "@/components/pieces";
import { useLibrary } from "@/lib/catalog";
import { pageMeta } from "@/lib/meta";

export const Route = createFileRoute("/functions/")({
  head: () => pageMeta("기능성 성분", "연구에서 누구에게 얼마를 줬는지 성분별로 정리했습니다. 그 제품의 효과로 쓰지 않습니다.", "/functions"),
  component: FunctionList,
});

const order = [
  "장 건강",
  "항산화",
  "눈 건강",
  "혈관 건강",
  "간 건강",
  "관절 건강",
  "면역 건강",
  "뇌 건강",
  "혈당 관리",
  "피부 건강",
  "체중 관리",
  "수면·스트레스",
  "남성 건강",
  "여성 건강",
];

function FunctionList() {
  const { guides } = useLibrary();
  const items = guides
    .filter((guide) => guide.kind === "function")
    .slice()
    .sort((a, b) => order.indexOf(a.role) - order.indexOf(b.role) || a.title.localeCompare(b.title, "ko"));
  return (
    <Shell title="기능성 성분">
      <h1 className="mt-4 text-2xl font-extrabold">기능성 성분</h1>
      <p className="mt-2 text-sm text-muted">비타민이 아닙니다. 분류의 목적은 같고, 성분마다 근거와 주의는 다릅니다.</p>
      <div className="mt-4 rounded-3xl border border-line bg-surface px-4">
        {items.map((guide) => (
          <RowLink key={guide.slug} to="/functions/$slug" params={{ slug: guide.slug }} title={guide.title} meta={guide.role} />
        ))}
      </div>
    </Shell>
  );
}
