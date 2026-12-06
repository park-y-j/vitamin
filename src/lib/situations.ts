import { moreSituations } from "@/lib/situations-rest";

export type SituationLink =
  | { label: string; to: "/vitamins/$slug" | "/minerals/$slug" | "/functions/$slug"; slug: string }
  | { label: string; to: "/compare/$slug"; slug: string }
  | { label: string; to: "/ingredients/$slug"; slug: string };

export type Situation = {
  slug: string;
  title: string;
  summary: string;
  first: string[];
  links: SituationLink[];
  avoid: string[];
  group: string;
};

export const situations: Situation[] = [
  {
    slug: "immunity",
    title: "면역",
    summary: "감염을 막는 조합을 만들기보다, 부족한 영양을 채우는 쪽에 가깝습니다.",
    first: ["수면과 식사가 무너져 있지 않은지", "비타민 D가 낮은 겨울인지", "아연 섭취가 거의 없는지"],
    links: [
      { label: "비타민 D", to: "/vitamins/$slug", slug: "vitamin-d" },
      { label: "비타민 C", to: "/vitamins/$slug", slug: "vitamin-c" },
      { label: "아연", to: "/minerals/$slug", slug: "zinc" },
      { label: "셀레늄", to: "/minerals/$slug", slug: "selenium" },
    ],
    avoid: ["고용량을 감기약처럼 쓰는 것", "여러 면역 제품을 겹쳐 상한을 넘는 것"],
    group: "신체 건강 및 영양 관리",
  },
  {
    slug: "bone",
    title: "뼈 건강",
    summary: "칼슘만 늘리기보다 흡수에 관여하는 비타민 D와 식사 전체를 먼저 봅니다.",
    first: ["햇볕과 비타민 D 수치", "유제품·뼈째 먹는 생선·두부 같은 칼슘 식품", "고용량 칼슘과 고용량 D를 같이 오래 먹는지"],
    links: [
      { label: "비타민 D 가이드", to: "/vitamins/$slug", slug: "vitamin-d" },
      { label: "비타민 D 제품 비교", to: "/compare/$slug", slug: "vitamin-d" },
      { label: "칼슘", to: "/minerals/$slug", slug: "calcium" },
      { label: "마그네슘", to: "/minerals/$slug", slug: "magnesium" },
      { label: "비타민 K", to: "/vitamins/$slug", slug: "vitamin-k" },
    ],
    avoid: ["검사 없이 5,000 IU를 뼈 영양제로 상시 복용", "와파린을 먹는 중 비타민 K를 임의로 늘리기"],
    group: "뼈·근육·관절",
  },
  {
    slug: "sleep",
    title: "수면의 질",
    summary: "마그네슘과 테아닌은 수면제가 아닙니다. 카페인, 취침 시각, 화면이 먼저인 경우가 많습니다.",
    first: ["오후 카페인", "매일 같은 기상 시각", "잠들기 전 밝은 화면"],
    links: [
      { label: "마그네슘 가이드", to: "/minerals/$slug", slug: "magnesium" },
      { label: "마그네슘 형태 비교", to: "/compare/$slug", slug: "magnesium" },
      { label: "테아닌", to: "/functions/$slug", slug: "theanine" },
    ],
    avoid: ["글리시네이트를 수면 치료처럼 안내하는 것", "멜라토닌을 매일 수면제처럼 늘리는 것"],
    group: "수면·스트레스·정신 건강",
  },
  {
    slug: "eyes",
    title: "눈 건강",
    summary: "건조함과 화면 사용이 먼저인 경우가 많습니다. 루테인과 지아잔틴을 모든 사람의 기본 보충으로 두지 않습니다.",
    first: ["화면 시간과 휴식", "생선을 얼마나 먹는지", "흡연·고령처럼 황반 위험이 있는지"],
    links: [
      { label: "오메가-3 성분", to: "/ingredients/$slug", slug: "omega-3" },
      { label: "루테인", to: "/functions/$slug", slug: "lutein" },
      { label: "지아잔틴", to: "/functions/$slug", slug: "zeaxanthin" },
      { label: "라벨에서 EPA·DHA 보기", to: "/compare/$slug", slug: "omega-3" },
    ],
    avoid: ["AREDS 연구를 젊은 일반인 추천으로 옮기는 것", "어유 총량을 EPA·DHA로 착각하는 것"],
    group: "눈·피부·모발",
  },
  ...moreSituations,
];
