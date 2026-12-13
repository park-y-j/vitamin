import { Link, useNavigate } from "@tanstack/react-router";
import { Bookmark, ChevronLeft, Menu, Search, X } from "lucide-react";
import { useState } from "react";

export function Shell({
  children,
  back,
  title,
}: {
  children: React.ReactNode;
  back?: boolean;
  title?: string;
}) {
  return (
    <div className="min-h-screen bg-bg text-ink">
      <Header back={back} title={title} />
      <main className="mx-auto w-full max-w-lg px-4 pb-8">{children}</main>
      <SiteFooter />
      <TabBar />
    </div>
  );
}

function Header({ back, title }: { back?: boolean; title?: string }) {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-surface/95 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-lg items-center gap-2 px-3">
        {back ? (
          <button
            type="button"
            aria-label="뒤로"
            onClick={() => window.history.length > 1 ? window.history.back() : navigate({ to: "/" })}
            className="grid size-11 place-items-center rounded-full text-ink"
          >
            <ChevronLeft className="size-6" />
          </button>
        ) : (
          <Link to="/" className="flex items-center gap-2 px-2">
            <svg viewBox="0 0 32 32" className="size-8 shrink-0" aria-hidden="true">
              <rect width="32" height="32" rx="10" fill="#146B38" />
              <path
                fill="#F4FBF7"
                d="M16 6.2c.5 3.6 2.6 6 6.2 7.2-3.5 1-5.5 3.5-6.2 7.6-.6-4.1-2.6-6.6-6.2-7.6C13.4 12.2 15.5 9.8 16 6.2z"
              />
              <path d="M16 21.2c0 2.2-.2 3.8-.8 5" stroke="#D7F0E2" strokeWidth="1.15" strokeLinecap="round" fill="none" />
            </svg>
            <span className="text-[17px] leading-none font-semibold tracking-[-0.04em] text-ink">
              비타민<span className="text-[15px] font-medium tracking-normal text-green">.kr</span>
            </span>
          </Link>
        )}
        {title ? <p className="min-w-0 flex-1 truncate text-base font-semibold">{title}</p> : <span className="flex-1" />}
        <Link to="/search" search={{ q: "" }} aria-label="검색" className="grid size-11 place-items-center rounded-full">
          <Search className="size-5" />
        </Link>
        <Link to="/saved" aria-label="저장" className="grid size-11 place-items-center rounded-full">
          <Bookmark className="size-5" />
        </Link>
        <button type="button" aria-label="메뉴" onClick={() => setOpen(true)} className="grid size-11 place-items-center rounded-full">
          <Menu className="size-5" />
        </button>
      </div>
      {open ? (
        <div className="fixed inset-0 z-40 bg-ink/40" onClick={() => setOpen(false)}>
          <nav
            className="ml-auto flex h-full w-72 flex-col bg-surface p-5"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between">
              <p className="text-lg font-bold text-green-deep">메뉴</p>
              <button type="button" aria-label="닫기" onClick={() => setOpen(false)} className="grid size-11 place-items-center">
                <X className="size-5" />
              </button>
            </div>
            <MenuLink to="/" label="홈" />
            <MenuLink to="/contents" label="전체 목록" />
            <MenuLink to="/articles" label="대표 글" />
            <MenuLink to="/sources" label="근거 기준" />
            <MenuLink to="/about" label="소개" />
            <MenuLink to="/contact" label="문의" />
            <MenuLink to="/privacy" label="개인정보처리방침" />
            <MenuLink to="/disclaimer" label="의료 면책" />
            <MenuLink to="/affiliate" label="제휴 고지" />
            <MenuLink to="/vitamins" label="비타민" />
            <MenuLink to="/minerals" label="미네랄" />
            <MenuLink to="/functions" label="기능성 성분" />
            <MenuLink to="/conditions" label="병" />
            <MenuLink to="/products" label="아이허브 분석" />
            <MenuLink to="/compare" label="비교" />
            <MenuLink to="/situations" label="상황별" />
            <MenuLink to="/saved" label="저장한 글" />
            <MenuLink to="/admin" label="콘텐츠 관리" />
          </nav>
        </div>
      ) : null}
    </header>
  );
}

function MenuLink({ to, label }: { to: "/" | "/contents" | "/articles" | "/sources" | "/about" | "/contact" | "/privacy" | "/disclaimer" | "/affiliate" | "/vitamins" | "/minerals" | "/functions" | "/conditions" | "/products" | "/compare" | "/situations" | "/saved" | "/admin"; label: string }) {
  return (
    <Link to={to} className="border-b border-line py-4 text-base font-medium">
      {label}
    </Link>
  );
}

function SiteFooter() {
  const links = [
    ["/about", "소개"],
    ["/contact", "문의"],
    ["/privacy", "개인정보처리방침"],
    ["/disclaimer", "의료 면책"],
    ["/affiliate", "제휴 고지"],
  ] as const;
  return (
    <footer className="mx-auto w-full max-w-lg px-4 pb-24">
      <nav className="flex flex-wrap gap-x-3 gap-y-2 border-t border-line pt-4 text-xs text-muted">
        {links.map(([to, label]) => (
          <Link key={to} to={to} className="underline">
            {label}
          </Link>
        ))}
      </nav>
    </footer>
  );
}

function TabBar() {
  const items = [
    { to: "/", label: "홈" },
    { to: "/contents", label: "목록" },
    { to: "/products", label: "제품" },
    { to: "/admin", label: "관리" },
  ] as const;

  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface/95 backdrop-blur">
      <div className="mx-auto grid max-w-lg grid-cols-4">
        {items.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className="grid h-16 place-items-center text-sm font-medium text-muted"
            activeProps={{ className: "grid h-16 place-items-center text-sm font-semibold text-green" }}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
