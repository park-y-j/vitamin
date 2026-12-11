import { Link } from "@tanstack/react-router";
import { BookmarkButton, Byline, Card, SectionTitle, SourceNote, TrustNote } from "@/components/pieces";
import { Shell } from "@/components/shell";
import { articles } from "@/lib/articles";
import { useLibrary } from "@/lib/catalog";
import type { Guide, Product } from "@/lib/content";
import { papersFor } from "@/lib/papers";
import { vitaminFamily } from "@/lib/vitamin-groups";

export function GuideView({ guide, products }: { guide: Guide; products: Product[] }) {
  const related = products.filter((product) => product.guideSlug === guide.slug);
  const { compares, situations } = useLibrary();
  const compare = compares.find((item) => item.slug === guide.slug);
  const relatedSituations = situations.filter((item) => item.links.some((link) => link.slug === guide.slug));
  const cited = papersFor(guide.slug);
  const family = guide.kind === "vitamin" ? vitaminFamily(guide.slug) : null;
  const relatedArticles = articles.filter(
    (article) => article.related.slug === guide.slug || article.links?.some((link) => link.slug === guide.slug),
  );

  return (
    <Shell back title={guide.title}>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-green">{guide.english}</p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight">{guide.title}</h1>
        </div>
        <BookmarkButton id={`guide:${guide.slug}`} />
      </div>
      <p className="mt-4 text-sm leading-relaxed text-muted">{guide.summary}</p>
      <Byline />
      {family ? (
        <section className="mt-4 rounded-3xl border border-line bg-surface p-4">
          <p className="text-xs font-semibold text-green">{family.group.title}에 속합니다</p>
          <p className="mt-1 text-sm leading-relaxed">{family.member.aka}</p>
          {family.group.members.length > 1 ? (
            <div className="mt-3 flex flex-wrap gap-2">
              {family.group.members
                .filter((member) => member.slug !== guide.slug)
                .map((member) => (
                  <Link
                    key={member.slug}
                    to="/vitamins/$slug"
                    params={{ slug: member.slug }}
                    className="rounded-full bg-leaf px-3 py-2 text-sm font-semibold text-green-deep"
                  >
                    {member.name}
                  </Link>
                ))}
            </div>
          ) : null}
        </section>
      ) : null}
      <p className="mt-2 text-xs leading-relaxed text-muted">일반 의학 정보입니다. 검사와 약을 대신하지 않습니다.</p>
      {guide.clinical ? <ClinicalBlock clinical={guide.clinical} /> : null}

      <div className="mt-6 grid gap-3">
        {guide.benefits.map((item) => (
          <Card key={item.title}>
            <h2 className="font-bold">{item.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
          </Card>
        ))}
      </div>

      <section className="mt-8">
        <SectionTitle>권장량 참고</SectionTitle>
        <p className="mt-1 text-xs text-muted">공식 섭취 기준과 보충 연구에서 자주 보이는 범위를 구분해 적었습니다.</p>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {guide.dosage.map((row) => (
            <div key={row.label} className="rounded-2xl bg-leaf px-2 py-3 text-center">
              <p className="text-xs text-muted">{row.label}</p>
              <p className="mt-1 text-sm font-bold text-green-deep">{row.value}</p>
            </div>
          ))}
        </div>
        <SourceNote />
      </section>

      <section className="mt-8">
        <SectionTitle>근거 요약</SectionTitle>
        <ul className="mt-3 space-y-3">
          {guide.evidence.map((line) => (
            <li key={line} className="rounded-2xl border border-line bg-surface px-4 py-3 text-sm leading-relaxed">
              {line}
            </li>
          ))}
        </ul>
      </section>

      {cited.length > 0 ? (
        <section className="mt-8">
          <SectionTitle>확인한 논문</SectionTitle>
          <p className="mt-1 text-xs leading-relaxed text-muted">번호는 PubMed에서 대조한 것입니다. 그 주제의 모든 논문이 아닙니다.</p>
          <ul className="mt-3 space-y-3">
            {cited.map((paper) => (
              <li key={paper.pmid} className="rounded-3xl border border-line bg-surface p-4">
                <a
                  href={`https://pubmed.ncbi.nlm.nih.gov/${paper.pmid}/`}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold leading-snug"
                >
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

      <section className="mt-8">
        <SectionTitle>음식</SectionTitle>
        <div className="mt-3 flex flex-wrap gap-2">
          {guide.foods.map((food) => (
            <span key={food} className="rounded-full bg-surface px-3 py-2 text-sm ring-1 ring-line">
              {food}
            </span>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <SectionTitle>주의</SectionTitle>
        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-warn">
          {guide.cautions.map((line) => (
            <li key={line} className="rounded-2xl bg-warn-bg px-4 py-3">
              {line}
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-6">
        <TrustNote />
      </div>

      <div className="mt-6 flex flex-col gap-3">
        <Link
          to="/ingredients/$slug"
          params={{ slug: guide.ingredientSlug }}
          className="grid h-12 place-items-center rounded-full bg-green text-sm font-bold text-white"
        >
          성분 심층 분석
        </Link>
        {compare ? (
          <Link
            to="/compare/$slug"
            params={{ slug: compare.slug }}
            className="grid h-12 place-items-center rounded-full border border-line bg-surface text-sm font-bold"
          >
            형태·제품 비교
          </Link>
        ) : null}
        {family?.member.extra?.map((item) => (
          <Link
            key={item.slug}
            to={item.to}
            params={{ slug: item.slug }}
            className="grid h-12 place-items-center rounded-full border border-line bg-surface text-sm font-bold"
          >
            {item.label}
          </Link>
        ))}
        {relatedArticles.map((article) => (
          <Link
            key={article.slug}
            to="/articles/$slug"
            params={{ slug: article.slug }}
            className="grid h-12 place-items-center rounded-full border border-line bg-surface px-4 text-center text-sm font-bold"
          >
            대표 글 · {article.title}
          </Link>
        ))}
        {relatedSituations.map((item) => (
          <Link
            key={item.slug}
            to="/situations/$slug"
            params={{ slug: item.slug }}
            className="grid h-12 place-items-center rounded-full border border-line bg-surface text-sm font-bold"
          >
            상황 · {item.title}
          </Link>
        ))}
        {related.length > 0 ? (
          <div className="grid gap-2">
            {related.map((product) => (
              <Link
                key={product.slug}
                to="/products/$slug"
                params={{ slug: product.slug }}
                className="grid h-12 place-items-center rounded-full bg-ink px-4 text-sm font-bold text-white"
              >
                제품 분석 · {product.name}
              </Link>
            ))}
          </div>
        ) : null}
      </div>
    </Shell>
  );
}

function ClinicalBlock({ clinical }: { clinical: NonNullable<Guide["clinical"]> }) {
  return (
    <div className="mt-6 space-y-3">
      <ListCard title="적용 대상" items={clinical.forWhom} />
      <ListCard title="주의" items={clinical.seeDoctor} warn />
      <Card>
        <h2 className="font-bold">기전</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">{clinical.mechanism}</p>
      </Card>
      <Card>
        <h2 className="font-bold">적용 한계</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">{clinical.limit}</p>
      </Card>
    </div>
  );
}

function ListCard({ title, items, warn = false }: { title: string; items: string[]; warn?: boolean }) {
  return (
    <section className={`rounded-3xl p-4 ${warn ? "bg-warn-bg" : "border border-line bg-surface"}`}>
      <h2 className={`font-bold ${warn ? "text-warn" : ""}`}>{title}</h2>
      <ul className="mt-2 space-y-2">
        {items.map((item) => (
          <li key={item} className={`text-sm leading-relaxed ${warn ? "text-warn" : "text-muted"}`}>
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Missing({ label }: { label: string }) {
  return (
    <Shell back title="없음">
      <p className="mt-10 text-center text-muted">{label}을 찾지 못했습니다.</p>
    </Shell>
  );
}
