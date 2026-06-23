'use client';
import { useMemo, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { SlidersHorizontal, X } from 'lucide-react';
import type { Product, Category, Brand, Gender } from '@/lib/types';
import { useI18n } from '@/components/providers/I18nProvider';
import { ProductCard } from '@/components/product/ProductCard';
import { cn } from '@/lib/utils';

type SortKey = 'featured' | 'priceAsc' | 'priceDesc' | 'newest' | 'rating';

export function ProductsBrowser({
  products,
  categories,
  brands,
  initialCategory = '',
  initialBrand = '',
}: {
  products: Product[];
  categories: Category[];
  brands: Brand[];
  initialCategory?: string;
  initialBrand?: string;
}) {
  const { t, loc } = useI18n();
  const router = useRouter();
  const pathname = usePathname();

  const [category, setCategory] = useState(initialCategory);
  const [brand, setBrand] = useState(initialBrand);
  const [gender, setGender] = useState<'' | Gender>('');
  const [sort, setSort] = useState<SortKey>('featured');
  const [mobileOpen, setMobileOpen] = useState(false);

  // Keep the URL in sync so category/brand filters are shareable.
  const syncUrl = (next: { category?: string; brand?: string }) => {
    const params = new URLSearchParams();
    const c = next.category ?? category;
    const b = next.brand ?? brand;
    if (c) params.set('category', c);
    if (b) params.set('brand', b);
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const priceOf = (p: Product) => p.salePrice ?? p.price;

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      if (category && p.categoryId !== category) return false;
      if (brand && p.brandId !== brand) return false;
      if (gender && p.gender !== gender) return false;
      return true;
    });
    list = [...list].sort((a, b) => {
      switch (sort) {
        case 'priceAsc':
          return priceOf(a) - priceOf(b);
        case 'priceDesc':
          return priceOf(b) - priceOf(a);
        case 'newest':
          return Number(b.isNew ?? false) - Number(a.isNew ?? false);
        case 'rating':
          return b.rating - a.rating;
        default:
          return Number(b.isFeatured ?? false) - Number(a.isFeatured ?? false);
      }
    });
    return list;
  }, [products, category, brand, gender, sort]);

  const hasFilters = Boolean(category || brand || gender);
  const clearAll = () => {
    setCategory('');
    setBrand('');
    setGender('');
    setSort('featured');
    router.replace(pathname, { scroll: false });
  };

  const genders: ('' | Gender)[] = ['', 'men', 'women', 'unisex'];
  const genderLabel: Record<string, string> = {
    '': t('shop.all'),
    men: t('shop.men'),
    women: t('shop.women'),
    unisex: t('shop.unisex'),
  };

  const FilterGroup = ({
    title,
    children,
  }: {
    title: string;
    children: React.ReactNode;
  }) => (
    <div className="border-b border-line pb-6 last:border-0">
      <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted">{title}</h3>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );

  const Chip = ({
    active,
    onClick,
    children,
  }: {
    active: boolean;
    onClick: () => void;
    children: React.ReactNode;
  }) => (
    <button
      onClick={onClick}
      className={cn(
        'rounded-full border px-3.5 py-1.5 text-sm transition-colors',
        active
          ? 'border-ink bg-ink text-ivory'
          : 'border-line text-ink/70 hover:border-gold hover:text-gold',
      )}
    >
      {children}
    </button>
  );

  const filterPanel = (
    <div className="flex flex-col gap-6">
      <FilterGroup title={t('shop.category')}>
        <Chip active={!category} onClick={() => { setCategory(''); syncUrl({ category: '' }); }}>
          {t('shop.all')}
        </Chip>
        {categories.map((c) => (
          <Chip
            key={c.id}
            active={category === c.id}
            onClick={() => { setCategory(c.id); syncUrl({ category: c.id }); }}
          >
            {loc(c.name)}
          </Chip>
        ))}
      </FilterGroup>

      <FilterGroup title={t('shop.brand')}>
        <Chip active={!brand} onClick={() => { setBrand(''); syncUrl({ brand: '' }); }}>
          {t('shop.all')}
        </Chip>
        {brands.map((b) => (
          <Chip
            key={b.id}
            active={brand === b.id}
            onClick={() => { setBrand(b.id); syncUrl({ brand: b.id }); }}
          >
            {loc(b.name)}
          </Chip>
        ))}
      </FilterGroup>

      <FilterGroup title={t('shop.gender')}>
        {genders.map((g) => (
          <Chip key={g || 'all'} active={gender === g} onClick={() => setGender(g)}>
            {genderLabel[g]}
          </Chip>
        ))}
      </FilterGroup>

      {hasFilters ? (
        <button
          onClick={clearAll}
          className="inline-flex items-center gap-1.5 self-start text-sm font-medium text-gold hover:text-goldDark"
        >
          <X className="h-3.5 w-3.5" />
          {t('shop.clear')}
        </button>
      ) : null}
    </div>
  );

  const resultWord = filtered.length === 1 ? t('shop.resultsOne') : t('shop.resultsMany');

  return (
    <div className="grid gap-10 lg:grid-cols-[260px_1fr]">
      {/* Sidebar — desktop */}
      <aside className="hidden lg:block">
        <div className="sticky top-28">{filterPanel}</div>
      </aside>

      <div>
        {/* Toolbar */}
        <div className="mb-7 flex items-center justify-between gap-4">
          <button
            onClick={() => setMobileOpen(true)}
            className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-ink lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" />
            {t('shop.filters')}
          </button>
          <p className="text-sm text-muted">
            {filtered.length} {resultWord}
          </p>
          <label className="flex items-center gap-2 text-sm">
            <span className="hidden text-muted sm:inline">{t('shop.sortBy')}</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="rounded-full border border-line bg-white px-3 py-2 text-sm text-ink focus:border-gold"
            >
              <option value="featured">{t('shop.sortFeatured')}</option>
              <option value="newest">{t('shop.sortNewest')}</option>
              <option value="priceAsc">{t('shop.sortPriceAsc')}</option>
              <option value="priceDesc">{t('shop.sortPriceDesc')}</option>
              <option value="rating">{t('shop.sortRating')}</option>
            </select>
          </label>
        </div>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-3">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-line bg-sand py-20 text-center">
            <p className="font-display text-xl text-ink">{t('shop.empty')}</p>
            <p className="mt-2 text-sm text-muted">{t('shop.emptyHint')}</p>
            {hasFilters ? (
              <button onClick={clearAll} className="mt-5 text-sm font-medium text-gold hover:text-goldDark">
                {t('shop.clear')}
              </button>
            ) : null}
          </div>
        )}
      </div>

      {/* Mobile filter drawer */}
      {mobileOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-ink/40" onClick={() => setMobileOpen(false)} />
          <div className="absolute inset-y-0 start-0 w-80 max-w-[85%] overflow-y-auto border-e border-line bg-white p-6">
            <div className="mb-6 flex items-center justify-between">
              <span className="font-display text-xl text-ink">{t('shop.filters')}</span>
              <button onClick={() => setMobileOpen(false)} aria-label={t('common.close')}>
                <X className="h-5 w-5" />
              </button>
            </div>
            {filterPanel}
          </div>
        </div>
      ) : null}
    </div>
  );
}
