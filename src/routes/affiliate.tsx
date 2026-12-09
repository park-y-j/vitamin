import { createFileRoute } from "@tanstack/react-router";
import { InfoBlock, InfoPage } from "@/components/info-page";

import { pageMeta } from "@/lib/meta";

export const Route = createFileRoute("/affiliate")({
  head: () => pageMeta("제휴 고지", "일부 제품 링크는 아이허브 제휴입니다. 수수료가 논문의 결론을 바꾸지 않습니다.", "/affiliate"),
  component: AffiliatePage,
});

function AffiliatePage() {
  return (
    <InfoPage
      title="제휴 고지"
      lede="제품 링크 중 일부는 아이허브 제휴 링크입니다. 구매가 일어나면 수수료가 생길 수 있습니다."
    >
      <InfoBlock title="가격">
        <p>수수료 때문에 구매 가격이 오르지는 않습니다. 가격, 재고, 성분은 아이허브에 보이는 최신 라벨이 기준입니다.</p>
      </InfoBlock>
      <InfoBlock title="글과의 관계">
        <p>수수료가 논문 결론을 바꾸지 않습니다. 제품 글에 붙은 논문은 그 성분의 시험이고, 그 병이 시험에 쓰였다는 뜻이 아닙니다.</p>
        <p>라벨 용량과 논문 용량이 다르면 다르다고 적습니다.</p>
      </InfoBlock>
    </InfoPage>
  );
}
