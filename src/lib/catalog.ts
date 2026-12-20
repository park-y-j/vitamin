import { create } from "zustand";
import { persist } from "zustand/middleware";
import { listProducts, saveProduct as saveProductServer, deleteProduct as deleteProductServer } from "@/lib/products.server";
import { compareBoards, type CompareBoard } from "@/lib/compares";
import {
  mergeBySlug,
  seedGuides,
  seedIngredients,
  seedProducts,
  type Guide,
  type Ingredient,
  type Product,
} from "@/lib/content";
import { situations, type Situation } from "@/lib/situations";

type Extras = {
  guides: Guide[];
  ingredients: Ingredient[];
  products: Product[];
  compares: CompareBoard[];
  situations: Situation[];
};

type CatalogState = {
  extras: Extras;
  affiliateCode: string;
  bookmarks: string[];
  toggleBookmark: (id: string) => void;
  setAffiliateCode: (code: string) => void;
  saveGuide: (guide: Guide) => void;
  saveIngredient: (item: Ingredient) => void;
  saveProduct: (product: Product) => void;
  saveCompare: (item: CompareBoard) => void;
  saveSituation: (item: Situation) => void;
  remove: (bucket: keyof Extras, slug: string) => void;
  loadProductsFromServer: () => Promise<void>;
};

export function normalizeExtras(extras: Partial<Extras> | undefined): Extras {
  return {
    guides: extras?.guides ?? [],
    ingredients: extras?.ingredients ?? [],
    products: extras?.products ?? [],
    compares: extras?.compares ?? [],
    situations: extras?.situations ?? [],
  };
}

export const useCatalog = create<CatalogState>()(
  persist(
    (set) => ({
      extras: normalizeExtras(undefined),
      affiliateCode: "",
      bookmarks: [],
      toggleBookmark: (id) =>
        set((state) => ({
          bookmarks: state.bookmarks.includes(id)
            ? state.bookmarks.filter((item) => item !== id)
            : [...state.bookmarks, id],
        })),
      setAffiliateCode: (code) => set({ affiliateCode: code }),
      saveGuide: (guide) =>
        set((state) => {
          const extras = normalizeExtras(state.extras);
          return { extras: { ...extras, guides: mergeBySlug(extras.guides, [guide]) } };
        }),
      saveIngredient: (item) =>
        set((state) => {
          const extras = normalizeExtras(state.extras);
          return { extras: { ...extras, ingredients: mergeBySlug(extras.ingredients, [item]) } };
        }),
      saveProduct: (product) => {
        set((state) => {
          const extras = normalizeExtras(state.extras);
          return { extras: { ...extras, products: mergeBySlug(extras.products, [product]) } };
        });
        // fire-and-forget server save
        saveProductServer({ data: product }).catch(() => {});
      },
      saveCompare: (item) =>
        set((state) => {
          const extras = normalizeExtras(state.extras);
          return { extras: { ...extras, compares: mergeBySlug(extras.compares, [item]) } };
        }),
      saveSituation: (item) =>
        set((state) => {
          const extras = normalizeExtras(state.extras);
          return { extras: { ...extras, situations: mergeBySlug(extras.situations, [item]) } };
        }),
      remove: (bucket, slug) => {
        set((state) => {
          const extras = normalizeExtras(state.extras);
          return {
            extras: {
              ...extras,
              [bucket]: extras[bucket].filter((item) => item.slug !== slug),
            },
          };
        });
        if (bucket === "products") {
          deleteProductServer({ data: slug }).catch(() => {});
        }
      },
      loadProductsFromServer: async () => {
        try {
          const remote = await listProducts();
          set((state) => {
            const extras = normalizeExtras(state.extras);
            return { extras: { ...extras, products: mergeBySlug(extras.products, remote) } };
          });
        } catch {
          // ignore, keep local
        }
      },
    }),
    { name: "vitamin-kr-catalog" },
  ),
);

export function useLibrary() {
  const extras = normalizeExtras(useCatalog((s) => s.extras));
  const affiliateCode = useCatalog((s) => s.affiliateCode) || "";
  return {
    guides: mergeBySlug(seedGuides, extras.guides),
    ingredients: mergeBySlug(seedIngredients, extras.ingredients),
    products: mergeBySlug(seedProducts, extras.products),
    compares: mergeBySlug(compareBoards, extras.compares),
    situations: mergeBySlug(situations, extras.situations),
    affiliateCode,
  };
}
