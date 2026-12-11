import { moreBoards } from "@/lib/compare-rest";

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
  group: string;
};

export const compareBoards: CompareBoard[] = [
  {
    slug: "vitamin-d",
    title: "비타민 D 제품 비교",
    summary: "5,000 IU 한 제품과, 일상에서 더 자주 쓰는 낮은 용량을 나란히 봅니다. 5,000 IU는 상한 4,000 IU를 넘으므로 결핍 교정용으로만 보세요.",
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
        title: "1,000–2,000 IU",
        meta: "낮은 유지 용량",
        points: [
          { label: "형태", value: "같은 D3라도 병의 IU가 다름" },
          { label: "용량", value: "25–50 μg" },
          { label: "볼 점", value: "다른 제품의 비타민 D와 합산" },
          { label: "맞을 때", value: "검사 없이 겨울 보충만 검토할 때" },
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
    group: "비타민 비교",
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
    group: "미네랄 비교",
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
    group: "기능성 성분 비교",
  },
  {
    slug: "vitamin-a",
    title: "비타민 A 형태 비교",
    summary: "레티놀은 이미 비타민 A이고, 베타카로틴은 몸에서 바뀌어야 합니다. 단위도 μg RAE로 같게 보이지 않습니다.",
    group: "비타민 비교",
    columns: [
      { title: "레티놀", meta: "미리 만들어진 비타민 A", points: [{ label: "음식", value: "간, 달걀" }, { label: "과잉", value: "임신 초기 기형과 간 독성 논의가 레티놀 쪽에 있습니다" }, { label: "상한", value: "레티놀에 적용. 베타카로틴과 한 칸이 아님" }] },
      { title: "베타카로틴", meta: "프로비타민 A", points: [{ label: "전환", value: "사람마다 레티놀로 바뀌는 양이 다름" }, { label: "흡연", value: "고용량 보충은 흡연자 폐암 위험이 올라간 시험이 있습니다" }, { label: "음식", value: "당근, 시금치. 음식 속 양과 알약은 다름" }] },
    ],
    checklist: ["단위가 μg RAE인지, 예전 IU인지", "임신 준비 중인지", "흡연인지", "간을 자주 먹는지"],
    caution: "임신 중에 레티놀 고용량을 영양제로 더하지 않습니다. 베타카로틴이 레티놀보다 늘 안전하다는 뜻도 아닙니다.",
  },
  {
    slug: "thiamin",
    title: "비타민 B1 비교",
    summary: "티아민염산염은 수용성 비타민 형태이고, 벤포티아민은 지용성으로 바꾼 유도체입니다. 권장량과 신경 연구 용량이 다릅니다.",
    group: "비타민 비교",
    columns: [
      { title: "티아민염산염", meta: "일반 비타민 B1", points: [{ label: "역할", value: "결핍을 막는 영양소 형태" }, { label: "용량", value: "성인 권장량은 1 mg대" }, { label: "수용성", value: "넘치면 소변으로 나감" }] },
      { title: "벤포티아민", meta: "지용성 유도체", points: [{ label: "다름", value: "비타민 권장량과 같은 물질이 아님" }, { label: "연구", value: "당뇨 신경 연구에서 수백 mg이 쓰인 적이 있음" }, { label: "아님", value: "피로 영양제의 기본형으로 단정하지 않음" }] },
    ],
    checklist: ["라벨이 염산염인지 벤포티아민인지", "mg가 권장량 1 mg대인지 수백 mg인지", "당뇨 신경 증상을 약 대신 쓰려는지"],
    caution: "벤포티아민이 더 좋은 비타민 B1이라는 뜻은 아닙니다. 연구 대상이 다릅니다.",
  },
  {
    slug: "niacin",
    title: "비타민 B3 형태 비교",
    summary: "니코틴산과 니코틴아미드는 둘 다 비타민 B3입니다. 지질을 움직이는 그램 단위는 니코틴산 쪽이고, 영양소 권장량과는 다른 용량입니다.",
    group: "비타민 비교",
    columns: [
      {
        title: "니코틴산",
        meta: "니아신 · nicotinic acid",
        points: [
          { label: "영양소", value: "성인 권장량은 남자 16 mg, 여자 14 mg NE" },
          { label: "약 용량", value: "지질 시험은 하루 1–2 g" },
          { label: "상한", value: "보충제로서의 니코틴산 상한은 35 mg" },
          { label: "다른 점", value: "홍조와 인슐린 저항 이야기가 이 형태에 있습니다" },
        ],
      },
      {
        title: "니코틴아미드",
        meta: "nicotinamide",
        points: [
          { label: "상한", value: "성인 1,000 mg" },
          { label: "홍조", value: "니코틴산처럼 같은 수용체를 자극하지 않습니다" },
          { label: "당뇨 예방", value: "1.2 g/m²를 5년 쓴 시험에서 1형 당뇨는 예방되지 않았습니다" },
          { label: "아님", value: "상한 위를 안전하다고 말하지 않습니다" },
        ],
      },
    ],
    checklist: ["라벨이 니코틴산인지 니코틴아미드인지", "mg가 14–16 mg대인지 그램인지", "당뇨나 공복혈당 이상이 있는지", "다른 비타민 B 제품과 합산했는지"],
    caution: "비타민 B3라는 이름만 같고 용량의 세계가 다릅니다. 그램 단위 니코틴산은 영양 보충이 아닙니다.",
  },
  {
    slug: "vitamin-b6",
    title: "비타민 B6 비교",
    summary: "피리독신은 흔히 쓰는 형태이고, P-5-P는 몸에서 쓰이는 인산형입니다. 활성형이라고 고용량이 안전해지지는 않습니다.",
    group: "비타민 비교",
    columns: [
      { title: "피리독신", meta: "피리독신 염산염이 흔함", points: [{ label: "위치", value: "보충제에 가장 많음" }, { label: "변환", value: "간에서 P-5-P로 바뀜" }, { label: "과잉", value: "오래 고용량이면 손발 저림이 보고됨" }] },
      { title: "P-5-P", meta: "피리독살-5-인산", points: [{ label: "이름", value: "활성형이라는 표시가 많음" }, { label: "차이", value: "일반인에게 우열이 확정된 것은 아님" }, { label: "과잉", value: "활성형이어도 고용량 장기 복용의 신경 증상이 보고됨" }] },
    ],
    checklist: ["하루 mg가 권장량 1 mg대인지", "다른 제품의 B6와 합산했는지", "손발 저림이 이미 있는지"],
    caution: "P-5-P라서 상한이 없어지는 것은 아닙니다. 한국 성인 상한은 100 mg입니다.",
  },
  ...moreBoards,
];
