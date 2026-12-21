import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { Missing } from "@/components/guide-view";
import { Byline, ThinNotice } from "@/components/pieces";
import { useLibrary } from "@/lib/catalog";
import { compareBoards } from "@/lib/compares";
import { pageMeta } from "@/lib/meta";

export const Route = createFileRoute("/compare/$slug")({
  head: ({ params }) => {
    const board = compareBoards.find((item) => item.slug === params.slug);
    return pageMeta(board?.title ?? "비교", board?.summary ?? "비교 글을 찾지 못했습니다.", `/compare/${params.slug}`);
  },
  component: ComparePage,
});

function ComparePage() {
  const { slug } = Route.useParams();
  const { compares } = useLibrary();
  const board = compares.find((item) => item.slug === slug);
  if (!board) return <Missing label="비교" />;

  return (
    <Shell back title="비교">
      <h1 className="mt-4 text-2xl font-extrabold tracking-tight">{board.title}</h1>
      <p className="mt-3 text-sm leading-relaxed text-muted">{board.summary}</p>
      <Byline />
      <ThinNotice />
      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[480px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-line bg-surface">
              <th className="p-2 text-left font-semibold">항목</th>
              {board.columns.map((col) => (
                <th key={col.title} className="p-2 text-left font-semibold">{col.title}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from(new Set(board.columns.flatMap((col) => col.points.map((p) => p.label)))).map((label) => (
              <tr key={label} className="border-b border-line">
                <td className="p-2 font-medium text-muted">{label}</td>
                {board.columns.map((col) => {
                  const point = col.points.find((p) => p.label === label);
                  return <td key={col.title} className="p-2">{point?.value ?? "-"}</td>;
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-5 grid gap-3">
        {board.columns.map((column) => (
          <article key={column.title} className="rounded-3xl border border-line bg-surface p-4">
            <h2 className="font-bold">{column.title}</h2>
            <p className="mt-1 text-sm text-green">{column.meta}</p>
            <dl className="mt-3 space-y-3">
              {column.points.map((point) => (
                <div key={point.label}>
                  <dt className="text-xs font-semibold text-muted">{point.label}</dt>
                  <dd className="mt-1 text-sm leading-relaxed">{point.value}</dd>
                </div>
              ))}
            </dl>
            {column.productSlug ? (
              <Link
                to="/products/$slug"
                params={{ slug: column.productSlug }}
                className="mt-4 grid h-11 place-items-center rounded-full bg-leaf text-sm font-bold text-green-deep"
              >
                제품 분석 보기
              </Link>
            ) : null}
          </article>
        ))}
      </div>
      <section className="mt-6 rounded-3xl border border-line bg-surface p-4">
        <h2 className="font-bold">고르기 전에</h2>
        <ul className="mt-3 space-y-2">
          {board.checklist.map((item) => (
            <li key={item} className="text-sm leading-relaxed">
              {item}
            </li>
          ))}
        </ul>
      </section>
      <p className="mt-4 rounded-2xl bg-warn-bg px-4 py-3 text-sm leading-relaxed text-warn">{board.caution}</p>
    </Shell>
  );
}
