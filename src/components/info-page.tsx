import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Shell } from "@/components/shell";

export function InfoPage({ title, lede, children }: { title: string; lede: string; children: ReactNode }) {
  return (
    <Shell back title={title}>
      <h1 className="mt-4 text-2xl font-extrabold">{title}</h1>
      <p className="mt-3 text-sm leading-relaxed text-muted">{lede}</p>
      <div className="mt-5 space-y-3">{children}</div>
      <nav className="mt-6 flex flex-wrap gap-2 text-sm">
        <Link to="/about" className="rounded-full bg-leaf px-3 py-2 font-semibold text-green-deep">소개</Link>
        <Link to="/contact" className="rounded-full bg-leaf px-3 py-2 font-semibold text-green-deep">문의</Link>
        <Link to="/privacy" className="rounded-full bg-leaf px-3 py-2 font-semibold text-green-deep">개인정보</Link>
        <Link to="/disclaimer" className="rounded-full bg-leaf px-3 py-2 font-semibold text-green-deep">의료 면책</Link>
        <Link to="/affiliate" className="rounded-full bg-leaf px-3 py-2 font-semibold text-green-deep">제휴 고지</Link>
      </nav>
    </Shell>
  );
}

export function InfoBlock({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-3xl border border-line bg-surface p-4">
      <h2 className="font-bold">{title}</h2>
      <div className="mt-2 space-y-2 text-sm leading-relaxed text-muted">{children}</div>
    </section>
  );
}
