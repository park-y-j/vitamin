import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { Shell } from "@/components/shell";
import { useLibrary } from "@/lib/catalog";

export const Route = createFileRoute("/compare/")({ component: CompareList });

function CompareList() {
  const { compares } = useLibrary();
  return (
    <Shell title="비교">
      <h1 className="mt-4 text-2xl font-extrabold">비교해서 고르기</h1>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        제품 순위가 아니라, 라벨에서 무엇을 나란히 볼지 정리했습니다.
      </p>
      <div className="mt-4 overflow-hidden rounded-3xl border border-line bg-surface px-4">
        {compares.map((board) => (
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
    </Shell>
  );
}
