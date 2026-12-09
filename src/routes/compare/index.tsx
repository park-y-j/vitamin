import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { Shell } from "@/components/shell";
import { useLibrary } from "@/lib/catalog";
import { pageMeta } from "@/lib/meta";

export const Route = createFileRoute("/compare/")({
  head: () => pageMeta("비교", "형태, 함량, 라벨에 적힌 숫자를 나란히 보는 기준입니다.", "/compare"),
  component: CompareList,
});

const groups = ["비타민 비교", "미네랄 비교", "기능성 성분 비교", "제품 라벨 읽기"];

function CompareList() {
  const { compares } = useLibrary();
  return (
    <Shell title="비교">
      <h1 className="mt-4 text-2xl font-extrabold">비교해서 고르기</h1>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        제품 순위가 아니라, 라벨에서 무엇을 나란히 볼지 정리했습니다. 형태가 다르다고 더 좋은 것은 아닙니다.
      </p>
      {groups.map((group) => {
        const items = compares.filter((board) => board.group === group);
        if (items.length === 0) return null;
        return (
          <section key={group} className="mt-6">
            <h2 className="text-base font-bold">{group}</h2>
            <div className="mt-2 overflow-hidden rounded-3xl border border-line bg-surface px-4">
              {items.map((board) => (
                <Link
                  key={board.slug}
                  to="/compare/$slug"
                  params={{ slug: board.slug }}
                  className="flex items-center justify-between gap-3 border-b border-line py-4 last:border-0"
                >
                  <span>
                    <span className="block font-semibold">{board.title}</span>
                    <span className="mt-1 block text-sm text-muted">{board.summary}</span>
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
