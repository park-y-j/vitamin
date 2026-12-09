import { createFileRoute } from "@tanstack/react-router";
import { InfoBlock, InfoPage } from "@/components/info-page";

import { pageMeta } from "@/lib/meta";

export const Route = createFileRoute("/disclaimer")({
  head: () => pageMeta("의료 면책", "이 사이트의 글은 논문과 섭취기준을 정리한 정보입니다. 진료, 진단, 처방이 아닙니다.", "/disclaimer"),
  component: DisclaimerPage,
});

function DisclaimerPage() {
  return (
    <InfoPage
      title="의료 면책"
      lede="이 사이트의 글은 의학 논문과 섭취기준을 정리한 정보입니다. 진료, 진단, 처방이 아닙니다."
    >
      <InfoBlock title="해당하지 않는 것">
        <p>특정인의 복용량, 약의 중단, 검사 결과의 판정은 다루지 않습니다.</p>
        <p>혈당이 있는 사람, 와파린을 먹는 사람, 임신과 수유, 간·신장 질환은 글의 일반 수치보다 담당 진료가 우선입니다.</p>
      </InfoBlock>
      <InfoBlock title="급한 증상">
        <p>흉통, 호흡 곤란, 심한 출혈, 갑작스러운 마비는 이 사이트를 보지 말고 응급 진료를 받으십시오.</p>
      </InfoBlock>
      <InfoBlock title="작성 주체">
        <p>박효진이 의사 면허로 글을 쓰지 않습니다. 숫자는 확인한 논문과 라벨에 한정하고, 틀린 곳이 확인되면 고칩니다.</p>
      </InfoBlock>
    </InfoPage>
  );
}
