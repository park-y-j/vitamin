import { useEffect } from "react";
import { useCatalog } from "@/lib/catalog";

export function ProductLoader() {
  const load = useCatalog((s) => s.loadProductsFromServer);
  useEffect(() => {
    load();
  }, [load]);
  return null;
}
