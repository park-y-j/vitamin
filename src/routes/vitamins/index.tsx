import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { RowLink } from "@/components/pieces";
import { useLibrary } from "@/lib/catalog";
import { pageMeta } from "@/lib/meta";
import { vitaminGroups } from "@/lib/vitamin-groups";

export const Route = createFileRoute("/vitamins/")({
  head: () => pageMeta("비타민", "비타민 A·B·C·D·E·K와 그에 속하는 종류를 심층 글에 연결했습니다.", "/vitamins"),
  component: VitaminList,
});

function VitaminList() {
  const { guides } = useLibrary();
  const vitamins = guides.filter((guide) => guide.kind === "vitamin");
  const placed = new Set(vitaminGroups.flatMap((group) => group.members.map((member) => member.slug)));
  const rest = vitamins.filter((guide) => !placed.has(guide.slug));

  return (
    <Shell title="비타민">
      <h1 className="mt-4 text-2xl font-extrabold">비타민</h1>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        A, B, C, D, E, K로 나눕니다. 이름 아래가 그 비타민에 속하는 종류이고, 누르면 심층 글입니다.
      </p>
      {vitaminGroups.map((group) => (
        <section key={group.id} className="mt-6">
          <h2 className="text-lg font-bold">{group.title}</h2>
          <p className="mt-1 text-sm text-muted">{group.note}</p>
          <div className="mt-2 rounded-3xl border border-line bg-surface px-4">
            {group.members.map((member) => {
              const guide = vitamins.find((item) => item.slug === member.slug);
              if (!guide) return null;
              return <RowLink key={member.slug} to="/vitamins/$slug" params={{ slug: member.slug }} title={member.name} meta={member.aka} />;
            })}
          </div>
        </section>
      ))}
      {rest.length > 0 ? (
        <section className="mt-6">
          <h2 className="text-lg font-bold">그 밖의 비타민</h2>
          <div className="mt-2 rounded-3xl border border-line bg-surface px-4">
            {rest.map((guide) => (
              <RowLink key={guide.slug} to="/vitamins/$slug" params={{ slug: guide.slug }} title={guide.title} meta={guide.english} />
            ))}
          </div>
        </section>
      ) : null}
      <p className="mt-4 text-xs leading-relaxed text-muted">
        형태를 나란히 보려면{" "}
        <Link to="/compare" className="font-semibold text-green">
          비교
        </Link>
        를 여세요.
      </p>
    </Shell>
  );
}
