import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { useCatalog, useLibrary } from "@/lib/catalog";
import { SignedIn } from "@/lib/auth/gates";
import { seedProducts } from "@/lib/content";
import { pageMeta } from "@/lib/meta";

export const Route = createFileRoute("/products/")({
  head: () => pageMeta("제품", "아이허브 라벨의 성분과 함량을 적고, 그 제품이 논문에 쓰였다고 쓰지 않습니다.", "/products"),
  component: ProductList,
});

const samples = new Set(seedProducts.map((item) => item.slug));

function ProductList() {
  const { products } = useLibrary();
  const remove = useCatalog((s) => s.remove);
  return (
    <Shell title="아이허브 분석">
      <h1 className="mt-4 text-2xl font-extrabold">제품 성분 분석</h1>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        아이허브 제품을 성분 단위로 분해합니다. 가격과 재고는 링크에서 확인하세요. 직접 올린 글만 삭제할 수 있습니다.
      </p>
      <SignedIn>
        <Link to="/admin" className="mt-4 grid h-12 place-items-center rounded-full bg-green text-sm font-bold text-white">
          주제나 링크로 글 추가
        </Link>
      </SignedIn>
      <div className="mt-4 grid gap-3">
        {products.map((product) => {
          const uploaded = !samples.has(product.slug);
          return (
            <div key={product.slug} className="flex gap-3 rounded-3xl border border-line bg-surface p-3">
              <Link to="/products/$slug" params={{ slug: product.slug }} className="flex min-w-0 flex-1 gap-3">
                <img src={product.image} alt="" className="size-24 rounded-2xl object-cover" />
                <span className="min-w-0 py-1">
                  <span className="text-xs font-semibold text-green">{product.brand}</span>
                  <span className="mt-1 block font-bold">{product.name}</span>
                  <span className="mt-1 block text-sm text-muted">{product.category}</span>
                  <span className="mt-2 block text-xs text-muted">{product.serving}</span>
                </span>
              </Link>
              {uploaded ? (
                <button
                  type="button"
                  onClick={() => remove("products", product.slug)}
                  className="h-10 shrink-0 self-center rounded-full px-3 text-sm font-bold text-danger"
                >
                  삭제
                </button>
              ) : null}
            </div>
          );
        })}
      </div>
    </Shell>
  );
}