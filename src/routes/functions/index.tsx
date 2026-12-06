import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { RowLink } from "@/components/pieces";
import { useLibrary } from "@/lib/catalog";

export const Route = createFileRoute("/functions/")({ component: FunctionList });

function FunctionList() {
  const { guides } = useLibrary();
  const items = guides.filter((guide) => guide.kind === "function");
  return (
    <Shell title="기능성 성분">
      <h1 className="mt-4 text-2xl font-extrabold">기능성 성분</h1>
      <p className="mt-2 text-sm text-muted">비타민이 아닙니다. 목적과 연구 대상이 맞을 때만 봅니다.</p>
      <div className="mt-4 rounded-3xl border border-line bg-surface px-4">
        {items.map((guide) => (
          <RowLink key={guide.slug} to="/functions/$slug" params={{ slug: guide.slug }} title={guide.title} meta={guide.english} />
        ))}
      </div>
    </Shell>
  );
}
