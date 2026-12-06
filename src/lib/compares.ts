export type CompareColumn = {
  title: string;
  meta: string;
  points: { label: string; value: string }[];
  productSlug?: string;
};

export type CompareBoard = {
  slug: string;
  title: string;
  summary: string;
  columns: CompareColumn[];
  checklist: string[];
  caution: string;
};

export const compareBoards: CompareBoard[] = [
  {
    slug: "vitamin-d",
    title: "비타민 D 제품 비교",
    summary: "같은 5,000 IU라도 형태, 기제, 누구에게 맞는지가 다릅니다. 둘 다 일상 상한 4,000 IU를 넘으므로 결핍 교정용으로만 보세요.",
    columns: [
      {
        title: "Doctor's Best D3",
        meta: "5,000 IU · 소프트젤",
        productSlug: "doctors-best-d3-5000",
        points: [
          { label: "형태", value: "D3, 오일 베이스" },
          { label: "용량", value: "125 μg (5,000 IU)" },
          { label: "볼 점", value: "종합비타민과 용량이 겹치지 않는지" },
          { label: "맞지 않을 때", value: "저용량 유지, 젤라틴 회피" },
        ],
      },
      {
        title: "Now Foods D3",
        meta: "5,000 IU · 240정",
        productSlug: "now-foods-d3-5000",
        points: [
          { label: "형태", value: "D3, 올리브오일 소프트젤" },
          { label: "용량", value: "125 μg (5,000 IU)" },
          { label: "볼 점", value: "사용 기간과 1정 비용" },
          { label: "맞지 않을 때", value: "1,000–2,000 IU로 충분한 경우" },
        ],
      },
    ],
    checklist: [
      "혈중 25(OH)D를 알고 있는지",
      "다른 제품의 비타민 D와 합산했는지",
      "식사와 함께 먹을 수 있는지",
      "채식 여부에 젤라틴이 맞는지",
    ],
    caution: "5,000 IU를 기본 추천으로 두지 않습니다. 한국 성인 충분섭취량은 400 IU, 보충에서 흔히 쓰는 범위는 1,000–2,000 IU, 상한은 4,000 IU입니다.",
  },
  {
    slug: "magnesium",
    title: "마그네슘 형태 비교",
    summary: "이름은 같아도 목적과 위장 반응이 다릅니다. 비교 단위는 화합물 무게가 아니라 원소 마그네슘 mg입니다.",
    columns: [
      {
        title: "글리시네이트",
        meta: "일상 보충에 자주 비교",
        productSlug: "mag-glycinate",
        points: [
          { label: "특징", value: "위장 부담이 적다는 평이 많음" },
          { label: "목적", value: "취침 전 루틴, 순응도" },
          { label: "주의", value: "알 수가 늘 수 있음" },
        ],
      },
      {
        title: "시트레이트",
        meta: "흡수와 장 운동",
        points: [
          { label: "특징", value: "흡수가 괜찮은 편" },
          { label: "목적", value: "변비 완화를 함께 볼 때" },
          { label: "주의", value: "무를 수 있음" },
        ],
      },
      {
        title: "옥사이드",
        meta: "원소 함량은 높고 흡수는 낮음",
        points: [
          { label: "특징", value: "같은 알약에 원소량이 많아 보임" },
          { label: "목적", value: "단기 완화제에 가까운 선택" },
          { label: "주의", value: "일상 보충의 흡수율 비교에서는 밀리는 편" },
        ],
      },
    ],
    checklist: [
      "라벨의 elemental magnesium을 봤는지",
      "목적이 보충인지 변비인지",
      "신장 기능에 문제가 없는지",
      "항생제·비스포스포네이트와 시간을 나눌 수 있는지",
    ],
    caution: "신장 기능이 떨어진 상태에서 고용량 마그네슘은 위험할 수 있습니다.",
  },
  {
    slug: "omega-3",
    title: "오메가-3 라벨 비교",
    summary: "어유 총량과 EPA·DHA 합은 다른 숫자입니다. 연구를 볼 때는 합산 mg를 기준으로 하세요.",
    columns: [
      {
        title: "봐야 하는 숫자",
        meta: "EPA + DHA",
        productSlug: "omega-3-epa-dha",
        points: [
          { label: "일반 보충", value: "합산 500–1,000 mg" },
          { label: "중성지방", value: "2–4 g, 의료 지도" },
          { label: "형태", value: "트리글리세라이드 또는 에틸에스터" },
        ],
      },
      {
        title: "착각하기 쉬운 숫자",
        meta: "Fish oil 1,000 mg",
        points: [
          { label: "의미", value: "기름 전체 무게일 뿐" },
          { label: "실제", value: "EPA·DHA는 그보다 적을 수 있음" },
          { label: "식물성 ALA", value: "EPA·DHA로 전환이 적음" },
        ],
      },
    ],
    checklist: [
      "EPA와 DHA를 각각 더했는지",
      "산화·중금속 시험 공개 여부",
      "항응고제를 쓰는지",
      "비건이면 조류 오일인지",
    ],
    caution: "항응고제를 복용 중이면 고용량 전에 담당의와 상의하세요.",
  },
];
