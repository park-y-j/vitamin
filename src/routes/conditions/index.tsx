import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { conditions } from "@/lib/conditions";
import { pageMeta } from "@/lib/meta";

export const Route = createFileRoute("/conditions/")({
  head: () => pageMeta("병", "혈관, 눈, 뇌, 손, 발, 뼈, 유방, 위장, 머리카락, 목의 병을 나누고, 영양 글이 치료를 대신하지 않는 지점까지 적었습니다.", "/conditions"),
  component: ConditionList,
});

function ConditionList() {
  const groups = ["혈관", "눈", "뇌", "손", "발", "뼈", "유방", "위장", "머리카락", "목"];
  return (
    <Shell title="병">
      <h1 className="mt-4 text-2xl font-extrabold">병</h1>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        진단과 약이 먼저입니다. 각 글은 그 병이 무엇인지, 영양 연구가 어디까지인지만 적습니다.
      </p>
      {groups.map((group) => (
        <section key={group} className="mt-6">
          <h2 className="text-base font-bold">{group}</h2>
          <div className="mt-2 overflow-hidden rounded-3xl border border-line bg-surface px-4">
            {conditions
              .filter((item) => item.group === group || item.also?.includes(group))
              .map((item) => (
                <Link key={item.slug} to="/conditions/$slug" params={{ slug: item.slug }} className="block border-b border-line py-4 last:border-0">
                  <span className="block font-semibold">{item.title}</span>
                  <span className="mt-1 block text-sm text-muted">{item.english}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted">{item.summary}</span>
                </Link>
              ))}
          </div>
        </section>
      ))}
    </Shell>
  );
}
