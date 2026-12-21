import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { Missing } from "@/components/guide-view";
import { Byline, ThinNotice } from "@/components/pieces";
import { conditionBySlug, conditions } from "@/lib/conditions";
import { pageMeta } from "@/lib/meta";

export const Route = createFileRoute("/conditions/$slug")({
  head: ({ params }) => {
    const item = conditionBySlug(params.slug);
    return pageMeta(item?.title ?? "질병", item?.summary ?? "질병 글을 찾지 못했습니다.", `/conditions/${params.slug}`);
  },
  component: ConditionPage,
});

function ConditionPage() {
  const { slug } = Route.useParams();
  const item = conditionBySlug(slug);
  if (!item) return <Missing label="질병" />;

  return (
    <Shell back title={item.title}>
      <p className="mt-4 text-sm font-medium text-green">{item.english}</p>
      <h1 className="mt-1 text-3xl font-extrabold tracking-tight">{item.title}</h1>
      <p className="mt-3 text-sm leading-relaxed">
        <Linked text={item.summary} self={item.slug} />
      </p>
      <Byline />
      <ThinNotice />
      <p className="mt-2 rounded-2xl bg-leaf/40 px-3 py-2 text-xs font-semibold text-green-deep">진료를 대신하지 않습니다. 진단·치료·약 복용은 의사와 상의하세요.</p>

      <Block title="어떤 병인가" items={item.about} self={item.slug} />
      <Block title="진료에서 먼저 보는 것" items={item.checked} self={item.slug} />
      <Block title="적용 한계" items={item.limit} self={item.slug} />
      <Block title="주의" items={item.caution} self={item.slug} warn />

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
              <p className="mt-2 text-sm leading-relaxed text-muted">
                <Linked text={paper.finding} self={item.slug} />
              </p>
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

function Block({ title, items, warn, self }: { title: string; items: string[]; warn?: boolean; self: string }) {
  return (
    <section className={`mt-6 rounded-3xl border border-line p-4 ${warn ? "bg-warn-bg" : "bg-surface"}`}>
      <h2 className="font-bold">{title}</h2>
      <ul className="mt-3 space-y-2">
        {items.map((line) => (
          <li key={line} className={`text-sm leading-relaxed ${warn ? "text-warn" : ""}`}>
            <Linked text={line} self={self} />
          </li>
        ))}
      </ul>
    </section>
  );
}

const jumps: { label: string; href: string }[] = [
  { label: "코엔자임 Q10", href: "/functions/coq10" },
  { label: "비타민 B12", href: "/vitamins/vitamin-b12" },
  { label: "비타민 B6", href: "/vitamins/vitamin-b6" },
  { label: "비타민 B3", href: "/vitamins/niacin" },
  { label: "비타민 B2", href: "/vitamins/riboflavin" },
  { label: "비타민 B7", href: "/vitamins/biotin" },
  { label: "비타민 C", href: "/vitamins/vitamin-c" },
  { label: "비타민 D", href: "/vitamins/vitamin-d" },
  { label: "비타민 E", href: "/vitamins/vitamin-e" },
  { label: "비타민 K", href: "/vitamins/vitamin-k" },
  { label: "비타민 A", href: "/vitamins/vitamin-a" },
  { label: "폴리코사놀", href: "/functions/policosanol" },
  { label: "바나바잎", href: "/functions/banaba" },
  { label: "지아잔틴", href: "/functions/zeaxanthin" },
  { label: "오메가3", href: "/functions/omega-3" },
  { label: "프로바이오틱스", href: "/functions/probiotics" },
  { label: "밀크씨슬", href: "/functions/milk-thistle" },
  { label: "글루코사민", href: "/functions/glucosamine" },
  { label: "콘드로이틴", href: "/functions/chondroitin" },
  { label: "마그네슘", href: "/minerals/magnesium" },
  { label: "칼슘", href: "/minerals/calcium" },
  { label: "비오틴", href: "/vitamins/biotin" },
  { label: "루테인", href: "/functions/lutein" },
  { label: "셀레늄", href: "/minerals/selenium" },
  { label: "요오드", href: "/minerals/iodine" },
  { label: "철분", href: "/minerals/iron" },
  { label: "홍국", href: "/functions/red-yeast-rice" },
  { label: "여주", href: "/functions/bitter-melon" },
  { label: "아연", href: "/minerals/zinc" },
  { label: "MSM", href: "/functions/msm" },
  { label: "크롬", href: "/minerals/chromium" },
];

function Linked({ text, self }: { text: string; self: string }) {
  const names = [
    ...jumps,
    ...conditions
      .filter((item) => item.slug !== self)
      .map((item) => ({ label: item.title, href: `/conditions/${item.slug}` })),
  ].sort((a, b) => b.label.length - a.label.length);
  const nodes: React.ReactNode[] = [];
  let rest = text;
  let key = 0;
  while (rest.length > 0) {
    let found: { index: number; label: string; href: string } | null = null;
    for (const name of names) {
      const index = rest.indexOf(name.label);
      if (index < 0) continue;
      if (!found || index < found.index || (index === found.index && name.label.length > found.label.length)) {
        found = { index, label: name.label, href: name.href };
      }
    }
    if (!found) {
      nodes.push(rest);
      break;
    }
    if (found.index > 0) nodes.push(rest.slice(0, found.index));
    nodes.push(
      <a key={key} href={found.href} className="font-semibold underline">
        {found.label}
      </a>,
    );
    key += 1;
    rest = rest.slice(found.index + found.label.length);
  }
  return <>{nodes}</>;
}
