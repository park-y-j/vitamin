import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { articles } from "@/lib/articles";

export const Route = createFileRoute("/articles/")({ component: ArticleList });

function ArticleList() {
  return (
    <Shell title="대표 글">
      <h1 className="mt-4 text-2xl font-extrabold">대표 글</h1>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        시험에 참여한 사람, 용량, 그 밖에서 멈추는 지점을 한 편에 모았습니다. 영양소 사전의 짧은 글과 다릅니다.
      </p>
      <div className="mt-4 overflow-hidden rounded-3xl border border-line bg-surface">
        {articles.map((item, index) => (
          <Link
            key={item.slug}
            to="/articles/$slug"
            params={{ slug: item.slug }}
            className="block border-b border-line px-4 py-4 last:border-0"
          >
            <span className="text-xs font-semibold text-green">0{index + 1}</span>
            <span className="mt-1 block font-bold leading-snug">{item.title}</span>
            <span className="mt-2 block text-sm leading-relaxed text-muted">{item.dek}</span>
          </Link>
        ))}
      </div>
    </Shell>
  );
}
