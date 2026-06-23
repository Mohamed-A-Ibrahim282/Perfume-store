'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Heart, ShoppingBag, Check, Star } from 'lucide-react';
import type { Product } from '@/lib/types';
import { brands } from '@/lib/data/brands';
import { useI18n } from '@/components/providers/I18nProvider';
import { useCart } from '@/lib/store/cart';
import { useWishlist } from '@/lib/store/wishlist';
import { useHydrated } from '@/lib/hooks';
import { ProductImage } from './ProductImage';
import { formatPrice, cn } from '@/lib/utils';

export function ProductCard({ product }: { product: Product }) {
  const { t, loc, locale } = useI18n();
  const add = useCart((s) => s.add);
  const toggle = useWishlist((s) => s.toggle);
  const inWishlist = useWishlist((s) => s.items.some((i) => i.id === product.id));
  const hydrated = useHydrated();
  const [added, setAdded] = useState(false);

  const brand = brands.find((b) => b.id === product.brandId);
  const href = `/${locale}/products/${product.slug}`;
  const hasSale = typeof product.salePrice === 'number';
  const price = hasSale ? (product.salePrice as number) : product.price;
  const currency = t('common.currency');

  const onAdd = () => {
    add({
      productId: product.id,
      slug: product.slug,
      nameAr: product.name.ar,
      nameEn: product.name.en,
      brandAr: brand?.name.ar,
      brandEn: brand?.name.en,
      price,
      size: product.sizes[0],
      qty: 1,
      accent: product.accent,
      image: product.images[0],
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1500);
  };

  const onToggle = () =>
    toggle({
      id: product.id,
      slug: product.slug,
      nameAr: product.name.ar,
      nameEn: product.name.en,
      brandAr: brand?.name.ar,
      brandEn: brand?.name.en,
      price: product.price,
      salePrice: product.salePrice,
      accent: product.accent,
      image: product.images[0],
    });

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-gold">
      {/* Media */}
      <div className="relative">
        <button
          onClick={onToggle}
          aria-label={t('nav.wishlist')}
          className="absolute end-3 top-3 z-10 rounded-full border border-line bg-white/80 p-2 text-ink backdrop-blur transition-colors hover:border-gold hover:text-gold"
        >
          <Heart className={cn('h-4 w-4', hydrated && inWishlist ? 'fill-gold text-gold' : '')} />
        </button>

        {product.isNew || hasSale ? (
          <span
            className={cn(
              'absolute start-3 top-3 z-10 rounded-full px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-wider',
              hasSale ? 'bg-gold text-ink' : 'bg-ink text-ivory',
            )}
          >
            {hasSale ? t('common.sale') : t('common.new')}
          </span>
        ) : null}

        <Link href={href} className="block">
          <ProductImage
            src={product.images[0]}
            accent={product.accent}
            label={loc(product.family)}
            className="aspect-[3/4]"
          />
        </Link>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-4">
        {brand ? (
          <p className="text-[0.65rem] uppercase tracking-[0.18em] text-muted">{loc(brand.name)}</p>
        ) : null}
        <Link href={href} className="mt-1 block">
          <h3 className="font-display text-lg leading-snug text-ink transition-colors group-hover:text-gold">
            {loc(product.name)}
          </h3>
        </Link>

        <div className="mt-1.5 flex items-center gap-1 text-xs text-muted">
          <Star className="h-3.5 w-3.5 fill-gold text-gold" />
          <span className="text-ink/80">{product.rating.toFixed(1)}</span>
          <span>· {product.reviewsCount}</span>
        </div>

        <div className="mt-3 flex items-end justify-between gap-3 pt-1">
          <div className="flex items-baseline gap-2">
            <span className="text-sm font-semibold text-ink">
              {formatPrice(price)} <span className="text-xs font-normal text-muted">{currency}</span>
            </span>
            {hasSale ? (
              <span className="text-xs text-muted line-through">{formatPrice(product.price)}</span>
            ) : null}
          </div>
          <button
            onClick={onAdd}
            aria-label={t('common.addToCart')}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-medium transition-colors',
              added
                ? 'bg-gold text-ink'
                : 'bg-ink text-ivory hover:bg-gold hover:text-ink',
            )}
          >
            {added ? <Check className="h-3.5 w-3.5" /> : <ShoppingBag className="h-3.5 w-3.5" />}
            <span className="hidden sm:inline">{added ? t('common.added') : t('common.addToCart')}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
