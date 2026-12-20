import { createServerFn } from "@tanstack/react-start";
import { getSql } from "@/lib/db";
import type { Product } from "@/lib/content";

export const listProducts = createServerFn({ method: "GET" }).handler(async () => {
  const sql = await getSql();
  const rows = await sql<{ data: Product }>`select data from products order by slug`;
  return rows.map((r) => r.data);
});

export const saveProduct = createServerFn({ method: "POST" })
  .validator((data: Product) => data)
  .handler(async ({ data }) => {
    const sql = await getSql();
    await sql`
      insert into products (slug, data, updated_at)
      values (${data.slug}, ${JSON.stringify(data)}::jsonb, now())
      on conflict (slug) do update
        set data = excluded.data, updated_at = now()
    `;
    return { ok: true };
  });

export const deleteProduct = createServerFn({ method: "POST" })
  .validator((slug: string) => slug)
  .handler(async ({ data: slug }) => {
    const sql = await getSql();
    await sql`delete from products where slug = ${slug}`;
    return { ok: true };
  });
