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

export function buildIntake(raw: string, brandInput = "", options?: { description?: string; image?: string }): IntakeDraft | null {
  const text = raw.trim();
  const typedBrand = brandInput.trim();
  const peeled = peelSheet(text);
  const description = [peeled.sheet, options?.description?.trim() ?? ""].filter(Boolean).join("\n");
  if (!peeled.brief && !typedBrand && !description) return null;
  const url = readLink(peeled.brief || text);
  const { brandLine, title } = splitTitle(peeled.brief, url);
  const name = title || (url ? "제목을 입력해 주세요" : "");
  if (!name && !description) return null;
  const haystack = `${name} ${url ?? ""}`.toLowerCase();
  const preset = presets.find((item) => item.keys.some((key) => haystack.includes(key)));
  const slug = `draft-${Date.now().toString(36)}`;
  const affiliateUrl = url ?? `https://kr.iherb.com/search?kw=${encodeURIComponent(name || "비타민")}`;
  const ingredientSlug = preset?.fresh?.ingredient.slug ?? preset?.ingredientSlug;
  const brand = typedBrand || brandLine || brandFromTitle(name, Boolean(url)) || (url ? "브랜드를 입력해 주세요" : "주제 초안");

  const product: Product = {
    slug,
    brand,
    name: name || brand,
    sku: url ? "LINK" : "TOPIC",
    image: options?.image || preset?.image || "/images/product-d3-white.jpg",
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

  applySheet(product, `${name}\n${description}`);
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
  if (!hasLink || !title) return "";
  const [head] = title.split(/[,，]/);
  const brand = head?.trim() ?? "";
  if (!brand || brand.length === title.length || brand.length > 40) return "";
  return brand;
}

const sheetHeader = /^(제품소개|기본사양|사용법|용법|기타 부원료|기타 성분|부원료|주의사항|주의|영양정보|영양 정보)$/;

function peelSheet(text: string) {
  const lines = text.split(/\n/);
  const index = lines.findIndex((line) => sheetHeader.test(line.trim()));
  if (index < 0) return { brief: text, sheet: "" };
  return {
    brief: lines.slice(0, index).join("\n").trim(),
    sheet: lines.slice(index).join("\n").trim(),
  };
}

const nutrientHits: { keys: string[]; ingredientSlug: string; guideSlug: string; category: string; lineName: string }[] = [
  { keys: ["레티닐", "레티놀", "retinyl", "비타민a", "비타민 a", "vitamin a"], ingredientSlug: "vitamin-a", guideSlug: "vitamin-a", category: "비타민 A", lineName: "비타민 A" },
  { keys: ["비타민d", "비타민 d", "vitamin d", "콜레칼시페롤"], ingredientSlug: "vitamin-d3", guideSlug: "vitamin-d", category: "비타민 D", lineName: "비타민 D" },
  { keys: ["비타민c", "비타민 c", "vitamin c", "아스코르브"], ingredientSlug: "vitamin-c", guideSlug: "vitamin-c", category: "비타민 C", lineName: "비타민 C" },
  { keys: ["비타민e", "비타민 e", "토코페롤"], ingredientSlug: "vitamin-e", guideSlug: "vitamin-e", category: "비타민 E", lineName: "비타민 E" },
  { keys: ["비타민k", "비타민 k", "메나퀴논", "필로퀴논"], ingredientSlug: "vitamin-k", guideSlug: "vitamin-k", category: "비타민 K", lineName: "비타민 K" },
  { keys: ["비타민b12", "비타민 b12", "코발라민", "b12"], ingredientSlug: "vitamin-b12", guideSlug: "vitamin-b12", category: "비타민 B12", lineName: "비타민 B12" },
  { keys: ["비타민b1", "비타민 b1", "티아민", "thiamin"], ingredientSlug: "thiamin", guideSlug: "thiamin", category: "비타민 B1", lineName: "비타민 B1" },
  { keys: ["비타민b2", "비타민 b2", "리보플라빈", "riboflavin"], ingredientSlug: "riboflavin", guideSlug: "riboflavin", category: "비타민 B2", lineName: "비타민 B2" },
  { keys: ["비타민b3", "비타민 b3", "니아신", "나이아신", "niacin", "니코틴산", "니코틴아미드", "nicotinamide"], ingredientSlug: "niacin", guideSlug: "niacin", category: "비타민 B3", lineName: "비타민 B3" },
  { keys: ["비타민b5", "비타민 b5", "판토텐산", "pantothenic"], ingredientSlug: "pantothenic-acid", guideSlug: "pantothenic-acid", category: "비타민 B5", lineName: "비타민 B5" },
  { keys: ["비타민b6", "비타민 b6", "피리독신", "pyridox"], ingredientSlug: "vitamin-b6", guideSlug: "vitamin-b6", category: "비타민 B6", lineName: "비타민 B6" },
  { keys: ["비타민b7", "비타민 b7", "비오틴", "biotin"], ingredientSlug: "biotin", guideSlug: "biotin", category: "비타민 B7", lineName: "비타민 B7" },
  { keys: ["엽산", "folate", "folic", "비타민b9", "비타민 b9"], ingredientSlug: "folate", guideSlug: "folate", category: "비타민 B9", lineName: "비타민 B9" },
  { keys: ["마그네슘", "magnesium"], ingredientSlug: "magnesium-glycinate", guideSlug: "magnesium", category: "마그네슘", lineName: "마그네슘" },
  { keys: ["오메가", "omega", "피쉬오일", "fish oil"], ingredientSlug: "omega-3", guideSlug: "omega-3", category: "오메가-3", lineName: "오메가-3" },
  { keys: ["아연", "zinc"], ingredientSlug: "zinc", guideSlug: "zinc", category: "아연", lineName: "아연" },
  { keys: ["철분", "iron"], ingredientSlug: "iron", guideSlug: "iron", category: "철", lineName: "철" },
  { keys: ["칼슘", "calcium"], ingredientSlug: "calcium", guideSlug: "calcium", category: "칼슘", lineName: "칼슘" },
  { keys: ["셀레늄", "selenium"], ingredientSlug: "selenium", guideSlug: "selenium", category: "셀레늄", lineName: "셀레늄" },
  { keys: ["코엔자임", "coq10", "유비퀴논"], ingredientSlug: "coq10", guideSlug: "coq10", category: "코엔자임 Q10", lineName: "코엔자임 Q10" },
  { keys: ["루테인", "lutein"], ingredientSlug: "lutein", guideSlug: "lutein", category: "루테인", lineName: "루테인" },
];

function applySheet(product: Product, source: string) {
  const sections = readSections(source);
  const flat = source.replace(/\s+/g, " ");
  const code = fieldValue(sections["기본사양"] ?? [], /상품\s*코드/);
  const upc = fieldValue(sections["기본사양"] ?? [], /UPC/i);
  const count = fieldValue(sections["기본사양"] ?? [], /상품\s*수량/);
  const directions = (sections["사용법"] ?? sections["용법"] ?? []).join(" ");
  const others = (sections["기타부원료"] ?? sections["기타성분"] ?? sections["부원료"] ?? []).join(" ");
  const badges = sections["제품소개"] ?? [];
  if (code) product.sku = code;
  const serving = directions.match(/(구미(?:젤리)?|캡슐|소프트젤|정)\s*\d+\s*(?:개|정|캡슐)?|\d+\s*(?:구미|캡슐|정|소프트젤)/);
  if (serving) product.serving = serving[0].replace(/\s+/g, " ");
  else if (directions) product.serving = directions.slice(0, 80);

  const found = nutrientHits.filter((hit) => hit.keys.some((key) => flat.toLowerCase().includes(key)));
  const primary = found[0];
  const hasSheet = Boolean(directions || others || code || badges.length);
  if (primary && (hasSheet || findAmount(flat, primary))) {
    product.category = primary.category;
    product.guideSlug = primary.guideSlug;
    const amount = findAmount(flat, primary);
    const note = nutrientNote(primary, amount, flat);
    product.lines = [
      { name: formName(primary, flat), amount: amount || "함량은 라벨 확인", note, ingredientSlug: primary.ingredientSlug },
    ];
    if (found.length > 1) {
      for (const extra of found.slice(1, 4)) {
        product.lines.push({
          name: extra.lineName,
          amount: findAmount(flat, extra) || "함량은 라벨 확인",
          note: "같이 적힌 성분입니다. 이 제품이 그 논문의 시험약은 아닙니다.",
          ingredientSlug: extra.ingredientSlug,
        });
      }
    }
  }
  if (others) {
    product.lines.push({
      name: "기타 부원료",
      amount: "유효성분 아님",
      note: others.replace(/\s+/g, " ").trim(),
    });
  }

  const notes = [...product.notes];
  if (directions) notes.unshift(`사용법: ${directions}`);
  if (count) notes.unshift(`상품 수량: ${count}`);
  if (upc) notes.unshift(`UPC: ${upc}`);
  if (badges.length) notes.unshift(`라벨 표시: ${badges.join(", ")}`);
  if (/GMP|우수제조/i.test(flat)) notes.push("GMP 표시는 제조 기준입니다. 이 병의 함량이 라벨과 같다는 검증은 아닙니다.");
  product.notes = notes.slice(0, 8);

  const cons = [...product.cons];
  if (/말티톨|솔비톨|에리스리톨|아이소말톨|자일리톨/.test(flat)) {
    cons.unshift("설탕 무함유로 적혀 있어도 말티톨 같은 당알코올이 있으면 많이 먹으면 속이 불편할 수 있습니다.");
  }
  if (primary?.ingredientSlug === "vitamin-a" && /레티닐|레티놀|retinyl|retinol|팔미테이트/i.test(flat)) {
    cons.unshift("레티놀 형태입니다. 임신 중 고용량, 간 질환, 다른 비타민 A와 겹치면 과잉이 됩니다.");
    const rae = retinolRae(findAmount(flat, primary));
    if (rae && rae > 3000) cons.unshift(`약 ${rae.toLocaleString("ko-KR")} μg RAE로, 성인 상한 3,000 μg RAE를 넘습니다. 일상 기본량으로 두지 않습니다.`);
    product.who = ["결핍이 확인되고, 이 함량을 쓰라고 안내받은 경우가 아니면 검토 대상이 아닙니다."];
    product.pros = ["상품 코드와 사용법이 적혀 있으면 라벨과 대조할 수 있습니다. 함량이 높다는 뜻은 아닙니다."];
  }
  if (/식물성/.test(flat) && /레티닐|팔미테이트/.test(flat)) {
    notes.push("식물성 표시가 레티닐팔미테이트의 원료가 식물이라는 뜻은 아닙니다.");
    product.notes = notes.slice(0, 8);
  }
  product.cons = [...new Set(cons)].slice(0, 5);
}

function readSections(text: string) {
  const sections: Record<string, string[]> = {};
  let current = "본문";
  for (const raw of text.split(/\n/)) {
    const line = raw.trim();
    if (!line) continue;
    if (sheetHeader.test(line)) {
      current = line.replace(/\s+/g, "");
      continue;
    }
    (sections[current] ??= []).push(line);
  }
  return sections;
}

function fieldValue(lines: string[], label: RegExp) {
  const line = lines.find((item) => label.test(item));
  if (!line) return "";
  return line.split(/[:：]/).slice(1).join(":").trim();
}

function findAmount(text: string, hit: { ingredientSlug: string }) {
  const iu = text.match(/(\d{1,3}(?:[,，]\d{3})+|\d+(?:\.\d+)?)\s*(?:IU|I\.U\.|아이유)/i);
  const ug = text.match(/(\d{1,3}(?:[,，]\d{3})+|\d+(?:\.\d+)?)\s*(?:μg|µg|ug|mcg)/i);
  const mg = text.match(/(\d{1,3}(?:[,，]\d{3})+|\d+(?:\.\d+)?)\s*mg/i);
  const fatSoluble = hit.ingredientSlug === "vitamin-a" || hit.ingredientSlug === "vitamin-d3" || hit.ingredientSlug === "vitamin-e";
  if (fatSoluble && iu) return `${iu[1].replace(/[，]/g, ",")} IU`;
  if (ug) return `${ug[1].replace(/[，]/g, ",")} μg`;
  if (mg && !fatSoluble) return `${mg[1].replace(/[，]/g, ",")} mg`;
  if (iu) return `${iu[1].replace(/[，]/g, ",")} IU`;
  return "";
}

function formName(hit: { lineName: string }, text: string) {
  if (hit.lineName === "비타민 A" && /레티닐\s*팔미테이트|retinyl palmitate|팔미테이트/i.test(text)) return "비타민 A (레티닐팔미테이트)";
  return hit.lineName;
}

function retinolRae(amount: string) {
  const iu = Number(amount.replace(/,/g, "").match(/\d+(?:\.\d+)?/)?.[0] ?? "");
  if (!amount.includes("IU") || !Number.isFinite(iu) || iu <= 0) return 0;
  return Math.round(iu * 0.3);
}

function nutrientNote(hit: { ingredientSlug: string; lineName: string }, amount: string, text: string) {
  if (hit.ingredientSlug === "vitamin-a" && /레티닐|레티놀|retinyl|retinol|팔미테이트/i.test(text)) {
    const rae = retinolRae(amount);
    const dose = rae ? ` ${amount}는 약 ${rae.toLocaleString("ko-KR")} μg RAE입니다.` : "";
    return `미리 만들어진 레티놀입니다.${dose} 성인 상한 3,000 μg RAE와 비교하세요. 연결된 논문은 이 제품을 시험한 것이 아닙니다.`;
  }
  if (amount) return `${amount}는 라벨에 적힌 함량입니다. 논문의 용량과 같은 숫자로 읽지 않습니다.`;
  return "함량은 붙여 넣은 소개에서 확인되지 않았습니다. 영양성분표의 숫자를 다시 보세요.";
}
