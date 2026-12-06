import { createFileRoute } from "@tanstack/react-router";
import { RowLink } from "@/components/pieces";
import { Shell } from "@/components/shell";
import { useLibrary } from "@/lib/catalog";

export const Route = createFileRoute("/minerals/")({ component: MineralList });

function MineralList() {
  const { guides } = useLibrary();
  const items = guides.filter((guide) => guide.kind === "mineral");
  return (
    <Shell title="미네랄">
      <h1 className="mt-4 text-2xl font-extrabold">미네랄</h1>
      <p className="mt-2 text-sm text-muted">칼슘·철·마그네슘·아연은 2020 섭취기준입니다. 나머지는 이어서 둡니다.</p>
      <div className="mt-4 rounded-3xl border border-line bg-surface px-4">
        {items.map((guide) => (
          <RowLink key={guide.slug} to="/minerals/$slug" params={{ slug: guide.slug }} title={guide.title} meta={guide.english} />
        ))}
      </div>
    </Shell>
  );
}
