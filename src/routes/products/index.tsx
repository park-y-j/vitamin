import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { useLibrary } from "@/lib/catalog";

export const Route = createFileRoute("/products/")({ component: ProductList });

function ProductList() {
  const { products } = useLibrary();
  return (
    <Shell title="아이허브 분석">
      <h1 className="mt-4 text-2xl font-extrabold">제품 성분 분석</h1>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        아이허브 제품을 성분 단위로 분해합니다. 가격과 재고는 링크에서 확인하세요.
      </p>
      <Link to="/admin" className="mt-4 grid h-12 place-items-center rounded-full bg-green text-sm font-bold text-white">
        주제나 링크로 글 추가
      </Link>
      <div className="mt-4 grid gap-3">
        {products.map((product) => (
          <Link key={product.slug} to="/products/$slug" params={{ slug: product.slug }} className="flex gap-3 rounded-3xl border border-line bg-surface p-3">
            <img src={product.image} alt="" className="size-24 rounded-2xl object-cover" />
            <span className="min-w-0 py-1">
              <span className="text-xs font-semibold text-green">{product.brand}</span>
              <span className="mt-1 block font-bold">{product.name}</span>
              <span className="mt-1 block text-sm text-muted">{product.category}</span>
              <span className="mt-2 block text-xs text-muted">{product.serving}</span>
            </span>
          </Link>
        ))}
      </div>
    </Shell>
  );
}
