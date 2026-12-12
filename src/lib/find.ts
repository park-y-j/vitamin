const aliases: Record<string, string> = {
  "vitamin-a": "레티놀 베타카로틴 카로틴 비타민a 비타민에이 retinol",
  "vitamin-c": "아스코르브산 비타민c 비타민씨 ascorbic",
  "vitamin-d": "비타민d 비타민디 비타민d2 비타민d3 콜레칼시페롤 에르고칼시페롤 cholecalciferol ergocalciferol",
  "vitamin-e": "토코페롤 토코트리에놀 비타민e 비타민이 tocopherol",
  "vitamin-k": "비타민k 비타민케이 비타민k1 비타민k2 필로퀴논 메나퀴논 mk7 mk4 phylloquinone menaquinone",
  thiamin: "비타민b1 티아민 티아민염산염 벤포티아민 thiamine",
  riboflavin: "비타민b2 리보플라빈 riboflavin",
  niacin: "비타민b3 니아신 나이아신 니코틴산 니코틴아미드 니코틴아마이드 나이아신 niacin nicotinic nicotinamide",
  "pantothenic-acid": "비타민b5 판토텐산 판테틴 pantothenic",
  "vitamin-b6": "비타민b6 피리독신 피리독살 p5p",
  biotin: "비타민b7 비타민h 비오틴 biotin",
  folate: "비타민b9 엽산 폴산 폴릭 메틸엽산 folic folate",
  "vitamin-b12": "비타민b12 코발라민 시아노코발라민 메틸코발라민 cobalamin",
  iron: "철분 헤모철",
  calcium: "칼슘 탄산칼슘 구연산칼슘",
  magnesium: "마그네슘 글리시네이트 구연산마그네슘 산화마그네슘",
  zinc: "아연 피콜리네이트",
  coq10: "코큐텐 코엔자임q10 유비퀴논 유비퀴놀 coq10",
  "omega-3": "오메가3 피쉬오일 어유 피시오일 epa dha",
  "milk-thistle": "밀크씨슬 밀크시슬 실리마린",
  hypertension: "고혈압 혈압",
  diabetes: "당뇨 당뇨병 혈당",
  dyslipidemia: "고지혈증 이상지질혈증 콜레스테롤 중성지방",
  atherosclerosis: "동맥경화 동맥경색",
  coronary: "관상동맥 협심증",
  "heart-attack": "심근경색 심장마비",
  stroke: "뇌졸중 중풍 뇌경색 뇌출혈",
  pad: "말초동맥 다리동맥 파행",
  "venous-thrombosis": "정맥혈전 심부정맥 폐색전 혈전",
  "metabolic-syndrome": "대사증후군",
  cataract: "백내장 수정체",
  glaucoma: "녹내장 안압",
  amd: "황반변성 황반 실명 드루젠",
  "diabetic-retinopathy": "당뇨망막 당뇨망막병증 망막병증",
  "dry-eye": "안구건조 안구건조증 눈건조",
  "retinal-detachment": "망막박리 망막이탈",
  "cerebral-infarct": "뇌경색 뇌졸중 중풍 허혈",
  "brain-hemorrhage": "뇌출혈 뇌내출혈 출혈성 뇌졸중",
  tia: "일과성 뇌허혈 일과성허혈 미니뇌졸중 tia",
  alzheimer: "알츠하이머 치매 인지",
  parkinson: "파킨슨 파킨슨병",
  migraine: "편두통 두통",
  meningitis: "뇌수막염 수막염",
  "androgenetic-alopecia": "탈모 대머리 남성형 안드로겐 남성형탈모",
  "female-pattern-hair": "탈모 여성형 정수리",
  "alopecia-areata": "원형탈모 원형 탈모",
  "telogen-effluvium": "휴지기 탈모 산후탈모",
  hypothyroidism: "갑상선 기능저하 갑상선기능저하 저하증",
  hashimoto: "하시모토 갑상선염 갑상선",
  hyperthyroidism: "갑상선 기능항진 항진증 그레이브스",
  "thyroid-nodule": "갑상선결절 갑상선 혹",
  "carpal-tunnel": "손목터널 손저림 수근관",
  "trigger-finger": "방아쇠수지 방아쇠 손가락",
  rheumatoid: "류마티스 류머티스 관절염",
  gout: "통풍 요산 엄지발가락",
  "plantar-fasciitis": "족저근막염 발바닥 뒤꿈치",
  bunion: "무지외반 무지외반증 건막류",
  "diabetic-foot": "당뇨발 당뇨병 발",
  osteoporosis: "골다공증 골밀도 뼈",
  "lumbar-disc": "허리디스크 디스크 척추 좌골신경",
  "spinal-stenosis": "척추관협착 협착 척추",
  osteoarthritis: "골관절염 퇴행성관절염 관절염 무릎",
  "blood-pressure": "고혈압 혈압",
  "blood-sugar": "당뇨 당뇨병 혈당",
  cholesterol: "고지혈증 콜레스테롤 이상지질혈증",
  triglyceride: "고지혈증 중성지방",
  lutein: "루테인 지아잔틴",
  probiotics: "유산균 프로바이오틱스",
};

export function compact(value: string) {
  return value.toLowerCase().replace(/[^0-9a-z가-힣]+/gi, "");
}

export function aliasFor(slug: string) {
  return aliases[slug] ?? "";
}

export function includesQuery(query: string, parts: Array<string | undefined>) {
  const needle = compact(query);
  if (!needle) return true;
  return parts.some((part) => part && compact(part).includes(needle));
}
