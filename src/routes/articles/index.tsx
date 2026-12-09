import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { articles } from "@/lib/articles";
import { pageMeta } from "@/lib/meta";

export const Route = createFileRoute("/articles/")({
  head: () =>
    pageMeta(
      "대표 글",
      "영양제가 무조건 좋다는 글이 아닙니다. 연구에서 어떤 사람에게 얼마를 줬는지, 효과가 어디까지 확인됐는지를 풀어 씁니다.",
      "/articles",
    ),
  component: ArticleList,
});

function ArticleList() {
  return (
    <Shell title="대표 글">
      <h1 className="mt-4 text-2xl font-extrabold">대표 글</h1>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        영양제가 무조건 좋다는 글이 아닙니다. 연구에서 어떤 사람에게 얼마를 줬는지, 효과가 어디까지 확인됐는지를 풀어 씁니다.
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
