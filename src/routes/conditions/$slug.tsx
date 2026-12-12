import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { Missing } from "@/components/guide-view";
import { Byline } from "@/components/pieces";
import { conditionBySlug } from "@/lib/conditions";
import { pageMeta } from "@/lib/meta";

export const Route = createFileRoute("/conditions/$slug")({
  head: ({ params }) => {
    const item = conditionBySlug(params.slug);
    return pageMeta(item?.title ?? "병", item?.summary ?? "병 글을 찾지 못했습니다.", `/conditions/${params.slug}`);
  },
  component: ConditionPage,
});

function ConditionPage() {
  const { slug } = Route.useParams();
  const item = conditionBySlug(slug);
  if (!item) return <Missing label="병" />;

  return (
    <Shell back title={item.title}>
      <p className="mt-4 text-sm font-medium text-green">{item.english}</p>
      <h1 className="mt-1 text-3xl font-extrabold tracking-tight">{item.title}</h1>
      <p className="mt-3 text-sm leading-relaxed">{item.summary}</p>
      <Byline />
      <p className="mt-2 text-xs leading-relaxed text-muted">병의 설명과 연구 범위입니다. 진단과 약을 대신하지 않습니다.</p>

      <Block title="어떤 병인가" items={item.about} />
      <Block title="진료에서 먼저 보는 것" items={item.checked} />
      <Block title="적용 한계" items={item.limit} />
      <Block title="주의" items={item.caution} warn />

      <section className="mt-8">
        <h2 className="text-lg font-bold">연결된 영양 글</h2>
        <div className="mt-3 grid gap-2">
          {item.links.map((link) => (
            <Link
              key={link.slug + link.label}
              to={link.to}
              params={{ slug: link.slug }}
              className="grid h-12 place-items-center rounded-full border border-line bg-surface px-4 text-sm font-bold"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-bold">같이 보는 병</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {item.related.map((link) => (
            <Link
              key={link.slug}
              to="/conditions/$slug"
              params={{ slug: link.slug }}
              className="rounded-full bg-leaf px-3 py-2 text-sm font-semibold text-green-deep"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </section>

      {item.papers.length > 0 ? (
      <section className="mt-8">
        <h2 className="text-lg font-bold">확인한 논문</h2>
        <ul className="mt-3 space-y-3">
          {item.papers.map((paper) => (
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
      ) : null}

      <Link to="/disclaimer" className="mt-6 block text-center text-sm font-semibold text-green">
        진료나 처방이 아닙니다
      </Link>
    </Shell>
  );
}

function Block({ title, items, warn }: { title: string; items: string[]; warn?: boolean }) {
  return (
    <section className={`mt-6 rounded-3xl border border-line p-4 ${warn ? "bg-warn-bg" : "bg-surface"}`}>
      <h2 className="font-bold">{title}</h2>
      <ul className="mt-3 space-y-2">
        {items.map((line) => (
          <li key={line} className={`text-sm leading-relaxed ${warn ? "text-warn" : ""}`}>
            {line}
          </li>
        ))}
      </ul>
    </section>
  );
}
