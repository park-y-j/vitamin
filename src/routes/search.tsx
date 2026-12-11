import { createFileRoute, Link } from "@tanstack/react-router";
import { SearchField } from "@/components/pieces";
import { Shell } from "@/components/shell";
import { guidePath } from "@/lib/content";
import { articles } from "@/lib/articles";
import { conditions } from "@/lib/conditions";
import { useLibrary } from "@/lib/catalog";
import { aliasFor, includesQuery } from "@/lib/find";
import { noIndexMeta } from "@/lib/meta";
import { vitaminFamily } from "@/lib/vitamin-groups";

export const Route = createFileRoute("/search")({
  validateSearch: (search: Record<string, unknown>) => ({
    q: typeof search.q === "string" ? search.q : "",
  }),
  head: () => noIndexMeta("검색", "/search"),
  component: SearchPage,
});

function SearchPage() {
  const { q } = Route.useSearch();
  const { guides, ingredients, products, compares, situations } = useLibrary();
  const query = q.trim();
  const hit = (slug: string, ...parts: Array<string | undefined>) =>
    includesQuery(query, [...parts, aliasFor(slug), vitaminFamily(slug)?.member.aka, vitaminFamily(slug)?.member.name]);

  const guideHits = query ? guides.filter((item) => hit(item.slug, item.title, item.english, item.summary)) : guides;
  const ingredientHits = query
    ? ingredients.filter((item) => hit(item.slug, item.title, item.english, item.summary, item.guideSlug))
    : ingredients.slice(0, 4);
  const productHits = query
    ? products.filter((item) =>
        hit(item.guideSlug || item.slug, item.name, item.brand, item.category, ...item.lines.map((line) => line.name)),
      )
    : products;
  const compareHits = query ? compares.filter((item) => hit(item.slug, item.title, item.summary)) : compares;
  const situationHits = query ? situations.filter((item) => hit(item.slug, item.title, item.summary)) : situations;
  const conditionHits = query ? conditions.filter((item) => hit(item.slug, item.title, item.english, item.summary)) : conditions;
  const articleHits = query ? articles.filter((item) => hit(item.related.slug, item.title, item.dek)) : articles;

  return (
    <Shell title="검색">
      <div className="mt-4">
        <SearchField initial={q} />
      </div>
      <Group title="대표 글">
        {articleHits.map((item) => (
          <Link key={item.slug} to="/articles/$slug" params={{ slug: item.slug }} className="block border-b border-line py-3 last:border-0">
            <span className="font-semibold">{item.title}</span>
            <span className="mt-1 block text-sm text-muted">{item.dek}</span>
          </Link>
        ))}
        {articleHits.length === 0 ? <Empty /> : null}
      </Group>
      <Group title="가이드">
        {guideHits.map((item) => (
          <Link
            key={item.slug}
            to={guidePath(item.kind)}
            params={{ slug: item.slug }}
            className="block border-b border-line py-3 last:border-0"
          >
            <span className="font-semibold">{item.title}</span>
            <span className="mt-1 block text-sm text-muted">{item.english}</span>
          </Link>
        ))}
        {guideHits.length === 0 ? <Empty /> : null}
      </Group>
      <Group title="성분">
        {ingredientHits.map((item) => (
          <Link key={item.slug} to="/ingredients/$slug" params={{ slug: item.slug }} className="block border-b border-line py-3 last:border-0">
            <span className="font-semibold">{item.title}</span>
            <span className="mt-1 block text-sm text-muted">{item.category}</span>
          </Link>
        ))}
        {ingredientHits.length === 0 ? <Empty /> : null}
      </Group>
      <Group title="제품">
        {productHits.map((item) => (
          <Link key={item.slug} to="/products/$slug" params={{ slug: item.slug }} className="block border-b border-line py-3 last:border-0">
            <span className="font-semibold">{item.brand} {item.name}</span>
            <span className="mt-1 block text-sm text-muted">{item.category}</span>
          </Link>
        ))}
        {productHits.length === 0 ? <Empty /> : null}
      </Group>
      <Group title="비교">
        {compareHits.map((item) => (
          <Link key={item.slug} to="/compare/$slug" params={{ slug: item.slug }} className="block border-b border-line py-3 last:border-0">
            <span className="font-semibold">{item.title}</span>
          </Link>
        ))}
        {compareHits.length === 0 ? <Empty /> : null}
      </Group>
      <Group title="병">
        {conditionHits.map((item) => (
          <Link key={item.slug} to="/conditions/$slug" params={{ slug: item.slug }} className="block border-b border-line py-3 last:border-0">
            <span className="font-semibold">{item.title}</span>
            <span className="mt-1 block text-sm text-muted">{item.summary}</span>
          </Link>
        ))}
        {conditionHits.length === 0 ? <Empty /> : null}
      </Group>
      <Group title="상황">
        {situationHits.map((item) => (
          <Link key={item.slug} to="/situations/$slug" params={{ slug: item.slug }} className="block border-b border-line py-3 last:border-0">
            <span className="font-semibold">{item.title}</span>
            <span className="mt-1 block text-sm text-muted">{item.summary}</span>
          </Link>
        ))}
        {situationHits.length === 0 ? <Empty /> : null}
      </Group>
    </Shell>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-6">
      <h2 className="text-sm font-bold text-muted">{title}</h2>
      <div className="mt-2 rounded-3xl border border-line bg-surface px-4">{children}</div>
    </section>
  );
}

function Empty() {
  return <p className="py-4 text-sm text-muted">결과가 없습니다.</p>;
}
