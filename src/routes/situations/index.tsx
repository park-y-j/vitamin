import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { Shell } from "@/components/shell";
import { useLibrary } from "@/lib/catalog";

export const Route = createFileRoute("/situations/")({ component: SituationList });

function SituationList() {
  const { situations } = useLibrary();
  return (
    <Shell title="상황">
      <h1 className="mt-4 text-2xl font-extrabold">상황에 맞게</h1>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        증상에 제품을 맞추지 않습니다. 먼저 볼 것과, 연결할 가이드만 골랐습니다.
      </p>
      <div className="mt-4 overflow-hidden rounded-3xl border border-line bg-surface px-4">
        {situations.map((item) => (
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
    </Shell>
  );
}
