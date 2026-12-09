import { createFileRoute } from "@tanstack/react-router";
import { InfoBlock, InfoPage } from "@/components/info-page";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/meta";

export const Route = createFileRoute("/privacy")({
  head: () => pageMeta("개인정보처리방침", "계정을 만들지 않습니다. 저장한 글은 그 브라우저에만 남고, 진단 정보는 받지 않습니다.", "/privacy"),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <InfoPage title="개인정보처리방침" lede="계정을 만들지 않습니다. 진단 정보도 받지 않습니다. 2026-12-06 기준입니다.">
      <InfoBlock title="기기에 남는 것">
        <p>저장한 글과 관리 화면에서 고친 내용은 그 브라우저의 로컬 저장소에만 있습니다. 서버로 보내지 않습니다.</p>
      </InfoBlock>
      <InfoBlock title="제휴 링크">
        <p>아이허브 링크에는 제휴 코드가 붙을 수 있습니다. 구매와 결제는 아이허브에서 이루어지고, 그 과정의 개인정보는 아이허브 정책이 적용됩니다.</p>
      </InfoBlock>
      <InfoBlock title="외부 링크">
        <p>논문 번호는 PubMed로 연결됩니다. 그 사이트로 넘어가면 그곳의 정책이 적용됩니다.</p>
      </InfoBlock>
      <InfoBlock title="광고">
        <p>광고를 게재하면 광고 사업자가 쿠키로 방문과 관심사를 처리할 수 있습니다. 광고가 없는 동안에는 그 쿠키를 심지 않습니다.</p>
      </InfoBlock>
      <InfoBlock title="요청">
        <p>
          기기 저장 내용은 브라우저 데이터 삭제로 지울 수 있습니다. 그 밖에는{" "}
          <a className="font-semibold text-green" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          로 연락합니다.
        </p>
      </InfoBlock>
    </InfoPage>
  );
}
