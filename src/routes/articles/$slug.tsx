import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { Missing } from "@/components/guide-view";
import { articleBySlug } from "@/lib/articles";
import { pageMeta } from "@/lib/meta";
import { site } from "@/lib/site";

export const Route = createFileRoute("/articles/$slug")({
  head: ({ params }) => {
    const article = articleBySlug(params.slug);
    return pageMeta(article?.title ?? "대표 글", article?.dek ?? "대표 글을 찾지 못했습니다.", `/articles/${params.slug}`);
  },
  component: ArticlePage,
});

function ArticlePage() {
  const { slug } = Route.useParams();
  const article = articleBySlug(slug);
  if (!article) return <Missing label="대표 글" />;

  return (
    <Shell back title="대표 글">
      <p className="mt-4 text-xs font-semibold text-green">누구에게, 얼마를, 어디까지</p>
      <h1 className="mt-2 text-2xl font-extrabold leading-snug tracking-tight">{article.title}</h1>
      <p className="mt-3 text-sm leading-relaxed text-muted">{article.dek}</p>
      <p className="mt-3 text-sm">
        작성 {site.author} · 확인 {site.checked}
      </p>
      <p className="mt-1 text-sm">
        <Link to="/about" className="font-semibold text-green">
          작성자
        </Link>
        {" · "}
        <Link to="/sources" className="font-semibold text-green">
          수치를 적는 기준
        </Link>
      </p>

      <dl className="mt-5 grid grid-cols-2 gap-2">
        {article.facts.map((fact) => (
          <div key={fact.label} className="rounded-2xl border border-line bg-surface p-3">
            <dt className="text-xs text-muted">{fact.label}</dt>
            <dd className="mt-1 text-sm font-bold leading-snug">{fact.value}</dd>
          </div>
        ))}
      </dl>

      {article.sections.map((section) => (
        <section key={section.heading} className="mt-8">
          <h2 className="text-lg font-bold">{section.heading}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-3 text-sm leading-relaxed">
              {paragraph}
            </p>
          ))}
        </section>
      ))}

      <section className="mt-8 space-y-3">
        <Block title="적용 대상" items={article.forWhom} />
        <Block title="적용 한계" items={article.limit} />
        <Block title="주의" items={article.caution} />
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-bold">확인한 논문</h2>
        <ul className="mt-3 space-y-3">
          {article.papers.map((paper) => (
            <li key={paper.pmid} className="rounded-3xl border border-line bg-surface p-4">
              <a href={`https://pubmed.ncbi.nlm.nih.gov/${paper.pmid}/`} target="_blank" rel="noreferrer" className="font-semibold leading-snug">
                {paper.source}
              </a>
              <p className="mt-1 text-xs text-muted">PMID {paper.pmid}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{paper.finding}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-6 space-y-3">
        <Link
          to={article.related.href}
          params={{ slug: article.related.slug }}
          className="grid h-12 place-items-center rounded-full border border-line bg-surface text-sm font-bold"
        >
          {article.related.label}
        </Link>
        <Link to="/disclaimer" className="block text-center text-sm font-semibold text-green">
          진료나 처방이 아닙니다
        </Link>
      </div>
    </Shell>
  );
}

function Block({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-3xl border border-line bg-surface p-4">
      <h2 className="font-bold">{title}</h2>
      <ul className="mt-2 space-y-2">
        {items.map((item) => (
          <li key={item} className="text-sm leading-relaxed">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
