'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { getAdminClient } from '@/lib/supabase/server';
import { categories } from '@/lib/data/categories';
import { checkPassword, setSession, clearSession, isAuthed } from '@/lib/admin/auth';
import type { ProductInput } from '@/lib/supabase/mappers';

function slugify(s: string): string {
  return String(s)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
function toList(v: FormDataEntryValue | null): string[] {
  return String(v ?? '')
    .split(/[\n,]/)
    .map((x) => x.trim())
    .filter(Boolean);
}
function num(v: FormDataEntryValue | null, fallback = 0): number {
  const n = parseFloat(String(v ?? ''));
  return Number.isFinite(n) ? n : fallback;
}

// ---- auth ----------------------------------------------------------------
export async function login(formData: FormData) {
  const pw = String(formData.get('password') ?? '');
  if (!checkPassword(pw)) {
    redirect('/admin/login?error=1');
  }
  await setSession();
  redirect('/admin');
}

export async function logout() {
  await clearSession();
  redirect('/admin/login');
}

// ---- products ------------------------------------------------------------
async function requireAuth() {
  if (!(await isAuthed())) redirect('/admin/login');
}

function buildInput(formData: FormData): { input: ProductInput; brandName: string } {
  const nameEn = String(formData.get('name_en') ?? '').trim();
  const nameAr = String(formData.get('name_ar') ?? '').trim() || nameEn;
  const categoryId = String(formData.get('category_id') ?? 'woody');
  const cat = categories.find((c) => c.id === categoryId);
  const brandName = String(formData.get('brand') ?? '').trim();
  const slug = (String(formData.get('slug') ?? '').trim() || slugify(nameEn)) || `item-${Date.now()}`;
  const saleRaw = String(formData.get('sale_price') ?? '').trim();

  const input: ProductInput = {
    slug,
    name_ar: nameAr,
    name_en: nameEn,
    description_ar: String(formData.get('description_ar') ?? '').trim(),
    description_en: String(formData.get('description_en') ?? '').trim(),
    brand_id: slugify(brandName) || 'house',
    category_id: categoryId,
    price: num(formData.get('price')),
    sale_price: saleRaw ? num(formData.get('sale_price')) : null,
    sizes: toList(formData.get('sizes')).map((x) => parseInt(x, 10)).filter((n) => n > 0),
    stock: Math.round(num(formData.get('stock'))),
    images: toList(formData.get('images')),
    gender: String(formData.get('gender') ?? 'unisex'),
    concentration: String(formData.get('concentration') ?? 'EDP'),
    notes: {
      top: toList(formData.get('notes_top')),
      heart: toList(formData.get('notes_heart')),
      base: toList(formData.get('notes_base')),
    },
    family_ar: cat?.name.ar ?? '',
    family_en: cat?.name.en ?? '',
    accent: String(formData.get('accent') ?? '#B08D57'),
    is_featured: formData.get('is_featured') === 'on',
    is_new: formData.get('is_new') === 'on',
    rating: num(formData.get('rating'), 4.5),
    reviews_count: Math.round(num(formData.get('reviews_count'))),
  };
  if (!input.sizes.length) input.sizes = [50, 100];
  return { input, brandName };
}

export async function saveProduct(formData: FormData) {
  await requireAuth();
  const sb = getAdminClient();
  if (!sb) throw new Error('Supabase is not configured (SUPABASE_SERVICE_ROLE_KEY missing).');

  const id = String(formData.get('id') ?? '').trim();
  const { input, brandName } = buildInput(formData);
  if (!input.name_en) redirect('/admin/products/new?error=name');

  // Keep a brands row in sync so the storefront brand pages work.
  if (brandName) {
    await sb.from('brands').upsert(
      {
        id: input.brand_id,
        slug: input.brand_id,
        name_ar: brandName,
        name_en: brandName,
        accent: input.accent,
      },
      { onConflict: 'id' },
    );
  }

  if (id) {
    const { error } = await sb.from('products').update(input).eq('id', id);
    if (error) throw new Error(error.message);
  } else {
    const { error } = await sb.from('products').insert(input);
    if (error) throw new Error(error.message);
  }

  revalidatePath('/', 'layout');
  redirect('/admin');
}

export async function deleteProduct(formData: FormData) {
  await requireAuth();
  const sb = getAdminClient();
  if (!sb) throw new Error('Supabase is not configured.');
  const id = String(formData.get('id') ?? '').trim();
  if (id) {
    const { error } = await sb.from('products').delete().eq('id', id);
    if (error) throw new Error(error.message);
  }
  revalidatePath('/', 'layout');
  redirect('/admin');
}
