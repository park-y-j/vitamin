import { createFileRoute } from "@tanstack/react-router";
import { InfoBlock, InfoPage } from "@/components/info-page";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/meta";

export const Route = createFileRoute("/about")({
  head: () =>
    pageMeta(
      "소개",
      "작성자는 박효진입니다. 병원이 아니며, 논문과 한국인 영양소 섭취기준, 제품 라벨을 전달합니다.",
      "/about",
    ),
  component: AboutPage,
});

function AboutPage() {
  return (
    <InfoPage
      title="소개"
      lede="비타민.kr은 병원이 아닙니다. 박효진이 논문, 한국인 영양소 섭취기준, 제품 라벨을 찾아 그대로 전달합니다."
    >
      <InfoBlock title="작성자">
        <p className="font-semibold text-ink">{site.author}</p>
        <p>논문 번호, 2020 한국인 영양소 섭취기준, 제품 라벨을 대조해 정리합니다.</p>
        <p>의사 면허로 글을 쓰지 않습니다. 진단과 복용량을 정하지 않습니다.</p>
        <p>
          전화{" "}
          <a className="font-semibold text-green" href={site.phoneHref}>
            {site.phone}
          </a>
          {" · "}
          <a className="font-semibold text-green" href={`mailto:${site.email}`}>
            {site.email}
          </a>
        </p>
      </InfoBlock>
      <InfoBlock title="하는 일">
        <p>영양소 글을 쓸 때는 권장량과 상한을 2020 한국인 영양소 섭취기준에서 가져옵니다.</p>
        <p>논문은 PubMed 번호를 대조한 것만 올립니다. 시험에 참여한 사람과 용량 밖으로 결론을 늘리지 않습니다.</p>
        <p>제품 글은 라벨의 성분명과 함량을 적고, 그 제품이 논문에 쓰였다고 쓰지 않습니다.</p>
      </InfoBlock>
      <InfoBlock title="하지 않는 일">
        <p>진단, 처방, 복용 중단을 대신하지 않습니다. 의사 자격을 표시하지 않습니다.</p>
        <p>효능을 보장하거나, 논문에 없는 숫자를 만들지 않습니다.</p>
      </InfoBlock>
    </InfoPage>
  );
}