import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { guidePath } from "@/lib/content";
import { useCatalog, useLibrary } from "@/lib/catalog";
import { noIndexMeta } from "@/lib/meta";

export const Route = createFileRoute("/saved")({
  head: () => noIndexMeta("저장한 글", "/saved"),
  component: SavedPage,
});

function SavedPage() {
  const bookmarks = useCatalog((s) => s.bookmarks);
  const { guides, ingredients, products } = useLibrary();

  const items = bookmarks
    .map((id) => {
      const [type, slug] = id.split(":");
      if (type === "guide") {
        const guide = guides.find((item) => item.slug === slug);
        if (!guide) return null;
        return {
          id,
          title: guide.title,
          meta: "가이드",
          to: guidePath(guide.kind),
          slug,
        };
      }
      if (type === "ingredient") {
        const item = ingredients.find((entry) => entry.slug === slug);
        if (!item) return null;
        return { id, title: item.title, meta: "성분", to: "/ingredients/$slug" as const, slug };
      }
      const product = products.find((entry) => entry.slug === slug);
      if (!product) return null;
      return { id, title: `${product.brand} ${product.name}`, meta: "제품", to: "/products/$slug" as const, slug };
    })
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <Shell title="저장">
      <h1 className="mt-4 text-2xl font-extrabold">저장한 글</h1>
      <p className="mt-2 text-sm text-muted">이 기기에만 저장됩니다.</p>
      {items.length === 0 ? (
        <p className="mt-8 rounded-3xl border border-dashed border-line bg-surface px-4 py-10 text-center text-sm text-muted">
          아직 저장한 글이 없습니다. 가이드나 제품에서 저장을 눌러 보세요.
        </p>
      ) : (
        <div className="mt-4 rounded-3xl border border-line bg-surface px-4">
          {items.map((item) => (
            <Link key={item.id} to={item.to} params={{ slug: item.slug }} className="block border-b border-line py-4 last:border-0">
              <span className="text-xs font-semibold text-green">{item.meta}</span>
              <span className="mt-1 block font-semibold">{item.title}</span>
            </Link>
          ))}
        </div>
      )}
    </Shell>
  );
}
