import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { useLibrary } from "@/lib/catalog";
import { guidePath } from "@/lib/content";
import { articles } from "@/lib/articles";
import { conditions } from "@/lib/conditions";
import { pageMeta } from "@/lib/meta";

export const Route = createFileRoute("/contents")({
  head: () => pageMeta("전체 목록", "질병, 대표 글, 영양소, 제품, 비교, 상황 글을 한곳에 모았습니다.", "/contents"),
  component: ContentsPage,
});

function ContentsPage() {
  const { guides, ingredients, products, compares, situations } = useLibrary();
  return (
    <Shell title="전체 목록">
      <h1 className="mt-4 text-2xl font-extrabold">전체 목록</h1>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        질병, 대표 글, 가이드, 성분심층, 제품, 비교, 상황입니다.
      </p>
      <Group title="질병">
        {conditions.map((item) => (
          <Link key={item.slug} to="/conditions/$slug" params={{ slug: item.slug }} className="block border-b border-line py-3 last:border-0">
            <span className="font-semibold">{item.title}</span>
            <span className="mt-1 block text-sm text-muted">{item.summary}</span>
          </Link>
        ))}
      </Group>
      <Group title="대표 글">
        {articles.map((item) => (
          <Link key={item.slug} to="/articles/$slug" params={{ slug: item.slug }} className="block border-b border-line py-3 last:border-0">
            <span className="font-semibold">{item.title}</span>
            <span className="mt-1 block text-sm text-muted">{item.dek}</span>
          </Link>
        ))}
      </Group>
      <Group title="가이드">
        {guides.map((guide) => (
          <Link key={guide.slug} to={guidePath(guide.kind)} params={{ slug: guide.slug }} className="block border-b border-line py-3 last:border-0">
            <span className="font-semibold">{guide.title}</span>
            <span className="mt-1 block text-sm text-muted">{kindLabel(guide.kind)} · {guide.english}</span>
          </Link>
        ))}
      </Group>
      <Group title="성분심층">
        {ingredients.map((item) => (
          <Link key={item.slug} to="/ingredients/$slug" params={{ slug: item.slug }} className="block border-b border-line py-3 last:border-0">
            <span className="font-semibold">{item.title}</span>
            <span className="mt-1 block text-sm text-muted">{item.category}</span>
          </Link>
        ))}
      </Group>
      <Group title="제품 분석">
        {products.map((item) => (
          <Link key={item.slug} to="/products/$slug" params={{ slug: item.slug }} className="block border-b border-line py-3 last:border-0">
            <span className="font-semibold">{item.brand} {item.name}</span>
            <span className="mt-1 block text-sm text-muted">{item.category}</span>
          </Link>
        ))}
      </Group>
      <Group title="비교">
        {compares.map((item) => (
          <Link key={item.slug} to="/compare/$slug" params={{ slug: item.slug }} className="block border-b border-line py-3 last:border-0">
            <span className="font-semibold">{item.title}</span>
          </Link>
        ))}
      </Group>
      <Group title="상황">
        {situations.map((item) => (
          <Link key={item.slug} to="/situations/$slug" params={{ slug: item.slug }} className="block border-b border-line py-3 last:border-0">
            <span className="font-semibold">{item.title}</span>
            <span className="mt-1 block text-sm text-muted">{item.summary}</span>
          </Link>
        ))}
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

function kindLabel(kind: string) {
  if (kind === "vitamin") return "비타민";
  if (kind === "mineral") return "미네랄";
  return "기능성";
}
