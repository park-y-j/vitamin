export type VitaminMember = {
  slug: string;
  name: string;
  aka: string;
  extra?: { to: "/compare/$slug"; slug: string; label: string }[];
};

export type VitaminGroup = {
  id: string;
  title: string;
  note: string;
  members: VitaminMember[];
};

export const vitaminGroups: VitaminGroup[] = [
  {
    id: "a",
    title: "비타민 A",
    note: "지용성입니다. 레티놀과 베타카로틴은 같은 mg가 아닙니다.",
    members: [{ slug: "vitamin-a", name: "비타민 A", aka: "레티놀 · 베타카로틴" }],
  },
  {
    id: "b",
    title: "비타민 B",
    note: "수용성입니다. 번호가 다르면 다른 비타민입니다.",
    members: [
      { slug: "thiamin", name: "비타민 B1", aka: "티아민 · 벤포티아민" },
      { slug: "riboflavin", name: "비타민 B2", aka: "리보플라빈" },
      { slug: "niacin", name: "비타민 B3", aka: "니아신 · 니코틴산 · 니코틴아미드" },
      { slug: "pantothenic-acid", name: "비타민 B5", aka: "판토텐산" },
      { slug: "vitamin-b6", name: "비타민 B6", aka: "피리독신 · P-5-P" },
      { slug: "biotin", name: "비타민 B7", aka: "비오틴" },
      { slug: "folate", name: "비타민 B9", aka: "엽산 · 메틸엽산" },
      { slug: "vitamin-b12", name: "비타민 B12", aka: "코발라민" },
    ],
  },
  {
    id: "c",
    title: "비타민 C",
    note: "수용성입니다. 아스코르브산 하나입니다.",
    members: [{ slug: "vitamin-c", name: "비타민 C", aka: "아스코르브산" }],
  },
  {
    id: "d",
    title: "비타민 D",
    note: "지용성입니다. D2와 D3는 다른 형태입니다.",
    members: [
      {
        slug: "vitamin-d",
        name: "비타민 D",
        aka: "D2 에르고칼시페롤 · D3 콜레칼시페롤",
        extra: [{ to: "/compare/$slug", slug: "vitamin-d-form", label: "D2와 D3" }],
      },
    ],
  },
  {
    id: "e",
    title: "비타민 E",
    note: "지용성입니다. 기준은 알파-토코페롤입니다.",
    members: [{ slug: "vitamin-e", name: "비타민 E", aka: "천연형 · 합성형" }],
  },
  {
    id: "k",
    title: "비타민 K",
    note: "지용성입니다. K1과 K2는 다른 형태입니다.",
    members: [{ slug: "vitamin-k", name: "비타민 K", aka: "K1 필로퀴논 · K2 메나퀴논" }],
  },
];

export function vitaminFamily(slug: string) {
  for (const group of vitaminGroups) {
    const member = group.members.find((item) => item.slug === slug);
    if (member) return { group, member };
  }
  return null;
}
