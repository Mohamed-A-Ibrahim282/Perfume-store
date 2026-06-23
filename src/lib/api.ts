import { products } from './data/products';
import { categories } from './data/categories';
import { brands } from './data/brands';
import type { Product, Category, Brand, ContactInput } from './types';

/**
 * ════════════════════════════════════════════════════════════════════
 *  BACKEND INTEGRATION POINT  ·  نقطة ربط الباك إند
 * ────────────────────────────────────────────────────────────────────
 *  Every function below returns MOCK data for now.
 *  When the backend is ready:
 *    1) set NEXT_PUBLIC_API_URL in your .env
 *    2) replace each function body with a real fetch() — see TODO notes
 *    3) KEEP THE SAME SIGNATURES so the UI keeps working with no changes
 *
 *  A ready-to-use helper is provided at the bottom (fetchJson).
 * ════════════════════════════════════════════════════════════════════
 */

const API_URL = process.env.NEXT_PUBLIC_API_URL;

function countByCategory(id: string): number {
  return products.filter((p) => p.categoryId === id).length;
}
function countByBrand(id: string): number {
  return products.filter((p) => p.brandId === id).length;
}

export async function getFeaturedProducts(): Promise<Product[]> {
  // TODO(backend): return fetchJson<Product[]>(`/products?featured=true`);
  return products.filter((p) => p.isFeatured).slice(0, 8);
}

export async function getNewArrivals(): Promise<Product[]> {
  // TODO(backend): return fetchJson<Product[]>(`/products?sort=newest`);
  return products.filter((p) => p.isNew).slice(0, 8);
}

export async function getAllProducts(): Promise<Product[]> {
  // TODO(backend): return fetchJson<Product[]>(`/products`);
  return products;
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  // TODO(backend): return fetchJson<Product>(`/products/${slug}`);
  return products.find((p) => p.slug === slug) ?? null;
}

export async function getProductsByCategory(categorySlug: string): Promise<Product[]> {
  // TODO(backend): return fetchJson<Product[]>(`/products?category=${categorySlug}`);
  return products.filter((p) => p.categoryId === categorySlug);
}

export async function getProductsByBrand(brandSlug: string): Promise<Product[]> {
  // TODO(backend): return fetchJson<Product[]>(`/products?brand=${brandSlug}`);
  return products.filter((p) => p.brandId === brandSlug);
}

export async function getCategories(): Promise<Category[]> {
  // TODO(backend): return fetchJson<Category[]>(`/categories`);
  return categories
    .map((c) => ({ ...c, productsCount: countByCategory(c.id) }))
    .filter((c) => (c.productsCount ?? 0) > 0);
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  // TODO(backend): return fetchJson<Category>(`/categories/${slug}`);
  const c = categories.find((x) => x.slug === slug);
  return c ? { ...c, productsCount: countByCategory(c.id) } : null;
}

export async function getBrands(): Promise<Brand[]> {
  // TODO(backend): return fetchJson<Brand[]>(`/brands`);
  return brands.map((b) => ({ ...b, productsCount: countByBrand(b.id) }));
}

export async function getBrandBySlug(slug: string): Promise<Brand | null> {
  // TODO(backend): return fetchJson<Brand>(`/brands/${slug}`);
  const b = brands.find((x) => x.slug === slug);
  return b ? { ...b, productsCount: countByBrand(b.id) } : null;
}

export async function submitContact(data: ContactInput): Promise<{ ok: boolean }> {
  // TODO(backend): return fetchJson(`/contact`, { method: 'POST', body: JSON.stringify(data) });
  // eslint-disable-next-line no-console
  console.log('[mock] contact submitted:', data);
  return { ok: true };
}

/**
 * Reusable fetch helper. Uncomment and use inside the functions above
 * once NEXT_PUBLIC_API_URL is set.
 */
// async function fetchJson<T>(path: string, init?: RequestInit): Promise<T> {
//   const res = await fetch(`${API_URL}${path}`, {
//     headers: { 'Content-Type': 'application/json' },
//     ...init,
//   });
//   if (!res.ok) throw new Error(`API ${res.status}: ${path}`);
//   return res.json() as Promise<T>;
// }

export { API_URL };
