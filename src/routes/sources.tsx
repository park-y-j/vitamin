import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/shell";

import { pageMeta } from "@/lib/meta";

export const Route = createFileRoute("/sources")({
  head: () =>
    pageMeta(
      "근거 기준",
      "권장량과 상한은 2020 한국인 영양소 섭취기준을 따르고, 논문은 PubMed 번호를 대조한 것만 올립니다.",
      "/sources",
    ),
  component: SourcesPage,
});

function SourcesPage() {
  return (
    <Shell title="근거 기준">
      <h1 className="mt-4 text-2xl font-extrabold">수치를 적는 기준</h1>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        논문 번호를 지어내지 않습니다. 성인 권장량·충분섭취량·상한은 2020 한국인 영양소 섭취기준을 따릅니다.
      </p>
      <ul className="mt-5 space-y-3">
        <Item title="권장섭취량" body="평균필요량이 있을 때, 대부분 사람이 부족하지 않도록 잡은 양입니다." />
        <Item title="충분섭취량" body="평균필요량을 정하기 어려운 영양소의 기준입니다. 비타민 D·E·K가 여기 있습니다." />
        <Item title="상한섭취량" body="이 값을 넘겨도 당장 해가 된다는 뜻이 아니고, 넘기면 위해 가능성이 커지는 경계입니다." />
        <Item title="연구 용량" body="제품이나 논문의 mg·IU는 섭취기준과 다른 숫자일 수 있습니다. 둘을 한 칸에 섞지 않습니다." />
        <Item title="환산 단위" body="비타민 A는 μg RAE, 엽산은 μg DFE, 니아신은 mg NE입니다. 알약에 적힌 mg와 같지 않을 수 있습니다." />
        <Item title="논문" body="가이드와 제품 글의 논문은 PubMed 번호를 대조한 연구만 올립니다. 그 제품이 시험에 쓰였다는 뜻이 아니고, 논문 용량과 라벨 용량을 같게 보지 않습니다." />
      </ul>
      <p className="mt-6 text-sm leading-relaxed text-muted">
        이 앱은 진료와 처방을 대신하지 않습니다. 약, 임신, 신장·간 질환이 있으면 기준표보다 담당 진료가 우선입니다.
      </p>
      <Link to="/vitamins" className="mt-6 grid h-12 place-items-center rounded-full bg-green text-sm font-bold text-white">
        비타민 목록
      </Link>
    </Shell>
  );
}

function Item({ title, body }: { title: string; body: string }) {
  return (
    <li className="rounded-3xl border border-line bg-surface p-4">
      <h2 className="font-bold">{title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
    </li>
  );
}
