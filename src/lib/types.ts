export type LocalizedString = { ar: string; en: string };

export type Gender = 'men' | 'women' | 'unisex';
export type Concentration = 'EDP' | 'EDT' | 'Parfum' | 'EDC';

export type FragranceNotes = {
  top: string[];
  heart: string[];
  base: string[];
};

export interface Product {
  id: string;
  slug: string;
  name: LocalizedString;
  description: LocalizedString;
  brandId: string;
  categoryId: string;
  price: number;
  salePrice?: number;
  sizes: number[]; // in ml
  stock: number;
  images: string[]; // optional; when empty the UI renders a styled BottleVisual
  gender: Gender;
  concentration: Concentration;
  notes: FragranceNotes;
  family: LocalizedString; // fragrance family label, e.g. Oud / عود
  accent: string; // hex color used by the bottle visual
  isFeatured?: boolean;
  isNew?: boolean;
  rating: number;
  reviewsCount: number;
}

export interface Category {
  id: string;
  slug: string;
  name: LocalizedString;
  accent: string;
  image?: string;
  productsCount?: number;
}

export interface Brand {
  id: string;
  slug: string;
  name: LocalizedString;
  accent: string;
  logo?: string;
  description?: LocalizedString;
  productsCount?: number;
}

export interface CartItem {
  productId: string;
  slug: string;
  nameAr: string;
  nameEn: string;
  brandAr?: string;
  brandEn?: string;
  price: number;
  size: number;
  qty: number;
  accent: string;
  image?: string;
}

export interface WishlistItem {
  id: string;
  slug: string;
  nameAr: string;
  nameEn: string;
  brandAr?: string;
  brandEn?: string;
  price: number;
  salePrice?: number;
  accent: string;
  image?: string;
}

export interface ContactInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}
