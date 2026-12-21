import { Link } from "@tanstack/react-router";
import { Bookmark, ChevronRight, Search, ShieldCheck } from "lucide-react";
import { site } from "@/lib/site";
import { useCatalog } from "@/lib/catalog";

export function SearchField({ initial = "" }: { initial?: string }) {
  return (
    <form action="/search" className="relative">
      <input
        name="q"
        defaultValue={initial}
        placeholder="비타민, 영양소, 성분을 검색해보세요"
        className="h-12 w-full rounded-full border-2 border-green bg-white pr-14 pl-5 text-sm text-ink shadow-sm outline-none placeholder:text-muted"
      />
      <button type="submit" aria-label="검색" className="absolute top-1 right-1 flex size-10 items-center justify-center rounded-full bg-green text-white">
        <Search className="size-5" />
      </button>
    </form>
  );
}

export function Byline({ written, checked }: { written?: string; checked?: string } = {}) {
  const w = written ?? site.checked;
  const k = checked ?? site.checked;
  return (
    <p className="mt-3 text-sm leading-relaxed">
      작성 {site.author} · 작성일 {w} · 확인 {k}
      <span className="mt-1 block">
        <Link to="/about" className="font-semibold text-green">
          작성자
        </Link>
        {" · "}
        <Link to="/sources" className="font-semibold text-green">
          수치 기준
        </Link>
        {" · "}
        <Link to="/disclaimer" className="font-semibold text-green">
          진료가 아닙니다
        </Link>
      </span>
    </p>
  );
}

export function SourceNote() {
  return (
    <p className="mt-4 text-xs leading-relaxed text-muted">
      성인 수치는 2020 한국인 영양소 섭취기준을 연령대를 묶어 적었습니다.{" "}
      <Link to="/sources" className="font-semibold text-green">
        기준 설명
      </Link>
    </p>
  );
}

export function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="text-lg font-bold tracking-tight">{children}</h2>;
}

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <section className={`rounded-3xl border border-line bg-surface p-4 shadow-sm ${className}`}>{children}</section>;
}

export function BookmarkButton({ id }: { id: string }) {
  const on = useCatalog((s) => s.bookmarks.includes(id));
  const toggle = useCatalog((s) => s.toggleBookmark);
  return (
    <button
      type="button"
      onClick={() => toggle(id)}
      className={`inline-flex h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold ${on ? "bg-green text-white" : "bg-leaf text-green-deep"}`}
    >
      <Bookmark className="size-4" />
      {on ? "저장됨" : "저장"}
    </button>
  );
}

export function TrustNote() {
  return (
    <div className="flex items-start gap-3 rounded-2xl bg-leaf px-4 py-3 text-sm text-green-deep">
      <ShieldCheck className="mt-0.5 size-5 shrink-0" />
      <p>
        <span className="font-semibold">논문과 라벨을 전달합니다. </span>
        진료를 대신하지 않습니다.{" "}
        <Link to="/disclaimer" className="font-semibold underline">
          면책
        </Link>
      </p>
    </div>
  );
}

export function RowLink({
  to,
  params,
  title,
  meta,
}: {
  to: "/vitamins/$slug" | "/minerals/$slug" | "/functions/$slug" | "/ingredients/$slug" | "/products/$slug";
  params: { slug: string };
  title: string;
  meta: string;
}) {
  return (
    <Link
      to={to}
      params={params}
      className="flex items-center justify-between gap-3 border-b border-line py-4 last:border-0"
    >
      <span>
        <span className="block font-semibold">{title}</span>
        <span className="mt-1 block text-sm text-muted">{meta}</span>
      </span>
      <ChevronRight className="size-5 shrink-0 text-muted" />
    </Link>
  );
}

export function AffiliateNote() {
  return (
    <p className="text-xs leading-relaxed text-muted">
      제휴 링크가 포함되어 있습니다. 링크를 통해 구매가 발생하면 수수료를 받을 수 있으며, 구매 가격은 달라지지 않습니다.{" "}
      <Link to="/affiliate" className="font-semibold text-green">
        제휴 고지
      </Link>
    </p>
  );
}

export function ThinNotice() {
  return (
    <p className="mt-3 rounded-2xl bg-amber-50 px-3 py-2 text-xs leading-relaxed text-amber-900">
      발행 보류: 이 글은 아직 논문 수치·표본 수·용량이 충분히 채워지지 않았습니다. 참고용으로만 보세요.
    </p>
  );
}
