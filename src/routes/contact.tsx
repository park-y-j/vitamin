import { createFileRoute } from "@tanstack/react-router";
import { InfoBlock, InfoPage } from "@/components/info-page";
import { site } from "@/lib/site";

export const Route = createFileRoute("/contact")({ component: ContactPage });

function ContactPage() {
  return (
    <InfoPage title="문의" lede="오류, 빠진 논문 번호, 라벨과 다른 함량은 아래로 받습니다.">
      <InfoBlock title="메일">
        <p>
          <a className="font-semibold text-green" href={`mailto:${site.email}`}>
            {site.email}
          </a>
        </p>
        <p>답변은 정보 수정에 한합니다. 개인 복용량과 약 변경은 답하지 않습니다.</p>
      </InfoBlock>
      <InfoBlock title="적을 내용">
        <p>글 주소, 잘못된 문장, 확인한 논문 번호를 함께 보내 주세요.</p>
      </InfoBlock>
    </InfoPage>
  );
}
