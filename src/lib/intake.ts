import type { Guide, Ingredient, Product } from "@/lib/content";

export type IntakeDraft = {
  product: Product;
  guide?: Guide;
  ingredient?: Ingredient;
};

type Preset = {
  keys: string[];
  category: string;
  image: string;
  ingredientSlug?: string;
  lineName: string;
  lineAmount: string;
  lineNote: string;
  pros: string[];
  cons: string[];
  who: string[];
  fresh?: { guide: Guide; ingredient: Ingredient };
};

const presets: Preset[] = [
  {
    keys: ["비타민 d", "비타민d", "vitamin d", "d3"],
    category: "비타민 D",
    image: "/images/product-d3-dark.jpg",
    ingredientSlug: "vitamin-d3",
    lineName: "비타민 D3 (콜레칼시페롤)",
    lineAmount: "라벨의 IU · μg 확인",
    lineNote: "지용성. 식사와 함께 보는 경우가 많습니다. 5,000 IU는 일상 상한(4,000 IU)을 넘으므로 검사 후 단기인지 구분하세요.",
    pros: ["D3 형태가 흔함", "오일 소프트젤은 흡수 논의에 자주 등장"],
    cons: ["용량이 종합비타민과 겹칠 수 있음", "고용량을 일상 권장처럼 쓰면 안 됨"],
    who: ["햇빛 노출이 적고, 혈중 25(OH)D를 확인한 경우"],
  },
  {
    keys: ["비타민 c", "비타민c", "vitamin c"],
    category: "비타민 C",
    image: "/images/product-d3-white.jpg",
    ingredientSlug: "vitamin-c",
    lineName: "비타민 C (아스코르브산)",
    lineAmount: "라벨 mg 확인",
    lineNote: "수용성. 한 번에 많이 넣기보다 나누는 편이 흡수와 위장에 낫다는 설명이 많습니다.",
    pros: ["식품과 화학적으로 같은 아스코르브산"],
    cons: ["고용량은 속 불편·설사를 만들 수 있음"],
    who: ["식사만으로 섭취가 부족한지 먼저 보는 분"],
  },
  {
    keys: ["b12", "비12", "코발라민"],
    category: "비타민 B12",
    image: "/images/product-d3-white.jpg",
    ingredientSlug: "vitamin-b12",
    lineName: "비타민 B12",
    lineAmount: "라벨 μg 확인",
    lineNote: "시아노코발라민과 메틸코발라민이 흔합니다. 형태 이름만으로 우열을 단정하지 마세요.",
    pros: ["동물성 식품을 거의 안 먹을 때 검토 대상"],
    cons: ["원인 없는 고용량보다 수치 확인이 우선"],
    who: ["채식, 위산 저하, 메트포르민 장기 사용처럼 결핍 위험이 있는 경우"],
  },
  {
    keys: ["마그네슘", "magnesium", "글리시네이트"],
    category: "마그네슘",
    image: "/images/product-mag.jpg",
    ingredientSlug: "magnesium-glycinate",
    lineName: "마그네슘",
    lineAmount: "원소 마그네슘 mg",
    lineNote: "화합물 무게가 아닙니다. 라벨의 elemental magnesium을 보세요.",
    pros: ["글리시네이트는 위장 부담이 적다는 이유로 자주 비교됨"],
    cons: ["신장 기능이 떨어지면 고용량은 위험", "옥사이드와 목적은 다름"],
    who: ["일상 보충을 형태별로 비교하는 분"],
  },
  {
    keys: ["오메가", "omega", "피쉬오일", "fish oil", "epa"],
    category: "오메가-3",
    image: "/images/product-omega.jpg",
    ingredientSlug: "omega-3",
    lineName: "EPA + DHA",
    lineAmount: "합산 mg (어유 총량 아님)",
    lineNote: "어유 1,000 mg과 EPA·DHA 합은 다릅니다.",
    pros: ["중성지방 연구는 EPA·DHA 용량을 기준으로 함"],
    cons: ["항응고제와 고용량은 상담이 필요", "비린 맛"],
    who: ["생선을 거의 먹지 않는 분"],
  },
  {
    keys: ["아연", "zinc"],
    category: "아연",
    image: "/images/product-mag.jpg",
    lineName: "아연",
    lineAmount: "원소 아연 mg",
    lineNote: "성인 하루 필요량은 대략 8–11 mg, 상한은 약 40 mg으로 안내되는 경우가 많습니다. 국가 기준과 라벨을 함께 보세요.",
    pros: ["효소 반응과 면역 세포 기능에 필요한 미량 미네랄"],
    cons: ["구리를 오래 밀어낼 수 있어 고용량 장기 복용은 주의", "빈속에 메슥거릴 수 있음"],
    who: ["섭취가 적거나 결핍을 확인한 경우"],
    fresh: {
      guide: {
        kind: "mineral",
        slug: "zinc",
        title: "아연",
        english: "Zinc",
        summary: "효소 반응과 면역, 상처 회복, 미각에 관여하는 미량 미네랄입니다.",
        role: "미량 미네랄",
        benefits: [
          { title: "효소", body: "수백 가지 효소의 구조와 활성에 필요합니다." },
          { title: "면역", body: "면역 세포 기능에 관여합니다. 결핍일 때 보충의 의미가 큽니다." },
        ],
        dosage: [
          { label: "성인 참고", value: "약 8–11 mg" },
          { label: "상한 참고", value: "약 40 mg" },
          { label: "확인", value: "원소 아연" },
        ],
        foods: ["굴", "고기", "콩류", "씨앗"],
        evidence: [
          "결핍 예방 효과는 분명합니다.",
          "이미 충분한 사람에게 추가 보충의 이득은 목적에 따라 다릅니다.",
        ],
        cautions: ["장기간 고용량은 구리 결핍을 부를 수 있습니다.", "항생제와 시간 간격을 두세요."],
        ingredientSlug: "zinc",
      },
      ingredient: {
        slug: "zinc",
        title: "아연",
        english: "Zinc",
        category: "미네랄",
        summary: "원소 아연 함량으로 비교합니다. 피콜리네이트, 글루코네이트, 시트레이트 등이 흔합니다.",
        mechanism: ["금속효소의 보조 인자로 DNA 합성, 면역, 항산화 효소에 관여합니다."],
        evidence: ["흡수율은 형태와 함께 먹은 피틴산·용량에 따라 달라집니다."],
        doses: [
          { purpose: "일상 섭취", range: "약 8–11 mg", note: "식품 포함" },
          { purpose: "상한", range: "약 40 mg", note: "보충제 장기 고용량 주의" },
        ],
        forms: [
          { name: "피콜리네이트·시트레이트", note: "흡수 논의에서 자주 비교" },
          { name: "글루코네이트", note: "흔한 염 형태" },
          { name: "옥사이드", note: "원소 함량은 높고 흡수는 낮은 편으로 알려짐" },
        ],
        interactions: ["테트라사이클린·퀴놀론 항생제와 동시에 먹지 않는 것이 좋습니다."],
        guideSlug: "zinc",
      },
    },
  },
];

export function buildIntake(raw: string, brandInput = ""): IntakeDraft | null {
  const text = raw.trim();
  const typedBrand = brandInput.trim();
  if (!text && !typedBrand) return null;
  const url = readLink(text);
  const { brandLine, title } = splitTitle(text, url);
  const name = title || (url ? "제목을 입력해 주세요" : "");
  if (!name) return null;
  const haystack = `${name} ${url ?? ""}`.toLowerCase();
  const preset = presets.find((item) => item.keys.some((key) => haystack.includes(key)));
  const slug = `draft-${Date.now().toString(36)}`;
  const affiliateUrl = url ?? `https://kr.iherb.com/search?kw=${encodeURIComponent(name)}`;
  const ingredientSlug = preset?.fresh?.ingredient.slug ?? preset?.ingredientSlug;
  const brand = typedBrand || brandLine || brandFromTitle(name, Boolean(url)) || (url ? "브랜드를 입력해 주세요" : "주제 초안");

  const product: Product = {
    slug,
    brand,
    name,
    sku: url ? "LINK" : "TOPIC",
    image: preset?.image ?? "/images/product-d3-white.jpg",
    category: preset?.category ?? "직접 등록",
    affiliateUrl,
    serving: "라벨의 1회 제공량",
    lines: [
      {
        name: preset?.lineName ?? "주요 성분",
        amount: preset?.lineAmount ?? "함량은 라벨 확인",
        note: preset?.lineNote ?? "자동으로 효능을 단정하지 않습니다. 아이허브 라벨의 성분·함량을 채워 주세요.",
        ingredientSlug,
      },
    ],
    pros: preset?.pros ?? ["링크 또는 주제로 만든 초안입니다."],
    cons: preset?.cons ?? ["가격·재고·전성분은 아이허브 페이지가 기준입니다."],
    who: preset?.who ?? ["해당 성분을 비교하려는 경우"],
    notes: [
      url
        ? "입력한 주소로 연결합니다. 제목은 적은 원문 그대로입니다. 성분 함량은 그 페이지의 최신 라벨을 다시 확인하세요."
        : "제품 링크가 없어 아이허브 검색으로 연결합니다. 특정 상품의 후기나 평점은 아닙니다.",
    ],
    guideSlug: preset?.fresh?.guide.slug ?? guideSlugFor(preset?.ingredientSlug),
  };

  return { product, guide: preset?.fresh?.guide, ingredient: preset?.fresh?.ingredient };
}

function guideSlugFor(ingredientSlug?: string) {
  if (ingredientSlug === "vitamin-d3") return "vitamin-d";
  if (ingredientSlug === "vitamin-c") return "vitamin-c";
  if (ingredientSlug === "vitamin-b12") return "vitamin-b12";
  if (ingredientSlug === "magnesium-glycinate") return "magnesium";
  return undefined;
}

function readLink(text: string): string | null {
  const match = text.match(/https?:\/\/\S+/i);
  if (!match) return null;
  try {
    return new URL(match[0]).toString();
  } catch {
    return null;
  }
}

function splitTitle(text: string, url: string | null) {
  let brandLine = "";
  const kept: string[] = [];
  for (const line of text.split(/\n+/)) {
    let rest = line.trim();
    if (!rest) continue;
    if (url && rest.includes(url)) rest = rest.replace(url, "").trim();
    if (!rest || /^https?:\/\//i.test(rest)) continue;
    const brand = rest.match(/^(?:브랜드|brand)\s*[:：]\s*(.+)$/i);
    if (brand) {
      brandLine = brand[1].trim();
      continue;
    }
    kept.push(rest);
  }
  return { brandLine, title: kept.join(" ").replace(/\s+/g, " ").trim() };
}

function brandFromTitle(title: string, hasLink: boolean) {
  if (!hasLink) return "";
  const [head] = title.split(/[,，]/);
  const brand = head?.trim() ?? "";
  if (!brand || brand.length === title.length || brand.length > 40) return "";
  return brand;
}
