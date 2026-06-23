'use client';
import Link from 'next/link';
import { Heart, ShoppingBag, X } from 'lucide-react';
import { useI18n } from '@/components/providers/I18nProvider';
import { useWishlist } from '@/lib/store/wishlist';
import { useCart } from '@/lib/store/cart';
import { useHydrated } from '@/lib/hooks';
import { ProductImage } from '@/components/product/ProductImage';
import { Container } from '@/components/ui/Container';
import { formatPrice } from '@/lib/utils';

const DEFAULT_SIZE = 50;

export function WishlistView() {
  const { t, locale } = useI18n();
  const hydrated = useHydrated();
  const items = useWishlist((s) => s.items);
  const remove = useWishlist((s) => s.remove);
  const clear = useWishlist((s) => s.clear);
  const add = useCart((s) => s.add);

  const base = `/${locale}`;
  const nameOf = (i: { nameAr: string; nameEn: string }) => (locale === 'ar' ? i.nameAr : i.nameEn);
  const brandOf = (i: { brandAr?: string; brandEn?: string }) =>
    locale === 'ar' ? i.brandAr : i.brandEn;
  const currency = t('common.currency');

  if (!hydrated) {
    return (
      <Container className="py-24 text-center text-muted">{t('common.loading')}</Container>
    );
  }

  if (items.length === 0) {
    return (
      <Container className="py-24 text-center">
        <Heart className="mx-auto h-12 w-12 text-line" />
        <p className="mt-5 font-display text-2xl text-ink">{t('wishlist.empty')}</p>
        <p className="mt-2 text-sm text-muted">{t('wishlist.emptyHint')}</p>
        <Link
          href={`${base}/products`}
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-ivory hover:bg-gold hover:text-ink"
        >
          {t('wishlist.browse')}
        </Link>
      </Container>
    );
  }

  return (
    <Container className="py-12 sm:py-16">
      <div className="mb-8 flex items-center justify-between">
        <p className="text-sm text-muted">
          {items.length} {items.length === 1 ? t('common.product') : t('common.productsCount')}
        </p>
        <button onClick={clear} className="text-sm font-medium text-muted hover:text-gold">
          {t('wishlist.clear')}
        </button>
      </div>

      <div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
        {items.map((item) => {
          const hasSale = typeof item.salePrice === 'number';
          const price = hasSale ? (item.salePrice as number) : item.price;
          return (
            <article key={item.id} className="group relative">
              <button
                onClick={() => remove(item.id)}
                aria-label={t('common.remove')}
                className="absolute end-3 top-3 z-10 rounded-full bg-white/90 p-2 text-ink shadow-sm transition-colors hover:text-gold"
              >
                <X className="h-4 w-4" />
              </button>
              <Link href={`${base}/products/${item.slug}`} className="block">
                <ProductImage src={item.image} accent={item.accent} label="" className="aspect-[3/4] rounded-2xl" />
                <h3 className="mt-4 font-display text-lg leading-snug text-ink">{nameOf(item)}</h3>
              </Link>
              {brandOf(item) ? (
                <p className="mt-0.5 text-xs uppercase tracking-wider text-muted">{brandOf(item)}</p>
              ) : null}
              <div className="mt-3 flex items-center justify-between gap-3">
                <span className="text-sm font-semibold text-ink">
                  {formatPrice(price)} {currency}
                </span>
                <button
                  onClick={() =>
                    add({
                      productId: item.id,
                      slug: item.slug,
                      nameAr: item.nameAr,
                      nameEn: item.nameEn,
                      brandAr: item.brandAr,
                      brandEn: item.brandEn,
                      price,
                      size: DEFAULT_SIZE,
                      qty: 1,
                      accent: item.accent,
                      image: item.image,
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-2 text-xs font-medium text-ivory transition-colors hover:bg-gold hover:text-ink"
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{t('wishlist.moveToCart')}</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </Container>
  );
}
