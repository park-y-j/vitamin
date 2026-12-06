export type GuideKind = "vitamin" | "mineral" | "function";

export type Guide = {
  kind: GuideKind;
  slug: string;
  title: string;
  english: string;
  summary: string;
  role: string;
  benefits: { title: string; body: string }[];
  dosage: { label: string; value: string }[];
  foods: string[];
  evidence: string[];
  cautions: string[];
  ingredientSlug: string;
  clinical?: {
    forWhom: string[];
    seeDoctor: string[];
    mechanism: string;
    limit: string;
  };
};

export type Ingredient = {
  slug: string;
  title: string;
  english: string;
  category: string;
  summary: string;
  mechanism: string[];
  evidence: string[];
  doses: { purpose: string; range: string; note: string }[];
  forms: { name: string; note: string }[];
  interactions: string[];
  guideSlug?: string;
};

export type IngredientLine = {
  name: string;
  amount: string;
  note: string;
  ingredientSlug?: string;
};

export type Product = {
  slug: string;
  brand: string;
  name: string;
  sku: string;
  image: string;
  category: string;
  affiliateUrl: string;
  serving: string;
  lines: IngredientLine[];
  pros: string[];
  cons: string[];
  who: string[];
  notes: string[];
  guideSlug?: string;
};

export const seedGuides: Guide[] = [
  {
    kind: "vitamin",
    slug: "vitamin-d",
    title: "비타민 D",
    english: "Vitamin D",
    summary: "칼슘 흡수와 뼈 건강, 면역 조절에 관여하는 지용성 비타민입니다. 실내 생활이 길면 혈중 농도가 낮아지기 쉽습니다.",
    role: "종류별 역할, 효능, 권장량 및 근거",
    benefits: [
      { title: "칼슘 흡수", body: "소장에서 칼슘과 인의 흡수를 도와 뼈의 무기질화를 지원합니다." },
      { title: "면역 조절", body: "면역 세포의 기능 조절과 관련된 연구가 다수 있습니다. 결핍 상태에서 의미가 더 큽니다." },
      { title: "근육 기능", body: "근육 수축과 균형 유지에 관여한다는 임상 관찰이 있습니다." },
    ],
    dosage: [
      { label: "충분섭취량", value: "성인 400 IU" },
      { label: "보충에서 흔함", value: "1,000–2,000 IU" },
      { label: "상한", value: "4,000 IU" },
    ],
    foods: ["햇볕 노출", "지방이 많은 생선", "달걀노른자", "강화 식품"],
    evidence: [
      "결핍인 사람에게 보충했을 때 골밀도·낙상 관련 지표 개선이 보고된 리뷰가 있습니다.",
      "이미 충분한 수치에서는 추가 보충의 이득이 뚜렷하지 않다는 결과도 있습니다.",
      "용량은 개인 수치에 따라 달라지므로 장기 고용량은 검사와 함께 보는 편이 안전합니다.",
    ],
    cautions: [
      "지용성이라 식사와 함께 복용하는 것이 흡수에 유리합니다.",
      "아주 높은 용량을 오래 복용하면 고칼슘혈증 위험이 있습니다.",
      "다른 비타민 D 제품과 용량이 겹치지 않게 합산하세요.",
    ],
    clinical: {
      forWhom: [
        "25(OH)D가 낮다고 확인된 사람",
        "일조가 거의 없고 생선·강화식품도 적은 경우",
        "지방 흡수 장애, 위 우회, 일부 항경련제처럼 대사가 바뀌는 상황",
      ],
      seeDoctor: [
        "고칼슘혈증, 사르코이드증, 부갑상선기능항진증",
        "결석이 반복되거나 칼슘 보충을 이미 많이 먹는 경우",
        "5,000 IU를 검사 없이 유지 용량으로 쓰는 경우",
      ],
      mechanism:
        "피부에서 생긴 콜레칼시페롤은 간에서 25(OH)D, 콩팥에서 활성형 1,25(OH)2D가 됩니다. 저장 상태를 보는 검사는 25(OH)D입니다. 활성형만 보면 결핍을 놓칩니다.",
      limit:
        "혈중 농도가 낮은 것과 여러 질병이 같이 보여도, 보충이 그 질병을 치료한다는 뜻은 아닙니다. 면역·우울·감염 예방을 이유로 상한 4,000 IU를 넘는 상시 복용을 일반화하지 않습니다. 결핍 치료 용량은 충분섭취량 400 IU와 다른 진료 영역입니다.",
    },
    ingredientSlug: "vitamin-d3",
  },
  {
    kind: "vitamin",
    slug: "vitamin-c",
    title: "비타민 C",
    english: "Ascorbic acid",
    summary: "콜라겐 합성과 항산화에 필요한 수용성 비타민입니다. 체내에 오래 저장되지 않아 꾸준한 섭취가 중요합니다.",
    role: "항산화, 콜라겐, 철 흡수",
    benefits: [
      { title: "콜라겐 합성", body: "피부·혈관·뼈의 결합 조직을 만드는 효소 반응에 필요합니다." },
      { title: "항산화", body: "활성산소로부터 세포를 보호하는 수용성 항산화 물질입니다." },
      { title: "철 흡수", body: "비헴철(식물성 철)의 흡수를 돕는 것으로 알려져 있습니다." },
    ],
    dosage: [
      { label: "성인 권장", value: "100 mg" },
      { label: "상한", value: "2,000 mg" },
      { label: "보충", value: "고용량과 다름" },
    ],
    foods: ["귤·키위·딸기", "파프리카", "브로콜리", "키위"],
    evidence: [
      "결핍(괴혈병) 예방 효과는 분명합니다.",
      "감기 지속 시간을 약간 줄인다는 메타분석이 있으나, 이미 걸린 뒤의 치료 효과는 제한적입니다.",
      "흡연자는 필요량이 더 높다는 섭취 기준이 있습니다.",
    ],
    cautions: [
      "고용량은 위장 불편, 설사를 일으킬 수 있습니다.",
      "신장 결석 병력이 있으면 고용량은 의료진과 상의하세요.",
    ],
    clinical: {
      forWhom: ["식사로 섭취가 매우 적거나 괴혈병이 걱정되는 경우", "흡연으로 필요량이 올라간 경우. 그 이유로 수 g를 먹지 않습니다"],
      seeDoctor: ["결석 병력이 있는데 1,000 mg 이상을 오래 먹는 경우", "철 과잉이 있는 사람이 고용량으로 비헴철 흡수를 더 올리는 경우"],
      mechanism:
        "콜라겐을 만드는 수산화 반응에 필요하고, 비헴철의 흡수를 돕습니다. 수용성이라 넘치면 흡수율이 떨어지고 설사가 납니다. 성인 권장량은 100 mg, 상한은 2,000 mg입니다.",
      limit:
        "감기 지속 시간을 조금 줄였다는 정리가 있으나, 이미 걸린 뒤의 치료는 뚜렷하지 않습니다. 면역을 끌어올린다는 고용량 주사와 경구 영양 보충은 다른 영역입니다.",
    },
    ingredientSlug: "vitamin-c",
  },
  {
    kind: "vitamin",
    slug: "vitamin-b12",
    title: "비타민 B12",
    english: "Cobalamin",
    summary: "적혈구 생성과 신경 기능에 필요한 수용성 비타민입니다. 동물성 식품에 주로 들어 있습니다.",
    role: "혈액·신경",
    benefits: [
      { title: "적혈구", body: "DNA 합성과 적혈구 성숙에 관여해 거대적아구성 빈혈을 예방합니다." },
      { title: "신경", body: "미엘린 유지에 필요하며 결핍 시 저림·인지 저하가 나타날 수 있습니다." },
    ],
    dosage: [
      { label: "성인 권장", value: "2.4 μg" },
      { label: "보충 형태", value: "시아노·메틸코발라민" },
      { label: "채식", value: "보충 또는 강화 식품" },
    ],
    foods: ["조개·생선", "고기", "달걀", "유제품"],
    evidence: [
      "위산 저하, 메트포르민, 장기 채식에서 결핍 위험이 올라갑니다.",
      "결핍이 확인된 경우 경구 고용량도 흡수가 가능하다는 임상 자료가 있습니다.",
    ],
    cautions: ["원인 없이 고용량을 장기간 쓰는 것보다 수치 확인이 우선입니다."],
    clinical: {
      forWhom: [
        "엄격한 채식, 위 절제나 위축성 위염",
        "메트포르민이나 위산억제제를 오래 쓰는 경우",
        "대적혈구 빈혈이나 손발 저림이 있는 경우",
      ],
      seeDoctor: [
        "신경 증상이 있으면 수치 확인만으로 미루지 않는 것",
        "원인 불명의 빈혈. 위장관 출혈과 악성 빈혈을 감별해야 합니다",
      ],
      mechanism:
        "보통은 내인자와 결합해 회장에서 흡수됩니다. 용량이 매우 크면 그 경로와 무관한 수동 확산이 조금 일어납니다. 그래서 내인자 결핍에서도 고용량 경구가 쓰이지만, 용량과 추적 검사는 진료입니다. 경계 수치는 메틸말로닐산이 기능 결핍을 더 보여줄 때가 있습니다.",
      limit:
        "수치가 높다는 이유만으로 보충이 이로운 것은 아닙니다. 반대로 정상 범위 안에서도 기능 결핍이 있을 수 있습니다. 엽산만 고용량으로 먹으면 혈액 소견이 가려지고 신경 손상은 진행할 수 있습니다.",
    },
    ingredientSlug: "vitamin-b12",
  },
  {
    kind: "vitamin",
    slug: "vitamin-a",
    title: "비타민 A",
    english: "Vitamin A",
    summary: "시력과 상피, 면역에 필요한 지용성 비타민입니다. 레티놀과 카로티노이드를 같은 mg로 비교하면 안 됩니다.",
    role: "지용성 · RAE",
    benefits: [
      { title: "단위", body: "2020 한국 기준은 μg RAE입니다. 예전 RE나 IU와 1:1이 아닙니다." },
      { title: "식품", body: "간·달걀의 레티놀과 당근·시금치의 카로티노이드는 환산이 다릅니다." },
      { title: "과잉", body: "레티놀 고용량은 임신 초기 기형과 간 독성 논의가 있습니다." },
    ],
    dosage: [
      { label: "남자", value: "750–800 μg" },
      { label: "여자", value: "600–650 μg" },
      { label: "상한", value: "3,000 μg" },
    ],
    foods: ["간", "달걀", "당근", "시금치"],
    evidence: [
      "결핍 예방 목적은 분명합니다.",
      "흡연자에게 고용량 베타카로틴은 폐암 위험을 올린 시험이 있습니다.",
    ],
    cautions: ["임신 가능 시기에는 레티놀 고용량을 피하세요.", "간을 자주 먹고 고용량 보충을 겹치지 마세요."],
    clinical: {
      forWhom: ["식사 섭취가 실제로 부족하거나 지방 흡수가 안 되는 경우"],
      seeDoctor: ["임신 가능 시기의 레티놀", "간 질환, 이소트레티노인 등 비타민 A 계열 약"],
      mechanism:
        "단위는 μg RAE입니다. 베타카로틴은 필요할 때 레티놀로 바뀌는 양이 조절되지만, 이미 형성된 레티놀은 그렇지 않아 과잉이 쌓입니다.",
      limit:
        "흡연자에게 고용량 베타카로틴을 준 시험(ATBC, CARET)에서 폐암이 늘었습니다. 피부 외용 레티놀과 경구 고용량은 다른 이야기입니다.",
    },
    ingredientSlug: "vitamin-a",
  },
  {
    kind: "vitamin",
    slug: "vitamin-e",
    title: "비타민 E",
    english: "Vitamin E",
    summary: "항산화로 많이 팔리지만, 성인 충분섭취량은 12 mg α-TE입니다. 상한은 540 mg입니다.",
    role: "지용성 · α-토코페롤",
    benefits: [
      { title: "형태", body: "d-알파(자연형)와 dl-알파(합성)는 IU 환산이 다릅니다. mg α-TE로 보세요." },
      { title: "용량", body: "연구용 고용량과 충분섭취량 12 mg은 다른 숫자입니다." },
    ],
    dosage: [
      { label: "충분섭취량", value: "12 mg" },
      { label: "상한", value: "540 mg" },
      { label: "단위", value: "α-TE" },
    ],
    foods: ["식물성 기름", "견과류", "씨앗"],
    evidence: [
      "결핍은 드물고, 지방 흡수 장애에서 주로 문제입니다.",
      "고용량이 건강한 사람의 질병을 막는다는 근거는 약합니다.",
    ],
    cautions: ["항응고제와 고용량은 출혈 위험을 논의합니다.", "상한에 가깝게 장기 복용하지 마세요."],
    clinical: {
      forWhom: ["지방 흡수 장애처럼 결핍이 실제로 생기는 드문 경우"],
      seeDoctor: ["항응고제를 먹으면서 고용량을 더하는 경우", "전립선암 예방 목적으로 고용량을 먹는 경우"],
      mechanism:
        "세포막 지질의 산화를 막는 알파-토코페롤이 기준입니다. d-형과 dl-형은 IU가 같아도 mg α-TE가 다릅니다. 성인 충분섭취량은 12 mg, 상한은 540 mg입니다.",
      limit:
        "셀레늄·비타민 E 전립선암 시험(SELECT)에서 비타민 E 400 IU는 암을 예방하지 못했고, 전립선암이 더 많았습니다. 건강한 사람의 항산화 고용량으로 권하지 않습니다.",
    },
    ingredientSlug: "vitamin-e",
  },
  {
    kind: "vitamin",
    slug: "vitamin-k",
    title: "비타민 K",
    english: "Vitamin K",
    summary: "혈액 응고와 뼈 단백에 관여합니다. 와파린을 먹는 사람은 섭취량을 갑자기 바꾸면 안 됩니다.",
    role: "지용성 · K1·K2",
    benefits: [
      { title: "응고", body: "간에서 응고 인자를 만드는 데 필요합니다." },
      { title: "형태", body: "K1은 잎채소, K2는 발효 식품·동물성 식품에서 주로 말합니다." },
    ],
    dosage: [
      { label: "남자", value: "75 μg" },
      { label: "여자", value: "65 μg" },
      { label: "상한", value: "없음" },
    ],
    foods: ["시금치·케일", "브로콜리", "낫토"],
    evidence: [
      "불안정한 와파린 환자 70명에게 150 μg를 더하자 INR 변동이 줄었습니다. 혼자 시작하는 근거가 아닙니다.",
      "와파린을 먹는 다른 시험에서는 150 μg가 치료 범위 시간을 늘리지 못했습니다(65.1% 대 66%).",
    ],
    cautions: ["와파린 사용 중에는 담당의와 상의 없이 보충하거나 채소를 갑자기 늘리지 마세요."],
    clinical: {
      forWhom: ["녹색 채소를 거의 먹지 않아 섭취 자체가 매우 적은 경우"],
      seeDoctor: ["와파린을 먹는 경우. 목표는 채소를 끊는 것이 아니라 섭취량을 일정하게 유지하는 것입니다"],
      mechanism:
        "간에서 응고인자를, 뼈에서는 오스테오칼신 같은 단백을 카르복실화하는 데 필요합니다. K1은 잎채소, K2는 발효 식품에서 주로 이야기됩니다.",
      limit:
        "상한이 없다고 고용량 K2가 골다공증 치료라는 뜻은 아닙니다. 와파린을 먹을 때 일정량을 더한 연구는 응고 클리닉 안의 이야기이고, 채소나 보충제를 갑자기 시작하거나 끊으면 INR이 움직입니다.",
    },
    ingredientSlug: "vitamin-k",
  },
  {
    kind: "vitamin",
    slug: "thiamin",
    title: "비타민 B1",
    english: "Thiamin",
    summary: "탄수화물을 에너지로 쓰는 과정에 필요한 수용성 비타민입니다. 성인 권장량은 남자 1.2 mg, 여자 1.1 mg입니다.",
    role: "수용성 · 티아민",
    benefits: [
      { title: "에너지", body: "탄수화물 대사 효소의 보조 인자입니다. 피로 영양제로 단정하지 않습니다." },
      { title: "결핍", body: "심한 결핍은 각기병과 베르니케 뇌병증으로 이어질 수 있습니다." },
    ],
    dosage: [
      { label: "남자", value: "1.2 mg" },
      { label: "여자", value: "1.1 mg" },
      { label: "상한", value: "없음" },
    ],
    foods: ["통곡물", "돼지고기", "콩류"],
    evidence: ["19–64세 권장섭취량입니다. 65세 이상은 조금 낮습니다.", "상한이 없어도 고용량 주사·보충은 진료 영역입니다."],
    cautions: ["술을 많이 마시거나 흡수 장애가 있으면 식품만으로 부족할 수 있습니다."],
    clinical: {
      forWhom: ["식사를 거의 못 하거나 술을 많이 마시는 경우", "영양을 다시 시작할 때 수요가 갑자기 느는 경우"],
      seeDoctor: ["혼란, 눈 움직임 이상, 비틀거림. 베르니케 뇌병증은 영양제가 아니라 응급입니다"],
      mechanism:
        "티아민 피로인산이 되어 탄수화물을 에너지로 쓰는 효소에 필요합니다. 탄수화물만 먼저 들어가면 남은 티아민이 더 빨리 소모될 수 있습니다.",
      limit: "상한이 없어도 피로 영양제의 고용량이 에너지를 만든다는 뜻은 아닙니다. 벤포티아민이 일반 티아민보다 우월하다고 단정하지 않습니다.",
    },
    ingredientSlug: "thiamin",
  },
  {
    kind: "vitamin",
    slug: "riboflavin",
    title: "비타민 B2",
    english: "Riboflavin",
    summary: "산화환원 반응에 쓰입니다. 성인 권장량은 남자 1.5 mg, 여자 1.2 mg입니다.",
    role: "수용성 · 리보플라빈",
    benefits: [
      { title: "역할", body: "FMN·FAD로 바뀌어 에너지 대사에 관여합니다." },
      { title: "보이는 특징", body: "많이 먹으면 소변이 노랗게 보일 수 있습니다. 그 자체가 해는 아닙니다." },
    ],
    dosage: [
      { label: "남자", value: "1.5 mg" },
      { label: "여자", value: "1.2 mg" },
      { label: "상한", value: "없음" },
    ],
    foods: ["유제품", "달걀", "푸른 채소"],
    evidence: ["2020 기준 19–64세 값입니다.", "상한은 정하지 않았습니다."],
    cautions: ["소변 색만으로 용량을 더 올릴 이유는 없습니다."],
    clinical: {
      forWhom: ["유제품을 거의 먹지 않아 섭취가 부족한 경우"],
      seeDoctor: ["편두통을 고용량만으로 스스로 치료하는 경우. 연구 용량은 권장량 1.2–1.5 mg와 다릅니다"],
      mechanism: "FMN과 FAD가 되어 산화환원 반응에 쓰입니다. 넘친 양은 소변으로 나가 노랗게 보입니다.",
      limit: "소변 색은 독성도, 효과의 증거도 아닙니다. 편두통 예방 연구는 고용량과 진료 추적의 이야기이지 일반 보충이 아닙니다.",
    },
    ingredientSlug: "riboflavin",
  },
  {
    kind: "vitamin",
    slug: "niacin",
    title: "니아신",
    english: "Niacin",
    summary: "나이아신 당량(mg NE)으로 봅니다. 성인 권장량은 남자 16 mg, 여자 14 mg NE입니다.",
    role: "수용성 · B3",
    benefits: [
      { title: "두 용량", body: "권장량 14–16 mg NE는 결핍을 막는 영양소입니다. 지질을 움직이는 니코틴산은 하루 1–2 g인 약입니다." },
      { title: "지질이 바뀌는 길", body: "지방세포의 GPR109A를 막아 유리지방산이 간으로 덜 가고, 간의 DGAT2가 중성지방을 덜 만듭니다. 그래서 중성지방과 LDL이 줄고 HDL 콜레스테롤 숫자는 오릅니다." },
      { title: "홍조", body: "같은 수용체가 피부에서 프로스타글란딘 D2를 냅니다. 라로피프란트는 그 수용체를 막아 홍조만 줄였지, 심장을 보호하지 않았습니다." },
    ],
    dosage: [
      { label: "남자", value: "16 mg NE" },
      { label: "여자", value: "14 mg NE" },
      { label: "니코틴산", value: "상한 35 mg" },
    ],
    foods: ["고기", "생선", "통곡물"],
    evidence: [
      "AIM-HIGH에서 HDL은 35에서 42 mg/dL로 올랐지만 사건은 16.4% 대 16.2%, 위험비 1.02였습니다.",
      "당뇨병이 없던 26,340명 메타분석에서 니아신의 새 당뇨 상대위험은 1.34였습니다. 라로피프란트 유무와 무관했습니다.",
      "니코틴아미드 1.2 g/m²를 5년 쓴 ENDIT에서 1형 당뇨 예방은 실패했고, 중대한 이상반응은 위약과 다르지 않았습니다.",
    ],
    cautions: [
      "고용량 니코틴산은 간 수치와 홍조를 볼 수 있습니다. 임의로 올리지 마세요.",
      "니코틴아미드 성인 상한은 1,000 mg입니다. 피부·노화 명목의 그 이상 용량은 영양 보충이 아닙니다.",
    ],
    clinical: {
      forWhom: ["식사 다양성이 무너져 섭취 자체가 부족한 드문 경우"],
      seeDoctor: ["이미 당뇨나 공복혈당 이상이 있는데 지질용 니코틴산을 먹는 경우. 혈당이 더 오를 수 있습니다"],
      mechanism:
        "영양소로서의 니아신은 NAD·NADP가 됩니다. 약으로서의 니코틴산은 다른 일입니다. 지방세포 GPR109A가 호르몬 민감 리파아제를 막아 유리지방산 방출이 줄고, 간에서는 DGAT2가 억제되어 VLDL 중성지방이 줄어듭니다. HDL 콜레스테롤이 오르는 것은 이 중성지방 감소의 결과로 많이 설명됩니다. 피부에서는 같은 수용체가 프로스타글란딘 D2를 내 홍조가 납니다.",
      limit:
        "HDL 숫자가 오른 것과 심혈관 사건이 주는 것은 다릅니다. 그램 단위 니코틴산은 지방 분해를 막았다가 효과가 빠지면 유리지방산이 다시 치솟고, 그 지방산이 근육의 포도당 이용을 떨어뜨려 인슐린 저항을 만듭니다. 니코틴아미드는 홍조를 일으키는 그 수용체를 같은 방식으로 자극하지 않습니다. 성인 상한은 1,000 mg입니다. 1형 당뇨 고위험 친척에게 1.2 g/m²를 5년 준 시험은 예방에 실패했지만 중대한 이상반응은 위약과 같지 않았습니다. 다만 2 g을 2주 쓴 8명짜리 소규모 시험에서는 인슐린 민감도가 23.6% 줄었습니다. 상한 위를 안전하다고 말하지 않습니다.",
    },
    ingredientSlug: "niacin",
  },
  {
    kind: "vitamin",
    slug: "vitamin-b6",
    title: "비타민 B6",
    english: "Pyridoxine",
    summary: "아미노산 대사에 필요합니다. 성인 권장량은 남자 1.5 mg, 여자 1.4 mg이고 상한은 100 mg입니다.",
    role: "수용성 · 피리독신",
    benefits: [
      { title: "용량 차이", body: "권장량 1 mg대와 보충제 50–100 mg은 다른 구간입니다." },
      { title: "과잉", body: "고용량을 오래 쓰면 말초 신경 증상이 보고됩니다." },
    ],
    dosage: [
      { label: "남자", value: "1.5 mg" },
      { label: "여자", value: "1.4 mg" },
      { label: "상한", value: "100 mg" },
    ],
    foods: ["고기", "생선", "바나나", "감자"],
    evidence: ["19–64세 권장섭취량과 성인 상한 100 mg입니다.", "상한에 가까운 제품을 매일 기본으로 두지 않습니다."],
    cautions: ["손발 저림이 있으면 고용량 B6를 먼저 의심하고 진료를 보세요."],
    clinical: {
      forWhom: ["결핍이 확인되거나, 이소니아지드처럼 필요량을 올리는 약을 진료 중에 쓰는 경우"],
      seeDoctor: ["입덧을 고용량 B6만으로 조절하는 경우", "손발이 저리기 시작했는데 50–100 mg을 계속 먹는 경우"],
      mechanism:
        "피리독살 인산으로 아미노산 대사에 쓰입니다. 오래 많이 먹으면 감각신경이 손상될 수 있습니다. 성인 상한은 100 mg이고, 권장량은 남자 1.5 mg, 여자 1.4 mg입니다.",
      limit: "상한에 가까운 제품은 결핍 보충이 아닙니다. 입덧에 쓰는 피리독신은 용량이 정해진 약이지, 더 많이 먹을수록 나은 것이 아닙니다.",
    },
    ingredientSlug: "vitamin-b6",
  },
  {
    kind: "vitamin",
    slug: "folate",
    title: "엽산",
    english: "Folate",
    summary: "세포 분열에 필요합니다. 성인 권장량은 400 μg DFE입니다. 보충제 상한 1,000 μg는 식품 엽산이 아닙니다.",
    role: "수용성 · DFE",
    benefits: [
      { title: "단위", body: "식품 엽산과 보충제 엽산(folic acid)의 흡수율이 달라 μg DFE로 환산합니다." },
      { title: "임신", body: "임신 준비와 초기에는 보충을 따로 논의합니다. 일반 성인 400 μg DFE와 같은 칸이 아닙니다." },
    ],
    dosage: [
      { label: "권장", value: "400 μg" },
      { label: "단위", value: "DFE" },
      { label: "상한", value: "1,000 μg" },
    ],
    foods: ["푸른 잎채소", "콩류", "간"],
    evidence: [
      "상한 1,000 μg는 보충제·강화식품의 엽산 기준입니다.",
      "신경관 결손 예방을 위한 임신 전 보충은 담당 진료의 안내를 따르세요.",
    ],
    cautions: ["비타민 B12 결핍을 엽산 고용량이 가릴 수 있습니다. 빈혈은 둘을 함께 확인합니다."],
    clinical: {
      forWhom: ["임신을 준비하는 경우. 신경관은 임신을 알기 전에 닫힙니다", "식사로 엽산이 매우 부족한 경우"],
      seeDoctor: ["메토트렉세이트 등 엽산과 관련된 약을 먹는 경우", "빈혈인데 B12를 보지 않고 엽산만 고용량으로 먹는 경우"],
      mechanism:
        "식품 엽산과 합성 엽산의 흡수율이 달라 μg DFE로 환산합니다. 상한 1,000 μg는 보충제·강화식품의 엽산에만 해당하고 식품 엽산에는 적용하지 않습니다.",
      limit:
        "임신 중 아무 시점에나 같은 용량이 아닙니다. 메틸엽산이 모든 사람에게 더 낫다는 결론은 일반 권고가 아닙니다.",
    },
    ingredientSlug: "folate",
  },
  {
    kind: "vitamin",
    slug: "pantothenic-acid",
    title: "판토텐산",
    english: "Pantothenic acid",
    summary: "코엔자임 A의 재료입니다. 성인 남녀 충분섭취량은 5 mg이고, 권장섭취량과 상한은 없습니다.",
    role: "수용성 · B5",
    benefits: [
      { title: "기준", body: "평균필요량을 정하기 어려워 충분섭취량만 있습니다. 5 mg이 권장량이 아닙니다." },
      { title: "식사", body: "많은 식품에 들어 있어 단독 결핍은 드뭅니다." },
    ],
    dosage: [
      { label: "남녀", value: "5 mg" },
      { label: "구분", value: "충분섭취량" },
      { label: "상한", value: "없음" },
    ],
    foods: ["고기", "달걀", "통곡물", "버섯"],
    evidence: [
      "여드름 연구 하나는 판토텐산 기반 보충제였습니다. 48명 중 41명이 평가됐고, 12주 총 병변 수가 줄었습니다(P=0.0197).",
      "판테틴 600–900 mg은 16주에 LDL을 4 mg/dL 낮췄을 뿐, 심혈관 사건을 보지 않았습니다. 판토텐산과 다른 물질입니다.",
    ],
    cautions: ["고용량은 설사를 만들 수 있습니다. 에너지 영양제로 기본 복용을 권하지 않습니다."],
    clinical: {
      forWhom: ["거의 없습니다. 매우 제한된 식사나 흡수 장애가 아니면 단독 결핍은 드뭅니다"],
      seeDoctor: ["여드름이나 피로를 고용량으로 스스로 치료하는 경우"],
      mechanism: "코엔자임 A의 구성 성분입니다. 성인 충분섭취량은 5 mg이고 상한은 정하지 않았습니다.",
      limit:
        "상한이 없다는 것은 고용량이 안전하다는 뜻이 아닙니다. 여드름 연구는 작고, 제품이 판토텐산 단독인지 초록만으로 확정되지 않습니다. 판테틴의 LDL 4 mg/dL 감소는 사건 감소가 아닙니다. 부신 피로를 고친다는 주장은 진단도 치료 근거도 아닙니다.",
    },
    ingredientSlug: "pantothenic-acid",
  },
  {
    kind: "vitamin",
    slug: "biotin",
    title: "비오틴",
    english: "Biotin",
    summary: "카르복실화 효소의 보조 인자입니다. 성인 남녀 충분섭취량은 30 μg이고 상한은 없습니다.",
    role: "수용성 · B7",
    benefits: [
      { title: "결핍", body: "드물게 머리카락·피부 증상이 납니다. 결핍이 아닌 사람의 탈모 치료로 단정하지 않습니다." },
      { title: "검사", body: "고용량은 일부 혈액검사 결과를 흔들 수 있습니다." },
    ],
    dosage: [
      { label: "남녀", value: "30 μg" },
      { label: "구분", value: "충분섭취량" },
      { label: "상한", value: "없음" },
    ],
    foods: ["달걀 노른자", "간", "견과류"],
    evidence: [
      "19세 이상 남녀 30 μg입니다. 수유는 +5 μg입니다.",
      "시중의 mg 단위 제품은 이 충분섭취량과 자릿수가 다릅니다.",
    ],
    cautions: ["검사 전 고용량 비오틴 복용을 의료진에게 알리세요. 날달걀 흰자를 많이 먹으면 흡수를 방해할 수 있습니다."],
    clinical: {
      forWhom: ["장기간 날달걀 흰자를 많이 먹거나, 흡수 장애 등 결핍이 실제로 의심되는 경우"],
      seeDoctor: ["혈액검사 전의 고용량. 트로포닌 같은 검사가 틀리게 나올 수 있습니다", "탈모를 mg 단위 비오틴으로 스스로 치료하는 경우"],
      mechanism: "카르복실화 효소의 조효소입니다. 성인 충분섭취량은 30 μg이라 mg 제품과는 자릿수가 다릅니다.",
      limit: "결핍이 아닌 보통의 탈모에서 비오틴이 모발을 다시 자라게 한다는 양질의 근거는 없습니다.",
    },
    ingredientSlug: "biotin",
  },
  {
    kind: "mineral",
    slug: "calcium",
    title: "칼슘",
    english: "Calcium",
    summary: "뼈와 치아의 주요 무기질입니다. 19–49세 권장량은 남자 800 mg, 여자 700 mg이고 상한은 2,500 mg입니다.",
    role: "다량 무기질",
    benefits: [
      { title: "나이", body: "50–64세는 남자 750 mg, 여자 800 mg이고 상한은 2,000 mg으로 낮아집니다." },
      { title: "식사", body: "보충은 식품으로 부족한 양을 메우는 쪽에 가깝습니다. 상한에 가깝게 매일 채우지 않습니다." },
    ],
    dosage: [
      { label: "남자", value: "800 mg" },
      { label: "여자", value: "700 mg" },
      { label: "상한", value: "2,500 mg" },
    ],
    foods: ["우유·요구르트", "뼈째 먹는 생선", "두부", "녹색 채소"],
    evidence: [
      "위 수치는 19–49세 권장섭취량과 상한입니다.",
      "비타민 D가 낮으면 칼슘만 늘려도 흡수가 제한됩니다.",
    ],
    cautions: ["고용량 보충과 신장 결석 병력은 진료가 우선입니다.", "철 보충과 같은 시간에 먹지 않는 편이 낫습니다."],
    clinical: {
      forWhom: ["우유, 뼈째 먹는 생선, 두부로 권장량에 못 미치고 비타민 D가 너무 낮지 않은 경우"],
      seeDoctor: ["반복되는 요로결석, 고칼슘혈증", "식사만으로 이미 충분한 사람의 고용량 추가"],
      mechanism:
        "혈중 이온화 칼슘은 좁게 유지되고 뼈가 저장고입니다. 한 번에 원소 칼슘 500 mg을 넘기면 흡수율이 떨어지므로 나누는 편이 낫습니다.",
      limit:
        "보충제 칼슘이 심혈관 사건을 줄인다는 근거는 분명하지 않습니다. 뼈는 칼슘 알약만으로 지켜지지 않고, 비타민 D와 체중 부하, 낙상 예방이 같이 이야기되어야 합니다.",
    },
    ingredientSlug: "calcium",
  },
  {
    kind: "mineral",
    slug: "iron",
    title: "철",
    english: "Iron",
    summary: "적혈구의 헤모글로빈에 필요합니다. 19–64세 남자는 10 mg, 가임기 여자는 14 mg, 상한은 45 mg입니다.",
    role: "미량 무기질",
    benefits: [
      { title: "여자", body: "50–64세 여자 권장량은 8 mg으로 내려갑니다. 가임기 14 mg을 그 나이에 그대로 두지 않습니다." },
      { title: "산소", body: "헤모글로빈에 들어 산소를 운반합니다. 정상 수치에 철을 더해 체력을 올리는 뜻이 아닙니다." },
      { title: "임신", body: "임신 권장량은 여기에 10 mg을 더합니다. 빈혈 치료는 그 숫자와 다릅니다." },
    ],
    dosage: [
      { label: "남자", value: "10 mg" },
      { label: "가임기", value: "14 mg" },
      { label: "상한", value: "45 mg" },
    ],
    foods: ["고기·간", "조개", "콩류", "녹색 채소"],
    evidence: [
      "결핍과 빈혈이 있을 때의 보충과, 정상인 남자의 예방 복용은 다릅니다.",
      "식물성 비헴철은 비타민 C와 같이 먹으면 흡수가 나아지고, 차·칼슘은 방해할 수 있습니다.",
    ],
    cautions: ["검사 없이 남자·폐경 후 여성이 철 보충제를 상시 복용하지 마세요.", "어린이 손이 닿으면 위험합니다."],
    clinical: {
      forWhom: ["페리틴이 낮고 철결핍이 확인된 경우", "월경 과다, 임신, 흡수 장애, 철이 거의 없는 식사"],
      seeDoctor: [
        "이유 없는 빈혈. 위장 출혈을 놓칠 수 있습니다",
        "혈색소증, 반복 수혈, 남자와 폐경 후 여성의 철 상시 복용",
        "어린이가 철 정제를 삼킨 경우는 응급입니다",
      ],
      mechanism:
        "헴철은 따로 흡수되고, 식물성 비헴철은 장 상황에 따라 크게 변합니다. 철을 먹으면 헵시딘이 올라 다음 흡수를 잠시 막습니다. 그래서 치료 목적에서는 하루 걸러 복용할 때 흡수가 나을 수 있습니다. 그 용량은 영양 권장량 10–14 mg와 다릅니다.",
      limit:
        "헤모글로빈만으로 철 결핍을 단정하지 않습니다. 염증이 있으면 페리틴이 올라가 결핍이 가려집니다. 정상인에게 철을 먹여 피로를 푼다는 근거는 없습니다.",
    },
    ingredientSlug: "iron",
  },
  {
    kind: "mineral",
    slug: "magnesium",
    title: "마그네슘",
    english: "Magnesium",
    summary: "300가지 이상 효소 반응에 관여하는 미네랄입니다. 근육, 신경, 수면, 에너지 대사에서 자주 언급됩니다.",
    role: "필수 미네랄의 기능과 형태 차이",
    benefits: [
      { title: "근육·신경", body: "신경 전달과 근육 이완에 관여합니다." },
      { title: "에너지", body: "ATP를 안정화하는 보조 인자로 에너지 대사에 필요합니다." },
      { title: "형태 차이", body: "글리시네이트, 시트레이트, 옥사이드의 흡수와 위장 반응이 다릅니다." },
    ],
    dosage: [
      { label: "남자", value: "360–370 mg" },
      { label: "여자", value: "280 mg" },
      { label: "보충 상한", value: "350 mg" },
    ],
    foods: ["견과류", "통곡물", "녹색 채소", "콩류"],
    evidence: [
      "19–29세 남자 360 mg, 30–64세 남자 370 mg, 여자 280 mg입니다.",
      "상한 350 mg은 식품이 아니라 보충제 등 식품 밖 마그네슘에만 해당합니다.",
    ],
    cautions: ["권장량이 보충 상한보다 큽니다. 차이는 식품으로 채웁니다.", "신장 기능이 떨어지면 고용량은 위험합니다.", "고용량은 설사를 유발할 수 있습니다."],
    clinical: {
      forWhom: ["식사 섭취가 적고 이뇨제나 설사를 동반하는 경우", "변비 목적인지 일상 보충인지에 따라 형태를 고르는 경우"],
      seeDoctor: ["콩팥 기능이 떨어진 경우", "위산억제제를 오래 쓰거나 설사가 길어 원인 없이 보충만 하는 경우"],
      mechanism: "주로 세포 안에 있는 양이온입니다. 혈청 마그네슘 한 번으로 몸 전체 저장을 판단하기 어렵습니다.",
      limit: "수면제가 아닙니다. 상한 350 mg는 보충제에만 해당하고, 식품까지 더한 권장량과 같은 칸이 아닙니다.",
    },
    ingredientSlug: "magnesium-glycinate",
  },
  {
    kind: "mineral",
    slug: "zinc",
    title: "아연",
    english: "Zinc",
    summary: "효소 반응과 면역 세포 기능에 필요한 미량 미네랄입니다. 결핍일 때 보충의 의미가 큽니다.",
    role: "미량 미네랄",
    benefits: [
      { title: "효소", body: "많은 효소의 구조와 활성에 필요합니다." },
      { title: "면역", body: "면역 세포 기능에 관여합니다. 이미 충분한 사람에게 추가 효과는 분명하지 않습니다." },
      { title: "상처", body: "세포가 나누고 아물 때 필요합니다. 이미 충분한 사람의 상처에 아연을 더해도 더 빨리 아문다는 뜻은 아닙니다." },
    ],
    dosage: [
      { label: "남자", value: "10 mg" },
      { label: "여자", value: "8 mg" },
      { label: "상한", value: "35 mg" },
    ],
    foods: ["굴", "고기", "콩류", "씨앗"],
    evidence: [
      "19–64세 남자 10 mg, 여자 8 mg입니다. 상한은 35 mg입니다.",
      "장기간 고용량은 구리 상태를 떨어뜨릴 수 있습니다.",
    ],
    cautions: ["항생제와 시간 간격을 두세요.", "빈속에 메슥거릴 수 있습니다."],
    clinical: {
      forWhom: ["섭취가 부족하거나 흡수 장애로 결핍이 확인된 경우"],
      seeDoctor: ["수개월 이상 상한에 가깝게 먹는 경우. 구리 결핍으로 신경 증상이 날 수 있습니다"],
      mechanism: "많은 효소의 구조에 들어가고, 장기간 과잉은 구리 흡수를 방해합니다. 라벨은 화합물이 아니라 원소 아연 mg를 봅니다.",
      limit:
        "감기 초기에 아연이 증상 기간을 조금 줄였다는 연구가 있으나 제형과 용량이 제각각입니다. 그것을 매일 예방 용량으로 일반화하지 않습니다.",
    },
    ingredientSlug: "zinc",
  },
  {
    kind: "mineral",
    slug: "copper",
    title: "구리",
    english: "Copper",
    summary: "철이 헤모글로빈에 들어가는 과정에 필요합니다. 19–64세 권장량은 남자 850 μg, 여자 650 μg이고 상한은 10 mg입니다.",
    role: "미량 무기질 · 철 이용",
    benefits: [
      { title: "철", body: "구리가 모자라면 철이 있어도 빈혈처럼 보일 수 있습니다. 그래서 철만 계속 먹는 치료가 안 될 때 구리를 같이 봅니다." },
      { title: "단위", body: "권장량은 μg이고 상한 10 mg은 10,000 μg입니다. 보충제 mg와 섭취기준 μg를 한 칸에 두지 않습니다." },
    ],
    dosage: [
      { label: "남자", value: "850 μg" },
      { label: "여자", value: "650 μg" },
      { label: "상한", value: "10 mg" },
    ],
    foods: ["간", "조개", "견과", "카카오", "통곡물"],
    evidence: [
      "2020 기준 19–64세 권장섭취량입니다.",
      "아연을 상한에 가깝게 오래 먹으면 구리 흡수가 줄어듭니다.",
    ],
    cautions: ["윌슨병에서는 구리를 더 먹으면 안 됩니다.", "원인 없이 mg 단위 구리를 상시 복용하지 않습니다."],
    clinical: {
      forWhom: ["아연 고용량을 오래 먹었거나, 흡수 장애로 구리 부족이 확인된 경우"],
      seeDoctor: ["윌슨병", "철을 먹어도 빈혈이 안 나아 구리만 임의로 더하는 경우"],
      mechanism: "세룰로플라스민이 저장된 철을 혈중으로 내보내는 데 필요합니다. 구리 결핍도 철결핍과 비슷한 빈혈로 보일 수 있습니다.",
      limit: "혈액을 만들려고 건강한 사람이 구리 보충제를 먹을 근거는 없습니다. 식품으로 충분한 경우가 많습니다.",
    },
    ingredientSlug: "copper",
  },
  {
    kind: "mineral",
    slug: "manganese",
    title: "망간",
    english: "Manganese",
    summary: "뼈 기질과 여러 효소에 관여합니다. 평균필요량을 정하기 어려워 충분섭취량입니다. 남자 4.0 mg, 여자 3.5 mg, 상한 11 mg입니다.",
    role: "미량 무기질 · 충분섭취량",
    benefits: [
      { title: "효소", body: "망간이 들어가는 효소가 과산화물 처리와 결합조직 형성에 관여합니다." },
      { title: "뼈", body: "뼈 형성에 관여한다는 설명은 있습니다. 보충제가 뼈를 지켜 준다는 뜻은 아닙니다." },
    ],
    dosage: [
      { label: "남자", value: "4.0 mg" },
      { label: "여자", value: "3.5 mg" },
      { label: "상한", value: "11 mg" },
    ],
    foods: ["통곡물", "견과", "차", "잎채소"],
    evidence: [
      "2020 기준 19–64세 충분섭취량입니다. 권장섭취량이 아닙니다.",
      "상한 11 mg는 식품과 보충을 함께 보는 경계입니다.",
    ],
    cautions: ["간으로 배출이 안 되면 쌓일 수 있습니다.", "고용량을 오래 쓰면 신경 증상이 보고됩니다."],
    clinical: {
      forWhom: ["극단적으로 제한된 식사로 섭취가 매우 적은 경우"],
      seeDoctor: ["간 질환이 있는데 망간 보충을 하는 경우", "손 떨림 같은 신경 증상이 있는데 용량을 올리는 경우"],
      mechanism: "주로 담즙으로 나갑니다. 간 기능이 떨어지면 혈중 망간이 오를 수 있습니다.",
      limit: "뼈를 위해 망간을 따로 먹는 시험으로 일반 보충을 권하지 않습니다. 통곡물과 차에 이미 들어 있습니다.",
    },
    ingredientSlug: "manganese",
  },
  {
    kind: "mineral",
    slug: "iodine",
    title: "요오드",
    english: "Iodine",
    summary: "갑상선 호르몬의 재료입니다. 19–64세 권장량은 남녀 150 μg이고 상한은 2,400 μg입니다.",
    role: "미량 무기질 · 갑상선",
    benefits: [
      { title: "갑상선", body: "너무 적어도, 너무 많아도 갑상선 기능이 흔들릴 수 있습니다. 부족만 문제가 아닙니다." },
      { title: "해조", body: "다시마·미역은 한 번에 상한을 넘길 수 있습니다. 요오드 알약과 해조 가루를 같은 날에 겹치지 않습니다." },
    ],
    dosage: [
      { label: "남녀", value: "150 μg" },
      { label: "임신", value: "+90 μg" },
      { label: "상한", value: "2,400 μg" },
    ],
    foods: ["김", "미역", "다시마", "생선", "우유"],
    evidence: [
      "2020 기준 19–64세 권장섭취량 150 μg, 상한 2,400 μg입니다.",
      "임신 권장량은 150 μg에 90 μg을 더합니다. 같은 칸이 아닙니다.",
    ],
    cautions: ["갑상선 질환과 방사성요오드 치료 전후에는 임의로 늘리거나 끊지 않습니다.", "한국 식사는 해조류 때문에 과잉인 경우가 있습니다."],
    clinical: {
      forWhom: ["해조류와 생선을 거의 먹지 않고, 요오드가 없는 소금만 오래 쓰는 경우"],
      seeDoctor: ["갑상선기능항진 또는 저하", "임신 중 요오드 용량", "다시마 가루를 매일 먹는 경우"],
      mechanism: "갑상선이 요오드를 모아 티록신을 만듭니다. 과잉이 지속되면 합성이 일시적으로 억제될 수 있습니다.",
      limit: "갑상선을 위해 요오드 알약을 기본으로 먹지 않습니다. 해조를 자주 먹는 식단에서는 부족보다 과잉을 먼저 봅니다.",
    },
    ingredientSlug: "iodine",
  },
  {
    kind: "mineral",
    slug: "selenium",
    title: "셀레늄",
    english: "Selenium",
    summary: "항산화 효소의 구성 성분입니다. 19–64세 권장량은 남녀 60 μg이고 상한은 400 μg입니다.",
    role: "미량 무기질",
    benefits: [
      { title: "효소", body: "글루타티온 과산화효소 같은 셀레노단백질에 들어갑니다. 이미 충분하면 더 넣는다고 그 효소가 계속 늘지는 않습니다." },
      { title: "견과", body: "브라질너트는 알마다 함량이 크게 다릅니다. 여러 알을 매일 먹으면 상한에 닿을 수 있습니다." },
    ],
    dosage: [
      { label: "남녀", value: "60 μg" },
      { label: "상한", value: "400 μg" },
      { label: "형태", value: "원소 μg" },
    ],
    foods: ["생선", "고기", "달걀", "브라질너트"],
    evidence: [
      "2020 기준 19–64세 권장섭취량입니다. 남녀가 같습니다.",
      "권장량 60 μg은 결핍을 막는 양입니다. 암이나 갑상선 치료 용량이 아닙니다.",
    ],
    cautions: ["과잉은 입에서 마늘 냄새, 머리카락·손톱 변화로 나타날 수 있습니다.", "토양에 따라 식품 함량이 다릅니다."],
    clinical: {
      forWhom: ["셀레늄이 매우 적은 식사를 오래 해 결핍이 확인된 경우"],
      seeDoctor: ["손톱·탈모 변화와 함께 고용량을 먹는 경우", "브라질너트를 매일 여러 알 먹는 경우"],
      mechanism: "셀레노단백질이 과산화물을 처리합니다. 충분량 이상에서는 그 단백질이 더 만들어지지 않습니다.",
      limit: "셀레늄 보충이 암을 예방한다는 시험은 일관되지 않았습니다. 그 시험 용량을 60 μg 보충과 같은 효과로 읽지 않습니다.",
    },
    ingredientSlug: "selenium",
  },
  {
    kind: "mineral",
    slug: "chromium",
    title: "크롬",
    english: "Chromium",
    summary: "혈당 대사와 함께 언급됩니다. 평균필요량을 정하지 못해 충분섭취량입니다. 남자 35 μg, 여자 25 μg이고 상한은 없습니다.",
    role: "미량 무기질 · 충분섭취량",
    benefits: [
      { title: "혈당", body: "인슐린 작용과 관련해 이야기됩니다. 보충제가 혈당약을 대신하지는 않습니다." },
      { title: "상한 없음", body: "상한을 정하지 않은 것은 고용량이 안전하다는 뜻이 아닙니다." },
    ],
    dosage: [
      { label: "남자", value: "35 μg" },
      { label: "여자", value: "25 μg" },
      { label: "상한", value: "없음" },
    ],
    foods: ["곡물", "고기", "브로콜리"],
    evidence: [
      "2020 기준 성인 충분섭취량입니다. 권장섭취량이 아닙니다.",
      "혈당을 낮추려는 수백 μg은 이 35 μg과 다른 용량입니다.",
    ],
    cautions: ["혈당약을 먹는 사람이 크롬으로 약을 줄이지 않습니다.", "신장 기능이 떨어진 상태의 고용량은 진료가 우선입니다."],
    clinical: {
      forWhom: ["일반 식사로 충분섭취량을 이미 채우는 경우. 따로 필요한 사람은 드뭅니다"],
      seeDoctor: ["당뇨약을 크롬으로 바꾸려는 경우", "피콜리네이트 고용량을 오래 먹는 경우"],
      mechanism: "인슐린 신호와 관련된다는 설명이 있습니다. 사람에서 그 설명이 혈당 치료를 대신하지는 않습니다.",
      limit: "충분섭취량을 채우는 것과 혈당을 내리려고 고용량을 먹는 것은 다른 이야기입니다.",
    },
    ingredientSlug: "chromium",
  },
  {
    kind: "mineral",
    slug: "molybdenum",
    title: "몰리브덴",
    english: "Molybdenum",
    summary: "일부 효소의 보조 인자입니다. 성인 권장량은 25–30 μg입니다. 식품으로 상한에 닿기는 어렵습니다.",
    role: "미량 무기질",
    benefits: [
      { title: "효소", body: "아황산 산화효소처럼 몸에서 아황산을 처리하는 효소에 필요합니다." },
      { title: "결핍", body: "일반 식사에서 단독 결핍은 매우 드뭅니다. 효소에 필요하다고 보충이 필요한 것은 아닙니다." },
    ],
    dosage: [
      { label: "성인", value: "25 μg" },
      { label: "남자 19–29세", value: "30 μg" },
      { label: "상한", value: "450–550 μg" },
    ],
    foods: ["콩류", "곡물", "우유"],
    evidence: [
      "2020 요약표에서 19–29세 남자 권장량은 30 μg, 그 외 성인은 25 μg입니다.",
      "같은 표의 상한은 남자 550 μg, 여자 450 μg입니다.",
    ],
    cautions: ["구리와 서로 흡수에 영향을 줄 수 있어 고용량을 겹치지 않습니다."],
    clinical: {
      forWhom: ["장기적인 정맥 영양처럼 식품 섭취가 거의 없는 경우"],
      seeDoctor: ["이유 없이 몰리브덴 보충제를 고용량으로 먹는 경우"],
      mechanism: "효소에 붙어 아황산 같은 물질을 처리합니다. 결핍은 보통 식사에서는 보기 어렵습니다.",
      limit: "효소에 쓰인다는 설명이 피로 영양제나 해독 영양제의 근거는 아닙니다.",
    },
    ingredientSlug: "molybdenum",
  },
  {
    kind: "mineral",
    slug: "fluoride",
    title: "불소",
    english: "Fluoride",
    summary: "치아 표면이 산에 버티는 데 관련됩니다. 충분섭취량은 남자 3.4 mg, 여자 2.8 mg이고 상한은 10 mg입니다.",
    role: "미량 무기질 · 충분섭취량",
    benefits: [
      { title: "치아", body: "법랑질이 산에 녹는 것을 줄인다는 설명입니다. 삼키는 알약과 치약의 불소는 다릅니다." },
      { title: "나이", body: "남자 50–64세는 3.2 mg, 여자 30–49세는 2.7 mg, 50–64세는 2.6 mg입니다." },
    ],
    dosage: [
      { label: "남자", value: "3.4 mg" },
      { label: "여자", value: "2.8 mg" },
      { label: "상한", value: "10 mg" },
    ],
    foods: ["수돗물", "차", "생선 가시"],
    evidence: [
      "2020 기준 19–29세 충분섭취량입니다. 권장섭취량이 아닙니다.",
      "상한 10 mg를 충치 예방 용량으로 먹지 않습니다.",
    ],
    cautions: ["자라는 시기의 과잉은 반점치를 만듭니다.", "치약을 삼키는 어린이에게 성인 용량을 주지 않습니다."],
    clinical: {
      forWhom: ["불소가 거의 없는 물을 쓰고, 치아 관리가 부족한 경우를 진료에서 볼 때"],
      seeDoctor: ["어린이 불소 보충", "치약과 알약과 물을 합산하지 않고 더 먹는 경우"],
      mechanism: "치아 결정에 들어가 산에 잘 녹지 않는 구조를 만듭니다. 뼈에 많이 쌓이면 뼈가 오히려 약해질 수 있습니다.",
      limit: "치약을 쓰는 성인에게 불소 알약이 충치를 더 줄인다는 근거로 일반 보충을 권하지 않습니다.",
    },
    ingredientSlug: "fluoride",
  },
  {
    kind: "function",
    slug: "probiotics",
    title: "프로바이오틱스",
    english: "Probiotics",
    summary: "균주마다 하는 일이 다릅니다. 균 이름 없이 CFU만 큰 제품은 비교하기 어렵습니다.",
    role: "특정 균주와 목적",
    benefits: [
      { title: "균주", body: "락토바실러스, 비피도박테리움처럼 속만 같고 종·균주가 다르면 연구 결과도 다릅니다." },
      { title: "근거가 있는 쪽", body: "항생제 관련 설사처럼 균주를 지정한 연구에서 효과가 보고된 경우가 있습니다." },
      { title: "막연한 장 건강", body: "모든 사람에게 장이 좋아진다는 뜻으로 쓰기엔 근거가 흐립니다." },
    ],
    dosage: [
      { label: "볼 것", value: "균주 이름" },
      { label: "균수", value: "기한 CFU" },
      { label: "목적", value: "연구와 일치" },
    ],
    foods: ["요거트", "김치", "된장"],
    evidence: [
      "같은 ‘프로바이오틱스’라도 균주와 용량이 다르면 다른 제품입니다.",
      "면역이 크게 떨어진 사람에게는 생균 제제가 문제가 될 수 있습니다.",
    ],
    cautions: ["심한 면역저하, 중심정맥관이 있는 경우는 임의 복용을 피하세요.", "항생제와 동시에 먹으면 균이 죽을 수 있어 시간을 나누는 경우가 많습니다."],
    clinical: {
      forWhom: ["항생제 이후 설사를 줄이려는 목적이 분명하고, 그 연구와 같은 균주를 고르는 경우"],
      seeDoctor: ["면역이 크게 떨어졌거나 중심정맥관이 있는 경우", "중증 췌장염처럼 장이 손상된 급성 질환. 생균이 해가 된 시험이 있습니다"],
      mechanism:
        "효과는 속 이름이 아니라 균주 단위입니다. 같은 락토바실러스라도 종과 균주가 다르면 연구 결과를 옮겨 적을 수 없습니다.",
      limit:
        "면역을 전반적으로 올린다는 제품 문장으로 균주를 고르지 않습니다. 유통기한의 생균 수와, 무엇을 대상으로 한 연구인지를 봐야 합니다.",
    },
    ingredientSlug: "probiotics",
  },
  {
    kind: "function",
    slug: "coq10",
    title: "코엔자임 Q10",
    english: "Coenzyme Q10",
    summary: "세포의 에너지 생산에 관여하는 지용성 물질입니다. 스타틴을 먹는 사람과 심부전 연구에서 자주 언급됩니다.",
    role: "유비퀴논과 유비퀴놀",
    benefits: [
      { title: "에너지", body: "미토콘드리아 전자전달계에서 쓰입니다. 피로에 누구나 듣는 영양제는 아닙니다." },
      { title: "스타틴", body: "스타틴이 체내 Q10을 낮출 수 있습니다. 근육 증상 완화 효과는 연구마다 다릅니다." },
      { title: "심부전", body: "일부 보조 치료 연구가 있으나 치료를 대체하지 않습니다." },
    ],
    dosage: [
      { label: "연구에서", value: "100–200 mg" },
      { label: "형태", value: "식사와 함께" },
      { label: "형태", value: "지용성" },
    ],
    foods: ["고기", "생선", "견과류"],
    evidence: [
      "흡수는 지방이 있는 식사와 함께일 때 유리한 편입니다.",
      "유비퀴놀은 환원형이라 흡수가 낫다는 주장이 있으나, 목적별 우열을 단정하긴 이릅니다.",
    ],
    cautions: ["와파린 효과를 떨어뜨릴 수 있어 항응고제 사용 중이면 상담이 필요합니다.", "심부전 약을 이 제품으로 바꾸지 마세요."],
    clinical: {
      forWhom: ["스타틴을 먹는 중 근육 증상을 담당의와 상의한 경우", "심부전 치료에 더하는 연구를 진료 안에서 검토하는 경우"],
      seeDoctor: ["흉통, 숨참, 부종을 영양제로 넘기는 경우", "와파린을 먹는 경우"],
      mechanism:
        "미토콘드리아 전자전달에 쓰입니다. 몸에서 만들어지고, 스타틴은 그 경로를 같이 건드릴 수 있습니다. 유비퀴논과 유비퀴놀은 형태가 다르고, 연구 용량은 대개 100–200 mg입니다.",
      limit:
        "피로 개선용 일반 보충으로 근거가 확정된 것은 아닙니다. 심부전 연구는 표준 치료를 대체하지 않습니다.",
    },
    ingredientSlug: "coq10",
  },
  {
    kind: "function",
    slug: "lutein",
    title: "루테인",
    english: "Lutein",
    summary: "망막 황반의 색소입니다. 중등도 이상 황반변성 연구에서 지아잔틴과 함께 쓰인 용량이 있습니다.",
    role: "황반 색소",
    benefits: [
      { title: "황반", body: "루테인과 지아잔틴은 황반 색소를 이룹니다." },
      { title: "AREDS2", body: "중등도 연령관련 황반변성에서 루테인 10 mg + 지아잔틴 2 mg 조합이 쓰였습니다." },
      { title: "일반인", body: "젊은 사람에게 필수로 권하는 근거는 약합니다. 잎채소가 먼저입니다." },
    ],
    dosage: [
      { label: "AREDS2", value: "10 mg" },
      { label: "지아잔틴", value: "2 mg" },
      { label: "대상", value: "황반 위험" },
    ],
    foods: ["케일", "시금치", "달걀 노른자"],
    evidence: [
      "원래 AREDS의 베타카로틴은 흡연자 폐암 위험 때문에 AREDS2에서 루테인·지아잔틴으로 대체되었습니다.",
      "화면을 오래 본다고 같은 용량이 필요하다는 뜻은 아닙니다.",
    ],
    cautions: ["흡연자에게 베타카로틴 고용량은 피하세요.", "황반변성 치료를 보충제로 대신하지 마세요."],
    clinical: {
      forWhom: ["중등도 이상 나이 관련 황반변성을 안과에서 안내받은 경우. AREDS2는 루테인 10 mg과 지아잔틴 2 mg이었습니다"],
      seeDoctor: ["시력 저하나 변형시를 영양제로 미루는 경우", "흡연자가 베타카로틴이 든 예전 처방을 그대로 먹는 경우"],
      mechanism:
        "황반 색소로 남습니다. 식사 속 양과 연구용 10 mg은 다릅니다. AREDS2는 베타카로틴을 빼고 루테인·지아잔틴을 넣었습니다.",
      limit: "젊은 사람의 눈 피로, 화면, 근시를 막기 위한 영양제가 아닙니다. 안과 진료와 금연을 대체하지 않습니다.",
    },
    ingredientSlug: "lutein",
  },
];

export const seedIngredients: Ingredient[] = [
  {
    slug: "vitamin-d3",
    title: "비타민 D3",
    english: "Cholecalciferol",
    category: "지용성 비타민",
    summary: "사람 피부에서 만들어지는 형태와 같은 D3입니다. 일반적으로 D2보다 혈중 농도 유지에 유리하다고 봅니다.",
    mechanism: [
      "간에서 25(OH)D로, 신장에서 활성형 1,25(OH)2D로 전환됩니다.",
      "장 점막에서 칼슘 수송 단백 합성을 유도합니다.",
      "면역 세포의 비타민 D 수용체와 상호작용합니다.",
    ],
    evidence: [
      "같은 용량에서 D3가 D2보다 25(OH)D를 더 잘 올린다는 비교 연구가 있습니다.",
      "결핍 교정 용량은 기저 수치에 따라 달라집니다.",
    ],
    doses: [
      { purpose: "유지", range: "1,000–2,000 IU", note: "식사와 함께" },
      { purpose: "결핍 교정", range: "2,000–5,000 IU", note: "검사 후 조절" },
      { purpose: "고용량", range: "5,000 IU+", note: "장기 복용 시 모니터링" },
    ],
    forms: [
      { name: "오일 소프트젤", note: "지용성 흡수에 유리한 편" },
      { name: "건조 캡슐·정제", note: "지방이 있는 식사와 함께" },
      { name: "D2", note: "식물성이나 효율은 D3보다 낮은 경우가 많음" },
    ],
    interactions: [
      "스테로이드, 일부 항경련제는 대사를 높일 수 있습니다.",
      "고용량 칼슘과 함께 장기 복용 시 혈중 칼슘을 확인하세요.",
    ],
    guideSlug: "vitamin-d",
  },
  {
    slug: "vitamin-c",
    title: "비타민 C",
    english: "Ascorbic acid",
    category: "수용성 비타민",
    summary: "아스코르브산. 완충형(미네랄 아스코르베이트)은 위장 부담을 줄이려는 선택입니다.",
    mechanism: [
      "콜라겐 프롤릴 수산화 효소의 보조 인자입니다.",
      "수용성 환경에서 전자를 공여하는 항산화 작용을 합니다.",
    ],
    evidence: ["식품과 보충제의 아스코르브산은 화학적으로 동일합니다.", "분할 복용 시 흡수 효율이 나은 편입니다."],
    doses: [
      { purpose: "식사 보충", range: "100–500 mg", note: "나누어 복용" },
      { purpose: "고용량", range: "1,000 mg+", note: "위장 내성 확인" },
    ],
    forms: [
      { name: "아스코르브산", note: "가장 일반적, 산미가 있음" },
      { name: "미네랄 아스코르베이트", note: "완충형, 속이 예민할 때" },
    ],
    interactions: ["고용량은 일부 혈액검사 수치에 영향을 줄 수 있습니다."],
    guideSlug: "vitamin-c",
  },
  {
    slug: "vitamin-b12",
    title: "비타민 B12",
    english: "Cobalamin",
    category: "수용성 비타민",
    summary: "메틸코발라민과 시아노코발라민이 흔합니다. 결핍 교정에는 둘 다 쓰입니다.",
    mechanism: ["메티오닌 합성 효소와 메틸말로닐-CoA 뮤타제의 보조 인자입니다."],
    evidence: ["경구 고용량은 내인자에 의존하지 않는 수동 확산으로 일부 흡수됩니다."],
    doses: [{ purpose: "보충", range: "250–1,000 μg", note: "결핍 시 의료진 용량 우선" }],
    forms: [
      { name: "시아노코발라민", note: "안정적이고 연구가 많음" },
      { name: "메틸코발라민", note: "활성형으로 판매되는 형태" },
    ],
    interactions: ["메트포르민 장기 사용 시 수치 확인이 권장됩니다."],
    guideSlug: "vitamin-b12",
  },
  {
    slug: "vitamin-a",
    title: "비타민 A",
    english: "Retinol / carotenoids",
    category: "지용성 비타민",
    summary: "레티놀(이미 형성된 A)과 카로티노이드를 RAE로 환산해 비교합니다.",
    mechanism: ["레티놀은 시각 색소와 유전자 발현에 쓰입니다. 베타카로틴은 몸에서 일부만 레티놀이 됩니다."],
    evidence: ["2020 한국 성인 권장섭취량은 남자 750–800, 여자 600–650 μg RAE, 상한은 3,000 μg RAE입니다."],
    doses: [
      { purpose: "성인 권장", range: "600–800 μg RAE", note: "성별·연령별" },
      { purpose: "상한", range: "3,000 μg RAE", note: "레티놀 과잉이 문제" },
    ],
    forms: [
      { name: "레티닐 팔미테이트", note: "보충제에 흔한 레티놀 형태" },
      { name: "베타카로틴", note: "흡연자 고용량은 피함" },
    ],
    interactions: ["임신 중 레티놀 고용량, 이소트레티노인 등 A 계열 약과 겹치지 않게 하세요."],
    guideSlug: "vitamin-a",
  },
  {
    slug: "vitamin-e",
    title: "비타민 E",
    english: "Alpha-tocopherol",
    category: "지용성 비타민",
    summary: "알파-토코페롤이 기준입니다. 충분섭취량 12 mg과 상한 540 mg을 구분하세요.",
    mechanism: ["세포막의 지질 과산화를 막는 항산화 비타민으로 설명됩니다."],
    evidence: ["2020 한국 성인 충분섭취량은 12 mg α-TE, 상한섭취량은 540 mg α-TE입니다."],
    doses: [
      { purpose: "충분섭취량", range: "12 mg α-TE", note: "식품 포함" },
      { purpose: "상한", range: "540 mg", note: "보충 고용량" },
    ],
    forms: [
      { name: "d-알파-토코페롤", note: "자연형" },
      { name: "dl-알파-토코페롤", note: "합성. IU 숫자가 같아도 mg가 다름" },
    ],
    interactions: ["와파린 등 항응고제와 고용량은 상담이 필요합니다."],
    guideSlug: "vitamin-e",
  },
  {
    slug: "vitamin-k",
    title: "비타민 K",
    english: "Phylloquinone / menaquinone",
    category: "지용성 비타민",
    summary: "K1과 K2로 나뉩니다. 성인 충분섭취량은 남자 75 μg, 여자 65 μg입니다.",
    mechanism: ["비타민 K 의존 단백의 글루탐산 잔기를 카르복실화합니다. 응고와 오스테오칼신이 대표적입니다."],
    evidence: ["2020 기준에 성인 상한섭취량은 없습니다. 그래도 약과의 상호작용이 핵심입니다."],
    doses: [
      { purpose: "남자", range: "75 μg", note: "충분섭취량" },
      { purpose: "여자", range: "65 μg", note: "충분섭취량" },
    ],
    forms: [
      { name: "K1 필로퀴논", note: "녹색 잎채소" },
      { name: "K2 MK-7", note: "낫토 등에 많고, 보충제로 흔함" },
    ],
    interactions: ["와파린의 효과를 섭취량 변화가 흔들 수 있습니다."],
    guideSlug: "vitamin-k",
  },
  {
    slug: "thiamin",
    title: "비타민 B1",
    english: "Thiamin",
    category: "수용성 비타민",
    summary: "티아민 염산염·질산염 형태로 많이 들어갑니다. 성인 권장량은 남자 1.2 mg, 여자 1.1 mg입니다.",
    mechanism: ["티아민 피로인산이 되어 탄수화물 대사에 쓰입니다."],
    evidence: ["2020 기준 19–64세 권장섭취량입니다. 상한섭취량은 없습니다."],
    doses: [
      { purpose: "남자", range: "1.2 mg", note: "권장섭취량" },
      { purpose: "여자", range: "1.1 mg", note: "권장섭취량" },
    ],
    forms: [
      { name: "티아민 염산염", note: "수용성 염" },
      { name: "벤포티아민", note: "지용성 유도체. 권장량과 같은 효과가 입증된 것은 아님" },
    ],
    interactions: ["이뇨제 장기 사용, 과음은 부족과 함께 언급됩니다."],
    guideSlug: "thiamin",
  },
  {
    slug: "riboflavin",
    title: "비타민 B2",
    english: "Riboflavin",
    category: "수용성 비타민",
    summary: "성인 권장량은 남자 1.5 mg, 여자 1.2 mg입니다. 상한은 없습니다.",
    mechanism: ["FMN과 FAD의 전구체입니다."],
    evidence: ["2020 기준 19–64세 값입니다."],
    doses: [
      { purpose: "남자", range: "1.5 mg", note: "권장섭취량" },
      { purpose: "여자", range: "1.2 mg", note: "권장섭취량" },
    ],
    forms: [{ name: "리보플라빈", note: "빛에 약해 불투명 포장이 많습니다." }],
    interactions: ["특별한 약 상호작용보다 소변 색 변화가 먼저 눈에 띕니다."],
    guideSlug: "riboflavin",
  },
  {
    slug: "niacin",
    title: "니아신",
    english: "Niacin",
    category: "수용성 비타민",
    summary: "남자 16 mg NE, 여자 14 mg NE. 니코틴산 상한 35 mg, 니코틴아미드 상한 1,000 mg입니다.",
    mechanism: ["NAD·NADP의 재료입니다."],
    evidence: ["상한은 형태별로 다릅니다. 식품 NE와 알약 mg를 같은 상한에 넣지 마세요."],
    doses: [
      { purpose: "남자", range: "16 mg NE", note: "권장섭취량" },
      { purpose: "여자", range: "14 mg NE", note: "권장섭취량" },
      { purpose: "니코틴산 상한", range: "35 mg", note: "니코틴아미드는 1,000 mg" },
    ],
    forms: [
      { name: "니코틴산", note: "홍조가 흔함" },
      { name: "니코틴아미드", note: "홍조가 적은 편" },
    ],
    interactions: ["고용량 니코틴산은 간 독성과 홍조로 약이 됩니다."],
    guideSlug: "niacin",
  },
  {
    slug: "vitamin-b6",
    title: "비타민 B6",
    english: "Pyridoxine",
    category: "수용성 비타민",
    summary: "남자 1.5 mg, 여자 1.4 mg. 성인 상한은 100 mg입니다.",
    mechanism: ["피리독살 인산으로 아미노산 대사에 쓰입니다."],
    evidence: ["상한 100 mg을 매일 채우는 제품은 권장량 보충이 아닙니다."],
    doses: [
      { purpose: "남자", range: "1.5 mg", note: "권장섭취량" },
      { purpose: "여자", range: "1.4 mg", note: "권장섭취량" },
      { purpose: "상한", range: "100 mg", note: "장기 고용량은 신경 증상" },
    ],
    forms: [
      { name: "피리독신 염산염", note: "가장 흔함" },
      { name: "피리독살-5-인산", note: "활성형으로 판매" },
    ],
    interactions: ["고용량과 손발 저림이 같이 있으면 복용을 알리고 진료를 보세요."],
    guideSlug: "vitamin-b6",
  },
  {
    slug: "folate",
    title: "엽산",
    english: "Folate",
    category: "수용성 비타민",
    summary: "성인 400 μg DFE. 보충제 엽산 상한은 1,000 μg입니다.",
    mechanism: ["DNA 합성의 탄소 전달에 필요합니다. B12와 같은 경로를 나눕니다."],
    evidence: ["상한은 식품 엽산이 아니라 보충제·강화식품의 folic acid입니다."],
    doses: [
      { purpose: "성인", range: "400 μg DFE", note: "남녀 권장섭취량" },
      { purpose: "보충 상한", range: "1,000 μg", note: "folic acid" },
    ],
    forms: [
      { name: "엽산 folic acid", note: "보충제·강화식품" },
      { name: "메틸엽산", note: "활성형으로 판매. 일반 권장량을 대체한다고 단정하지 않음" },
    ],
    interactions: ["B12 결핍을 가릴 수 있습니다. 메토트렉세이트 등 엽산 관련 약이 있으면 진료가 우선입니다."],
    guideSlug: "folate",
  },
  {
    slug: "pantothenic-acid",
    title: "판토텐산",
    english: "Pantothenic acid",
    category: "수용성 비타민",
    summary: "성인 충분섭취량 5 mg. 칼슘 판토테네이트 형태로 자주 들어갑니다.",
    mechanism: ["코엔자임 A와 아실 운반 단백의 구성 성분입니다."],
    evidence: ["2020 기준은 충분섭취량만 있고 상한은 없습니다."],
    doses: [
      { purpose: "성인", range: "5 mg", note: "남녀 충분섭취량" },
      { purpose: "수유", range: "7 mg", note: "5 mg에 2 mg을 더함" },
    ],
    forms: [
      { name: "판토텐산", note: "유리형" },
      { name: "칼슘 판토테네이트", note: "보충제에 흔함" },
    ],
    interactions: ["고용량은 위장 증상을 일으킬 수 있습니다."],
    guideSlug: "pantothenic-acid",
  },
  {
    slug: "biotin",
    title: "비오틴",
    english: "Biotin",
    category: "수용성 비타민",
    summary: "성인 충분섭취량 30 μg. mg 단위 제품은 이 기준과 비교해 매우 높습니다.",
    mechanism: ["피루브산 카르복실라제 등 카르복실화 효소의 조효소입니다."],
    evidence: ["결핍이 아닌 성인의 모발 성장 효과는 근거가 약합니다."],
    doses: [
      { purpose: "성인", range: "30 μg", note: "남녀 충분섭취량" },
      { purpose: "수유", range: "35 μg", note: "30 μg에 5 μg을 더함" },
    ],
    forms: [{ name: "비오틴", note: "D-비오틴으로 표기되는 경우가 많음" }],
    interactions: ["트로포닌 등 일부 면역검사 결과를 왜곡할 수 있습니다."],
    guideSlug: "biotin",
  },
  {
    slug: "calcium",
    title: "칼슘",
    english: "Calcium",
    category: "다량 무기질",
    summary: "19–49세 남자 800 mg, 여자 700 mg. 상한은 2,500 mg입니다.",
    mechanism: ["뼈의 수산화인회석 성분입니다. 흡수는 비타민 D와 용량에 따라 달라집니다."],
    evidence: ["50–64세는 남자 750 mg, 여자 800 mg, 상한 2,000 mg입니다."],
    doses: [
      { purpose: "19–49세 남자", range: "800 mg", note: "권장섭취량" },
      { purpose: "19–49세 여자", range: "700 mg", note: "권장섭취량" },
      { purpose: "상한", range: "2,500 mg", note: "50세 이후는 2,000 mg" },
    ],
    forms: [
      { name: "탄산칼슘", note: "원소 함량이 높고, 식사와 함께" },
      { name: "구연산칼슘", note: "공복에도 비교적 흡수" },
    ],
    interactions: ["철분제와 시간을 나누세요. 한 번에 500 mg 원소 칼슘을 넘기면 흡수율이 떨어집니다."],
    guideSlug: "calcium",
  },
  {
    slug: "iron",
    title: "철",
    english: "Iron",
    category: "미량 무기질",
    summary: "남자 10 mg, 가임기 여자 14 mg, 상한 45 mg. 라벨은 원소 철입니다.",
    mechanism: ["헴철은 고기·생선에, 비헴철은 식물에 많습니다. 비헴철 흡수는 상황에 따라 크게 변합니다."],
    evidence: ["여자 50–64세 권장량은 8 mg입니다. 임신은 권장량에 10 mg을 더합니다."],
    doses: [
      { purpose: "남자", range: "10 mg", note: "19–64세" },
      { purpose: "가임기", range: "14 mg", note: "19–49세 여자" },
      { purpose: "상한", range: "45 mg", note: "예방 용량이 아님" },
    ],
    forms: [
      { name: "황산제일철", note: "연구가 많고 위장 증상이 흔함" },
      { name: "비스글리시네이트", note: "킬레이트. 속이 덜하다는 이유로 선택" },
    ],
    interactions: ["칼슘, 차, 커피와 간격을 두세요. 비타민 C는 비헴철 흡수를 돕습니다."],
    guideSlug: "iron",
  },
  {
    slug: "magnesium-glycinate",
    title: "마그네슘 글리시네이트",
    english: "Magnesium bisglycinate",
    category: "미네랄",
    summary: "마그네슘이 글리신과 결합한 형태입니다. 위장 부담이 적다는 이유로 일상 보충에 자주 선택됩니다.",
    mechanism: ["킬레이트 형태로 장에서 비교적 잘 흡수되는 편으로 알려져 있습니다."],
    evidence: [
      "옥사이드보다 생체이용률이 높다는 비교가 있습니다.",
      "원소 마그네슘 함량은 화합물 중량과 다릅니다. 라벨의 elemental mg를 보세요.",
    ],
    doses: [
      { purpose: "일상 보충", range: "원소 100–200 mg", note: "저녁 복용이 흔함" },
      { purpose: "변비 목적", range: "시트레이트·옥사이드", note: "글리시네이트와 목적이 다름" },
    ],
    forms: [
      { name: "글리시네이트", note: "순응도가 좋은 편" },
      { name: "시트레이트", note: "흡수 양호, 장 운동을 돕는 쪽" },
      { name: "옥사이드", note: "원소 함량은 높지만 흡수율은 낮은 편" },
    ],
    interactions: ["일부 항생제, 비스포스포네이트와 시간 간격을 두세요."],
    guideSlug: "magnesium",
  },
  {
    slug: "zinc",
    title: "아연",
    english: "Zinc",
    category: "미네랄",
    summary: "원소 아연 mg로 비교합니다. 피콜리네이트, 글루코네이트, 시트레이트가 흔합니다.",
    mechanism: ["금속효소의 보조 인자로 쓰입니다."],
    evidence: ["흡수율은 형태, 함께 먹은 식사, 용량에 따라 달라집니다."],
    doses: [
      { purpose: "일상 섭취", range: "약 8–11 mg", note: "식품 포함" },
      { purpose: "상한", range: "35 mg", note: "장기 고용량은 구리와 함께 보기" },
    ],
    forms: [
      { name: "피콜리네이트·시트레이트", note: "흡수 논의에서 자주 비교됩니다." },
      { name: "옥사이드", note: "원소 함량은 높아 보여도 흡수는 낮은 편으로 알려져 있습니다." },
    ],
    interactions: ["테트라사이클린·퀴놀론계 항생제와 동시에 먹지 않는 것이 좋습니다."],
    guideSlug: "zinc",
  },
  {
    slug: "copper",
    title: "구리",
    english: "Copper",
    category: "미량 무기질",
    summary: "원소 구리로 봅니다. 권장량은 μg, 상한은 10 mg입니다.",
    mechanism: ["세룰로플라스민이 철을 혈중으로 내보내는 데 필요합니다."],
    evidence: ["19–64세 남자 850 μg, 여자 650 μg입니다."],
    doses: [
      { purpose: "남자", range: "850 μg", note: "권장섭취량" },
      { purpose: "여자", range: "650 μg", note: "권장섭취량" },
      { purpose: "상한", range: "10 mg", note: "10,000 μg" },
    ],
    forms: [
      { name: "글루코네이트", note: "보충제에 흔함" },
      { name: "비스글리시네이트", note: "원소 mg를 라벨에서 확인" },
    ],
    interactions: ["아연 고용량과 오래 겹치면 구리 흡수가 줄어듭니다."],
    guideSlug: "copper",
  },
  {
    slug: "manganese",
    title: "망간",
    english: "Manganese",
    category: "미량 무기질",
    summary: "충분섭취량은 남자 4.0 mg, 여자 3.5 mg입니다. 권장섭취량이 아닙니다.",
    mechanism: ["여러 효소의 보조 인자이고, 주로 담즙으로 배출됩니다."],
    evidence: ["상한은 11 mg입니다."],
    doses: [
      { purpose: "남자", range: "4.0 mg", note: "충분섭취량" },
      { purpose: "여자", range: "3.5 mg", note: "충분섭취량" },
      { purpose: "상한", range: "11 mg", note: "식품과 보충 합산" },
    ],
    forms: [{ name: "글루코네이트·아스코르브산염", note: "원소 망간 mg를 봅니다" }],
    interactions: ["간 질환에서는 배출이 줄어 쌓일 수 있습니다."],
    guideSlug: "manganese",
  },
  {
    slug: "iodine",
    title: "요오드",
    english: "Iodine",
    category: "미량 무기질",
    summary: "갑상선 호르몬의 재료입니다. 성인 권장량 150 μg, 상한 2,400 μg입니다.",
    mechanism: ["갑상선이 요오드를 모아 티록신을 만듭니다."],
    evidence: ["임신 권장량은 150 μg에 90 μg을 더합니다."],
    doses: [
      { purpose: "성인", range: "150 μg", note: "19–64세 남녀" },
      { purpose: "임신", range: "+90 μg", note: "성인 값에 더함" },
      { purpose: "상한", range: "2,400 μg", note: "다시마는 쉽게 넘김" },
    ],
    forms: [
      { name: "요오드화칼륨", note: "보충제에 흔함" },
      { name: "켈프", note: "함량 차이가 큼. 알약과 겹치지 않음" },
    ],
    interactions: ["갑상선 약, 방사성요오드 치료와 함께 보면 안 됩니다."],
    guideSlug: "iodine",
  },
  {
    slug: "selenium",
    title: "셀레늄",
    english: "Selenium",
    category: "미량 무기질",
    summary: "성인 권장량 60 μg, 상한 400 μg입니다. 효모 결합형과 무기 형태가 있습니다.",
    mechanism: ["셀레노단백질이 과산화물을 처리합니다. 충분량 이상에서는 더 만들어지지 않습니다."],
    evidence: ["남녀 19–64세 값이 같습니다."],
    doses: [
      { purpose: "성인", range: "60 μg", note: "권장섭취량" },
      { purpose: "상한", range: "400 μg", note: "브라질너트 여러 알과 겹침" },
    ],
    forms: [
      { name: "셀레노메티오닌", note: "효모 형태에 많음" },
      { name: "아셀렌산나트륨", note: "무기 형태" },
    ],
    interactions: ["고용량은 머리카락·손톱 변화로 나타날 수 있습니다."],
    guideSlug: "selenium",
  },
  {
    slug: "chromium",
    title: "크롬",
    english: "Chromium",
    category: "미량 무기질",
    summary: "충분섭취량은 남자 35 μg, 여자 25 μg입니다. 상한은 정하지 않았습니다.",
    mechanism: ["인슐린 신호와 관련된다는 설명이 있으나 혈당 치료를 대신하지 않습니다."],
    evidence: ["상한이 없다는 것은 고용량이 안전하다는 뜻이 아닙니다."],
    doses: [
      { purpose: "남자", range: "35 μg", note: "충분섭취량" },
      { purpose: "여자", range: "25 μg", note: "충분섭취량" },
      { purpose: "혈당 목적", range: "수백 μg", note: "충분섭취량과 다른 용량" },
    ],
    forms: [
      { name: "피콜리네이트", note: "고용량 연구에서 자주 쓰임. 일상 기준이 아님" },
      { name: "염화크롬", note: "무기 형태" },
    ],
    interactions: ["혈당약과 겹치면 저혈당을 스스로 판단하지 않습니다."],
    guideSlug: "chromium",
  },
  {
    slug: "molybdenum",
    title: "몰리브덴",
    english: "Molybdenum",
    category: "미량 무기질",
    summary: "성인 권장량은 25 μg, 19–29세 남자는 30 μg입니다.",
    mechanism: ["아황산 산화효소의 보조 인자입니다. 일반 식사에서 결핍은 드뭅니다."],
    evidence: ["상한은 남자 550 μg, 여자 450 μg으로 적혀 있습니다."],
    doses: [
      { purpose: "성인", range: "25 μg", note: "권장섭취량" },
      { purpose: "남자 19–29세", range: "30 μg", note: "그 나이만 다름" },
      { purpose: "상한", range: "450–550 μg", note: "식품으로는 닿기 어려움" },
    ],
    forms: [{ name: "몰리브덴산나트륨", note: "보충제에 흔함" }],
    interactions: ["고용량은 구리 상태와 함께 봅니다."],
    guideSlug: "molybdenum",
  },
  {
    slug: "fluoride",
    title: "불소",
    english: "Fluoride",
    category: "미량 무기질",
    summary: "충분섭취량은 남자 3.4 mg, 여자 2.8 mg입니다. 치약의 불소와 삼키는 양이 다릅니다.",
    mechanism: ["치아 결정에 들어가 산에 잘 녹지 않게 합니다. 뼈에 과잉으로 쌓이면 뼈가 약해질 수 있습니다."],
    evidence: ["남자 50–64세는 3.2 mg, 여자 30대 이후는 2.7 mg에서 2.6 mg으로 낮아집니다. 상한은 10 mg입니다."],
    doses: [
      { purpose: "남자", range: "3.4 mg", note: "19–49세 충분섭취량" },
      { purpose: "여자", range: "2.8 mg", note: "19–29세 충분섭취량" },
      { purpose: "상한", range: "10 mg", note: "예방 용량이 아님" },
    ],
    forms: [{ name: "불화소다", note: "수돗물·보충에 쓰이는 형태. 치약과 합산" }],
    interactions: ["칼슘과 함께 있으면 흡수가 줄어들 수 있습니다."],
    guideSlug: "fluoride",
  },
  {
    slug: "omega-3",
    title: "오메가-3 (EPA·DHA)",
    english: "Fish oil / algal oil",
    category: "지방산",
    summary: "EPA와 DHA는 주로 생선 기름 또는 조류 오일에서 얻습니다. ALA(식물성)와는 전환율이 다릅니다.",
    mechanism: [
      "혈소판 막에서 아라키돈산을 밀어내 트롬복산 A2를 줄입니다. 하루 1 g에서는 출혈이 늘었다는 신호는 없었습니다.",
      "레졸빈 같은 염증 해소 물질의 재료가 되어 플라크를 안정시키는 쪽으로 설명합니다. 중성지방을 분명히 낮추는 용량은 2–4 g입니다.",
    ],
    evidence: [
      "VITAL의 하루 1 g은 1차 심혈관 사건을 줄이지 못했고, 심근경색 감소는 2차 결과입니다.",
      "중성지방을 임상적으로 낮추는 용량은 2–4 g입니다. 1 g의 심근경색 신호를 중성지방 감소로 설명하지 않습니다.",
      "스타틴을 쓰는 고중성지방 환자에서 정제 EPA 4 g은 사건을 줄였고, EPA·DHA 4 g 혼합은 중성지방만 낮추고 사건은 줄이지 못했습니다.",
      "페마피브레이트는 중성지방을 26.2% 낮췄지만 심혈관 사건은 위험비 1.03이었습니다(PMID 36342113). 숫자만 내리는 치료가 아닙니다.",
    ],
    doses: [
      { purpose: "일반 보충", range: "EPA+DHA 500–1,000 mg", note: "어유 총량이 아님" },
      { purpose: "중성지방", range: "2–4 g", note: "의료 지도 하" },
    ],
    forms: [
      { name: "트리글리세라이드형", note: "천연에 가까운 형태" },
      { name: "에틸에스터", note: "농축에 유리, 식사와 함께 흡수" },
      { name: "조류 오일", note: "비건 DHA 공급원" },
    ],
    interactions: ["항응고제를 쓰는 경우 고용량은 담당의와 상의하세요."],
  },
  {
    slug: "probiotics",
    title: "프로바이오틱스",
    english: "Probiotics",
    category: "기능성 성분",
    summary: "속·종·균주와 유통기한의 CFU를 함께 봐야 합니다.",
    mechanism: ["장내 미생물과 면역, 장벽 기능에 영향을 줄 수 있습니다. 경로는 균주마다 다릅니다."],
    evidence: ["항생제 관련 설사 등 한정된 목적에서 특정 균주 연구가 있습니다."],
    doses: [
      { purpose: "비교 단위", range: "균주명 + CFU", note: "제조 시점이 아니라 유통기한 기준이 유리" },
      { purpose: "목적", range: "연구와 같은 균주", note: "장 건강 일반론으로 넓히지 않기" },
    ],
    forms: [
      { name: "캡슐", note: "위산 통과를 주장하는 코팅이 있어도 균주 이름이 우선" },
      { name: "식품", note: "요거트·발효식품은 보충제와 균주가 다름" },
    ],
    interactions: ["면역이 크게 저하된 경우 생균은 피합니다."],
    guideSlug: "probiotics",
  },
  {
    slug: "coq10",
    title: "코엔자임 Q10",
    english: "Coenzyme Q10",
    category: "기능성 성분",
    summary: "유비퀴논(산화형)과 유비퀴놀(환원형)로 나뉩니다. 지방과 함께 먹는 편이 흡수에 유리합니다.",
    mechanism: ["미토콘드리아에서 전자를 전달하고, 항산화로도 언급됩니다."],
    evidence: [
      "심부전 보조 연구가 있으나 표준 치료를 대체하지 않습니다.",
      "스타틴 관련 근육 증상에 대한 결과는 일관되지 않습니다.",
    ],
    doses: [
      { purpose: "연구에서 흔한 범위", range: "100–200 mg", note: "제품 라벨과 연구 용량을 구분" },
      { purpose: "복용", range: "지방 있는 식사", note: "지용성" },
    ],
    forms: [
      { name: "유비퀴논", note: "전통적인 산화형" },
      { name: "유비퀴놀", note: "환원형. 흡수 비교는 연구마다 다름" },
    ],
    interactions: ["와파린과 병용 시 INR 변화를 볼 수 있습니다."],
    guideSlug: "coq10",
  },
  {
    slug: "lutein",
    title: "루테인",
    english: "Lutein",
    category: "기능성 성분",
    summary: "지아잔틴과 함께 황반 색소를 이룹니다. AREDS2의 대상은 황반변성 위험이 있는 사람입니다.",
    mechanism: ["청색광을 거르고 황반에서 항산화 역할을 하는 것으로 설명됩니다."],
    evidence: ["AREDS2는 루테인 10 mg, 지아잔틴 2 mg을 베타카로틴 대신 사용했습니다."],
    doses: [
      { purpose: "AREDS2", range: "루테인 10 mg", note: "지아잔틴 2 mg과 함께" },
      { purpose: "일반 보충", range: "대상이 다름", note: "젊은 건강한 눈의 기본값으로 두지 않음" },
    ],
    forms: [
      { name: "유리형", note: "에스테르형보다 흡수가 낫다고 비교되기도 함" },
      { name: "에스테르형", note: "식사 지방과 함께" },
    ],
    interactions: ["흡연자에게 고용량 베타카로틴은 피합니다. 루테인과는 다른 성분입니다."],
    guideSlug: "lutein",
  },
];

export const seedProducts: Product[] = [
  {
    slug: "doctors-best-d3-5000",
    brand: "Doctor's Best",
    name: "비타민 D3 5,000 IU",
    sku: "DRB-00123",
    image: "/images/product-d3-dark.jpg",
    category: "비타민 D",
    affiliateUrl: "https://kr.iherb.com/search?kw=Doctor%27s%20Best%20Vitamin%20D3%205000",
    serving: "1 소프트젤",
    lines: [
      {
        name: "비타민 D3 (콜레칼시페롤)",
        amount: "125 μg (5,000 IU)",
        note: "지용성. 식사와 함께 흡수에 유리합니다.",
        ingredientSlug: "vitamin-d3",
      },
      {
        name: "올리브오일",
        amount: "캐리어 오일",
        note: "소프트젤 안에서 D3를 녹여 두는 유지입니다.",
      },
    ],
    pros: [
      "D3에 오일이 들어 있는 소프트젤",
      "대용량으로 하루 비용이 낮은 편",
    ],
    cons: [
      "5,000 IU는 한국 상한 4,000 IU보다 높음",
      "VITAL은 2,000 IU였고 암·심혈관 예방을 보여 주지 못함",
      "젤라틴 연질캡슐은 채식에 맞지 않을 수 있음",
    ],
    who: [
      "혈중 비타민 D가 낮게 나온 분",
      "햇빛 노출이 거의 없는 분",
      "겨울철 보충을 검토하는 분",
    ],
    notes: [
      "라벨의 IU와 μg를 함께 확인하세요. 5,000 IU는 125 μg입니다.",
      "VITAL(PMID 30415629)은 2,000 IU, 25,871명, 5.3년이었고 침습암·주요 심혈관 사건을 줄이지 못했습니다. 이 제품이 그 시험에 쓰인 것은 아닙니다.",
    ],
    guideSlug: "vitamin-d",
  },
  {
    slug: "now-foods-d3-5000",
    brand: "Now Foods",
    name: "비타민 D3 5,000 IU",
    sku: "NOW-10421",
    image: "/images/product-d3-white.jpg",
    category: "비타민 D",
    affiliateUrl: "https://www.iherb.com/pr/now-foods-vitamin-d-3-5-000-iu-240-softgels/10421",
    serving: "1 소프트젤 · 240정",
    lines: [
      {
        name: "비타민 D3 (콜레칼시페롤)",
        amount: "125 μg (5,000 IU)",
        note: "콜레칼시페롤 형태.",
        ingredientSlug: "vitamin-d3",
      },
      {
        name: "엑스트라 버진 올리브오일",
        amount: "캐리어",
        note: "소프트젤 기제.",
      },
    ],
    pros: ["가격 대비 규격이 안정적인 브랜드로 자주 비교됨", "240정으로 사용 기간이 김"],
    cons: ["5,000 IU는 상한 4,000 IU보다 높음. 저용량이 필요한 사람에게는 맞지 않음"],
    who: ["용량 대비 가격을 보는 분", "이미 이 용량을 진료에서 안내받은 분"],
    notes: ["구매 전 최신 라벨의 첨가물(젤라틴 등)을 아이허브 페이지에서 다시 확인하세요.", "VITAL의 2,000 IU와 이 5,000 IU를 같은 용량으로 읽지 마세요. PMID 30415629."],
    guideSlug: "vitamin-d",
  },
  {
    slug: "mag-glycinate",
    brand: "Doctor's Best",
    name: "마그네슘 글리시네이트",
    sku: "DRB-MAG",
    image: "/images/product-mag.jpg",
    category: "마그네슘",
    affiliateUrl: "https://kr.iherb.com/search?kw=magnesium%20glycinate",
    serving: "2 태블릿",
    lines: [
      {
        name: "마그네슘 (글리시네이트)",
        amount: "원소 마그네슘 기준 확인",
        note: "화합물 무게가 아니라 elemental mg를 보세요.",
        ingredientSlug: "magnesium-glycinate",
      },
    ],
    pros: ["위장 부담이 적은 형태로 알려져 있음", "취침 전 루틴으로 많이 선택됨"],
    cons: ["옥사이드보다 원소 함량 대비 알약 수가 많을 수 있음", "신장 질환자는 용량 주의"],
    who: ["변비 목적보다 일상 보충을 원하는 분", "옥사이드가 속에 안 맞았던 분"],
    notes: [
      "라벨에서 'magnesium (as bisglycinate)' 옆의 mg가 원소량입니다.",
      "수면 시험은 노인 46명에게 500 mg을 8주 준 것입니다(PMID 23853635). 총 수면 시간은 군 간 차이가 없었고, 500 mg는 한국 보충 상한 350 mg보다 높습니다.",
    ],
    guideSlug: "magnesium",
  },
  {
    slug: "omega-3-epa-dha",
    brand: "California Gold Nutrition",
    name: "오메가-3 프리미엄 피쉬오일",
    sku: "CGN-OM3",
    image: "/images/product-omega.jpg",
    category: "오메가-3",
    affiliateUrl: "https://kr.iherb.com/search?kw=omega-3%20fish%20oil%20EPA%20DHA",
    serving: "2 소프트젤",
    lines: [
      {
        name: "EPA + DHA",
        amount: "합산 mg를 라벨에서 확인",
        note: "어유 총량(1000 mg)과 EPA·DHA 합은 다릅니다.",
        ingredientSlug: "omega-3",
      },
    ],
    pros: ["중성지방 관리 목적의 연구가 EPA·DHA 용량을 기준으로 함", "분자 증류 제품이 많음"],
    cons: ["비린 맛·트림", "항응고제 복용자는 고용량 전 상담"],
    who: ["생선을 거의 먹지 않는 분", "EPA·DHA 합산 용량을 비교하고 싶은 분"],
    notes: [
      "IFOS 등 제3자 산화·중금속 시험을 공개하는 제품을 우선 비교하세요.",
      "VITAL은 해양 오메가3 1 g이었습니다(PMID 30415637). 주요 심혈관 사건 위험비 0.92로 1차 결과는 음성입니다. 어유 1,000 mg과 EPA+DHA 1,000 mg은 다릅니다.",
      "스타틴 병용으로 사건이 준 것은 정제 EPA 4 g입니다(PMID 30898607). EPA·DHA 고용량 혼합은 위험비 0.99였습니다(PMID 33190147). 이 제품의 1 g과 같지 않습니다.",
    ],
  },
  {
    slug: "probiotics-label",
    brand: "라벨로 고르기",
    name: "프로바이오틱스",
    sku: "균주명 확인",
    image: "/images/card-probiotics.svg",
    category: "기능성 성분",
    affiliateUrl: "https://kr.iherb.com/search?kw=probiotics",
    serving: "라벨의 1회 제공량",
    lines: [
      {
        name: "균주",
        amount: "속·종·균주 이름",
        note: "이름이 없으면 연구를 제품에 대응할 수 없습니다.",
        ingredientSlug: "probiotics",
      },
      {
        name: "생균 수",
        amount: "유통기한 CFU",
        note: "제조 시점 균수와 다를 수 있습니다.",
      },
    ],
    pros: ["목적과 같은 균주를 고르면 비교가 됩니다."],
    cons: ["특정 상품의 후기가 아닙니다.", "면역이 크게 떨어진 경우 생균은 피합니다."],
    who: ["항생제 이후처럼 목적이 분명한 경우"],
    notes: [
      "아이허브 검색으로 연결됩니다. 가격과 재고는 그 페이지가 기준입니다.",
      "확인한 논문(PMID 18279948)은 예측 중증 급성췌장염에서 특정 복합 생균이 사망을 늘린 시험입니다. 이 검색 결과의 효과 근거가 아니고, 균주도 같지 않습니다.",
    ],
    guideSlug: "probiotics",
  },
  {
    slug: "coq10-label",
    brand: "라벨로 고르기",
    name: "코엔자임 Q10",
    sku: "형태 확인",
    image: "/images/card-coq10.svg",
    category: "기능성 성분",
    affiliateUrl: "https://kr.iherb.com/search?kw=coenzyme%20q10",
    serving: "라벨의 1회 제공량",
    lines: [
      {
        name: "코엔자임 Q10",
        amount: "보통 100–200 mg을 연구와 비교",
        note: "유비퀴논인지 유비퀴놀인지 라벨에서 보세요. 식사와 함께입니다.",
        ingredientSlug: "coq10",
      },
    ],
    pros: ["용량과 형태를 나란히 볼 수 있습니다."],
    cons: ["심부전 약이나 와파린을 대체하지 않습니다."],
    who: ["스타틴 복용 중 담당의와 보충을 상의한 경우"],
    notes: [
      "특정 브랜드의 판매 페이지가 아닙니다. 검색 결과에서 라벨을 확인하세요.",
      "연결한 글은 종설입니다(PMID 31687097). 스타틴 근육 증상은 결론이 갈리고, 심부전 보조를 약 대신으로 읽지 않습니다.",
    ],
    guideSlug: "coq10",
  },
  {
    slug: "lutein-label",
    brand: "라벨로 고르기",
    name: "루테인",
    sku: "지아잔틴 여부",
    image: "/images/card-lutein.svg",
    category: "기능성 성분",
    affiliateUrl: "https://kr.iherb.com/search?kw=lutein%20zeaxanthin",
    serving: "라벨의 1회 제공량",
    lines: [
      {
        name: "루테인",
        amount: "AREDS2는 10 mg",
        note: "지아잔틴 2 mg이 함께 있었는지 확인하세요.",
        ingredientSlug: "lutein",
      },
    ],
    pros: ["황반 위험군 연구 용량과 라벨을 대조할 수 있습니다."],
    cons: ["젊은 일반인의 기본 보충으로 두지 않습니다.", "베타카로틴 고용량이 들어 있으면 흡연자는 피합니다."],
    who: ["중등도 이상 황반변성을 안내받은 경우"],
    notes: [
      "아이허브 검색으로 연결됩니다. 치료를 대신하지 않습니다.",
      "AREDS2 1차 분석의 루테인 10 mg·지아잔틴 2 mg은 진행 위험비 0.90으로 유의하지 않았습니다(PMID 23644932). 눈 피로 제품이 아닙니다.",
    ],
    guideSlug: "lutein",
  },
];

export function guidePath(kind: GuideKind) {
  if (kind === "vitamin") return "/vitamins/$slug" as const;
  if (kind === "mineral") return "/minerals/$slug" as const;
  return "/functions/$slug" as const;
}

export function mergeBySlug<T extends { slug: string }>(base: T[], extra: T[]): T[] {
  const map = new Map(base.map((item) => [item.slug, item]));
  for (const item of extra) map.set(item.slug, item);
  return [...map.values()];
}
