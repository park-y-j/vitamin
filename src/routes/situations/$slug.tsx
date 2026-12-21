import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { Missing } from "@/components/guide-view";
import { Byline, ThinNotice } from "@/components/pieces";
import { useLibrary } from "@/lib/catalog";
import { productsForSituation } from "@/lib/related";
import { pageMeta } from "@/lib/meta";
import { situations as situationSeeds } from "@/lib/situations";

export const Route = createFileRoute("/situations/$slug")({
  head: ({ params }) => {
    const item = situationSeeds.find((entry) => entry.slug === params.slug);
    return pageMeta(item?.title ?? "상황", item?.summary ?? "상황 글을 찾지 못했습니다.", `/situations/${params.slug}`);
  },
  component: SituationPage,
});

function SituationPage() {
  const { slug } = Route.useParams();
  const { situations, products } = useLibrary();
  const item = situations.find((entry) => entry.slug === slug);
  if (!item) return <Missing label="상황 가이드" />;
  const related = productsForSituation(products, item.links);

  return (
    <Shell back title={item.title}>
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight">{item.title}</h1>
      <p className="mt-3 text-sm leading-relaxed text-muted">{item.summary}</p>
      <Byline />
      <ThinNotice />
      <section className="mt-6 rounded-3xl border border-line bg-surface p-4">
        <h2 className="font-bold">먼저 확인</h2>
        <ul className="mt-3 space-y-2">
          {item.first.map((line) => (
            <li key={line} className="text-sm leading-relaxed">
              {line}
            </li>
          ))}
        </ul>
      </section>
      <section className="mt-4">
        <h2 className="px-1 text-sm font-bold text-muted">이어서 읽기</h2>
        <div className="mt-2 overflow-hidden rounded-3xl border border-line bg-surface px-4">
          {item.links.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              params={{ slug: link.slug }}
              className="block border-b border-line py-4 text-sm font-semibold last:border-0"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </section>
      {related.length > 0 ? (
        <section className="mt-4">
          <h2 className="px-1 text-sm font-bold text-muted">관련 제품 분석</h2>
          <div className="mt-2 overflow-hidden rounded-3xl border border-line bg-surface px-4">
            {related.map((product) => (
              <Link
                key={product.slug}
                to="/products/$slug"
                params={{ slug: product.slug }}
                className="block border-b border-line py-4 text-sm font-semibold last:border-0"
              >
                {product.brand} {product.name}
              </Link>
            ))}
          </div>
        </section>
      ) : null}
      <section className="mt-4 rounded-3xl bg-warn-bg p-4">
        <h2 className="font-bold text-warn">이렇게 사용하지 마세요</h2>
        <ul className="mt-3 space-y-2">
          {item.avoid.map((line) => (
            <li key={line} className="text-sm leading-relaxed text-warn">
              {line}
            </li>
          ))}
        </ul>
      </section>
    </Shell>
  );
}
