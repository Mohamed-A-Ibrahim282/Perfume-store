'use client';
import Link from 'next/link';
import type { Product } from '@/lib/types';
import { categories } from '@/lib/data/categories';
import { saveProduct } from '@/app/admin/actions';

const field =
  'h-11 w-full rounded-lg border border-line bg-white px-3 text-sm focus:border-gold';
const area = 'min-h-20 w-full rounded-lg border border-line bg-white p-3 text-sm focus:border-gold';
const label = 'block text-xs font-semibold uppercase tracking-wider text-muted mb-1.5';

function Field({ children }: { children: React.ReactNode }) {
  return <div>{children}</div>;
}

export function ProductForm({ product, brandName }: { product?: Product; brandName?: string }) {
  const p = product;
  return (
    <form action={saveProduct} className="space-y-8">
      {p ? <input type="hidden" name="id" value={p.id} /> : null}

      {/* Basics */}
      <section className="rounded-2xl border border-line bg-white p-6">
        <h2 className="mb-4 font-display text-lg">Basics</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field>
            <label className={label}>Name (English) *</label>
            <input name="name_en" required defaultValue={p?.name.en} className={field} />
          </Field>
          <Field>
            <label className={label}>Name (Arabic)</label>
            <input name="name_ar" defaultValue={p?.name.ar} dir="rtl" className={field} />
          </Field>
          <Field>
            <label className={label}>Brand</label>
            <input name="brand" defaultValue={brandName ?? p?.brandId} className={field} />
          </Field>
          <Field>
            <label className={label}>Category</label>
            <select name="category_id" defaultValue={p?.categoryId ?? 'oud'} className={field}>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name.en}
                </option>
              ))}
            </select>
          </Field>
          <Field>
            <label className={label}>Slug (optional)</label>
            <input name="slug" defaultValue={p?.slug} placeholder="auto from name" className={field} />
          </Field>
          <Field>
            <label className={label}>Accent color</label>
            <input name="accent" type="color" defaultValue={p?.accent ?? '#B08D57'} className="h-11 w-full rounded-lg border border-line bg-white px-2" />
          </Field>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Field>
            <label className={label}>Description (English)</label>
            <textarea name="description_en" defaultValue={p?.description.en} className={area} />
          </Field>
          <Field>
            <label className={label}>Description (Arabic)</label>
            <textarea name="description_ar" defaultValue={p?.description.ar} dir="rtl" className={area} />
          </Field>
        </div>
      </section>

      {/* Pricing & stock */}
      <section className="rounded-2xl border border-line bg-white p-6">
        <h2 className="mb-4 font-display text-lg">Pricing &amp; stock</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <Field>
            <label className={label}>Price (EGP) *</label>
            <input name="price" type="number" min="0" step="1" required defaultValue={p?.price} className={field} />
          </Field>
          <Field>
            <label className={label}>Sale price (optional)</label>
            <input name="sale_price" type="number" min="0" step="1" defaultValue={p?.salePrice} className={field} />
          </Field>
          <Field>
            <label className={label}>Stock</label>
            <input name="stock" type="number" min="0" step="1" defaultValue={p?.stock ?? 0} className={field} />
          </Field>
          <Field>
            <label className={label}>Sizes (ml, comma)</label>
            <input name="sizes" defaultValue={(p?.sizes ?? [50, 100]).join(', ')} className={field} />
          </Field>
          <Field>
            <label className={label}>Rating (0–5)</label>
            <input name="rating" type="number" min="0" max="5" step="0.1" defaultValue={p?.rating ?? 4.5} className={field} />
          </Field>
          <Field>
            <label className={label}>Reviews count</label>
            <input name="reviews_count" type="number" min="0" step="1" defaultValue={p?.reviewsCount ?? 0} className={field} />
          </Field>
        </div>
      </section>

      {/* Attributes */}
      <section className="rounded-2xl border border-line bg-white p-6">
        <h2 className="mb-4 font-display text-lg">Attributes</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field>
            <label className={label}>Gender</label>
            <select name="gender" defaultValue={p?.gender ?? 'unisex'} className={field}>
              <option value="men">Men</option>
              <option value="women">Women</option>
              <option value="unisex">Unisex</option>
            </select>
          </Field>
          <Field>
            <label className={label}>Concentration</label>
            <select name="concentration" defaultValue={p?.concentration ?? 'EDP'} className={field}>
              <option value="EDP">EDP</option>
              <option value="EDT">EDT</option>
              <option value="Parfum">Parfum</option>
              <option value="EDC">EDC</option>
            </select>
          </Field>
        </div>
        <div className="mt-4 flex flex-wrap gap-6">
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" name="is_featured" defaultChecked={p?.isFeatured} className="accent-gold" />
            Featured
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" name="is_new" defaultChecked={p?.isNew} className="accent-gold" />
            New arrival
          </label>
        </div>
      </section>

      {/* Notes */}
      <section className="rounded-2xl border border-line bg-white p-6">
        <h2 className="mb-4 font-display text-lg">Fragrance notes (comma separated)</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <Field>
            <label className={label}>Top</label>
            <textarea name="notes_top" defaultValue={p?.notes.top.join(', ')} className={area} />
          </Field>
          <Field>
            <label className={label}>Heart</label>
            <textarea name="notes_heart" defaultValue={p?.notes.heart.join(', ')} className={area} />
          </Field>
          <Field>
            <label className={label}>Base</label>
            <textarea name="notes_base" defaultValue={p?.notes.base.join(', ')} className={area} />
          </Field>
        </div>
      </section>

      {/* Images */}
      <section className="rounded-2xl border border-line bg-white p-6">
        <h2 className="mb-1 font-display text-lg">Images</h2>
        <p className="mb-3 text-xs text-muted">One image URL per line.</p>
        <textarea
          name="images"
          defaultValue={(p?.images ?? []).join('\n')}
          placeholder="https://…/bottle.jpg"
          className="min-h-24 w-full rounded-lg border border-line bg-white p-3 text-sm focus:border-gold"
        />
      </section>

      <div className="flex items-center gap-3">
        <button
          type="submit"
          className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-ivory transition-colors hover:bg-gold hover:text-ink"
        >
          {p ? 'Save changes' : 'Create product'}
        </button>
        <Link href="/admin" className="text-sm font-medium text-muted hover:text-gold">
          Cancel
        </Link>
      </div>
    </form>
  );
}
