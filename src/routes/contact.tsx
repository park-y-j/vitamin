import { createFileRoute } from "@tanstack/react-router";
import { InfoBlock, InfoPage } from "@/components/info-page";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/meta";

export const Route = createFileRoute("/contact")({
  head: () => pageMeta("문의", "글의 오류와 논문 번호를 받습니다. 개인 복용량과 약 변경은 답하지 않습니다.", "/contact"),
  component: ContactPage,
});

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
      <InfoBlock title="전화">
        <p>
          작성자 {site.author}{" "}
          <a className="font-semibold text-green" href={site.phoneHref}>
            {site.phone}
          </a>
        </p>
        <p>글의 오류를 알리는 용도입니다. 진료 상담은 받지 않습니다.</p>
      </InfoBlock>
      <InfoBlock title="적을 내용">
        <p>글 주소, 잘못된 문장, 확인한 논문 번호를 함께 보내 주세요.</p>
      </InfoBlock>
    </InfoPage>
  );
}
