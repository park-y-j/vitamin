import { createFileRoute, Link } from "@tanstack/react-router";
import { ChartColumn, ChevronRight, Eye, HeartPulse, Leaf, Scale, Shield, Sparkles } from "lucide-react";
import { Shell } from "@/components/shell";
import { SearchField, TrustNote } from "@/components/pieces";
import { guidePath } from "@/lib/content";
import { articles } from "@/lib/articles";
import { useLibrary } from "@/lib/catalog";
import { pageMeta } from "@/lib/meta";

export const Route = createFileRoute("/")({
  head: () =>
    pageMeta(
      "비타민.kr",
      "연구에서 누구에게 얼마를 줬는지, 효과가 어디까지 확인됐는지를 정리한 비타민과 영양소 정보입니다.",
      "/",
    ),
  component: Home,
});

function Home() {
  const { guides, products, compares } = useLibrary();
  const picks = products.slice(0, 3);

  return (
    <Shell>
      <section className="mt-4 overflow-hidden rounded-3xl bg-gradient-to-b from-mint to-surface">
        <div className="px-5 pt-6">
          <h1 className="text-3xl leading-tight font-extrabold tracking-tight">
            과학적 근거로 보는
            <br />
            비타민과 영양소
          </h1>
          <p className="mt-3 text-sm text-muted">논문 기반 심층 정보와 성분 분석</p>
        </div>
        <img src="/images/hero.jpg" alt="흰 가운을 입은 사람이 돋보기로 살피고, 옆에는 비타민.kr 병과 키위, 오렌지, 시금치가 있다" className="mt-4 w-full" />
        <div className="px-4 py-4">
          <SearchField />
        </div>
      </section>

      <section className="mt-8">
        <h2 className="mb-3 text-base font-bold">주요 카테고리</h2>
        <div className="grid grid-cols-3 gap-3">
          <Category to="/vitamins" icon={<Shield className="size-6" />} tint="bg-leaf text-green" title="비타민" body="역할, 용량, 근거" />
          <Category to="/minerals" icon={<Leaf className="size-6" />} tint="bg-mint text-green-deep" title="미네랄" body="형태와 상호작용" />
          <Category to="/functions" icon={<Sparkles className="size-6" />} tint="bg-leaf text-green" title="기능성" body="목적과 연구 대상" />
          <Category to="/products" icon={<ChartColumn className="size-6" />} tint="bg-mint text-green-deep" title="제품" body="성분별 라벨 분석" />
          <Category to="/compare" icon={<Scale className="size-6" />} tint="bg-leaf text-green" title="비교" body="나란히 보는 기준" />
          <Category to="/situations" icon={<Eye className="size-6" />} tint="bg-mint text-green-deep" title="상황" body="먼저 볼 것" />
          <Category to="/conditions" icon={<HeartPulse className="size-6" />} tint="bg-leaf text-green" title="병" body="혈관, 눈, 뇌" />
        </div>
      </section>

      <div className="mt-6">
        <TrustNote />
        <Link to="/contents" className="mt-3 block text-center text-sm font-semibold text-green">
          전체 목록 보기
        </Link>
      </div>

      <section className="mt-8">
        <div className="mb-2 flex items-end justify-between">
          <h2 className="text-base font-bold">대표 글</h2>
          <Link to="/articles" className="text-sm font-semibold text-green">
            전체
          </Link>
        </div>
        <div className="overflow-hidden rounded-3xl border border-line bg-surface">
          {articles.map((item) => (
            <Link
              key={item.slug}
              to="/articles/$slug"
              params={{ slug: item.slug }}
              className="block border-b border-line px-4 py-4 last:border-0"
            >
              <span className="block font-semibold leading-snug">{item.title}</span>
              <span className="mt-1 block text-sm leading-relaxed text-muted">{item.dek}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <div className="mb-3 flex items-end justify-between">
          <h2 className="text-base font-bold">상황에 맞게</h2>
          <Link to="/situations" className="text-sm font-semibold text-green">
            전체
          </Link>
        </div>
        <div className="overflow-hidden rounded-3xl border border-line bg-surface">
          {[
            "신체 건강 및 영양 관리",
            "뼈·근육·관절",
            "수면·스트레스·정신 건강",
            "눈·피부·모발",
            "장·소화·배변",
            "혈관·심장·대사 건강",
            "간·해독 및 항산화",
            "여성 건강",
            "남성 건강",
            "운동·다이어트·체중 관리",
          ].map((group) => (
            <Link key={group} to="/situations" className="block border-b border-line px-4 py-3 text-sm font-semibold last:border-0">
              {group}
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <div className="mb-2 flex items-end justify-between">
          <h2 className="text-base font-bold">비교해서 고르기</h2>
          <Link to="/compare" className="text-sm font-semibold text-green">
            전체
          </Link>
        </div>
        <div className="overflow-hidden rounded-3xl border border-line bg-surface">
          {["비타민 비교", "미네랄 비교", "기능성 성분 비교", "제품 라벨 읽기"].map((group) => {
            const count = compares.filter((board) => board.group === group).length;
            return (
              <Link
                key={group}
                to="/compare"
                className="flex items-center justify-between gap-3 border-b border-line px-4 py-4 last:border-0"
              >
                <span>
                  <span className="block font-semibold">{group}</span>
                  <span className="mt-1 block text-sm text-muted">{count}개 기준</span>
                </span>
                <ChevronRight className="size-5 shrink-0 text-muted" />
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mt-8">
        <div className="mb-2 flex items-end justify-between">
          <h2 className="text-base font-bold">기능성 성분</h2>
          <Link to="/functions" className="text-sm font-semibold text-green">
            전체
          </Link>
        </div>
        <div className="overflow-hidden rounded-3xl border border-line bg-surface">
          {guides
            .filter((guide) => guide.kind === "function")
            .map((guide) => (
              <Link
                key={guide.slug}
                to="/functions/$slug"
                params={{ slug: guide.slug }}
                className="flex items-center justify-between gap-3 border-b border-line px-4 py-4 last:border-0"
              >
                <span>
                  <span className="block font-semibold">{guide.title}</span>
                  <span className="mt-1 line-clamp-2 text-sm text-muted">{guide.summary}</span>
                </span>
                <ChevronRight className="size-5 shrink-0 text-muted" />
              </Link>
            ))}
        </div>
      </section>

      <section className="mt-8">
        <div className="mb-2 flex items-end justify-between">
          <h2 className="text-base font-bold">먼저 읽을 가이드</h2>
          <Link to="/vitamins" className="text-sm font-semibold text-green">
            전체
          </Link>
        </div>
        <div className="overflow-hidden rounded-3xl border border-line bg-surface">
          {["vitamin-d", "vitamin-c", "vitamin-b12", "magnesium"]
            .map((slug) => guides.find((guide) => guide.slug === slug))
            .filter((guide) => guide !== undefined)
            .map((guide) => (
            <Link
              key={guide.slug}
              to={guidePath(guide.kind)}
              params={{ slug: guide.slug }}
              className="flex items-center justify-between gap-3 border-b border-line px-4 py-4 last:border-0"
            >
              <span>
                <span className="block font-semibold">{guide.title}</span>
                <span className="mt-1 block text-sm text-muted">{guide.summary}</span>
              </span>
              <ChevronRight className="size-5 shrink-0 text-muted" />
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <div className="mb-3 flex items-end justify-between">
          <h2 className="text-base font-bold">제품 성분 분석</h2>
          <Link to="/products" className="text-sm font-semibold text-green">
            전체
          </Link>
        </div>
        <div className="grid gap-3">
          {picks.map((product) => (
            <Link key={product.slug} to="/products/$slug" params={{ slug: product.slug }} className="flex gap-3 rounded-3xl border border-line bg-surface p-3">
              <img src={product.image} alt="" className="size-20 rounded-2xl object-cover" />
              <span className="min-w-0 py-1">
                <span className="block text-xs font-semibold text-green">{product.brand}</span>
                <span className="mt-1 block font-semibold">{product.name}</span>
                <span className="mt-1 block text-sm text-muted">{product.category}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </Shell>
  );
}

function Category({
  to,
  icon,
  tint,
  title,
  body,
}: {
  to: "/vitamins" | "/minerals" | "/functions" | "/products" | "/compare" | "/situations" | "/conditions";
  icon: React.ReactNode;
  tint: string;
  title: string;
  body: string;
}) {
  return (
    <Link to={to} className="flex flex-col items-center rounded-3xl border border-line bg-surface px-2 py-4 text-center">
      <span className={`grid size-12 place-items-center rounded-full ${tint}`}>{icon}</span>
      <span className="mt-3 text-sm font-bold">{title}</span>
      <span className="mt-1 line-clamp-3 text-xs leading-snug text-muted">{body}</span>
      <span className="mt-3 text-xs font-semibold text-green">자세히 보기</span>
    </Link>
  );
}
