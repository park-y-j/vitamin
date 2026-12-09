import { createFileRoute, Link } from "@tanstack/react-router";
import { BookmarkButton, Byline, Card, SectionTitle, TrustNote } from "@/components/pieces";
import { Missing } from "@/components/guide-view";
import { Shell } from "@/components/shell";
import { useLibrary } from "@/lib/catalog";
import { guidePath, seedIngredients } from "@/lib/content";
import { pageMeta } from "@/lib/meta";

export const Route = createFileRoute("/ingredients/$slug")({
  head: ({ params }) => {
    const item = seedIngredients.find((entry) => entry.slug === params.slug);
    return pageMeta(item?.title ?? "성분", item?.summary ?? "성분 글을 찾지 못했습니다.", `/ingredients/${params.slug}`);
  },
  component: IngredientPage,
});

function IngredientPage() {
  const { slug } = Route.useParams();
  const { ingredients, products, guides } = useLibrary();
  const item = ingredients.find((entry) => entry.slug === slug);
  if (!item) return <Missing label="성분" />;
  const related = products.filter((product) => product.lines.some((line) => line.ingredientSlug === item.slug));
  const guide = guides.find((entry) => entry.slug === item.guideSlug);

  return (
    <Shell back title={item.title}>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-green">{item.category}</p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight">{item.title}</h1>
          <p className="mt-1 text-sm text-muted">{item.english}</p>
        </div>
        <BookmarkButton id={`ingredient:${item.slug}`} />
      </div>
      <p className="mt-4 text-sm leading-relaxed">{item.summary}</p>
      <Byline />

      <section className="mt-8">
        <SectionTitle>기전</SectionTitle>
        <ul className="mt-3 space-y-2">
          {item.mechanism.map((line) => (
            <li key={line} className="rounded-2xl border border-line bg-surface px-4 py-3 text-sm leading-relaxed">
              {line}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-8">
        <SectionTitle>연구 요약</SectionTitle>
        <ul className="mt-3 space-y-2">
          {item.evidence.map((line) => (
            <li key={line} className="rounded-2xl bg-leaf px-4 py-3 text-sm leading-relaxed text-green-deep">
              {line}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-8">
        <SectionTitle>용량 범위</SectionTitle>
        <div className="mt-3 overflow-hidden rounded-3xl border border-line bg-surface">
          {item.doses.map((dose) => (
            <div key={dose.purpose} className="grid grid-cols-[5.5rem_1fr] gap-2 border-b border-line px-4 py-3 last:border-0">
              <p className="text-sm font-semibold">{dose.purpose}</p>
              <p className="text-sm">
                <span className="font-semibold text-green-deep">{dose.range}</span>
                <span className="mt-1 block text-muted">{dose.note}</span>
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <SectionTitle>형태</SectionTitle>
        <div className="mt-3 grid gap-3">
          {item.forms.map((form) => (
            <Card key={form.name}>
              <h3 className="font-bold">{form.name}</h3>
              <p className="mt-1 text-sm text-muted">{form.note}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <SectionTitle>상호작용 · 주의</SectionTitle>
        <ul className="mt-3 space-y-2">
          {item.interactions.map((line) => (
            <li key={line} className="rounded-2xl bg-warn-bg px-4 py-3 text-sm text-warn">
              {line}
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-6">
        <TrustNote />
      </div>

      {guide ? (
        <Link
          to={guidePath(guide.kind)}
          params={{ slug: guide.slug }}
          className="mt-6 grid h-12 place-items-center rounded-full border border-line bg-surface text-sm font-bold"
        >
          {guide.title} 가이드
        </Link>
      ) : null}

      {related.length > 0 ? (
        <section className="mt-8">
          <SectionTitle>이 성분이 들어간 제품</SectionTitle>
          <div className="mt-3 grid gap-3">
            {related.map((product) => (
              <Link key={product.slug} to="/products/$slug" params={{ slug: product.slug }} className="flex gap-3 rounded-3xl border border-line bg-surface p-3">
                <img src={product.image} alt="" className="size-16 rounded-2xl object-cover" />
                <span>
                  <span className="block text-xs font-semibold text-green">{product.brand}</span>
                  <span className="block font-semibold">{product.name}</span>
                </span>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </Shell>
  );
}
