import { products as localProducts } from './data/products';
import { categories } from './data/categories';
import { brands as localBrands } from './data/brands';
import type { Product, Category, Brand, ContactInput } from './types';
import { supabaseConfigured, getReadClient } from './supabase/server';
import { rowToProduct, rowToBrand } from './supabase/mappers';

/**
 * ════════════════════════════════════════════════════════════════════
 *  DATA LAYER  ·  single integration point
 * ────────────────────────────────────────────────────────────────────
 *  When Supabase is configured (NEXT_PUBLIC_SUPABASE_URL + ANON key) the
 *  storefront reads products & brands from the database. Otherwise it falls
 *  back to the local catalogue (src/lib/data/*) so nothing breaks pre-setup.
 *
 *  Writes happen in the admin dashboard (src/app/admin) via server actions.
 * ════════════════════════════════════════════════════════════════════
 */

// ---- internal: fetch the full product list (Supabase or local) -----------
async function allProducts(): Promise<Product[]> {
  if (supabaseConfigured()) {
    const sb = getReadClient();
    if (sb) {
      const { data, error } = await sb
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });
      if (!error && data) return data.map(rowToProduct);
    }
  }
  return localProducts;
}

function countByCategory(list: Product[], id: string): number {
  return list.filter((p) => p.categoryId === id).length;
}

export async function getFeaturedProducts(): Promise<Product[]> {
  const list = await allProducts();
  return list.filter((p) => p.isFeatured).slice(0, 8);
}

export async function getNewArrivals(): Promise<Product[]> {
  const list = await allProducts();
  return list.filter((p) => p.isNew).slice(0, 8);
}

export async function getAllProducts(): Promise<Product[]> {
  return allProducts();
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const list = await allProducts();
  return list.find((p) => p.slug === slug) ?? null;
}

export async function getProductsByCategory(categorySlug: string): Promise<Product[]> {
  const list = await allProducts();
  return list.filter((p) => p.categoryId === categorySlug);
}

export async function getProductsByBrand(brandSlug: string): Promise<Product[]> {
  const list = await allProducts();
  return list.filter((p) => p.brandId === brandSlug);
}

export async function getCategories(): Promise<Category[]> {
  const list = await allProducts();
  return categories
    .map((c) => ({ ...c, productsCount: countByCategory(list, c.id) }))
    .filter((c) => (c.productsCount ?? 0) > 0);
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  const list = await allProducts();
  const c = categories.find((x) => x.slug === slug);
  return c ? { ...c, productsCount: countByCategory(list, c.id) } : null;
}

export async function getBrands(): Promise<Brand[]> {
  const list = await allProducts();
  const countByBrand = (id: string) => list.filter((p) => p.brandId === id).length;

  if (supabaseConfigured()) {
    const sb = getReadClient();
    if (sb) {
      const { data, error } = await sb.from('brands').select('*').order('name_en');
      if (!error && data) {
        return data
          .map(rowToBrand)
          .map((b) => ({ ...b, productsCount: countByBrand(b.id) }))
          .filter((b) => (b.productsCount ?? 0) > 0);
      }
    }
  }
  return localBrands.map((b) => ({ ...b, productsCount: countByBrand(b.id) }));
}

export async function getBrandBySlug(slug: string): Promise<Brand | null> {
  const all = await getBrands();
  return all.find((b) => b.slug === slug) ?? null;
}

export async function submitContact(data: ContactInput): Promise<{ ok: boolean }> {
  // TODO(backend): persist contact messages (e.g. a Supabase `messages` table).
  // eslint-disable-next-line no-console
  console.log('[mock] contact submitted:', data);
  return { ok: true };
}
