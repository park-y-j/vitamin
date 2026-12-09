import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { Shell } from "@/components/shell";
import { useLibrary } from "@/lib/catalog";
import { pageMeta } from "@/lib/meta";

export const Route = createFileRoute("/situations/")({
  head: () => pageMeta("상황", "상황별로 먼저 볼 영양소를 모았습니다. 치료 안내가 아닙니다.", "/situations"),
  component: SituationList,
});

const groups = [
  "신체 건강 및 영양 관리",
  "뼈·근육·관절",
  "수면·스트레스·정신 건강",
  "눈·피부·모발",
  "장·소화·배변",
  "혈관·심장·대사 건강",
  "간·해독 및 항산화",
  "여성 건강",
  "남성 건강",
  "운동·다이어트·체중 관리",
];

function SituationList() {
  const { situations } = useLibrary();
  return (
    <Shell title="상황">
      <h1 className="mt-4 text-2xl font-extrabold">상황에 맞게</h1>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        증상에 제품을 맞추지 않습니다. 먼저 볼 것과, 연결할 가이드만 골랐습니다.
      </p>
      {groups.map((group) => {
        const items = situations.filter((item) => item.group === group);
        if (items.length === 0) return null;
        return (
          <section key={group} className="mt-6">
            <h2 className="text-base font-bold">{group}</h2>
            <div className="mt-2 overflow-hidden rounded-3xl border border-line bg-surface px-4">
              {items.map((item) => (
                <Link
                  key={item.slug}
                  to="/situations/$slug"
                  params={{ slug: item.slug }}
                  className="flex items-center justify-between gap-3 border-b border-line py-4 last:border-0"
                >
                  <span>
                    <span className="block font-semibold">{item.title}</span>
                    <span className="mt-1 block text-sm text-muted">{item.summary}</span>
                  </span>
                  <ChevronRight className="size-5 shrink-0 text-muted" />
                </Link>
              ))}
            </div>
          </section>
        );
      })}
    </Shell>
  );
}
