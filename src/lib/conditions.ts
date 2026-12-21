export type ConditionLink = {
  label: string;
  to: "/vitamins/$slug" | "/minerals/$slug" | "/functions/$slug" | "/compare/$slug" | "/articles/$slug" | "/conditions/$slug";
  slug: string;
};

export type Condition = {
  slug: string;
  title: string;
  english: string;
  summary: string;
  about: string[];
  checked: string[];
  limit: string[];
  caution: string[];
  links: ConditionLink[];
  related: { slug: string; label: string }[];
  papers: { pmid: string; source: string; finding: string }[];
  group: string;
  also?: string[];
};

export const conditions: Condition[] = [
  {
    slug: "hypertension",
    title: "고혈압이 있으면 심장과 뇌가 나빠지나",
    english: "Hypertension",
    summary: "혈압이 계속 높은 상태입니다. 영양제가 혈압약을 대신한 연구는 아래에 없습니다.",
    about: [
      "혈압은 심장이 혈액을 밀어 낼 때의 압력입니다. 위 숫자가 수축기, 아래 숫자가 이완기입니다.",
      "한 번 재서 높다고 병이 확정되지는 않습니다. 여러 번, 안정된 상태에서 보는 숫자입니다.",
    ],
    checked: [
      "집에서 잰 혈압이 병원 숫자와 다른지",
      "이미 혈압약을 먹는지",
      "콩팥, 당뇨, 이전 뇌졸중이 있는지",
    ],
    limit: [
      "SPRINT는 당뇨가 없고 뇌졸중 과거가 없는 50세 이상, 수축기 130 mmHg 이상인 9,361명입니다. 목표를 120 미만으로 낮춘 쪽은 1년에 1.65%, 140 미만인 쪽은 2.19%에서 심근경색·뇌졸중·심부전 등이 생겼습니다. 위험비 0.75. 영양제 시험이 아닙니다.",
      "마그네슘이나 오메가3 글의 용량을 혈압 목표로 바꾸지 않습니다.",
    ],
    caution: ["머리가 아프고 혈압이 갑자기 매우 높거나, 말이 어눌하고 한쪽이 약하면 영양 글을 보지 않습니다."],
    links: [
      { label: "마그네슘", to: "/minerals/$slug", slug: "magnesium" },
      { label: "오메가3", to: "/functions/$slug", slug: "omega-3" },
      { label: "칼륨 형태 비교", to: "/compare/$slug", slug: "potassium" },
    ],
    related: [
      { slug: "diabetes", label: "당뇨병" },
      { slug: "dyslipidemia", label: "고지혈증" },
      { slug: "stroke", label: "뇌졸중" },
    ],
    group: "혈관",
    papers: [
      {
        pmid: "26551272",
        source: "SPRINT. N Engl J Med. 2015.",
        finding: "당뇨와 뇌졸중 과거가 없는 9,361명. 수축기 목표 120 미만 대 140 미만. 1년 사건 1.65% 대 2.19%, 위험비 0.75. 약으로 혈압을 낮춘 연구입니다.",
      },
    ],
  },
  {
    slug: "diabetes",
    title: "당뇨병이 있으면 혈관과 눈이 나빠지나",
    english: "Diabetes",
    summary: "피 속 포도당이 높게 유지되는 병입니다. 혈관이 망가지는 이유가 되기도 합니다.",
    about: [
      "인슐린이 모자라거나, 있어도 잘 쓰이지 않으면 포도당이 피 속에 남습니다.",
      "눈, 콩팥, 신경, 심장 혈관의 손상이 같이 이야기되는 이유입니다. 혈당 숫자만의 병이 아닙니다.",
    ],
    checked: ["공복혈당, 당화혈색소", "이미 혈당약을 먹는지", "저혈당이 난 적이 있는지"],
    limit: [
      "당뇨 전 단계 2,423명에게 비타민 D 4,000 IU를 줘도 당뇨가 의미 있게 줄지 않았습니다. 처음부터 비타민 D가 부족한 사람만 고른 시험이 아닙니다.",
      "니아신을 지질 때문에 많이 쓴 묶음에서는 새 당뇨가 늘었습니다. 상대위험 1.34. 혈당이 있는 사람에게 니아신을 더하는 이야기가 아닙니다.",
      "바나바잎, 여주, 크롬 글은 혈당약을 줄이라는 글이 아닙니다.",
    ],
    caution: ["혈당약을 먹는 중에 혈당을 낮춘다는 제품을 겹치면 당이 더 떨어질 수 있습니다."],
    links: [
      { label: "비타민 D", to: "/vitamins/$slug", slug: "vitamin-d" },
      { label: "비타민 B3", to: "/vitamins/$slug", slug: "niacin" },
      { label: "마그네슘", to: "/minerals/$slug", slug: "magnesium" },
      { label: "크롬", to: "/minerals/$slug", slug: "chromium" },
      { label: "바나바잎", to: "/functions/$slug", slug: "banaba" },
      { label: "여주", to: "/functions/$slug", slug: "bitter-melon" },
    ],
    related: [
      { slug: "hypertension", label: "고혈압" },
      { slug: "dyslipidemia", label: "고지혈증" },
      { slug: "metabolic-syndrome", label: "대사증후군" },
    ],
    group: "혈관",
    papers: [
      {
        pmid: "31173679",
        source: "D2d. N Engl J Med. 2019.",
        finding: "당뇨 전 단계 2,423명. 비타민 D3 하루 4,000 IU는 당뇨를 의미 있게 줄이지 못했습니다.",
      },
      {
        pmid: "26370223",
        source: "Goldie C 등. Heart. 2015.",
        finding: "당뇨가 없던 26,340명. 니아신의 새 당뇨 상대위험 1.34. 5년 치료 시 43명당 1명이 추가로 당뇨가 생겼습니다.",
      },
    ],
  },
  {
    slug: "dyslipidemia",
    title: "고지혈증이 있으면 혈관이 좁아지나요",
    english: "Dyslipidemia",
    summary: "피 속 지질이 기준과 다른 상태입니다. LDL, 중성지방, HDL은 같은 숫자가 아닙니다.",
    about: [
      "보통 말하는 나쁜 콜레스테롤은 LDL입니다. 중성지방은 다른 칸이고, HDL이 올랐다고 사건이 준 것은 아닙니다.",
      "이름은 고지혈증, 이상지질혈증이 같이 쓰입니다. 이 글은 둘을 같은 주제로 봅니다.",
    ],
    checked: ["LDL인지 중성지방인지", "이미 스타틴을 먹는지", "가족 중에 이른 심장병이 있는지"],
    limit: [
      "스타틴으로 LDL이 이미 낮은 3,414명에게 니아신을 더하자 HDL은 35에서 42 mg/dL, 중성지방은 164에서 122 mg/dL로 좋아졌습니다. 사건은 16.4% 대 16.2%, 위험비 1.02로 차이가 없어 일찍 끝났습니다.",
      "정제 EPA 4 g은 중성지방이 높은 8,179명에서 총 허혈 사건이 줄었습니다. 일반 어유 1 g이 아닙니다.",
      "EPA와 DHA를 함께 넣은 고용량은 사건이 12.0% 대 12.2%, 위험비 0.99였습니다.",
    ],
    caution: ["홍국의 모나콜린은 스타틴과 같은 작용을 할 수 있습니다. 지질약과 겹치지 않는지 확인이 필요합니다."],
    links: [
      { label: "오메가3", to: "/functions/$slug", slug: "omega-3" },
      { label: "비타민 B3", to: "/vitamins/$slug", slug: "niacin" },
      { label: "홍국", to: "/functions/$slug", slug: "red-yeast-rice" },
      { label: "폴리코사놀", to: "/functions/$slug", slug: "policosanol" },
      { label: "오메가3 라벨 비교", to: "/compare/$slug", slug: "omega-3" },
    ],
    related: [
      { slug: "atherosclerosis", label: "동맥경화" },
      { slug: "coronary", label: "관상동맥질환" },
      { slug: "diabetes", label: "당뇨병" },
    ],
    group: "혈관",
    papers: [
      {
        pmid: "22085343",
        source: "AIM-HIGH. N Engl J Med. 2011.",
        finding: "3,414명. 니아신을 더해 지질 숫자는 좋아졌지만 사건은 16.4% 대 16.2%, 위험비 1.02였습니다.",
      },
      {
        pmid: "30898607",
        source: "REDUCE-IT. J Am Coll Cardiol. 2019.",
        finding: "정제 EPA 4 g, 8,179명. 총 허혈 사건은 1,000인년당 61 대 89, 비율 0.70. 일반 어유 1 g이 아닙니다.",
      },
      {
        pmid: "33190147",
        source: "STRENGTH. JAMA. 2020.",
        finding: "고용량 오메가3 대 옥수수기름. 사건 12.0% 대 12.2%, 위험비 0.99.",
      },
    ],
  },
  {
    slug: "atherosclerosis",
    title: "동맥경화가 있으면 심장 혈관이 좁아지나요",
    english: "Atherosclerosis",
    summary: "동맥 벽에 지질이 쌓여 통로가 좁아지는 변화입니다. 콜레스테롤 숫자와 같은 말은 아닙니다.",
    about: [
      "오래 쌓이면 심장 혈관, 뇌 혈관, 다리 혈관에서 증상이 나타날 수 있습니다.",
      "지질 숫자가 좋아진 것과, 그 좁아진 곳에서 생기는 사건이 준 것은 다른 결과입니다.",
    ],
    checked: ["어디 혈관인지", "흡연", "혈압, 혈당, 지질을 이미 치료 중인지"],
    limit: [
      "동맥경화가 있는 3,414명에게 니아신을 더해도 사건은 줄지 않았습니다.",
      "혈관 질환이 있는 25,673명에게 니아신 2 g과 라로피프란트를 더해도 주요 혈관 사건은 의미 있게 줄지 않았고, 감염과 출혈은 늘었습니다. 니아신 단독이 아닙니다.",
    ],
    caution: ["가슴 통증, 숨참, 한쪽 마비는 이 글으로 기다릴 증상이 아닙니다."],
    links: [
      { label: "오메가3", to: "/functions/$slug", slug: "omega-3" },
      { label: "비타민 B3", to: "/vitamins/$slug", slug: "niacin" },
      { label: "코엔자임 Q10", to: "/functions/$slug", slug: "coq10" },
    ],
    related: [
      { slug: "dyslipidemia", label: "고지혈증" },
      { slug: "coronary", label: "관상동맥질환" },
      { slug: "pad", label: "말초동맥질환" },
    ],
    group: "혈관",
    papers: [
      {
        pmid: "22085343",
        source: "AIM-HIGH. N Engl J Med. 2011.",
        finding: "동맥경화성 질환 3,414명. 지질은 좋아졌고 사건은 위험비 1.02였습니다.",
      },
      {
        pmid: "25014686",
        source: "HPS2-THRIVE. N Engl J Med. 2014.",
        finding: "25,673명. 서방형 니아신 2 g과 라로피프란트. 주요 혈관 사건은 의미 있게 줄지 않았습니다.",
      },
    ],
  },
  {
    slug: "coronary",
    title: "관상동맥질환이 있으면 가슴이 아프나요",
    english: "Coronary artery disease",
    summary: "심장 근육에 피를 보내는 혈관이 좁아지거나 막히는 병입니다. 협심증이 그 증상인 경우가 있습니다.",
    about: [
      "움직일 때 가슴이 조여 오고 쉬면 가라앉는 통증이 흔히 이야기됩니다. 사람마다 같지 않습니다.",
      "영양소 글은 이 통증의 원인을 가리키지 않습니다.",
    ],
    checked: ["통증이 움직일 때인지, 쉴 때도인지", "니트로글리세린 같은 약을 쓰는지", "스타틴과 항혈소판제를 이미 먹는지"],
    limit: [
      "건강한 25,871명에게 어유 1 g을 중앙 5.3년 줘도 1차 심혈관 사건은 386명 대 419명, 위험비 0.92로 의미 있지 않았습니다.",
      "이미 병이 있고 중성지방이 높은 사람에게 정제 EPA 4 g을 준 연구와, 건강한 사람의 어유 1 g을 같은 결과로 읽지 않습니다.",
    ],
    caution: ["가슴을 쥐어짜는 통증, 식은땀, 팔·턱으로 퍼지는 통증은 글을 읽는 상황이 아닙니다."],
    links: [
      { label: "오메가3", to: "/functions/$slug", slug: "omega-3" },
      { label: "코엔자임 Q10", to: "/functions/$slug", slug: "coq10" },
    ],
    related: [
      { slug: "heart-attack", label: "심근경색" },
      { slug: "atherosclerosis", label: "동맥경화" },
      { slug: "dyslipidemia", label: "고지혈증" },
    ],
    group: "혈관",
    also: ["심장"],
    papers: [
      {
        pmid: "30415637",
        source: "VITAL 오메가3. N Engl J Med. 2019.",
        finding: "25,871명, 어유 1 g. 1차 심혈관 사건 위험비 0.92. 이미 관상동맥질환이 있는 사람의 치료 시험이 아닙니다.",
      },
    ],
  },
  {
    slug: "heart-attack",
    title: "심근경색이 오면 영양제로 예방할 수 있나요",
    english: "Myocardial infarction",
    summary: "심장 근육에 가는 피가 막혀 그 부위가 상하는 일입니다. 지난 뒤의 약과, 예방으로 검색하는 영양제는 다릅니다.",
    about: [
      "막힌 혈관을 빨리 여는 치료가 먼저입니다. 그 다음의 약도 진료에서 정합니다.",
      "한 번 겪은 사람과, 한 번도 없는 사람을 같은 연구로 읽지 않습니다.",
    ],
    checked: ["지금 통증이 있는지", "이미 스텐트나 약을 쓰는지", "중성지방이 높은데 스타틴을 쓰는지"],
    limit: [
      "VITAL에서 전체 심근경색 위험비 0.72는 1차 결과가 아닙니다. 1차 심혈관 사건은 의미 있게 줄지 않았습니다.",
      "정제 EPA 4 g에서 사건이 준 사람들은 이미 위험하고 중성지방이 135–499 mg/dL이며 스타틴을 쓰는 사람이었습니다.",
    ],
    caution: ["지금 가슴 통증이 있으면 이 페이지를 치료 순서로 쓰지 않습니다."],
    links: [
      { label: "오메가3", to: "/functions/$slug", slug: "omega-3" },
      { label: "비타민 상호작용", to: "/articles/$slug", slug: "vitamin-interactions" },
    ],
    related: [
      { slug: "coronary", label: "관상동맥질환" },
      { slug: "stroke", label: "뇌졸중" },
    ],
    group: "혈관",
    also: ["심장"],
    papers: [
      {
        pmid: "30415637",
        source: "VITAL 오메가3. N Engl J Med. 2019.",
        finding: "1차 사건은 위험비 0.92. 심근경색 0.72는 2차 결과라, 그것만으로 어유 1 g을 심근경색 예방이라고 쓰지 않습니다.",
      },
      {
        pmid: "30898607",
        source: "REDUCE-IT. J Am Coll Cardiol. 2019.",
        finding: "정제 EPA 4 g. 일반 어유와 다른 약 용량이고, 대상은 스타틴을 쓰는 고중성지방 환자입니다.",
      },
    ],
  },
  {
    slug: "stroke",
    title: "뇌졸중이 있으면 다시 올 위험이 있나요",
    english: "Stroke",
    summary: "뇌 혈관이 막히거나 터져 뇌 기능이 갑자기 떨어지는 병입니다. 중풍이라고 부르기도 합니다.",
    about: [
      "막히는 쪽과 터지는 쪽은 치료가 다릅니다. 피를 묽게 하는 약이 터지는 쪽에는 해가 될 수 있습니다.",
      "말이 어눌함, 한쪽 팔다리 힘 빠짐, 얼굴 돌아감, 갑작스러운 시야 이상이 알려진 신호입니다.",
    ],
    checked: ["막힌 뇌졸중인지 출혈인지", "와파린이나 항혈소판제를 먹는지", "혈압"],
    limit: [
      "SPRINT는 뇌졸중을 이미 겪은 사람을 빼었습니다. 그 혈압 목표를 뇌졸중 환자에게 그대로 옮기지 않습니다.",
      "비타민 K는 응고에 관여합니다. 와파린을 먹는 사람이 채소를 갑자기 늘리거나 끊는 문제와, 뇌졸중 예방 영양제는 다른 이야기입니다.",
    ],
    caution: ["증상이 생긴 시각을 적고 바로 진료를 봅니다. 영양 글을 먼저 보지 않습니다."],
    links: [
      { label: "비타민 K", to: "/vitamins/$slug", slug: "vitamin-k" },
      { label: "오메가3", to: "/functions/$slug", slug: "omega-3" },
      { label: "비타민 상호작용", to: "/articles/$slug", slug: "vitamin-interactions" },
    ],
    related: [
      { slug: "cerebral-infarct", label: "뇌경색" },
      { slug: "brain-hemorrhage", label: "뇌출혈" },
      { slug: "tia", label: "일과성 뇌허혈" },
      { slug: "hypertension", label: "고혈압" },
    ],
    group: "혈관",
    also: ["뇌"],
    papers: [
      {
        pmid: "26551272",
        source: "SPRINT. N Engl J Med. 2015.",
        finding: "이전 뇌졸중이 있는 사람은 제외됐습니다. 혈압약 목표 연구이지 뇌졸중 영양 연구가 아닙니다.",
      },
    ],
  },
  {
    slug: "pad",
    title: "말초동맥질환이 있으면 걸을 때 다리가 아프나요",
    english: "Peripheral artery disease",
    summary: "다리로 가는 동맥이 좁아져 걸을 때 종아리가 아픈 병이 대표적입니다.",
    about: [
      "같은 거리를 걸으면 아프고, 쉬면 가라앉는 양상으로 이야기됩니다.",
      "심장과 뇌의 동맥경화와 같이 있는 경우가 많습니다. 다리만의 문제로 끝내지 않습니다.",
    ],
    checked: ["걸을 때 아픈 거리", "발의 상처가 안 낫는지", "흡연"],
    limit: [
      "이 사이트에 말초동맥만 모아 걸음 거리가 늘었다고 확인한 영양 시험은 없습니다.",
      "오메가3에서 심혈관 사건이 준 연구와 준 연구를 다리 통증 치료로 옮기지 않습니다.",
    ],
    caution: ["발이 차갑고 색이 변하거나 상처가 벌어지면 순환 진료가 먼저입니다."],
    links: [
      { label: "오메가3", to: "/functions/$slug", slug: "omega-3" },
      { label: "비타민 B3", to: "/vitamins/$slug", slug: "niacin" },
    ],
    related: [
      { slug: "atherosclerosis", label: "동맥경화" },
      { slug: "diabetes", label: "당뇨병" },
      { slug: "coronary", label: "관상동맥질환" },
    ],
    group: "혈관",
    papers: [
      {
        pmid: "33190147",
        source: "STRENGTH. JAMA. 2020.",
        finding: "고용량 오메가3로 주요 심혈관 사건이 줄지 않았습니다. 다리 동맥만 본 연구가 아닙니다.",
      },
    ],
  },
  {
    slug: "venous-thrombosis",
    title: "정맥혈전이 있으면 다리나 폐에 문제가 생기나요",
    english: "Venous thromboembolism",
    summary: "정맥에 피가 엉겨 붙는 병입니다. 다리 깊이 생기면 심부정맥혈전, 폐로 가면 폐색전이라고 부릅니다.",
    about: [
      "동맥이 막히는 심근경색·뇌경색과 장소가 다릅니다. 약도 같습니다라고 말하지 않습니다.",
      "한쪽 다리가 붓고 아프거나, 숨이 갑자기 차면 혈액 영양소 이야기가 아닙니다.",
    ],
    checked: ["와파린, 헤파린, 직접 항응고제를 먹는지", "최근 수술이나 오래 누워 있었는지", "비타민 K 섭취가 갑자기 변했는지"],
    limit: [
      "와파린을 먹는 사람에게 비타민 K 150 μg를 더해도, 치료 범위 시간이 좋아진 연구와 65.1% 대 66%로 차이 없는 연구가 둘 다 있습니다.",
      "비타민 E 1,000 IU는 와파린을 먹지 않는 사람에서 비타민 K가 덜 쓰인 피검사 숫자를 올렸습니다. 혈전을 줄인 연구가 아닙니다.",
    ],
    caution: ["항응고제를 먹는 중에 비타민 K나 E를 새로 시작하거나 끊지 않습니다."],
    links: [
      { label: "비타민 K", to: "/vitamins/$slug", slug: "vitamin-k" },
      { label: "비타민 E", to: "/vitamins/$slug", slug: "vitamin-e" },
      { label: "비타민 상호작용", to: "/articles/$slug", slug: "vitamin-interactions" },
    ],
    related: [
      { slug: "stroke", label: "뇌졸중" },
      { slug: "heart-attack", label: "심근경색" },
    ],
    group: "혈관",
    papers: [
      {
        pmid: "17110451",
        source: "와파린과 비타민 K. 2007.",
        finding: "INR이 불안정한 70명. 150 μg가 변동을 줄였습니다. 혈전을 영양제로 예방한 연구가 아닙니다.",
      },
      {
        pmid: "27346552",
        source: "Thromb Haemost. 2016.",
        finding: "같은 150 μg. 치료 범위 시간은 65.1% 대 66%로 차이가 없었습니다.",
      },
    ],
  },
  {
    slug: "metabolic-syndrome",
    title: "대사증후군이 있으면 심장병 위험이 높아지나요",
    english: "Metabolic syndrome",
    summary: "배 둘레, 혈압, 혈당, 중성지방, HDL이 여러 개 겹친 상태입니다. 병 이름 하나가 치료 하나인 것은 아닙니다.",
    about: [
      "병원마다 자르는 숫자가 조금 다를 수 있습니다. 한 항목만 경계여도 이 이름을 쓰지는 않습니다.",
      "겹치면 심장과 뇌 혈관 쪽이 같이 이야기됩니다. 살 뺀 영양제 하나로 다섯 항목이 치료되지는 않습니다.",
    ],
    checked: ["어느 항목이 넘는지", "허리둘레인지 체중인지", "약으로 이미 혈압·혈당·지질을 보는지"],
    limit: [
      "이 다섯을 한 영양제로 동시에 고쳤다고 이 사이트에 실린 시험은 없습니다.",
      "각 항목의 연구는 고혈압, 당뇨, 고지혈증 글에 나누어 두었습니다.",
    ],
    caution: ["체중 관리 제품을 혈압약, 혈당약, 지질약 대신 시작하지 않습니다."],
    links: [
      { label: "오메가3", to: "/functions/$slug", slug: "omega-3" },
      { label: "마그네슘", to: "/minerals/$slug", slug: "magnesium" },
    ],
    related: [
      { slug: "hypertension", label: "고혈압" },
      { slug: "diabetes", label: "당뇨병" },
      { slug: "dyslipidemia", label: "고지혈증" },
    ],
    group: "혈관",
    papers: [
      {
        pmid: "30415637",
        source: "VITAL 오메가3. N Engl J Med. 2019.",
        finding: "대사증후군만 모아 본 연구가 아닙니다. 건강한 성인 어유 1 g은 1차 심혈관 사건을 의미 있게 줄이지 못했습니다.",
      },
    ],
  },
  {
    slug: "cataract",
    title: "백내장이 있으면 시력이 떨어지나요",
    english: "Cataract",
    summary: "눈 속 수정체가 흐려져 시야가 뿌옇게 되는 병입니다. 영양제가 이미 흐려진 수정체를 맑게 되돌리지는 않습니다.",
    about: [
      "나이가 들면서 생기는 경우가 많습니다. 당뇨, 스테로이드를 오래 쓴 경우, 눈을 다친 경우에도 이야기됩니다.",
      "치료로 확인된 방법은 혼탁해진 수정체를 바꾸는 수술입니다.",
    ],
    checked: ["시력이 실제로 떨어졌는지", "당뇨가 있는지", "한쪽만 갑자기 나빠졌는지"],
    limit: [
      "황반변성 연구에 들어온 3,159명에게 루테인 10 mg과 지아잔틴 2 mg을 줘도, 백내장 수술로 가는 위험비는 0.96으로 전체에서는 차이가 없었습니다.",
      "그 조합을 백내장 예방약처럼 모든 사람에게 옮기지 않습니다.",
    ],
    caution: ["한눈에 갑자기 번개나 커튼이 쳐지면 백내장 글이 아니라 망막 쪽을 바로 봅니다."],
    links: [
      { label: "루테인", to: "/functions/$slug", slug: "lutein" },
      { label: "지아잔틴", to: "/functions/$slug", slug: "zeaxanthin" },
    ],
    related: [
      { slug: "amd", label: "황반변성" },
      { slug: "glaucoma", label: "녹내장" },
      { slug: "diabetic-retinopathy", label: "당뇨망막병증" },
    ],
    group: "눈",
    papers: [
      {
        pmid: "23645227",
        source: "AREDS2 백내장. JAMA Ophthalmol. 2013.",
        finding: "수정체가 있는 3,159명. 루테인 10 mg과 지아잔틴 2 mg. 백내장 수술 위험비 0.96(P=0.54). 식사로 이 색소가 가장 적었던 집단만 따로 보면 0.68이었습니다. 전체 결론은 수술이 줄지 않았다는 쪽입니다.",
      },
    ],
  },
  {
    slug: "glaucoma",
    title: "녹내장이 있으면 눈이 아프나요",
    english: "Glaucoma",
    summary: "시신경이 손상되고 시야가 좁아지는 병입니다. 안압이 높은 경우가 많지만, 안압이 정상이어도 생깁니다.",
    about: [
      "한번 죽은 시신경은 영양제로 되돌린다고 확인된 이야기가 아닙니다.",
      "안약을 꾸준히 넣는 것이 연구에서 확인된 방법입니다. 먹는 비타민과 다른 약입니다.",
    ],
    checked: ["안압", "시야 검사", "이미 안약을 쓰는지"],
    limit: [
      "녹내장이 아직 없는 1,636명, 안압이 높은 사람입니다. 안압 안약을 쓴 쪽은 60개월에 녹내장이 4.4%, 지켜본 쪽은 9.5%였습니다. 위험비 0.40. 루테인이나 오메가3 시험이 아닙니다.",
      "이미 시야가 좁아진 사람에게 이 숫자를 그대로 적용하지 않습니다.",
    ],
    caution: ["눈이 아프고 불빛 주위에 무지개가 보이거나 구역이 나면 글을 읽는 상황이 아닙니다."],
    links: [
      { label: "루테인", to: "/functions/$slug", slug: "lutein" },
      { label: "오메가3", to: "/functions/$slug", slug: "omega-3" },
    ],
    related: [
      { slug: "cataract", label: "백내장" },
      { slug: "amd", label: "황반변성" },
    ],
    group: "눈",
    papers: [
      {
        pmid: "12049574",
        source: "OHTS. Arch Ophthalmol. 2002.",
        finding: "안압이 높고 아직 녹내장 손상이 없는 1,636명. 안약으로 안압을 낮추자 60개월 녹내장이 4.4% 대 9.5%, 위험비 0.40이었습니다. 영양제 연구가 아닙니다.",
      },
    ],
  },
  {
    slug: "amd",
    title: "황반변성이 있으면 시력이 떨어지나요",
    english: "Age-related macular degeneration",
    summary: "망막 한가운데가 나빠져 중심 시야가 흐려지거나 휘어 보이는 병입니다. 나이 든 사람에서 이야기됩니다.",
    about: [
      "초기와 진행된 단계는 다릅니다. 드루젠이라는 침착이 있어도 바로 실명하는 병은 아닙니다.",
      "AREDS 조합은 중간 이상인 사람에게 진행을 늦춘 연구입니다. 눈이 건강한 사람의 영양제가 아닙니다.",
    ],
    checked: ["중심이 휘어 보이는지", "흡연", "한쪽 눈만 진행됐는지"],
    limit: [
      "55–80세 3,640명. 비타민 C 500 mg, 비타민 E 400 IU, 베타카로틴 15 mg, 아연 80 mg, 구리 2 mg을 같이 준 쪽은 진행된 황반변성 오즈비 0.72였습니다. 위험이 낮은 눈은 5년 진행이 1.3%라 이 조합의 대상이 아니었습니다.",
      "그 조합에 루테인 10 mg과 지아잔틴 2 mg, 또는 DHA 350 mg과 EPA 650 mg을 더해도 1차 분석에서는 진행이 더 줄지 않았습니다. 위험비 0.90과 0.97.",
      "베타카로틴은 흡연자에서 폐암 이야기가 있어, 나중에 루테인과 지아잔틴으로 바꾼 조합이 이야기됩니다. 일반 종합비타민 한 알과 같은 양이 아닙니다.",
    ],
    caution: ["곧은 선이 휘거나 중심이 가려지면 영양제를 시작하기 전에 안과 검사가 먼저입니다."],
    links: [
      { label: "루테인", to: "/functions/$slug", slug: "lutein" },
      { label: "지아잔틴", to: "/functions/$slug", slug: "zeaxanthin" },
      { label: "비타민 C", to: "/vitamins/$slug", slug: "vitamin-c" },
      { label: "비타민 E", to: "/vitamins/$slug", slug: "vitamin-e" },
      { label: "아연", to: "/minerals/$slug", slug: "zinc" },
      { label: "오메가3", to: "/functions/$slug", slug: "omega-3" },
    ],
    related: [
      { slug: "cataract", label: "백내장" },
      { slug: "diabetic-retinopathy", label: "당뇨망막병증" },
    ],
    group: "눈",
    papers: [
      {
        pmid: "11594942",
        source: "AREDS 8. Arch Ophthalmol. 2001.",
        finding: "3,640명, 평균 6.3년. 항산화제와 아연을 같이 주면 진행된 황반변성 오즈비 0.72. 아연만 0.75, 항산화제만 0.80으로 같이 준 쪽만 기준을 넘었습니다. 흡연은 베타카로틴의 금기입니다.",
      },
      {
        pmid: "23644932",
        source: "AREDS2. JAMA. 2013.",
        finding: "루테인 10 mg과 지아잔틴 2 mg을 더해도 진행 위험비 0.90. DHA 350 mg과 EPA 650 mg은 0.97. 1차 분석에서는 추가 효과가 없었습니다.",
      },
    ],
  },
  {
    slug: "diabetic-retinopathy",
    title: "당뇨망막병증이 있으면 시력이 떨어지나요",
    english: "Diabetic retinopathy",
    summary: "당뇨로 망막 혈관이 상하는 병입니다. 눈 영양제보다 혈당 치료가 연구된 쪽입니다.",
    about: [
      "초기에는 증상이 없을 수 있습니다. 진행되면 출혈, 부종, 시력 저하가 옵니다.",
      "레이저, 안구 안 주사, 혈당 조절은 진료의 내용입니다. 루테인 용량으로 바꾸지 않습니다.",
    ],
    checked: ["당뇨 기간과 당화혈색소", "마지막 안저 검사", "혈압과 지질약"],
    limit: [
      "2형 당뇨에서 혈당을 더 세게 맞춘 쪽은 4년 뒤 망막 진행이 7.3%, 보통으로 맞춘 쪽은 10.4%였습니다. 오즈비 0.67. 영양제 시험이 아닙니다.",
      "페노피브레이트라는 지질약은 6.5% 대 10.2%, 오즈비 0.60이었습니다. 혈압을 더 낮춘 쪽은 10.4% 대 8.8%로 차이가 없었습니다.",
    ],
    caution: ["당뇨가 있는데 눈앞에 먼지나 먹구름이 갑자기 생기면 검사 날짜를 기다리지 않습니다."],
    links: [
      { label: "당뇨병", to: "/conditions/$slug", slug: "diabetes" },
      { label: "루테인", to: "/functions/$slug", slug: "lutein" },
    ],
    related: [
      { slug: "diabetes", label: "당뇨병" },
      { slug: "amd", label: "황반변성" },
      { slug: "cataract", label: "백내장" },
    ],
    group: "눈",
    papers: [
      {
        pmid: "20587587",
        source: "ACCORD Eye. N Engl J Med. 2010.",
        finding: "4년. 강화 혈당은 망막 진행 7.3% 대 10.4%, 오즈비 0.67. 페노피브레이트는 6.5% 대 10.2%, 오즈비 0.60. 강화 혈압은 차이가 없었습니다.",
      },
    ],
  },
  {
    slug: "dry-eye",
    title: "안구건조가 있으면 눈이 아프거나 침침한가요",
    english: "Dry eye disease",
    summary: "눈물이 부족하거나 빨리 말라 눈이 시리고 뻑뻑한 병입니다. 화면과 건조한 공기가 흔한 이유입니다.",
    about: [
      "인공눈물, 눈 깜빡임, 화면 시간, 안검 염증을 먼저 봅니다.",
      "오메가3를 많이 먹여도 증상 점수가 가짜 약보다 더 내려가지 않은 시험이 있습니다.",
    ],
    checked: ["화면을 얼마나 보는지", "안약을 이미 쓰는지", "자가면역이나 약 때문인지"],
    limit: [
      "안구건조 환자에게 오메가3 3,000 mg을 12개월 줬습니다. 증상 점수는 13.9점 대 12.5점 내려갔고, 차이는 1.9점으로 의미 있지 않았습니다.",
      "일반 어유 1 g을 이 3,000 mg과 같은 결과로 읽지 않습니다. 둘 다 치료를 대신하지는 않습니다.",
    ],
    caution: ["눈이 충혈되고 아프며 시력이 떨어지면 건조로만 두지 않습니다."],
    links: [
      { label: "오메가3", to: "/functions/$slug", slug: "omega-3" },
      { label: "비타민 A", to: "/vitamins/$slug", slug: "vitamin-a" },
    ],
    related: [
      { slug: "cataract", label: "백내장" },
      { slug: "amd", label: "황반변성" },
    ],
    group: "눈",
    papers: [
      {
        pmid: "29652551",
        source: "DREAM. N Engl J Med. 2018.",
        finding: "오메가3 3,000 mg 대 가짜 약, 12개월. 증상 점수 변화는 차이 1.9점(P=0.21). 염색 점수, 눈물막, 쉬르머 검사도 차이가 없었습니다.",
      },
    ],
  },
  {
    slug: "retinal-detachment",
    title: "망막박리가 있으면 시력이 갑자기 떨어지나요",
    english: "Retinal detachment",
    summary: "망막이 눈 벽에서 떨어지는 병입니다. 영양으로 붙이는 병이 아닙니다.",
    about: [
      "날파리와 번쩍임이 늘고, 시야 한쪽에 커튼이 쳐지는 증상이 알려져 있습니다.",
      "떨어진 망막은 수술이나 시술로 붙입니다. 시간이 지나면 시야가 남지 않을 수 있습니다.",
    ],
    checked: ["언제부터 커튼처럼 가렸는지", "고도근시인지", "백내장 수술 뒤인지"],
    limit: [
      "이 사이트에 망막을 다시 붙였다고 확인한 비타민 시험은 없습니다.",
      "루테인과 오메가3 연구는 황반변성과 안구건조 쪽입니다. 박리 치료로 옮기지 않습니다.",
    ],
    caution: ["커튼, 번개, 갑작스러운 시야 소실은 글을 더 읽지 않고 바로 안과로 갑니다."],
    links: [
      { label: "루테인", to: "/functions/$slug", slug: "lutein" },
      { label: "백내장 글", to: "/conditions/$slug", slug: "cataract" },
    ],
    related: [
      { slug: "cataract", label: "백내장" },
      { slug: "amd", label: "황반변성" },
      { slug: "diabetic-retinopathy", label: "당뇨망막병증" },
    ],
    group: "눈",
    papers: [],
  },
  {
    slug: "cerebral-infarct",
    title: "뇌경색이 있으면 마비나 언어 장애가 오나요",
    english: "Ischemic stroke",
    summary: "뇌 혈관이 막혀 그 부위의 뇌가 상하는 뇌졸중입니다. 피가 터진 뇌출혈과 약이 다릅니다.",
    about: [
      "피가 안 가서 생깁니다. 막힌 뒤를 영양제로 되돌린 연구는 아래에 없습니다.",
      "가벼운 마비나 말이 잠깐 어눌한 경우와, 큰 혈관이 막힌 경우는 같은 치료가 아닙니다.",
    ],
    checked: ["증상이 시작된 시각", "피가 막힌 것인지 터진 것인지", "이미 아스피린이나 와파린을 먹는지"],
    limit: [
      "가벼운 뇌경색이거나 위험이 높은 일과성 뇌허혈인 4,881명입니다. 클로피도그렐과 아스피린을 같이 쓴 쪽은 90일에 큰 허혈 사건이 5.0%, 아스피린만 쓴 쪽은 6.5%였습니다. 위험비 0.75.",
      "큰 출혈은 0.9% 대 0.4%, 위험비 2.32로 같이 쓴 쪽이 더 많았습니다. 모든 뇌경색에 두 약을 겹치라는 결과가 아닙니다.",
    ],
    caution: ["얼굴이 돌아가고, 팔에 힘이 없고, 말이 새면 글을 읽지 않습니다. 시작한 시각이 중요합니다."],
    links: [
      { label: "뇌졸중", to: "/conditions/$slug", slug: "stroke" },
      { label: "비타민 K", to: "/vitamins/$slug", slug: "vitamin-k" },
    ],
    related: [
      { slug: "stroke", label: "뇌졸중" },
      { slug: "brain-hemorrhage", label: "뇌출혈" },
      { slug: "tia", label: "일과성 뇌허혈" },
    ],
    group: "뇌",
    papers: [
      {
        pmid: "29766750",
        source: "POINT. N Engl J Med. 2018.",
        finding: "가벼운 뇌경색 또는 고위험 일과성 뇌허혈 4,881명. 두 항혈소판제는 허혈 사건 5.0% 대 6.5%, 위험비 0.75. 큰 출혈은 0.9% 대 0.4%. 영양제 연구가 아닙니다.",
      },
    ],
  },
  {
    slug: "brain-hemorrhage",
    title: "뇌출혈이 있으면 갑자기 의식이 떨어지나요",
    english: "Intracerebral hemorrhage",
    summary: "뇌 안에서 혈관이 터져 피가 고이는 병입니다. 피를 묽게 하는 약은 이 상황에서 해가 될 수 있습니다.",
    about: [
      "뇌졸중의 한쪽입니다. 막혀서 생기는 뇌경색과 반대로, 피를 멈추고 뇌 속 피를 다루는 진료가 먼저입니다.",
      "혈압이 높은 경우가 많습니다. 혈압을 얼마나 빨리 낮출지는 약으로 본 연구입니다.",
    ],
    checked: ["피가 멈추는 약을 먹는지", "혈압", "증상이 시작된 시각"],
    limit: [
      "뇌출혈이 생긴 지 6시간 안인 사람입니다. 수축기 혈압을 1시간 안에 140 미만으로 낮춘 쪽은 90일에 사망이나 큰 장애가 52.0%, 180 미만을 목표로 한 쪽은 55.6%였습니다. 오즈비 0.87, P=0.06으로 미리 정한 기준은 넘지 못했습니다.",
      "장애 점수를 줄 세운 추가 분석은 오즈비 0.87, P=0.04였습니다. 사망은 11.9% 대 12.0%로 거의 같았습니다. 영양제로 혈압을 낮춘 연구가 아닙니다.",
    ],
    caution: ["갑자기 심한 두통, 구토, 한쪽 마비가 있으면 혈압 영양제를 찾지 않습니다."],
    links: [
      { label: "고혈압", to: "/conditions/$slug", slug: "hypertension" },
      { label: "뇌졸중", to: "/conditions/$slug", slug: "stroke" },
    ],
    related: [
      { slug: "stroke", label: "뇌졸중" },
      { slug: "cerebral-infarct", label: "뇌경색" },
      { slug: "hypertension", label: "고혈압" },
    ],
    group: "뇌",
    papers: [
      {
        pmid: "23713578",
        source: "INTERACT2. N Engl J Med. 2013.",
        finding: "자발성 뇌출혈 2,839명. 빠른 강하 대 가이드라인 강하. 90일 사망 또는 큰 장애 52.0% 대 55.6%, 오즈비 0.87(P=0.06). 영양제 연구가 아닙니다.",
      },
    ],
  },
  {
    slug: "tia",
    title: "일과성 뇌허혈",
    english: "Transient ischemic attack",
    summary: "뇌 혈류가 잠깐 막혀 증상이 생겼다가 없어지는 일입니다. 지나갔다고 끝이 아닙니다.",
    about: [
      "말이나 팔다리 힘이 잠시 이상했다가 돌아옵니다. 시간이 짧아도 곧 뇌경색이 올 수 있는 경고입니다.",
      "미니 뇌졸중이라고 부르기도 합니다. 영양제로 경고를 넘기는 병이 아닙니다.",
    ],
    checked: ["증상이 얼마나 지속됐는지", "지금은 없어졌는지", "혈압과 기존 혈전약"],
    limit: [
      "POINT는 가벼운 뇌경색과 고위험 일과성 뇌허혈을 같이 넣었습니다. 항혈소판제 두 가지가 90일 허혈 사건을 5.0% 대 6.5%로 줄였고, 출혈은 늘었습니다.",
      "증상이 사라진 뒤의 비타민 연구는 이 숫자가 아닙니다.",
    ],
    caution: ["증상이 사라졌어도 그날 진료를 봅니다. 다음 날을 기다리지 않습니다."],
    links: [
      { label: "뇌경색", to: "/conditions/$slug", slug: "cerebral-infarct" },
      { label: "뇌졸중", to: "/conditions/$slug", slug: "stroke" },
    ],
    related: [
      { slug: "cerebral-infarct", label: "뇌경색" },
      { slug: "stroke", label: "뇌졸중" },
      { slug: "brain-hemorrhage", label: "뇌출혈" },
    ],
    group: "뇌",
    papers: [
      {
        pmid: "29766750",
        source: "POINT. N Engl J Med. 2018.",
        finding: "고위험 일과성 뇌허혈과 가벼운 뇌경색. 클로피도그렐과 아스피린은 허혈 사건을 줄였고, 큰 출혈은 0.9% 대 0.4%로 늘었습니다.",
      },
    ],
  },
  {
    slug: "alzheimer",
    title: "알츠하이머가 있으면 기억이 떨어지나요",
    english: "Alzheimer disease",
    summary: "기억이 점점 나빠지는 치매의 한 종류입니다. 아직 병이 없는 사람의 영양제 결과는 아닙니다.",
    about: [
      "최근 일을 잊고, 길을 잃고, 판단이 달라지는 경과로 이야기됩니다. 나이 들며 깜빡하는 것과 바로 같지는 않습니다.",
      "진단은 진료와 검사입니다. 오메가3나 비타민을 미리 먹는 것으로 확정하거나 배제하지 않습니다.",
    ],
    checked: ["언제부터 일상 기능이 줄었는지", "이미 치매 약을 먹는지", "비타민 E를 고용량으로 겹치는지"],
    limit: [
      "이미 가벼운 또는 중간 알츠하이머이고, 인지 약을 먹는 613명입니다. 비타민 E 2,000 IU는 평균 2.27년 동안 일상 기능 점수가 가짜 약보다 3.15점 덜 떨어졌습니다. 1년 진행이 약 19% 늦어진 것으로 환산했고, 추적 기간으로는 약 6.2개월이었습니다.",
      "메만틴만 쓴 쪽과, 비타민 E와 메만틴을 같이 쓴 쪽은 그 차이가 분명하지 않았습니다. 건강한 사람이 치매를 막은 연구가 아니고, 영양 권장량과도 다른 고용량입니다.",
    ],
    caution: ["비타민 E 2,000 IU는 상한보다 높습니다. 피가 잘 멈추지 않는 약을 먹는 사람에게 임의로 시작하지 않습니다."],
    links: [
      { label: "비타민 E", to: "/vitamins/$slug", slug: "vitamin-e" },
      { label: "오메가3", to: "/functions/$slug", slug: "omega-3" },
    ],
    related: [
      { slug: "parkinson", label: "파킨슨병" },
      { slug: "stroke", label: "뇌졸중" },
    ],
    group: "뇌",
    papers: [
      {
        pmid: "24381967",
        source: "TEAM-AD. JAMA. 2014.",
        finding: "가벼운·중간 알츠하이머 613명. 비타민 E 하루 2,000 IU는 일상 기능 저하가 3.15점 덜했습니다. 예방 시험이 아니고, 메만틴을 더한 쪽은 그 효과가 분명하지 않았습니다.",
      },
    ],
  },
  {
    slug: "parkinson",
    title: "파킨슨병이 있으면 손이 떨리나요",
    english: "Parkinson disease",
    summary: "손이 떨리고 움직임이 느려지는 병입니다. 도파민을 만드는 신경이 줄어듭니다.",
    about: [
      "안정할 때 떨림, 근육이 굳음, 걸음이 잘아지는 증상이 같이 이야기됩니다.",
      "약은 레보도파를 비롯한 진료 약입니다. 비타민 E가 그 약을 늦춘다는 결과는 아닙니다.",
    ],
    checked: ["떨림이 쉬고 있을 때인지", "걸음과 표정이 변했는지", "이미 파킨슨 약을 먹는지"],
    limit: [
      "아직 레보도파가 필요 없던 초기 파킨슨병에서 비타민 E와 데프레닐을 나눠 봤습니다. 비타민 E는 장애가 와서 약이 필요해지는 시점을 늦추지 못했습니다.",
      "알츠하이머에서 쓴 비타민 E 2,000 IU 결과를 파킨슨 예방으로 옮기지 않습니다.",
    ],
    caution: ["갑자기 쓰러지거나 삼킴이 어려우면 영양 용량을 조절할 상황이 아닙니다."],
    links: [
      { label: "비타민 E", to: "/vitamins/$slug", slug: "vitamin-e" },
      { label: "알츠하이머", to: "/conditions/$slug", slug: "alzheimer" },
    ],
    related: [
      { slug: "alzheimer", label: "알츠하이머" },
      { slug: "stroke", label: "뇌졸중" },
    ],
    group: "뇌",
    papers: [
      {
        pmid: "8417384",
        source: "DATATOP. N Engl J Med. 1993.",
        finding: "초기 파킨슨병에서 토코페롤과 데프레닐을 봤습니다. 비타민 E는 장애 진행을 늦추지 못했습니다. 데프레닐 결과와 같은 이야기가 아닙니다.",
      },
    ],
  },
  {
    slug: "migraine",
    title: "편두통이 있으면 한쪽 머리가 아프나요",
    english: "Migraine",
    summary: "한쪽 머리가 아프고, 빛이나 소리에 예민해지거나 속이 메스꺼운 두통입니다. 긴장으로 묵직한 두통과는 다릅니다.",
    about: [
      "몇 시간에서 며칠 갑니다. 아플 때 먹는 약과, 자주 오기 전에 쓰는 예방은 다릅니다.",
      "이 사이트에 편두통 약을 대신했다고 확인한 영양 시험은 올려 두지 않았습니다.",
    ],
    checked: ["한쪽인지, 속이 메스꺼운지", "한 달에 며칠이나 아픈지", "진통제를 얼마나 자주 먹는지"],
    limit: [
      "리보플라빈이나 마그네슘이 편두통 글에 나오더라도, 그 용량은 결핍을 막는 권장량과 다릅니다.",
      "두통이 갑자기 벼락처럼 세거나, 말과 힘이 같이 빠지면 편두통으로 두고 기다리지 않습니다.",
    ],
    caution: ["진통제를 거의 매일 먹으면 두통이 오히려 늘 수 있습니다. 영양제로 그 약을 바꾸지 않습니다."],
    links: [
      { label: "마그네슘", to: "/minerals/$slug", slug: "magnesium" },
      { label: "비타민 B2", to: "/vitamins/$slug", slug: "riboflavin" },
    ],
    related: [
      { slug: "stroke", label: "뇌졸중" },
      { slug: "meningitis", label: "뇌수막염" },
    ],
    group: "뇌",
    papers: [],
  },
  {
    slug: "meningitis",
    title: "뇌수막염이 있으면 열이 나고 목이 뻣뻣한가요",
    english: "Meningitis",
    summary: "뇌와 척수를 감싼 막에 염증이 생기는 병입니다. 영양으로 보는 병이 아닙니다.",
    about: [
      "열, 심한 두통, 목이 앞으로 잘 안 꺾임이 같이 이야기됩니다. 세균성과 바이러스성은 속도가 다릅니다.",
      "세균성은 시간이 짧습니다. 글을 읽고 영양제를 고를 병이 아닙니다.",
    ],
    checked: ["열과 목이 뻣뻣한지", "의식이 흐린지", "피부 반점이 있는지"],
    limit: [
      "이 사이트에 뇌수막염을 비타민으로 치료한 시험은 없습니다.",
      "편두통 영양 이야기는 열이 없고 목이 뻣뻣하지 않은 반복 두통과 다릅니다.",
    ],
    caution: ["열과 심한 두통, 구토, 목이 안 꺾이면 바로 응급실입니다."],
    links: [
      { label: "편두통", to: "/conditions/$slug", slug: "migraine" },
    ],
    related: [
      { slug: "migraine", label: "편두통" },
      { slug: "stroke", label: "뇌졸중" },
    ],
    group: "뇌",
    papers: [],
  },
  {
    slug: "androgenetic-alopecia",
    title: "남성형 탈모",
    english: "Androgenetic alopecia",
    summary: "이마와 정수리 머리가 얇아지는 탈모입니다. 대머리로 부르는 경우가 많습니다. 비오틴 결핍과는 다른 병입니다.",
    about: [
      "남성 호르몬에 민감한 모낭이 점점 작아집니다. 가족력이 있는 경우가 많습니다.",
      "확인된 치료는 바르는 약과 먹는 약입니다. 영양제로 모낭을 되돌린 연구는 아래에 없습니다.",
    ],
    checked: ["이마 선이 올라갔는지 정수리인지", "갑자기 듬성듬성 빠진 것은 아닌지", "철분 부족이나 갑상선기능저하가 같이 있는지"],
    limit: [
      "18–41세 남자 1,553명에게 피나스테리드 1 mg을 줬습니다. 지름 2.5 cm 원의 머리카락은 시작할 때 876개였고, 1년에 가짜 약보다 107개, 2년에 138개 많았습니다.",
      "이 숫자는 비오틴, 아연, 철분의 용량이 아닙니다. 여자에게 같은 알을 권한 연구도 아닙니다.",
    ],
    caution: ["둥근 조각으로 갑자기 빠지면 남성형 탈모가 아니라 원형 탈모 쪽을 봅니다."],
    links: [
      { label: "비오틴", to: "/vitamins/$slug", slug: "biotin" },
      { label: "아연", to: "/minerals/$slug", slug: "zinc" },
      { label: "철분", to: "/minerals/$slug", slug: "iron" },
    ],
    related: [
      { slug: "female-pattern-hair", label: "여성형 탈모" },
      { slug: "alopecia-areata", label: "원형 탈모" },
      { slug: "telogen-effluvium", label: "휴지기 탈모" },
    ],
    group: "머리카락",
    papers: [
      {
        pmid: "9777765",
        source: "Kaufman KD 등. J Am Acad Dermatol. 1998.",
        finding: "남자 1,553명, 피나스테리드 1 mg. 1년 모발 수 차이 107개, 2년 138개. 영양제 시험이 아닙니다.",
      },
    ],
  },
  {
    slug: "female-pattern-hair",
    title: "여성형 탈모",
    english: "Female pattern hair loss",
    summary: "가르마와 정수리가 넓어 보이는 탈모입니다. 남자 대머리 약의 숫자를 그대로 쓰지 않습니다.",
    about: [
      "이마가 M자로 파이는 남자 형태와 다를 수 있습니다. 머리 전체가 빠지는 휴지기 탈모와도 다릅니다.",
      "철분 부족, 갑상선기능저하가 같이 있는지는 진료에서 나눕니다. 비오틴을 먼저 결론으로 두지 않습니다.",
    ],
    checked: ["정수리인지 전체인지", "생리량과 빈혈", "갑상선 증상"],
    limit: [
      "피나스테리드 1 mg으로 모발이 107개 늘었다는 연구는 18–41세 남자입니다.",
      "비오틴 충분섭취량 30 μg는 결핍을 채우는 양입니다. 그 양을 정수리 탈모 치료 용량으로 둔 시험이 이 사이트에는 없습니다.",
    ],
    caution: ["산후나 열병 뒤에 한꺼번에 빠지면 여성형 탈모로 단정하지 않습니다."],
    links: [
      { label: "비오틴", to: "/vitamins/$slug", slug: "biotin" },
      { label: "철분", to: "/minerals/$slug", slug: "iron" },
      { label: "갑상선기능저하", to: "/conditions/$slug", slug: "hypothyroidism" },
    ],
    related: [
      { slug: "androgenetic-alopecia", label: "남성형 탈모" },
      { slug: "telogen-effluvium", label: "휴지기 탈모" },
      { slug: "hypothyroidism", label: "갑상선기능저하" },
    ],
    group: "머리카락",
    papers: [
      {
        pmid: "9777765",
        source: "Kaufman KD 등. J Am Acad Dermatol. 1998.",
        finding: "대상은 남자였습니다. 여자 정수리 탈모에 이 알 수를 옮기지 않습니다.",
      },
    ],
  },
  {
    slug: "alopecia-areata",
    title: "원형 탈모",
    english: "Alopecia areata",
    summary: "머리카락이 동전 모양으로 빠지는 병입니다. 면역이 모낭을 공격하는 쪽으로 설명됩니다.",
    about: [
      "두피만 빠지기도 하고, 심하면 머리 전체나 눈썹까지 갑니다.",
      "남성형 탈모처럼 천천히 얇아지는 병과 다릅니다. 비오틴으로 설명하지 않습니다.",
    ],
    checked: ["빠진 모양이 둥근지", "눈썹과 손톱", "다른 자가면역이 있는지"],
    limit: [
      "심한 원형 탈모, 두피의 절반 이상이 빠진 성인입니다. 바리시티닙 4 mg은 36주에 80% 이상 덮인 사람이 BRAVE-AA1에서 38.8%, 가짜 약은 6.2%였습니다. 2 mg은 22.8%였습니다.",
      "BRAVE-AA2에서는 4 mg 35.9%, 2 mg 19.4%, 가짜 약 3.3%였습니다. 먹는 면역 약이지 비타민이 아닙니다.",
    ],
    caution: ["한 군데만 빠졌다고 이 약 용량을 찾아 시작하지 않습니다. 진단이 먼저입니다."],
    links: [
      { label: "비오틴", to: "/vitamins/$slug", slug: "biotin" },
      { label: "아연", to: "/minerals/$slug", slug: "zinc" },
    ],
    related: [
      { slug: "androgenetic-alopecia", label: "남성형 탈모" },
      { slug: "telogen-effluvium", label: "휴지기 탈모" },
    ],
    group: "머리카락",
    papers: [
      {
        pmid: "35334197",
        source: "BRAVE-AA. N Engl J Med. 2022.",
        finding: "심한 원형 탈모. 36주. 바리시티닙 4 mg은 38.8%와 35.9%, 가짜 약은 6.2%와 3.3%가 두피의 80% 이상을 덮었습니다. 영양제 연구가 아닙니다.",
      },
    ],
  },
  {
    slug: "telogen-effluvium",
    title: "휴지기 탈모",
    english: "Telogen effluvium",
    summary: "쉬던 모발이 한꺼번에 빠지는 탈모입니다. 열, 출산, 큰 병, 부족한 영양 뒤에 오는 경우가 있습니다.",
    about: [
      "감기는 지난 뒤 2–3개월에 빠지기 시작합니다. 모낭이 죽은 것이 아니라 쉬는 쪽으로 넘어간 경우가 많습니다.",
      "원인은 하나가 아닙니다. 철분, 갑상선, 약, 체중 감소를 나눠 봅니다.",
    ],
    checked: ["언제 많이 빠졌는지", "그 2–3개월 전에 열이나 출산이 있었는지", "빈혈과 갑상선"],
    limit: [
      "이 사이트에 비오틴을 줘서 휴지기 탈모가 줄었다고 확인한 시험은 없습니다.",
      "철분이 정말 부족하면 그 부족을 채우는 문제이고, 정상 수치에서 더 먹는 문제와 다릅니다.",
    ],
    caution: ["둥근 판으로 빠지거나 이마 선이 계속 올라가면 휴지기 탈모만으로 두지 않습니다."],
    links: [
      { label: "철분", to: "/minerals/$slug", slug: "iron" },
      { label: "비오틴", to: "/vitamins/$slug", slug: "biotin" },
      { label: "아연", to: "/minerals/$slug", slug: "zinc" },
    ],
    related: [
      { slug: "androgenetic-alopecia", label: "남성형 탈모" },
      { slug: "female-pattern-hair", label: "여성형 탈모" },
      { slug: "hypothyroidism", label: "갑상선기능저하" },
    ],
    group: "머리카락",
    papers: [],
  },
  {
    slug: "hypothyroidism",
    title: "갑상선기능저하가 있으면 체중이 늘거나 피곤한가요",
    english: "Hypothyroidism",
    summary: "갑상선 호르몬이 부족해 대사가 느려지는 병입니다. 목 앞의 갑상선이 일을 덜 합니다.",
    about: [
      "추위, 피로, 체중 증가, 변비가 같이 이야기됩니다. 사람마다 같지 않습니다.",
      "치료는 부족한 호르몬을 약으로 채웁니다. 요오드나 셀레늄이 그 알을 대신하지 않습니다.",
    ],
    checked: ["TSH와 갑상선 호르몬 수치", "이미 호르몬 약을 먹는지", "목이 커졌는지"],
    limit: [
      "요오드는 호르몬의 재료입니다. 이미 기능이 떨어진 사람에게 요오드를 더 먹는 것이 약을 대체했다는 시험은 이 사이트에 없습니다.",
      "하시모토에서 셀레늄이 항체 숫자만 낮춘 연구와, 호르몬 기능을 고친 연구는 다릅니다.",
    ],
    caution: ["호르몬 약을 영양제로 바꾸거나, 용량을 스스로 줄이지 않습니다."],
    links: [
      { label: "요오드", to: "/minerals/$slug", slug: "iodine" },
      { label: "셀레늄", to: "/minerals/$slug", slug: "selenium" },
      { label: "하시모토", to: "/conditions/$slug", slug: "hashimoto" },
    ],
    related: [
      { slug: "hashimoto", label: "하시모토" },
      { slug: "hyperthyroidism", label: "갑상선기능항진" },
      { slug: "thyroid-nodule", label: "갑상선결절" },
    ],
    group: "목",
    papers: [
      {
        pmid: "20883174",
        source: "Toulis KA 등. Thyroid. 2010.",
        finding: "하시모토에서 셀레늄 3개월은 항체는 낮췄습니다. 호르몬 약 필요량은 그대로이거나 보고가 부족했습니다. 기능저하 자체를 영양제로 치료한 결과가 아닙니다.",
      },
    ],
  },
  {
    slug: "hashimoto",
    title: "하시모토가 있으면 갑상선 기능이 떨어지나요",
    english: "Hashimoto thyroiditis",
    summary: "면역이 갑상선을 공격해 염증이 생기고, 나중에는 기능이 떨어지는 병입니다.",
    about: [
      "피가 나오는 항체 검사가 이야기됩니다. 항체가 있다고 모두 당장 호르몬이 부족한 것은 아닙니다.",
      "목이 커지거나 단단해 보일 수 있습니다. 결절과는 다른 이야기입니다.",
    ],
    checked: ["항체와 TSH", "호르몬 약을 이미 먹는지", "목의 크기"],
    limit: [
      "호르몬 약을 먹는 하시모토에서 셀레늄을 3개월 주면 과산화효소 항체가 평균 271만큼 낮았습니다. 컨디션이 나아졌다고 한 비율은 2.79배였습니다.",
      "호르몬 약 용량과 초음파 모습은 달라지지 않았거나 보고가 적었습니다. 항체가 내려갔다고 약을 끊는 근거가 아닙니다.",
    ],
    caution: ["셀레늄을 상한 없이 오래 겹치지 않습니다. 호르몬 약이 우선입니다."],
    links: [
      { label: "셀레늄", to: "/minerals/$slug", slug: "selenium" },
      { label: "요오드", to: "/minerals/$slug", slug: "iodine" },
      { label: "갑상선기능저하", to: "/conditions/$slug", slug: "hypothyroidism" },
    ],
    related: [
      { slug: "hypothyroidism", label: "갑상선기능저하" },
      { slug: "hyperthyroidism", label: "갑상선기능항진" },
      { slug: "thyroid-nodule", label: "갑상선결절" },
    ],
    group: "목",
    papers: [
      {
        pmid: "20883174",
        source: "Toulis KA 등. Thyroid. 2010.",
        finding: "레보티록신을 먹는 하시모토. 셀레늄 3개월에 항체 평균차 −271. 기분이나 컨디션이 좋아졌다고 한 위험비 2.79. 약 용량과 초음파는 확인되지 않았습니다.",
      },
    ],
  },
  {
    slug: "hyperthyroidism",
    title: "갑상선기능항진이 있으면 체중이 줄고 심장이 빠른가요",
    english: "Hyperthyroidism",
    summary: "갑상선 호르몬이 너무 많이 나오는 병입니다. 심장이 빠르고 더위를 타며 체중이 줄 수 있습니다.",
    about: [
      "그레이브스가 흔한 이유입니다. 눈이 튀어나오거나 목이 커 보일 수 있습니다.",
      "치료를 늦추면 심장에 부담이 됩니다. 요오드를 더 먹는 병이 아닙니다.",
    ],
    checked: ["맥박", "TSH가 낮고 호르몬이 높은지", "다시마나 요오드 제품을 먹는지"],
    limit: [
      "요오드는 호르몬의 재료라, 이미 많이 만드는 갑상선에 더하면 나빠질 수 있습니다.",
      "이 사이트에 셀레늄이나 요오드로 기능항진을 약처럼 잠재운 시험은 없습니다.",
    ],
    caution: ["가슴이 뛰고 손이 떨리며 체중이 줄면 영양제부터 찾지 않습니다. 요오드가 든 제품을 새로 시작하지 않습니다."],
    links: [
      { label: "요오드", to: "/minerals/$slug", slug: "iodine" },
      { label: "셀레늄", to: "/minerals/$slug", slug: "selenium" },
    ],
    related: [
      { slug: "hypothyroidism", label: "갑상선기능저하" },
      { slug: "hashimoto", label: "하시모토" },
      { slug: "thyroid-nodule", label: "갑상선결절" },
    ],
    group: "목",
    papers: [],
  },
  {
    slug: "thyroid-nodule",
    title: "갑상선결절이 있으면 암인가요",
    english: "Thyroid nodule",
    summary: "갑상선 안에 혹이 만져지거나 검사에서 보이는 상태입니다. 대부분이 암은 아닙니다.",
    about: [
      "목 앞이 불룩하거나, 삼킬 때 따라 움직입니다. 초음파로 모양을 봅니다.",
      "암이 의심되는 모양만 세포 검사를 합니다. 영양제의 크기 변화가 그 검사를 대신하지 않습니다.",
    ],
    checked: ["삼킬 때 움직이는지", "목소리가 변했는지", "요오드 제품을 많이 먹는지"],
    limit: [
      "이 사이트에 셀레늄이나 요오드로 결절이 사라졌다고 확인한 시험은 없습니다.",
      "요오드를 많이 먹는 것이 결절을 좋게 만든다는 뜻도 아닙니다.",
    ],
    caution: ["목이 빨리 커지거나 숨이 차거나 목소리가 쉬면 글을 더 보지 않습니다."],
    links: [
      { label: "요오드", to: "/minerals/$slug", slug: "iodine" },
      { label: "셀레늄", to: "/minerals/$slug", slug: "selenium" },
    ],
    related: [
      { slug: "hypothyroidism", label: "갑상선기능저하" },
      { slug: "hyperthyroidism", label: "갑상선기능항진" },
      { slug: "hashimoto", label: "하시모토" },
    ],
    group: "목",
    papers: [],
  },
  {
    slug: "carpal-tunnel",
    title: "손목터널증후군이 있으면 손이 저린가요",
    english: "Carpal tunnel syndrome",
    summary: "손목의 좁은 통로에서 신경이 눌려 엄지와 두 번째, 세 번째 손가락이 저린 병입니다.",
    about: [
      "밤에 저려 깨는 경우가 많습니다. 손을 털면 잠깐 나아지기도 합니다.",
      "류마티스 관절염처럼 관절이 붓는 병과 다릅니다. 목에서 신경이 눌리는 경우도 감별합니다.",
    ],
    checked: ["어느 손가락이 저린지", "밤에 깨는지", "목을 젖히면 같은 증상이 있는지"],
    limit: [
      "비타민 B6로 이 눌림이 풀렸다고 확인한 시험은 이 사이트에 없습니다.",
      "부목, 주사, 수술은 진료의 내용입니다. 영양 용량으로 바꾸지 않습니다.",
    ],
    caution: ["저림과 함께 손힘이 빠지고 근육이 꺼지면 글을 더 읽지 않습니다."],
    links: [
      { label: "비타민 B6", to: "/vitamins/$slug", slug: "vitamin-b6" },
      { label: "류마티스 관절염", to: "/conditions/$slug", slug: "rheumatoid" },
    ],
    related: [
      { slug: "trigger-finger", label: "방아쇠수지" },
      { slug: "rheumatoid", label: "류마티스 관절염" },
      { slug: "spinal-stenosis", label: "척추관협착" },
    ],
    group: "손",
    papers: [],
  },
  {
    slug: "trigger-finger",
    title: "방아쇠수지가 있으면 손가락이 잘 안 펴지나요",
    english: "Trigger finger",
    summary: "손가락 힘줄이 걸리는 병입니다. 굽히면 딱 소리와 함께 펴지지 않기도 합니다.",
    about: [
      "아침이나 손을 많이 쓴 뒤에 더합니다. 엄지와 네 번째 손가락에 흔히 이야기됩니다.",
      "손목이 저린 손목터널증후군과는 다른 자리입니다.",
    ],
    checked: ["어느 손가락이 걸리는지", "당뇨가 있는지", "손을 반복해서 쓰는지"],
    limit: [
      "이 사이트에 글루코사민이나 비타민으로 힘줄 걸림이 없어졌다고 확인한 시험은 없습니다.",
      "국소 주사와 힘줄 통로를 여는 처치는 진료입니다.",
    ],
    caution: ["손가락이 완전히 펴지지 않은 채로 남으면 영양제를 기다리지 않습니다."],
    links: [
      { label: "글루코사민", to: "/functions/$slug", slug: "glucosamine" },
    ],
    related: [
      { slug: "carpal-tunnel", label: "손목터널증후군" },
      { slug: "osteoarthritis", label: "골관절염" },
    ],
    group: "손",
    papers: [],
  },
  {
    slug: "gout",
    title: "통풍이 있으면 엄지발가락이 아프나요",
    english: "Gout",
    summary: "요산 결정이 관절에 쌓여 갑자기 빨갛게 붓고 아픈 병입니다. 엄지발가락에 오는 경우가 많습니다.",
    about: [
      "밤에 시작되어 이불만 스쳐도 아플 수 있습니다. 한 관절이 뜨겁고 부으면 통풍을 생각합니다.",
      "아픈 며칠만의 병으로 끝나지 않습니다. 피 속 요산이 높으면 다시 옵니다.",
    ],
    checked: ["어느 관절인지", "요산 수치", "이뇨제나 술을 자주 쓰는지"],
    limit: [
      "비타민 C나 체리로 요산 약을 대신했다고 확인한 시험은 이 사이트에 없습니다.",
      "요산을 낮추는 약은 급성으로 부은 날을 넘긴 뒤의 진료입니다. 영양 용량과 다릅니다.",
    ],
    caution: ["열이 나고 관절이 급히 붓면 통풍으로만 단정하지 않습니다. 세균 감염과 구분해야 합니다."],
    links: [
      { label: "비타민 C", to: "/vitamins/$slug", slug: "vitamin-c" },
    ],
    related: [
      { slug: "osteoarthritis", label: "골관절염" },
      { slug: "diabetic-foot", label: "당뇨발" },
    ],
    group: "발",
    papers: [],
  },
  {
    slug: "plantar-fasciitis",
    title: "족저근막염이 있으면 아침에 발바닥이 아프나요",
    english: "Plantar fasciitis",
    summary: "발바닥 뒤꿈치 안쪽이 아픈 병입니다. 아침에 첫발을 디딜 때 심한 경우가 많습니다.",
    about: [
      "발바닥을 받치는 막이 반복해서 당겨져 생깁니다. 뼈가 부러진 것과는 다릅니다.",
      "스트레칭, 신발, 체중이 먼저 이야기됩니다.",
    ],
    checked: ["아침 첫 걸음인지", "뒤꿈치 안쪽인지", "최근에 많이 걸었는지"],
    limit: [
      "칼슘이나 비타민 D를 먹어 이 통증이 줄었다고 확인한 시험은 이 사이트에 없습니다.",
      "골다공증의 뼈 연구와 발바닥 통증을 같은 결과로 읽지 않습니다.",
    ],
    caution: ["붓고 뜨겁거나 열이 있으면 족저근막염으로 두고 기다리지 않습니다."],
    links: [
      { label: "칼슘", to: "/minerals/$slug", slug: "calcium" },
      { label: "비타민 D", to: "/vitamins/$slug", slug: "vitamin-d" },
    ],
    related: [
      { slug: "bunion", label: "무지외반증" },
      { slug: "osteoporosis", label: "골다공증" },
    ],
    group: "발",
    papers: [],
  },
  {
    slug: "bunion",
    title: "무지외반증이 있으면 엄지발가락이 휘나요",
    english: "Hallux valgus",
    summary: "엄지발가락이 바깥으로 휘고, 뿌리 관절이 튀어나오는 변형입니다. 건막류라고도 부릅니다.",
    about: [
      "좁은 신발이 악화시킬 수 있습니다. 뼈의 방향이 바뀐 상태라 영양으로 각도가 돌아가지 않습니다.",
      "아프지 않으면 바로 수술하지 않는 경우도 있습니다. 통증과 신발이 기준입니다.",
    ],
    checked: ["신발을 신으면 아픈지", "엄지가 둘째 발가락 아래로 들어가는지", "관절염이 같이 있는지"],
    limit: [
      "칼슘을 더 먹어 휜 각도가 줄었다는 시험은 이 사이트에 없습니다.",
      "골관절염 무릎 연구도 이 변형의 치료가 아닙니다.",
    ],
    caution: ["튀어나온 곳이 빨갛게 붓고 열이 나면 변형만의 문제로 두지 않습니다."],
    links: [
      { label: "칼슘", to: "/minerals/$slug", slug: "calcium" },
    ],
    related: [
      { slug: "osteoarthritis", label: "골관절염" },
      { slug: "plantar-fasciitis", label: "족저근막염" },
    ],
    group: "발",
    papers: [],
  },
  {
    slug: "diabetic-foot",
    title: "당뇨발이 있으면 발에 상처가 잘 안 낫나요",
    english: "Diabetic foot",
    summary: "당뇨병으로 감각이 둔해지고 상처가 잘 낫지 않아 발에 문제가 생기는 상태입니다.",
    about: [
      "뜨거운 물이나 작은 상처를 못 느낄 수 있습니다. 감염이 뼈까지 가면 큰 치료가 됩니다.",
      "혈당과 상처 관리가 먼저입니다. 발에 바르는 영양 이야기가 아닙니다.",
    ],
    checked: ["발의 감각", "상처가 며칠째인지", "열과 붉은 줄"],
    limit: [
      "비타민 D나 오메가3의 다른 연구를 당뇨 발 상처가 나은 결과로 옮기지 않습니다.",
      "당뇨병 글의 혈당 연구가 발 상처 치료 용량은 아닙니다.",
    ],
    caution: ["발가죽이 검게 변하거나 고름과 열이 있으면 그날 진료입니다."],
    links: [
      { label: "당뇨병", to: "/conditions/$slug", slug: "diabetes" },
      { label: "비타민 D", to: "/vitamins/$slug", slug: "vitamin-d" },
    ],
    related: [
      { slug: "diabetes", label: "당뇨병" },
      { slug: "gout", label: "통풍" },
      { slug: "plantar-fasciitis", label: "족저근막염" },
    ],
    group: "발",
    papers: [],
  },
  {
    slug: "osteoporosis",
    title: "골다공증이 있으면 허리가 아픈가요",
    english: "Osteoporosis",
    summary: "뼈의 양이 줄어 작은 충격에도 부러지기 쉬운 상태입니다. 허리와 고관절, 손목이 흔한 자리입니다.",
    about: [
      "골밀도 검사로 이야기합니다. 아프기 전에 이미 진행된 경우가 있습니다.",
      "넘어지지 않는 것, 기존 골절, 스테로이드를 오래 쓴 적이 있는지가 같이 봅니다.",
    ],
    checked: ["이미 부러진 적이 있는지", "골밀도", "칼슘과 비타민 D를 얼마나 먹는지"],
    limit: [
      "폐경 여성 36,282명에게 칼슘 1,000 mg과 비타민 D 400 IU를 평균 7년 줬습니다. 고관절 골밀도는 1.06% 높았지만, 고관절 골절 위험비는 0.88로 의미 있게 줄지 않았습니다. 척추 골절은 0.90, 전체 골절은 0.96이었습니다.",
      "콩팥 돌은 위험비 1.17로 늘었습니다. 약을 잘 먹은 사람만 따로 보면 고관절 골절 위험비가 0.71이었지만, 그것은 전체를 배정한 결과가 아닙니다.",
      "비타민 K는 응고와 뼈에 같이 이야기됩니다. 이 골절 숫자와 같은 시험이 아닙니다.",
    ],
    caution: ["허리 통증이 갑자기 생기고 키가 줄면 압박 골절을 영양제로 넘기지 않습니다."],
    links: [
      { label: "칼슘", to: "/minerals/$slug", slug: "calcium" },
      { label: "비타민 D", to: "/vitamins/$slug", slug: "vitamin-d" },
      { label: "비타민 K", to: "/vitamins/$slug", slug: "vitamin-k" },
      { label: "마그네슘", to: "/minerals/$slug", slug: "magnesium" },
    ],
    related: [
      { slug: "lumbar-disc", label: "허리 디스크" },
      { slug: "osteoarthritis", label: "골관절염" },
    ],
    group: "뼈",
    papers: [
      {
        pmid: "16481635",
        source: "WHI. N Engl J Med. 2006.",
        finding: "폐경 여성 36,282명. 칼슘 1,000 mg과 비타민 D 400 IU, 평균 7년. 고관절 골절 위험비 0.88로 의미 있지 않았고, 콩팥 돌은 1.17로 늘었습니다.",
      },
    ],
  },
  {
    slug: "rheumatoid",
    title: "류마티스 관절염",
    english: "Rheumatoid arthritis",
    summary: "면역이 관절을 공격해 손의 작은 관절이 붓고, 아침에 뻣뻣한 병입니다. 나이 들며 닳는 관절염과 다릅니다.",
    about: [
      "양쪽 손목과 손가락이 같이 아픈 경우가 많습니다. 일찍 관절이 상할 수 있습니다.",
      "항류마티스 약이 치료를 늦추지 않게 하는 쪽입니다. 글루코사민이 그 약이 아닙니다.",
    ],
    checked: ["아침 뻣뻣함이 한 시간을 넘는지", "양쪽 손인지", "이미 면역 약을 먹는지"],
    limit: [
      "글루코사민 1,500 mg 연구는 무릎 골관절염입니다. 류마티스에 그 통증 숫자를 옮기지 않습니다.",
      "오메가3의 심혈관 연구도 관절이 덜 망가진 결과가 아닙니다.",
    ],
    caution: ["열이 나고 관절이 갑자기 하나 뜨겁게 붓면 류마티스만으로 두지 않습니다."],
    links: [
      { label: "오메가3", to: "/functions/$slug", slug: "omega-3" },
      { label: "글루코사민", to: "/functions/$slug", slug: "glucosamine" },
    ],
    related: [
      { slug: "osteoarthritis", label: "골관절염" },
      { slug: "carpal-tunnel", label: "손목터널증후군" },
      { slug: "gout", label: "통풍" },
    ],
    group: "뼈",
    also: ["손"],
    papers: [],
  },
  {
    slug: "lumbar-disc",
    title: "허리 디스크",
    english: "Lumbar disc herniation",
    summary: "허리 디스크가 밀려 나와 다리로 가는 신경을 누르는 병입니다. 허리가 아니라 다리로 통증이 내려가기도 합니다.",
    about: [
      "앉아 있으면 더하고, 기침에 다리 통증이 쏘이면 신경이 눌린 쪽을 생각합니다.",
      "대부분의 통증은 수술 없이도 시간이 지나며 줄어드는 경우가 있습니다. 누구나 그렇다는 뜻은 아닙니다.",
    ],
    checked: ["통증이 다리 어디까지인지", "발목이 위로 젖혀지는지", "대소변 느낌이 변했는지"],
    limit: [
      "다리가 아픈 디스크 환자 501명입니다. 수술과 수술 아닌 치료 모두 2년간 많이 좋아졌습니다. 미리 정한 결과의 차이는 작아서 의미 있지 않았습니다.",
      "양쪽에서 치료를 바꾼 사람이 많아, 이 결과만으로 수술이 낫다거나 같다고 결론내지 못했습니다. 칼슘이나 글루코사민 시험이 아닙니다.",
    ],
    caution: ["다리 힘이 빠지거나 대소변이 새면 디스크 글을 읽지 않습니다."],
    links: [
      { label: "칼슘", to: "/minerals/$slug", slug: "calcium" },
      { label: "글루코사민", to: "/functions/$slug", slug: "glucosamine" },
    ],
    related: [
      { slug: "spinal-stenosis", label: "척추관협착" },
      { slug: "osteoporosis", label: "골다공증" },
    ],
    group: "뼈",
    papers: [
      {
        pmid: "17119140",
        source: "SPORT. JAMA. 2006.",
        finding: "허리 디스크 501명. 수술과 비수술 모두 2년간 좋아졌고, 1차 결과 차이는 의미 있지 않았습니다. 치료를 바꾼 사람이 많아 우열을 단정하지 못했습니다.",
      },
    ],
  },
  {
    slug: "spinal-stenosis",
    title: "척추관협착이 있으면 걸을 때 다리가 아프나요",
    english: "Spinal stenosis",
    summary: "척추 안의 통로가 좁아져 걸으면 다리가 아프고, 허리를 굽히면 덜한 병입니다.",
    about: [
      "허리를 펴고 오래 걸으면 종아리가 저리고, 카트를 잡거나 앉으면 나아지는 양상으로 이야기됩니다.",
      "디스크가 갑자기 밀려 나온 허리 디스크와는 나이와 경과가 다릅니다.",
    ],
    checked: ["걸을 수 있는 거리", "허리를 숙이면 덜한지", "발의 감각과 힘"],
    limit: [
      "이 사이트에 비타민 D나 글루코사민으로 좁아진 통로가 넓어졌다고 확인한 시험은 없습니다.",
      "허리 디스크 수술 연구를 협착의 결과로 읽지 않습니다.",
    ],
    caution: ["갑자기 양쪽 다리 힘이 빠지거나 대소변이 안 나오면 바로 진료입니다."],
    links: [
      { label: "비타민 D", to: "/vitamins/$slug", slug: "vitamin-d" },
      { label: "허리 디스크", to: "/conditions/$slug", slug: "lumbar-disc" },
    ],
    related: [
      { slug: "lumbar-disc", label: "허리 디스크" },
      { slug: "osteoporosis", label: "골다공증" },
    ],
    group: "뼈",
    papers: [],
  },
  {
    slug: "osteoarthritis",
    title: "골관절염이 있으면 관절이 아프고 붓나요",
    english: "Osteoarthritis",
    summary: "연골이 닳아 관절이 아프고 뻣뻣한 병입니다. 무릎, 손가락, 고관절에 많습니다. 류마티스 관절염과는 다릅니다.",
    about: [
      "아침에 뻣뻣함이 보통 한 시간을 넘지 않습니다. 많이 쓰면 더 아픕니다.",
      "연골이 영양제로 다시 자랐다고 확인된 이야기는 아닙니다.",
    ],
    checked: ["어느 관절인지", "붓기가 뜨거운지", "류마티스처럼 양쪽 작은 관절이 동시에 아픈지"],
    limit: [
      "무릎이 아픈 1,583명에게 24주 줬습니다. 통증이 20% 이상 준 사람은 가짜 약 60.1%였습니다. 글루코사민 1,500 mg은 3.9%포인트, 콘드로이틴 1,200 mg은 5.3%포인트, 둘을 같이 준 쪽은 6.5%포인트 더 많았지만 의미 있지 않았습니다.",
      "세레콕시브 200 mg은 10.0%포인트 많아 의미 있었습니다. 통증이 중등도 이상이었던 354명만 보면 병용은 79.2% 대 54.3%로 차이가 났습니다. 이것은 전체를 본 1차 결과가 아니라, 나중에 나눠 본 분석입니다.",
      "손가락 관절과 무지외반증에 이 무릎 숫자를 그대로 쓰지 않습니다.",
    ],
    caution: ["한 관절이 갑자기 빨갛고 뜨거우면 골관절염으로 진통제만 먹지 않습니다."],
    links: [
      { label: "글루코사민", to: "/functions/$slug", slug: "glucosamine" },
      { label: "콘드로이틴", to: "/functions/$slug", slug: "chondroitin" },
      { label: "MSM", to: "/functions/$slug", slug: "msm" },
    ],
    related: [
      { slug: "rheumatoid", label: "류마티스 관절염" },
      { slug: "gout", label: "통풍" },
      { slug: "osteoporosis", label: "골다공증" },
    ],
    group: "뼈",
    also: ["손"],
    papers: [
      {
        pmid: "16495392",
        source: "GAIT. N Engl J Med. 2006.",
        finding: "무릎 골관절염 1,583명, 24주. 글루코사민, 콘드로이틴, 병용 모두 전체에서는 가짜 약보다 의미 있게 낫지 않았습니다. 중등도 이상 통증의 병용 차이는 나눠 본 분석입니다.",
      },
    ],
  },
  {
    slug: "breast-cancer",
    title: "유방암이 있으면 영양제로 예방하거나 치료할 수 있나요",
    english: "Breast cancer",
    summary: "유방의 세포가 비정상으로 자라 덩어리를 만드는 병입니다. 영양제가 검사를 대신하지 않습니다.",
    about: [
      "멍울, 유두에서 피가 나옴, 피부 함몰, 한쪽 유방 모양 변화가 알려진 신호입니다. 아프지 않은 멍울도 있습니다.",
      "남자에게도 생깁니다. 드물다고 넘기지 않습니다.",
    ],
    checked: ["언제 만져졌는지", "유두 분비물", "이미 검진이나 조직 검사가 있는지"],
    limit: [
      "남자 50세 이상, 여자 55세 이상 25,871명에게 비타민 D 2,000 IU를 중앙 5.3년 줬습니다. 침습암은 위험비 0.96으로 줄지 않았습니다.",
      "유방암만 따로 본 2차 결과는 위험비 1.02였습니다. 유방암을 막거나 치료한 연구가 아니고, 이미 유방암인 사람이 대상도 아니었습니다.",
    ],
    caution: ["새로 만져지는 멍울은 비타민 D를 먹기 전에 진료입니다. 항암이나 호르몬 약을 영양제로 바꾸지 않습니다."],
    links: [
      { label: "비타민 D", to: "/vitamins/$slug", slug: "vitamin-d" },
      { label: "오메가3", to: "/functions/$slug", slug: "omega-3" },
    ],
    related: [
      { slug: "breast-pain", label: "유방통" },
      { slug: "breast-cyst", label: "유방낭종" },
      { slug: "fibroadenoma", label: "섬유선종" },
    ],
    group: "유방",
    papers: [
      {
        pmid: "30415629",
        source: "VITAL 비타민 D. N Engl J Med. 2019.",
        finding: "25,871명, 비타민 D 2,000 IU, 중앙 5.3년. 침습암 위험비 0.96. 유방암은 2차 결과로 1.02. 예방도 치료도 확인되지 않았습니다.",
      },
    ],
  },
  {
    slug: "breast-pain",
    title: "유방통이 있으면 암이 의심되나요",
    english: "Mastalgia",
    summary: "유방이 아픈 증상입니다. 생리 주기에 따라 양쪽이 아픈 경우와, 한쪽만 아픈 경우는 다릅니다.",
    about: [
      "생리 전에 양쪽이 붓고 아픈 쪽이 흔합니다. 한쪽만, 생리와 상관없이 아프면 따로 봅니다.",
      "가슴 한가운데가 조이고 팔이나 턱으로 퍼지면 유방통이 아니라 관상동맥질환 쪽입니다.",
    ],
    checked: ["생리 전인지", "한쪽인지 양쪽인지", "움직일 때 가슴이 조이는지"],
    limit: [
      "유방통 연구 13개, 1,752명을 모았습니다. 달맞이꽃 종자유는 가짜 약, 바르는 소염제, 다나졸, 비타민 E와 통증 차이가 없었습니다.",
      "비타민 E가 낫다는 뜻이 아닙니다. 서로 비슷했다는 결과입니다.",
    ],
    caution: ["멍울이 같이 만져지거나, 식은땀과 함께 가슴이 조이면 유방 영양 글을 보지 않습니다."],
    links: [
      { label: "비타민 E", to: "/vitamins/$slug", slug: "vitamin-e" },
      { label: "관상동맥질환", to: "/conditions/$slug", slug: "coronary" },
    ],
    related: [
      { slug: "breast-cancer", label: "유방암" },
      { slug: "breast-cyst", label: "유방낭종" },
      { slug: "coronary", label: "관상동맥질환" },
    ],
    group: "유방",
    papers: [
      {
        pmid: "34200727",
        source: "달맞이꽃 종자유 메타분석. Int J Environ Res Public Health. 2021.",
        finding: "13개 시험, 1,752명. 달맞이꽃 종자유는 가짜 약이나 비타민 E보다 유방통을 더 줄이지 못했습니다.",
      },
    ],
  },
  {
    slug: "breast-cyst",
    title: "유방낭종이 있으면 암인가요",
    english: "Breast cyst",
    summary: "유방 안에 액체가 찬 주머니입니다. 대부분 암이 아닙니다. 만져지는 혹을 낭종이라고 스스로 정하지 않습니다.",
    about: [
      "생리 전에 커졌다가 작아지기도 합니다. 초음파로 물이 찬 것인지 봅니다.",
      "딱딱하고 액체가 아니면 섬유선종이나 유방암과 구분합니다.",
    ],
    checked: ["말랑한지 딱딱한지", "생리에 따라 변하는지", "초음파를 봤는지"],
    limit: [
      "이 사이트에 비타민 E나 달맞이꽃 종자유로 낭종이 없어졌다고 확인한 시험은 없습니다.",
      "유방통이 줄었다는 연구와, 물혹이 사라졌다는 연구는 다릅니다.",
    ],
    caution: ["혹이 빨리 커지거나 유두에서 피가 나면 낭종 글을 더 읽지 않습니다."],
    links: [
      { label: "비타민 E", to: "/vitamins/$slug", slug: "vitamin-e" },
      { label: "유방암", to: "/conditions/$slug", slug: "breast-cancer" },
    ],
    related: [
      { slug: "breast-pain", label: "유방통" },
      { slug: "fibroadenoma", label: "섬유선종" },
      { slug: "breast-cancer", label: "유방암" },
    ],
    group: "유방",
    papers: [],
  },
  {
    slug: "fibroadenoma",
    title: "섬유선종이 있으면 암으로 진행하나요",
    english: "Fibroadenoma",
    summary: "젊은 여성에게 많은, 경계가 매끈한 양성 혹입니다. 암이라는 뜻은 아닙니다.",
    about: [
      "손으로 밀면 잘 움직이는 덩어리로 이야기됩니다. 조직이나 초음파 없이 이름만으로 확정하지 않습니다.",
      "커지거나 모양이 바뀌면 다시 봅니다. 그대로 두자는 판단도 진료에서 합니다.",
    ],
    checked: ["나이", "크기 변화", "가족 중 유방암"],
    limit: [
      "이 사이트에 영양제로 섬유선종이 줄어든 시험은 없습니다.",
      "유방암 예방으로 비타민 D를 본 연구와도 대상이 다릅니다.",
    ],
    caution: ["혹이 갑자기 커지거나 피부가 함몰되면 양성으로 두고 기다리지 않습니다."],
    links: [
      { label: "비타민 D", to: "/vitamins/$slug", slug: "vitamin-d" },
      { label: "유방암", to: "/conditions/$slug", slug: "breast-cancer" },
    ],
    related: [
      { slug: "breast-cyst", label: "유방낭종" },
      { slug: "breast-cancer", label: "유방암" },
    ],
    group: "유방",
    papers: [],
  },
  {
    slug: "mastitis",
    title: "유방염이 있으면 열이 나고 아프나요",
    english: "Mastitis",
    summary: "유방이 빨갛게 달아오르고 아픈 염증입니다. 수유 중에 흔하고, 열이 나면 감염을 먼저 봅니다.",
    about: [
      "모유가 잘 비워지지 않아 시작되는 경우가 많습니다. 수유가 아닌 때에도 생깁니다.",
      "고름이 차면 빼는 치료가 필요할 수 있습니다. 영양으로 식히는 병이 아닙니다.",
    ],
    checked: ["열이 있는지", "수유 중인지", "한곳에 말랑한 고름 주머니가 있는지"],
    limit: [
      "이 사이트에 비타민이나 오메가3로 유방염을 치료한 시험은 없습니다.",
      "유방통의 달맞이꽃 연구는 열이 없는 주기적 통증입니다.",
    ],
    caution: ["열과 함께 유방이 딱딱하고 빨개지면 그날 진료입니다. 수유를 임의로 끊는 문제도 진료에서 정합니다."],
    links: [
      { label: "유방통", to: "/conditions/$slug", slug: "breast-pain" },
    ],
    related: [
      { slug: "breast-pain", label: "유방통" },
      { slug: "breast-cancer", label: "유방암" },
    ],
    group: "유방",
    papers: [],
  },
  {
    slug: "gynecomastia",
    title: "여성형유방이 있으면 남자에게도 생기나요",
    english: "Gynecomastia",
    summary: "남성 유방이 커지는 상태입니다. 여유증이라고도 부릅니다. 살이 찐 것과 유선이 커진 것은 다릅니다.",
    about: [
      "사춘기와 나이 든 남성에서 흔히 이야기됩니다. 약, 간 질환, 호르몬이 이유인 경우가 있습니다.",
      "한쪽만 딱딱하게 만져지면 남성의 유방암을 감별합니다. 드물지만 넘기지 않습니다.",
    ],
    checked: ["유선이 만져지는지 살인지", "최근 약이나 보충제", "한쪽만 딱딱한지"],
    limit: [
      "이 사이트에 아연이나 비타민으로 커진 유선이 줄었다고 확인한 시험은 없습니다.",
      "여성의 유방암 예방 연구를 남성 유방에 옮기지 않습니다.",
    ],
    caution: ["유두에서 피가 나거나 딱딱한 혹이 한쪽만 있으면 여유증으로 두지 않습니다."],
    links: [
      { label: "아연", to: "/minerals/$slug", slug: "zinc" },
      { label: "유방암", to: "/conditions/$slug", slug: "breast-cancer" },
    ],
    related: [
      { slug: "breast-cancer", label: "유방암" },
      { slug: "breast-pain", label: "유방통" },
    ],
    group: "유방",
    papers: [],
  },
  {
    slug: "gastric-cancer",
    title: "위암이 있으면 헬리코박터와 관련이 있나요",
    english: "Gastric cancer",
    summary: "위 점막의 세포가 비정상으로 자라는 병입니다. 헬리코박터 감염이 잘 알려진 이유입니다.",
    about: [
      "체중 감소, 검은 변, 음식을 삼킨 뒤의 불편이 이야기됩니다. 초기에는 증상이 없을 수 있습니다.",
      "내시경으로 보고 조직으로 확인합니다. 프로바이오틱스가 그 검사를 대신하지 않습니다.",
    ],
    checked: ["대변이 검은지", "헬리코박터 치료 병력", "가족 중 위암"],
    limit: [
      "동아시아의 건강한 헬리코박터 양성 8,323명을 모은 검토입니다. 제균 치료는 위암 발생 상대위험 0.54, 위암 사망 0.61이었습니다. 한 명을 위암에서 지키려면 약 72명을 치료한 계산입니다.",
      "모든 원인 사망은 줄지 않았습니다. 항생제 연구이지 프로바이오틱스나 비타민 D 연구가 아닙니다. 이미 위암인 사람의 치료 결과도 아닙니다.",
    ],
    caution: ["검은 변, 피를 토함, 급격한 체중 감소는 영양 글을 보지 않습니다."],
    links: [
      { label: "헬리코박터", to: "/conditions/$slug", slug: "pylori" },
      { label: "프로바이오틱스", to: "/functions/$slug", slug: "probiotics" },
      { label: "비타민 D", to: "/vitamins/$slug", slug: "vitamin-d" },
    ],
    related: [
      { slug: "pylori", label: "헬리코박터" },
      { slug: "peptic-ulcer", label: "위궤양" },
      { slug: "colorectal-cancer", label: "대장암" },
    ],
    group: "위장",
    papers: [
      {
        pmid: "32205420",
        source: "Ford AC 등. Gut. 2020.",
        finding: "건강한 감염자 8,323명. 제균은 위암 상대위험 0.54, 위암 사망 0.61. 모든 사망은 줄지 않았습니다. 동아시아 항생제 연구입니다.",
      },
    ],
  },
  {
    slug: "pylori",
    title: "헬리코박터가 있으면 위암에 걸리나요",
    english: "Helicobacter pylori",
    summary: "위에 사는 세균입니다. 위염, 위궤양, 위암과 연결됩니다. 치료는 항생제입니다.",
    about: [
      "감염돼도 증상이 없을 수 있습니다. 검사와 치료는 진료에서 정합니다.",
      "유산균으로 없애는 균이 아닙니다.",
    ],
    checked: ["궤양이나 위암 가족력", "이미 제균 약을 먹었는지", "진통소염제를 오래 먹는지"],
    limit: [
      "동아시아 연구 7개, 건강한 감염자 8,323명에서 제균은 나중 위암을 상대위험 0.54로 낮췄습니다. 위암 사망은 0.61, 모든 사망은 차이가 없었습니다.",
      "위 종양을 이미 뗀 1,841명에서는 이후 위암 상대위험 0.49였습니다. 한 명을 지키려면 약 21명을 치료한 계산입니다. 프로바이오틱스 용량이 아닙니다.",
    ],
    caution: ["제균 약을 먹다 말고 유산균으로 바꾸지 않습니다. 검은 변이면 글을 멈추고 진료입니다."],
    links: [
      { label: "위암", to: "/conditions/$slug", slug: "gastric-cancer" },
      { label: "프로바이오틱스", to: "/functions/$slug", slug: "probiotics" },
    ],
    related: [
      { slug: "gastric-cancer", label: "위암" },
      { slug: "peptic-ulcer", label: "위궤양" },
      { slug: "gerd", label: "역류성 식도염" },
    ],
    group: "위장",
    papers: [
      {
        pmid: "32205420",
        source: "Ford AC 등. Gut. 2020.",
        finding: "제균 치료의 위암 예방 검토. 건강인 상대위험 0.54, 종양을 뗀 사람 0.49. 동아시아 항생제 연구이고 모든 사망은 줄지 않았습니다.",
      },
    ],
  },
  {
    slug: "peptic-ulcer",
    title: "위궤양이 있으면 속이 아프나요",
    english: "Peptic ulcer",
    summary: "위나 십이지장 점막이 깊게 파인 병입니다. 헬리코박터와 진통소염제가 흔한 이유입니다.",
    about: [
      "윗배가 아프고, 쓰리며, 심하면 피가 납니다. 속쓰림만으로 궤양이라고 단정하지 않습니다.",
      "구멍을 내거나 출혈하면 응급입니다. 영양으로 메우는 병이 아닙니다.",
    ],
    checked: ["검은 변이나 피를 토했는지", "소염진통제", "헬리코박터 검사"],
    limit: [
      "위암을 줄인 제균 연구를 궤양 통증 영양제로 읽지 않습니다. 그 치료는 항생제입니다.",
      "이 사이트에 프로바이오틱스로 파인 점막이 아물었다고 확인한 시험은 없습니다.",
    ],
    caution: ["갑자기 배가 판자처럼 딱딱해지거나 어지러우면 글을 읽지 않습니다."],
    links: [
      { label: "헬리코박터", to: "/conditions/$slug", slug: "pylori" },
      { label: "프로바이오틱스", to: "/functions/$slug", slug: "probiotics" },
    ],
    related: [
      { slug: "pylori", label: "헬리코박터" },
      { slug: "gastric-cancer", label: "위암" },
      { slug: "gerd", label: "역류성 식도염" },
    ],
    group: "위장",
    papers: [],
  },
  {
    slug: "colorectal-cancer",
    title: "대장암이 있으면 변에 피가 나오나요",
    english: "Colorectal cancer",
    summary: "대장 점막에서 생기는 암입니다. 직장암과 묶어 부르는 경우가 많고, 검사는 내시경입니다.",
    about: [
      "대변에 피, 굵기 변화, 빈혈, 이유가 없는 체중 감소가 이야기됩니다.",
      "용종을 찾아 떼는 검사가 예방으로 이야기됩니다. 비타민이 그 검사를 대신하지 않습니다.",
    ],
    checked: ["대변에 피가 있는지", "나이와 가족력", "마지막 내시경"],
    limit: [
      "25,871명에게 비타민 D 2,000 IU를 중앙 5.3년 줬습니다. 대장암은 1차 목표가 아니었고, 위험비는 1.09로 줄지 않았습니다.",
      "이미 대장암인 사람의 치료 연구가 아닙니다. 직장만 따로 본 숫자도 아닙니다.",
    ],
    caution: ["대변이 검거나 선홍빛이 반복되면 유산균을 먹기 전에 진료입니다."],
    links: [
      { label: "비타민 D", to: "/vitamins/$slug", slug: "vitamin-d" },
      { label: "프로바이오틱스", to: "/functions/$slug", slug: "probiotics" },
      { label: "직장암", to: "/conditions/$slug", slug: "rectal-cancer" },
    ],
    related: [
      { slug: "rectal-cancer", label: "직장암" },
      { slug: "ulcerative-colitis", label: "궤양성 대장염" },
      { slug: "ibs", label: "과민대장증후군" },
    ],
    group: "위장",
    papers: [
      {
        pmid: "30415629",
        source: "VITAL 비타민 D. N Engl J Med. 2019.",
        finding: "비타민 D 2,000 IU. 대장암은 2차 결과였고 위험비 1.09. 줄었다고 볼 수 없었습니다. 검사 대신도, 치료도 아닙니다.",
      },
    ],
  },
  {
    slug: "rectal-cancer",
    title: "직장암이 있으면 배변 습관이 변하나요",
    english: "Rectal cancer",
    summary: "곧장 항문 앞, 직장의 암입니다. 대장암에 포함해 말하기도 하지만 치료가 다를 수 있습니다.",
    about: [
      "대변에 피, 잔변감, 변이 가늘어짐이 이야기됩니다.",
      "위치에 따라 수술 전에 방사선이나 항암이 이야기됩니다. 결장 쪽 암과 같은 순서가 아닙니다.",
    ],
    checked: ["피의 색", "변 굵기", "내시경에서 위치가 직장인지"],
    limit: [
      "비타민 D 연구의 대장암 위험비 1.09는 결장과 직장을 합친 2차 결과입니다. 직장만의 숫자가 아닙니다.",
      "이 사이트에 프로바이오틱스로 직장암이 줄었다고 확인한 시험은 없습니다.",
    ],
    caution: ["배변 뒤에도 남은 느낌과 피가 있으면 과민대장으로 두고 기다리지 않습니다."],
    links: [
      { label: "대장암", to: "/conditions/$slug", slug: "colorectal-cancer" },
      { label: "비타민 D", to: "/vitamins/$slug", slug: "vitamin-d" },
    ],
    related: [
      { slug: "colorectal-cancer", label: "대장암" },
      { slug: "ibs", label: "과민대장증후군" },
    ],
    group: "위장",
    papers: [
      {
        pmid: "30415629",
        source: "VITAL 비타민 D. N Engl J Med. 2019.",
        finding: "대장암 위험비 1.09는 직장만 따로 본 값이 아닙니다. 비타민 D 2,000 IU가 직장암을 줄였다는 뜻으로 쓰지 않습니다.",
      },
    ],
  },
  {
    slug: "small-intestine",
    title: "소장에 문제가 있으면 영양 흡수가 떨어지나요",
    english: "Small intestine",
    summary: "위와 대장 사이에서 영양을 흡수하는 장기입니다. 여기에 생기는 암은 대장암보다 드뭅니다.",
    about: [
      "이유 없는 빈혈, 체중 감소, 장이 막히는 통증이 있으면 소장도 봅니다.",
      "크론병은 소장에 자주 생깁니다. 그 병의 치료는 면역 약이지 흡수 비타민이 아닙니다.",
    ],
    checked: ["빈혈과 체중", "혈변인지 검은 변인지", "설사가 만성인지"],
    limit: [
      "대장암 비타민 D 숫자와 위암 제균 숫자를 소장에 옮기지 않습니다.",
      "소장이 상하면 철분과 비타민 B12 흡수가 줄어 부족해질 수 있습니다. 그 부족을 채우는 일과, 소장 병을 고치는 일은 다릅니다.",
    ],
    caution: ["배가 불러 오르고 가스가 안 나오거나 변을 못 보면 막힘을 영양제로 두지 않습니다."],
    links: [
      { label: "철분", to: "/minerals/$slug", slug: "iron" },
      { label: "비타민 B12", to: "/vitamins/$slug", slug: "vitamin-b12" },
      { label: "대장암", to: "/conditions/$slug", slug: "colorectal-cancer" },
    ],
    related: [
      { slug: "colorectal-cancer", label: "대장암" },
      { slug: "gastric-cancer", label: "위암" },
      { slug: "ulcerative-colitis", label: "궤양성 대장염" },
    ],
    group: "위장",
    papers: [],
  },
  {
    slug: "ibs",
    title: "과민대장증후군이 있으면 배가 아프고 설사가 나오나요",
    english: "Irritable bowel syndrome",
    summary: "검사에서 궤양이나 암이 없어도 배 통증과 배변 변화가 반복되는 상태입니다.",
    about: [
      "설사형, 변비형, 둘 다가 있습니다. 스트레스와 식사에 따라 변합니다.",
      "피가 나오거나 밤에 깨서 설사를 하거나 체중이 줄면 이 이름으로만 두지 않습니다.",
    ],
    checked: ["피가 있는지", "체중 감소", "증상과 배변의 관계"],
    limit: [
      "이 사이트에 프로바이오틱스 한 제품으로 과민대장이 치료됐다고 확인한 시험은 올려 두지 않았습니다.",
      "대장암과 궤양성 대장염 연구를 이 증상에 옮기지 않습니다.",
    ],
    caution: ["50세 이후 새로 생겼거나 대변에 피가 있으면 과민으로 단정하지 않습니다."],
    links: [
      { label: "프로바이오틱스", to: "/functions/$slug", slug: "probiotics" },
      { label: "대장암", to: "/conditions/$slug", slug: "colorectal-cancer" },
    ],
    related: [
      { slug: "ulcerative-colitis", label: "궤양성 대장염" },
      { slug: "colorectal-cancer", label: "대장암" },
    ],
    group: "위장",
    papers: [],
  },
  {
    slug: "ulcerative-colitis",
    title: "궤양성 대장염",
    english: "Ulcerative colitis",
    summary: "대장 점막에 염증과 궤양이 생기는 병입니다. 혈변과 급박한 설사가 반복됩니다.",
    about: [
      "직장에서 시작해 대장으로 이어질 수 있습니다. 과민대장증후군처럼 피가 없는 통증과는 다릅니다.",
      "오래되면 대장암 위험이 이야기됩니다. 염증을 가라앉히는 약이 진료입니다.",
    ],
    checked: ["혈변의 횟수", "열", "이미 면역 약을 먹는지"],
    limit: [
      "이 사이트에 프로바이오틱스가 이 염증 약을 대신했다고 확인한 시험은 없습니다.",
      "비타민 D가 건강한 사람의 대장암을 줄이지 못한 연구를, 이 병의 치료로 읽지 않습니다.",
    ],
    caution: ["하루에도 혈변이 많고 열이 나면 유산균을 기다리지 않습니다."],
    links: [
      { label: "프로바이오틱스", to: "/functions/$slug", slug: "probiotics" },
      { label: "대장암", to: "/conditions/$slug", slug: "colorectal-cancer" },
    ],
    related: [
      { slug: "ibs", label: "과민대장증후군" },
      { slug: "rectal-cancer", label: "직장암" },
      { slug: "colorectal-cancer", label: "대장암" },
    ],
    group: "위장",
    papers: [],
  },
  {
    slug: "gerd",
    title: "역류성 식도염",
    english: "Gastroesophageal reflux",
    summary: "위산이 식도로 올라와 가슴이 쓰린 병입니다. 위궤양, 그리고 심장 통증과 다릅니다.",
    about: [
      "누우면 더하고, 신물이 올라옵니다. 오래되면 식도 점막을 내시경으로 봅니다.",
      "가슴이 조이고 팔이나 턱으로 퍼지면 역류가 아니라 관상동맥질환 쪽입니다.",
    ],
    checked: ["신물이 올라오는지", "누우면 심해지는지", "진통소염제와 헬리코박터"],
    limit: [
      "이 사이트에 프로바이오틱스나 칼슘으로 위산 역류가 치료된 시험은 없습니다.",
      "위암 제균 연구는 산이 올라오는 증상의 치료가 아닙니다.",
    ],
    caution: ["삼키기 어렵거나 체중이 줄면 속쓰림으로만 두지 않습니다. 식은땀과 함께 조이면 심장입니다."],
    links: [
      { label: "관상동맥질환", to: "/conditions/$slug", slug: "coronary" },
      { label: "위궤양", to: "/conditions/$slug", slug: "peptic-ulcer" },
    ],
    related: [
      { slug: "peptic-ulcer", label: "위궤양" },
      { slug: "pylori", label: "헬리코박터" },
      { slug: "coronary", label: "관상동맥질환" },
    ],
    group: "위장",
    papers: [],
  },
  {
    slug: "cirrhosis",
    title: "간경변이 있으면 피로하거나 배가 부르나요",
    english: "Cirrhosis",
    summary: "간이 오래 상해 딱딱해지고 기능이 떨어지는 병입니다. 간경화라고도 부릅니다.",
    about: [
      "술, B형 간염, C형 간염, 지방간이 오래되면 여기까지 올 수 있습니다.",
      "복수, 노란 눈, 토혈, 의식이 흐려짐이 진행된 신호입니다. 밀크씨슬로 딱딱해진 간을 되돌리지는 않습니다.",
    ],
    checked: ["술", "간염 바이러스", "이미 복수나 황달이 있는지"],
    limit: [
      "비타민 E 800 IU가 간 조직을 좋게 한 연구는 당뇨가 없는 지방간염입니다. 간경변 결과가 아닙니다.",
      "이 사이트에 밀크씨슬로 간경변이 풀렸다고 확인한 시험은 없습니다.",
    ],
    caution: ["피를 토하거나 배가 갑자기 불러 오르면 영양 글을 보지 않습니다."],
    links: [
      { label: "밀크씨슬", to: "/functions/$slug", slug: "milk-thistle" },
      { label: "지방간", to: "/conditions/$slug", slug: "fatty-liver" },
      { label: "비타민 E", to: "/vitamins/$slug", slug: "vitamin-e" },
    ],
    related: [
      { slug: "fatty-liver", label: "지방간" },
      { slug: "liver-cancer", label: "간암" },
      { slug: "hepatitis-b", label: "B형 간염" },
      { slug: "alcoholic-liver", label: "알코올 간질환" },
    ],
    group: "간",
    papers: [
      {
        pmid: "20427778",
        source: "PIVENS. N Engl J Med. 2010.",
        finding: "당뇨가 없는 지방간염 247명. 비타민 E 800 IU는 조직 호전 43% 대 19%. 간경변이나 간암 시험이 아닙니다.",
      },
    ],
  },
  {
    slug: "liver-cancer",
    title: "간암이 있으면 영양제로 예방할 수 있나요",
    english: "Liver cancer",
    summary: "간세포에서 생기는 암이 흔합니다. 간경변과 B형 간염이 있는 사람에게 더 이야기됩니다.",
    about: [
      "초기에는 증상이 없을 수 있습니다. 간경변이 있으면 초음파로 지켜보는 검사가 진료입니다.",
      "오른쪽 윗배 통증, 체중 감소, 황달이 진행된 뒤에 나타나기도 합니다.",
    ],
    checked: ["간경변이나 B형 간염", "C형 간염", "술을 계속 마시는지"],
    limit: [
      "지방간염에 비타민 E를 쓴 연구를 간암 예방이나 치료로 옮기지 않습니다.",
      "이 사이트에 밀크씨슬로 간암이 줄었다고 확인한 시험은 없습니다.",
    ],
    caution: ["간이 이미 나쁜데 배가 불러 오고 체중이 줄면 밀크씨슬부터 찾지 않습니다."],
    links: [
      { label: "간경변", to: "/conditions/$slug", slug: "cirrhosis" },
      { label: "B형 간염", to: "/conditions/$slug", slug: "hepatitis-b" },
      { label: "밀크씨슬", to: "/functions/$slug", slug: "milk-thistle" },
    ],
    related: [
      { slug: "cirrhosis", label: "간경변" },
      { slug: "hepatitis-b", label: "B형 간염" },
      { slug: "hepatitis-c", label: "C형 간염" },
    ],
    group: "간",
    papers: [],
  },
  {
    slug: "fatty-liver",
    title: "지방간이 있으면 배가 아프거나 피로한가요",
    english: "Fatty liver",
    summary: "간세포에 지방이 쌓인 상태입니다. 술과 관계없는 경우가 많고, 그중 염증이 있으면 지방간염이라고 나눕니다.",
    about: [
      "초음파의 지방과, 조직에서 염증과 간세포 손상이 있는 지방간염은 다릅니다.",
      "체중, 혈당, 술이 먼저입니다. 간경변으로 가기도 합니다.",
    ],
    checked: ["술을 마시는지", "당뇨가 있는지", "간 수치가 올랐는지"],
    limit: [
      "당뇨가 없는 지방간염 247명에게 96주 줬습니다. 비타민 E 800 IU는 조직이 좋아진 비율이 43%, 가짜 약은 19%였습니다. P=0.001.",
      "피오글리타존 30 mg은 34%로, 미리 정한 더 엄격한 기준(P<0.025)은 넘지 못했습니다.",
      "당뇨가 있는 사람, 지방만 있고 염증이 없는 사람, 간경변, 간암은 이 결과가 아닙니다. 800 IU는 보통 영양 용량이 아닙니다.",
    ],
    caution: ["비타민 E를 전립선 문제가 있는 사람이 임의로 고용량 시작하지 않습니다. 밀크씨슬을 이 800 IU와 같은 결과로 읽지 않습니다."],
    links: [
      { label: "비타민 E", to: "/vitamins/$slug", slug: "vitamin-e" },
      { label: "밀크씨슬", to: "/functions/$slug", slug: "milk-thistle" },
      { label: "당뇨병", to: "/conditions/$slug", slug: "diabetes" },
    ],
    related: [
      { slug: "cirrhosis", label: "간경변" },
      { slug: "diabetes", label: "당뇨병" },
      { slug: "alcoholic-liver", label: "알코올 간질환" },
    ],
    group: "간",
    papers: [
      {
        pmid: "20427778",
        source: "PIVENS. N Engl J Med. 2010.",
        finding: "당뇨가 없는 지방간염. 비타민 E 800 IU, 96주. 조직 호전 43% 대 19%. 피오글리타존은 1차 기준을 넘지 못했습니다.",
      },
    ],
  },
  {
    slug: "hepatitis-b",
    title: "B형 간염",
    english: "Hepatitis B",
    summary: "B형 간염 바이러스가 간에 염증을 만드는 병입니다. 오래가면 간경변과 간암으로 이어질 수 있습니다.",
    about: [
      "피를 통해, 출생 때, 성접촉으로 옮습니다. 예방접종이 있습니다.",
      "바이러스를 누르는 항바이러스제가 치료입니다. 간 영양제가 그 약이 아닙니다.",
    ],
    checked: ["항원과 바이러스 양", "간 수치", "가족 감염"],
    limit: [
      "지방간염의 비타민 E 연구를 B형 간염 치료로 옮기지 않습니다.",
      "이 사이트에 밀크씨슬이 바이러스를 없앴다고 확인한 시험은 없습니다.",
    ],
    caution: ["항바이러스제를 영양제로 바꾸거나 끊지 않습니다. 황달과 복통이 갑자기 오면 진료입니다."],
    links: [
      { label: "밀크씨슬", to: "/functions/$slug", slug: "milk-thistle" },
      { label: "간경변", to: "/conditions/$slug", slug: "cirrhosis" },
    ],
    related: [
      { slug: "cirrhosis", label: "간경변" },
      { slug: "liver-cancer", label: "간암" },
      { slug: "hepatitis-c", label: "C형 간염" },
    ],
    group: "간",
    papers: [],
  },
  {
    slug: "hepatitis-c",
    title: "C형 간염",
    english: "Hepatitis C",
    summary: "C형 간염 바이러스가 간에 남는 병입니다. 지금은 항바이러스 약으로 치료하는 병입니다.",
    about: [
      "혈액으로 옮습니다. 증상이 없다가 수십 년 뒤 간경변이 되기도 합니다.",
      "약으로 바이러스를 없애는 치료가 있습니다. 밀크씨슬 기간과 다른 치료입니다.",
    ],
    checked: ["항체와 실제 바이러스", "간경변 여부", "술을 같이 마시는지"],
    limit: [
      "이 사이트에 밀크씨슬이나 비타민 E로 C형 간염 바이러스가 사라진 시험은 없습니다.",
      "지방간 조직 연구를 이 바이러스 치료 결과로 읽지 않습니다.",
    ],
    caution: ["민간 간 영양제를 먹으면서 항바이러스 약을 미루지 않습니다."],
    links: [
      { label: "밀크씨슬", to: "/functions/$slug", slug: "milk-thistle" },
      { label: "간경변", to: "/conditions/$slug", slug: "cirrhosis" },
    ],
    related: [
      { slug: "hepatitis-b", label: "B형 간염" },
      { slug: "cirrhosis", label: "간경변" },
      { slug: "liver-cancer", label: "간암" },
    ],
    group: "간",
    papers: [],
  },
  {
    slug: "alcoholic-liver",
    title: "알코올 간질환",
    english: "Alcohol-associated liver disease",
    summary: "술로 간에 지방이 끼고, 염증이 생기고, 간경변까지 가는 병입니다.",
    about: [
      "술을 끊는 것이 확인된 방향입니다. 영양제가 술을 상쇄하지 않습니다.",
      "심한 알코올 간염은 황달과 함께 빨리 나빠질 수 있습니다.",
    ],
    checked: ["하루 술의 양", "황달", "이미 간경변인지"],
    limit: [
      "당뇨가 없는 비알코올 지방간염의 비타민 E 결과를 술로 생긴 간에 옮기지 않습니다.",
      "이 사이트에 밀크씨슬을 먹으면서 술을 계속 마셔도 간이 회복된 시험은 없습니다.",
    ],
    caution: ["눈이 노랗고 혼돈이 오거나 피를 토하면 글을 읽지 않습니다. 술을 끊는 문제는 진료와 함께 봅니다."],
    links: [
      { label: "밀크씨슬", to: "/functions/$slug", slug: "milk-thistle" },
      { label: "지방간", to: "/conditions/$slug", slug: "fatty-liver" },
    ],
    related: [
      { slug: "fatty-liver", label: "지방간" },
      { slug: "cirrhosis", label: "간경변" },
      { slug: "liver-cancer", label: "간암" },
    ],
    group: "간",
    papers: [],
  },
  {
    slug: "heart-disease",
    title: "심장병이 있으면 영양제가 도움이 되나요",
    english: "Heart disease",
    summary: "심장병이라는 말 안에는 혈관이 좁아진 병, 심근경색, 심부전, 판막, 부정맥이 따로 있습니다.",
    about: [
      "가슴이 조이는 것은 관상동맥질환 쪽, 맥박이 고르지 않은 것은 부정맥과 심방세동, 숨이 차고 다리가 붓는 것은 심부전 쪽입니다.",
      "한 영양제가 이 전부를 치료하지 않습니다.",
    ],
    checked: ["통증이 움직일 때인지", "맥박이 불규칙한지", "숨이 차고 다리가 붓는지"],
    limit: [
      "건강한 사람에게 어유 1 g을 준 연구와, 심방세동에서 피를 묽게 하는 약 연구는 다른 병입니다.",
      "코엔자임 Q10을 이 이름 전체에 해당하는 치료로 둔 시험은 이 사이트에 없습니다.",
    ],
    caution: ["지금 가슴이 조이고 식은땀이 나면 어느 심장병인지 글을 고르지 않습니다."],
    links: [
      { label: "관상동맥질환", to: "/conditions/$slug", slug: "coronary" },
      { label: "심근경색", to: "/conditions/$slug", slug: "heart-attack" },
      { label: "심방세동", to: "/conditions/$slug", slug: "atrial-fibrillation" },
      { label: "심부전", to: "/conditions/$slug", slug: "heart-failure" },
    ],
    related: [
      { slug: "coronary", label: "관상동맥질환" },
      { slug: "atrial-fibrillation", label: "심방세동" },
      { slug: "heart-failure", label: "심부전" },
      { slug: "heart-valve", label: "심장판막" },
    ],
    group: "심장",
    papers: [],
  },
  {
    slug: "atrial-fibrillation",
    title: "심방세동이 있으면 심장이 불규칙하게 뛰나요",
    english: "Atrial fibrillation",
    summary: "심방이 가늘게 떨려 맥박이 불규칙해지는 부정맥입니다. 피가 고이면 뇌졸중 위험이 있습니다.",
    about: [
      "두근거림, 숨참, 어지러움이 있을 수 있고, 증상이 없을 수도 있습니다.",
      "맥박을 고르는 약과, 뇌졸중을 줄이려고 피를 묽게 하는 약은 다른 목적입니다.",
    ],
    checked: ["맥박이 불규칙한지", "이미 와파린이나 다른 항응고제를 먹는지", "뇌졸중을 겪은 적이 있는지"],
    limit: [
      "심방세동이고 뇌졸중 위험이 있는 18,113명, 중앙 2년입니다. 와파린은 뇌졸중이나 전신 색전이 1년에 1.69%였습니다. 다비가트란 150 mg을 하루 두 번 먹은 쪽은 1.11%, 상대위험 0.66이었습니다. 큰 출혈은 3.11% 대 3.36%로 차이가 분명하지 않았습니다.",
      "110 mg을 하루 두 번 먹은 쪽은 1.53%로 와파린과 비슷했고, 큰 출혈은 2.71% 대 3.36%로 적었습니다. 영양제 연구가 아닙니다.",
      "와파린을 먹는 사람이 비타민 K를 갑자기 늘리거나 끊으면 약 효과가 흔들립니다. 비타민 K가 심방세동을 치료하지는 않습니다.",
    ],
    caution: ["가슴이 아프고 숨이 심하게 차거나, 말이 어눌하면 부정맥 글을 읽지 않습니다. 항응고제를 영양제로 바꾸지 않습니다."],
    links: [
      { label: "비타민 K", to: "/vitamins/$slug", slug: "vitamin-k" },
      { label: "비타민 상호작용", to: "/articles/$slug", slug: "vitamin-interactions" },
      { label: "뇌졸중", to: "/conditions/$slug", slug: "stroke" },
    ],
    related: [
      { slug: "arrhythmia", label: "부정맥" },
      { slug: "stroke", label: "뇌졸중" },
      { slug: "heart-failure", label: "심부전" },
    ],
    group: "심장",
    papers: [
      {
        pmid: "19717844",
        source: "RE-LY. N Engl J Med. 2009.",
        finding: "심방세동 18,113명. 다비가트란 150 mg은 뇌졸중·색전 1.11% 대 와파린 1.69%, 상대위험 0.66. 110 mg은 출혈이 적고 사건은 비슷했습니다. 항응고제 연구입니다.",
      },
    ],
  },
  {
    slug: "arrhythmia",
    title: "부정맥이 있으면 가슴이 두근거리나요",
    english: "Arrhythmia",
    summary: "맥박이 너무 빠르거나, 느리거나, 고르지 않은 상태입니다. 심방세동만 있는 것이 아닙니다.",
    about: [
      "가끔 한 박자 건너뛰는 것은 흔하고, 위험하지 않은 경우도 있습니다. 심전도로 이름을 정합니다.",
      "심방세동은 뇌졸중과 연결되고, 심실에서 생기는 빠른 맥은 다른 응급입니다.",
    ],
    checked: ["느린지 빠른지 불규칙한지", "어지러워 쓰러지는지", "심장약이나 전해질 문제"],
    limit: [
      "마그네슘이 일부 중환자 맥에 쓰인다는 이야기와, 두근거림에 마그네슘을 먹는 것은 같은 연구가 아닙니다.",
      "심방세동의 항응고제 숫자를 모든 부정맥에 옮기지 않습니다. 느린 맥에는 그 약이 해가 될 수 있습니다.",
    ],
    caution: ["가슴이 아프면서 실신하거나, 맥박이 매우 빠르고 식은땀이 나면 글을 읽지 않습니다."],
    links: [
      { label: "마그네슘", to: "/minerals/$slug", slug: "magnesium" },
      { label: "심방세동", to: "/conditions/$slug", slug: "atrial-fibrillation" },
    ],
    related: [
      { slug: "atrial-fibrillation", label: "심방세동" },
      { slug: "heart-disease", label: "심장병" },
      { slug: "coronary", label: "관상동맥질환" },
    ],
    group: "심장",
    papers: [],
  },
  {
    slug: "heart-failure",
    title: "심부전이 있으면 숨이 차고 다리가 붓나요",
    english: "Heart failure",
    summary: "심장이 몸에 필요한 만큼 피를 보내지 못하는 상태입니다. 숨이 차고 다리와 폐에 물이 찹니다.",
    about: [
      "박출량이 줄어든 경우와 그렇지 않은 경우가 있습니다. 약이 다릅니다.",
      "심근경색 뒤에 오기도 하고, 혈압이 오래 높아서 오기도 합니다.",
    ],
    checked: ["누우면 숨이 더 찬지", "다리가 붓는지", "이미 이뇨제나 심장약을 먹는지"],
    limit: [
      "이 사이트에 코엔자임 Q10이 심부전 약을 대신했다고 확인한 시험은 없습니다.",
      "심방세동에서 뇌졸중을 줄인 항응고제 연구를, 숨참을 줄인 결과로 읽지 않습니다.",
    ],
    caution: ["밤에 숨이 차서 앉아야 하거나 거품 가래가 나오면 영양 용량을 조절할 상황이 아닙니다. 심장약을 끊지 않습니다."],
    links: [
      { label: "코엔자임 Q10", to: "/functions/$slug", slug: "coq10" },
      { label: "심근경색", to: "/conditions/$slug", slug: "heart-attack" },
      { label: "고혈압", to: "/conditions/$slug", slug: "hypertension" },
    ],
    related: [
      { slug: "heart-attack", label: "심근경색" },
      { slug: "atrial-fibrillation", label: "심방세동" },
      { slug: "hypertension", label: "고혈압" },
    ],
    group: "심장",
    papers: [],
  },
  {
    slug: "heart-valve",
    title: "심장판막에 문제가 있으면 숨이 차나요",
    english: "Valvular heart disease",
    summary: "심장 문이 좁아지거나 잘 닫히지 않는 병입니다. 승모판과 대동맥판이 자주 이야기됩니다.",
    about: [
      "숨참, 가슴 불편, 심잡음으로 발견되기도 합니다. 초음파로 좁은 정도와 새는 정도를 봅니다.",
      "기계 판막을 넣은 사람은 와파린을 오래 먹습니다. 비타민 K를 임의로 더하거나 끊는 문제가 생깁니다.",
    ],
    checked: ["어느 판막인지", "기계 판막인지", "와파린을 먹는지"],
    limit: [
      "심방세동의 다비가트란 연구를 기계 판막에 옮기지 않습니다. 그 시험은 판막이 없는 심방세동이 대상이었습니다.",
      "이 사이트에 코엔자임 Q10이나 오메가3로 좁아진 판막이 넓어진 시험은 없습니다.",
    ],
    caution: ["기계 판막을 가진 사람이 비타민 K나 녹즙을 갑자기 많이 먹으면 항응고가 흔들립니다. 숨이 갑자기 차면 진료입니다."],
    links: [
      { label: "비타민 K", to: "/vitamins/$slug", slug: "vitamin-k" },
      { label: "심방세동", to: "/conditions/$slug", slug: "atrial-fibrillation" },
    ],
    related: [
      { slug: "atrial-fibrillation", label: "심방세동" },
      { slug: "heart-failure", label: "심부전" },
      { slug: "heart-disease", label: "심장병" },
    ],
    group: "심장",
    papers: [],
  },
  {
    slug: "lung-cancer",
    title: "폐암이 있으면 기침이나 피가 나오나요",
    english: "Lung cancer",
    summary: "폐에서 생기는 암입니다. 담배가 가장 잘 알려진 이유이고, 피운 적이 없는 사람에게도 생깁니다.",
    about: [
      "기침이 오래가고, 피가 섞인 가래, 숨참, 체중 감소가 이야기됩니다. 초기에는 증상이 없을 수 있습니다.",
      "흉부 사진과 조직 검사가 진료입니다. 비타민이 그 검사를 대신하지 않습니다.",
    ],
    checked: ["담배를 피우거나 피운 적이 있는지", "가래에 피가 있는지", "기침이 몇 주째인지"],
    limit: [
      "핀란드 남성 흡연자 29,133명, 50–69세에게 5–8년 줬습니다. 베타카로틴 20 mg을 받은 쪽은 폐암이 18% 더 많았습니다. 신뢰구간은 3–36%입니다. 새 폐암은 876건이었습니다.",
      "비타민 E 50 mg은 폐암을 줄이지 못했습니다. 받지 않은 쪽과 비교해 발생 변화는 −2%였고, 구간은 −14에서 12%입니다.",
      "음식 속 베타카로틴과, 흡연자에게 준 이 고용량은 다릅니다. 폐암 치료 연구도 아닙니다.",
    ],
    caution: ["피가 섞인 가래나 이유 없는 체중 감소는 비타민 A를 고르기 전에 진료입니다. 흡연자가 베타카로틴 고용량을 새로 시작하지 않습니다."],
    links: [
      { label: "비타민 A", to: "/vitamins/$slug", slug: "vitamin-a" },
      { label: "비타민 E", to: "/vitamins/$slug", slug: "vitamin-e" },
    ],
    related: [
      { slug: "copd", label: "만성폐쇄성폐질환" },
      { slug: "pneumonia", label: "폐렴" },
      { slug: "tuberculosis", label: "폐결핵" },
    ],
    group: "폐",
    papers: [
      {
        pmid: "8127329",
        source: "ATBC. N Engl J Med. 1994.",
        finding: "남성 흡연자 29,133명. 베타카로틴 20 mg은 폐암 발생이 18% 늘었습니다. 비타민 E 50 mg은 줄이지 못했습니다.",
      },
    ],
  },
  {
    slug: "tuberculosis",
    title: "폐결핵이 있으면 기침과 열이 오래 가나요",
    english: "Pulmonary tuberculosis",
    summary: "결핵균이 폐에 염증을 만드는 감염병입니다. 치료는 여러 항생제를 정해진 기간 먹는 것입니다.",
    about: [
      "2주 넘게 기침, 가래, 미열, 식은땀, 체중 감소가 같이 이야기됩니다.",
      "공기를 통해 옮습니다. 약을 중간에 끊으면 내성이 생깁니다.",
    ],
    checked: ["기침 기간", "가래 검사와 흉부 사진", "같이 사는 사람"],
    limit: [
      "흡연자에게 베타카로틴을 준 폐암 연구를 결핵 치료로 옮기지 않습니다.",
      "이 사이트에 비타민 D나 비타민 A로 결핵균이 사라진 시험은 없습니다.",
    ],
    caution: ["결핵 약을 영양제로 바꾸거나 며칠 쉬지 않습니다. 피가 섞인 가래는 진료입니다."],
    links: [
      { label: "비타민 D", to: "/vitamins/$slug", slug: "vitamin-d" },
      { label: "폐암", to: "/conditions/$slug", slug: "lung-cancer" },
    ],
    related: [
      { slug: "pneumonia", label: "폐렴" },
      { slug: "lung-cancer", label: "폐암" },
    ],
    group: "폐",
    papers: [],
  },
  {
    slug: "pneumonia",
    title: "폐렴이 있으면 열과 기침이 생기나요",
    english: "Pneumonia",
    summary: "세균이나 바이러스 등으로 폐에 염증이 생겨 열이 나고 기침과 가래가 나오는 병입니다.",
    about: [
      "감기와 달리 열이 높고 숨이 차며 가래가 진해질 수 있습니다.",
      "원인에 따라 항생제나 항바이러스제가 치료입니다. 영양으로 식히는 병이 아닙니다.",
    ],
    checked: ["열", "숨참", "나이가 많거나 면역이 떨어져 있는지"],
    limit: [
      "이 사이트에 비타민 C나 비타민 D로 폐렴이 치료된 시험은 올려 두지 않았습니다.",
      "폐암의 베타카로틴 연구는 감염 치료가 아닙니다.",
    ],
    caution: ["숨이 차서 말이 끊기거나 입술이 파래지면 글을 읽지 않습니다."],
    links: [
      { label: "비타민 C", to: "/vitamins/$slug", slug: "vitamin-c" },
      { label: "비타민 D", to: "/vitamins/$slug", slug: "vitamin-d" },
    ],
    related: [
      { slug: "tuberculosis", label: "폐결핵" },
      { slug: "copd", label: "만성폐쇄성폐질환" },
      { slug: "asthma", label: "천식" },
    ],
    group: "폐",
    papers: [],
  },
  {
    slug: "copd",
    title: "만성폐쇄성폐질환이 있으면 숨이 차나요",
    english: "COPD",
    summary: "기도가 좁아져 숨이 자꾸 차는 병입니다. 담배와 관련이 많고, 폐기종과 만성 기관지염이 여기 들어갑니다.",
    about: [
      "기침과 가래가 오래가고, 계단에서 숨이 찹니다. 폐 기능 검사로 좁아진 정도를 봅니다.",
      "들이마시는 약이 치료입니다. 담배를 끊는 것이 진행을 늦추는 쪽으로 확인된 일입니다.",
    ],
    checked: ["현재 흡연", "숨찬 정도", "이미 흡입제를 쓰는지"],
    limit: [
      "베타카로틴 20 mg은 흡연자 폐암을 18% 늘렸습니다. 숨찬 폐를 좋게 한 결과가 아닙니다.",
      "이 사이트에 비타민으로 좁아진 기도가 넓어진 시험은 없습니다.",
    ],
    caution: ["입술이 파래지거나 말이 끊길 만큼 숨이 차면 영양 글을 보지 않습니다. 흡입제를 끊지 않습니다."],
    links: [
      { label: "비타민 A", to: "/vitamins/$slug", slug: "vitamin-a" },
      { label: "폐암", to: "/conditions/$slug", slug: "lung-cancer" },
    ],
    related: [
      { slug: "lung-cancer", label: "폐암" },
      { slug: "asthma", label: "천식" },
      { slug: "pneumonia", label: "폐렴" },
    ],
    group: "폐",
    papers: [
      {
        pmid: "8127329",
        source: "ATBC. N Engl J Med. 1994.",
        finding: "흡연자 베타카로틴 20 mg은 폐암이 늘었습니다. 폐기종이나 기도가 넓어진 연구는 아닙니다.",
      },
    ],
  },
  {
    slug: "asthma",
    title: "천식이 있으면 숨이 차고 쌕쌕거리나요",
    english: "Asthma",
    summary: "기도가 예민해 쌕쌕거리고 숨이 차는 병입니다. 알레르기와 찬 공기, 운동에 나빠지기도 합니다.",
    about: [
      "증상은 좋아졌다 나빠졌다 합니다. 만성폐쇄성폐질환처럼 담배로 점점 고정되는 좁아짐과는 다릅니다.",
      "들이마시는 염증 약과 기관지를 여는 약이 치료입니다.",
    ],
    checked: ["밤에 깨는지", "알레르기", "흡입제를 쓰는지"],
    limit: [
      "이 사이트에 비타민 D나 마그네슘으로 천식 흡입제를 끊은 시험은 없습니다.",
      "폐암의 베타카로틴 연구를 천식 예방으로 읽지 않습니다.",
    ],
    caution: ["말이 끊기고 숨이 안 쉬어지면 글을 읽지 않습니다. 증상이 없다고 염증 흡입제를 임의로 끊지 않습니다."],
    links: [
      { label: "비타민 D", to: "/vitamins/$slug", slug: "vitamin-d" },
      { label: "마그네슘", to: "/minerals/$slug", slug: "magnesium" },
    ],
    related: [
      { slug: "copd", label: "만성폐쇄성폐질환" },
      { slug: "pneumonia", label: "폐렴" },
    ],
    group: "폐",
    papers: [],
  },
  {
    slug: "pneumothorax",
    title: "기흉이 있으면 갑자기 가슴이 아프고 숨이 차나요",
    english: "Pneumothorax",
    summary: "폐 밖으로 공기가 새어 폐가 쪼그라드는 병입니다. 갑작스러운 가슴 통증과 숨참으로 옵니다.",
    about: [
      "마르고 키가 큰 젊은 남성, 그리고 폐기종이 있는 사람에게 이야기됩니다.",
      "공기를 빼는 처치가 필요할 수 있습니다. 영양으로 붙이는 병이 아닙니다.",
    ],
    checked: ["갑자기 시작됐는지", "한쪽 가슴인지", "폐기종이나 폐 질환이 있는지"],
    limit: [
      "이 사이트에 비타민으로 새는 공기를 막은 시험은 없습니다.",
      "천식이나 폐렴의 기침과, 갑자기 찌르는 한쪽 통증은 다릅니다.",
    ],
    caution: ["갑자기 숨이 차고 가슴이 찌르면 글을 더 보지 않습니다."],
    links: [
      { label: "만성폐쇄성폐질환", to: "/conditions/$slug", slug: "copd" },
    ],
    related: [
      { slug: "copd", label: "만성폐쇄성폐질환" },
      { slug: "asthma", label: "천식" },
      { slug: "pneumonia", label: "폐렴" },
    ],
    group: "폐",
    papers: [],
  },
];

export function conditionBySlug(slug: string) {
  return conditions.find((item) => item.slug === slug);
}
