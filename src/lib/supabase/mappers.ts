import type { Product, Brand, FragranceNotes } from '@/lib/types';

/* eslint-disable @typescript-eslint/no-explicit-any */

// ---- DB row → app types --------------------------------------------------
export function rowToProduct(r: any): Product {
  const notes: FragranceNotes = {
    top: r.notes?.top ?? [],
    heart: r.notes?.heart ?? [],
    base: r.notes?.base ?? [],
  };
  return {
    id: String(r.id),
    slug: r.slug,
    name: { ar: r.name_ar, en: r.name_en },
    description: { ar: r.description_ar ?? '', en: r.description_en ?? '' },
    brandId: r.brand_id,
    categoryId: r.category_id,
    price: Number(r.price),
    salePrice: r.sale_price != null ? Number(r.sale_price) : undefined,
    sizes: Array.isArray(r.sizes) ? r.sizes : [50, 100],
    stock: Number(r.stock ?? 0),
    images: Array.isArray(r.images) ? r.images : [],
    gender: r.gender ?? 'unisex',
    concentration: r.concentration ?? 'EDP',
    notes,
    family: { ar: r.family_ar ?? '', en: r.family_en ?? '' },
    accent: r.accent ?? '#B08D57',
    isFeatured: Boolean(r.is_featured),
    isNew: Boolean(r.is_new),
    rating: Number(r.rating ?? 0),
    reviewsCount: Number(r.reviews_count ?? 0),
  };
}

export function rowToBrand(r: any): Brand {
  return {
    id: r.id,
    slug: r.slug,
    name: { ar: r.name_ar, en: r.name_en },
    accent: r.accent ?? '#B08D57',
    description:
      r.description_ar || r.description_en
        ? { ar: r.description_ar ?? '', en: r.description_en ?? '' }
        : undefined,
  };
}

// ---- form/app types → DB row (for inserts/updates) -----------------------
export interface ProductInput {
  slug: string;
  name_ar: string;
  name_en: string;
  description_ar: string;
  description_en: string;
  brand_id: string;
  category_id: string;
  price: number;
  sale_price: number | null;
  sizes: number[];
  stock: number;
  images: string[];
  gender: string;
  concentration: string;
  notes: FragranceNotes;
  family_ar: string;
  family_en: string;
  accent: string;
  is_featured: boolean;
  is_new: boolean;
  rating: number;
  reviews_count: number;
}
