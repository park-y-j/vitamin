import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { FlaskConical, Leaf, Pill } from "lucide-react";
import { AffiliateNote, BookmarkButton, Byline } from "@/components/pieces";
import { Missing } from "@/components/guide-view";
import { Shell } from "@/components/shell";
import { useLibrary } from "@/lib/catalog";
import { guidePath } from "@/lib/content";
import { papersFor, type Paper } from "@/lib/papers";
import { withAffiliate } from "@/lib/affiliate";
import { seedProducts } from "@/lib/content";
import { pageMeta } from "@/lib/meta";

export const Route = createFileRoute("/products/$slug")({
  head: ({ params }) => {
    const product = seedProducts.find((item) => item.slug === params.slug);
    const title = product ? `${product.brand} ${product.name}` : "제품";
    const description = product ? `${product.brand} 라벨의 ${product.serving} 성분을 논문 용량과 구분했습니다.` : "제품 글을 찾지 못했습니다.";
    return pageMeta(title, description, `/products/${params.slug}`);
  },
  component: ProductPage,
});

const tabs = ["성분 분석", "영양 정보", "정리 노트"] as const;

function ProductPage() {
  const { slug } = Route.useParams();
  const { products, ingredients, guides, affiliateCode } = useLibrary();
  const product = products.find((item) => item.slug === slug);
  const guide = guides.find((item) => item.slug === product?.guideSlug);
  const cited = product ? papersForProduct(product) : [];
  const [tab, setTab] = useState<(typeof tabs)[number]>("성분 분석");
  if (!product) return <Missing label="제품" />;

  return (
    <Shell back title="제품 분석">
      <div className="mt-3 flex gap-2 overflow-x-auto">
        {tabs.map((name) => (
          <button
            key={name}
            type="button"
            onClick={() => setTab(name)}
            className={`h-10 shrink-0 rounded-full px-4 text-sm font-semibold ${tab === name ? "bg-green text-white" : "bg-surface text-muted ring-1 ring-line"}`}
          >
            {name}
          </button>
        ))}
      </div>

      <article className="mt-4 rounded-3xl border border-line bg-surface p-4">
        <div className="flex gap-4">
          <img src={product.image} alt="" className="size-28 rounded-2xl object-cover" />
          <div className="min-w-0">
            <p className="text-xs font-semibold text-green">iHerb · {product.category}</p>
            <h1 className="mt-1 text-xl font-extrabold leading-snug">
              {product.brand}
              <br />
              {product.name}
            </h1>
            <p className="mt-2 text-xs text-muted">제품 코드 {product.sku}</p>
            <p className="text-xs text-muted">1회 제공량 {product.serving}</p>
          </div>
        </div>
        <div className="mt-4">
          <BookmarkButton id={`product:${product.slug}`} />
        </div>
        <Byline />
      </article>

      {product.elemental || product.papers?.length ? (
        <section className="mt-5 space-y-4">
          <p className="text-sm leading-relaxed">
            {product.notes[0] ?? ""}
          </p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <tbody>
                <tr className="border-b border-line"><td className="py-2 font-medium">브랜드</td><td>{product.brand}</td></tr>
                <tr className="border-b border-line"><td className="py-2 font-medium">형태</td><td>{product.formNote ?? product.category}</td></tr>
                <tr className="border-b border-line"><td className="py-2 font-medium">1회 섭취량</td><td>{product.serving}</td></tr>
                {product.elemental ? <tr className="border-b border-line"><td className="py-2 font-medium">원소/활성 함량</td><td>{product.elemental}</td></tr> : null}
                {product.totalCount ? <tr className="border-b border-line"><td className="py-2 font-medium">총량</td><td>{product.totalCount}</td></tr> : null}
                {product.labelUse ? <tr className="border-b border-line"><td className="py-2 font-medium">복용법(라벨)</td><td>{product.labelUse}</td></tr> : null}
              </tbody>
            </table>
          </div>
          {product.cautionNote ? (
            <p className="rounded-2xl bg-amber-50 px-3 py-2 text-sm leading-relaxed text-amber-900">{product.cautionNote}</p>
          ) : null}
          {product.situationNotes?.length ? (
            <div>
              <h2 className="font-bold">이 성분, 상황별로 보면</h2>
              <ul className="mt-2 space-y-2">
                {product.situationNotes.map((s) => (
                  <li key={s.situation} className="text-sm leading-relaxed"><strong>{s.situation}:</strong> {s.note}</li>
                ))}
              </ul>
            </div>
          ) : null}
          {product.relatedArticles?.length ? (
            <div>
              {product.relatedArticles.map((a) => (
                <Link key={a.href} to={a.href} className="block text-sm font-semibold text-green">→ 관련 글: {a.label}</Link>
              ))}
            </div>
          ) : null}
          {product.papers?.length ? (
            <div>
              <h2 className="font-bold">확인한 논문</h2>
              <ul className="mt-2 space-y-2">
                {product.papers.map((p) => (
                  <li key={p.pmid} className="text-sm">
                    <a href={p.url} target="_blank" rel="noreferrer" className="font-semibold">{p.title}</a>
                    <span className="text-muted"> · {p.year} · PMID {p.pmid}</span>
                    <p className="mt-1 text-muted">{p.finding}</p>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          <p className="text-xs text-muted">이미지 출처: {product.imageSource === "affiliate" ? "아이허브 제휴 프로그램 제공" : product.imageSource === "photo" ? "직접 촬영" : "미표기"}</p>
        </section>
      ) : null}

      {tab === "성분 분석" ? (
        <section className="mt-5">
          <h2 className="text-lg font-bold">성분 분석</h2>
          <p className="mt-1 text-sm text-muted">주요 성분을 나누고, 심층 페이지로 연결합니다.</p>
          <ul className="mt-3 space-y-3">
            {product.lines.map((line, index) => {
              const Icon = index === 0 ? Pill : line.ingredientSlug ? FlaskConical : Leaf;
              const inner = (
                <>
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-leaf text-green">
                    <Icon className="size-5" />
                  </span>
                  <span>
                    <span className="block font-semibold">{line.name}</span>
                    <span className="mt-1 block text-sm font-medium text-green-deep">{line.amount}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-muted">{line.note}</span>
                  </span>
                </>
              );
              return line.ingredientSlug ? (
                <li key={line.name}>
                  <Link to="/ingredients/$slug" params={{ slug: line.ingredientSlug }} className="flex gap-3 rounded-3xl border border-line bg-surface p-4">
                    {inner}
                  </Link>
                </li>
              ) : (
                <li key={line.name} className="flex gap-3 rounded-3xl border border-line bg-surface p-4">
                  {inner}
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}

      {tab === "영양 정보" ? (
        <section className="mt-5 space-y-3">
          {product.lines
            .filter((line) => line.ingredientSlug)
            .map((line) => {
              const info = ingredients.find((item) => item.slug === line.ingredientSlug);
              if (!info) return null;
              return (
                <Link key={info.slug} to="/ingredients/$slug" params={{ slug: info.slug }} className="block rounded-3xl border border-line bg-surface p-4">
                  <p className="text-xs font-semibold text-green">{info.category}</p>
                  <h3 className="mt-1 font-bold">{info.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{info.summary}</p>
                  <p className="mt-2 text-sm leading-relaxed">이 제품 라벨: {line.amount}</p>
                </Link>
              );
            })}
          {product.lines.some((line) => line.ingredientSlug && ingredients.some((item) => item.slug === line.ingredientSlug)) ? null : (
            <p className="rounded-3xl border border-line bg-surface p-4 text-sm leading-relaxed text-muted">
              연결할 영양 성분 글이 없습니다. 성분 분석의 함량을 라벨과 다시 보세요.
            </p>
          )}
        </section>
      ) : null}

      {tab === "정리 노트" ? (
        <section className="mt-5 space-y-4">
          <Split title="장점" items={product.pros} tone="good" />
          <Split title="아쉬운 점" items={product.cons} tone="warn" />
          <Split title="이런 경우에 검토" items={product.who} tone="good" />
          <ul className="space-y-2">
            {product.notes.map((note) => (
              <li key={note} className="rounded-2xl bg-leaf px-4 py-3 text-sm leading-relaxed text-green-deep">
                {note}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {cited.length > 0 ? (
        <section className="mt-6">
          <h2 className="text-lg font-bold">이 성분에서 확인한 논문</h2>
          <p className="mt-1 text-xs leading-relaxed text-muted">이 제품이 시험에 쓰인 것은 아닙니다. 논문 용량과 라벨 용량을 같은 숫자로 읽지 마세요.</p>
          <ul className="mt-3 space-y-3">
            {cited.map((paper) => (
              <li key={paper.pmid} className="rounded-3xl border border-line bg-surface p-4">
                <a href={`https://pubmed.ncbi.nlm.nih.gov/${paper.pmid}/`} target="_blank" rel="noreferrer" className="font-semibold leading-snug">
                  {paper.title}
                </a>
                <p className="mt-1 text-xs text-muted">
                  {paper.authors}. {paper.journal}. {paper.year}. PMID {paper.pmid}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{paper.finding}</p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="mt-8 rounded-3xl border border-line bg-surface p-4">
        <h2 className="font-bold">제품 점수 기준</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          현재 이 사이트는 숫자 점수를 매기지 않습니다. 점수를 표시할 경우 아래 기준을 공개합니다.
        </p>
        <ul className="mt-3 space-y-1 text-sm leading-relaxed">
          <li>· 라벨에 적힌 성분·함량·형태가 연구 용량과 얼마나 가까운지</li>
          <li>· 상한 섭취량을 넘는지, 다른 제품과 겹치는지</li>
          <li>· 근거가 있는 대상(결핍, 특정 질환)과 일반인 유지가 구분되는지</li>
          <li>· 과장된 효능 표현이 없는 제품 설명인지</li>
        </ul>
        <p className="mt-2 text-xs text-muted">기준이 명확하지 않으면 점수를 표시하지 않습니다.</p>
      </section>

      <div className="mt-6 space-y-3">
        <AffiliateNote />
        {guide ? (
          <Link
            to={guidePath(guide.kind)}
            params={{ slug: guide.slug }}
            className="grid h-12 place-items-center rounded-full border border-line bg-surface text-sm font-bold"
          >
            {guide.title} 가이드
          </Link>
        ) : null}
        <a
          href={withAffiliate(product.affiliateUrl, affiliateCode)}
          target="_blank"
          rel="noreferrer"
          className="grid h-12 place-items-center rounded-full bg-green text-sm font-bold text-white"
        >
          아이허브에서 보기
        </a>
      </div>
    </Shell>
  );
}

function papersForProduct(product: { guideSlug?: string; lines: { ingredientSlug?: string }[] }) {
  const slugs = new Set<string>();
  if (product.guideSlug) slugs.add(product.guideSlug);
  for (const line of product.lines) if (line.ingredientSlug) slugs.add(line.ingredientSlug);
  const seen = new Set<string>();
  const out: Paper[] = [];
  for (const slug of slugs) {
    for (const paper of papersFor(slug)) {
      if (seen.has(paper.pmid)) continue;
      seen.add(paper.pmid);
      out.push(paper);
    }
  }
  return out;
}

function Split({ title, items, tone }: { title: string; items: string[]; tone: "good" | "warn" }) {
  return (
    <div className="rounded-3xl border border-line bg-surface p-4">
      <h3 className="font-bold">{title}</h3>
      <ul className="mt-2 space-y-2">
        {items.map((item) => (
          <li key={item} className={`text-sm leading-relaxed ${tone === "warn" ? "text-warn" : "text-ink"}`}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
