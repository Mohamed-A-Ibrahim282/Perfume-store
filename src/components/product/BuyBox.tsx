'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Heart, ShoppingBag, Check, Star } from 'lucide-react';
import type { Product, Brand } from '@/lib/types';
import { useI18n } from '@/components/providers/I18nProvider';
import { useCart } from '@/lib/store/cart';
import { useWishlist } from '@/lib/store/wishlist';
import { useHydrated } from '@/lib/hooks';
import { formatPrice, cn } from '@/lib/utils';

export function BuyBox({ product, brand }: { product: Product; brand?: Brand }) {
  const { t, loc, locale } = useI18n();
  const router = useRouter();
  const add = useCart((s) => s.add);
  const toggle = useWishlist((s) => s.toggle);
  const inWishlist = useWishlist((s) => s.items.some((i) => i.id === product.id));
  const hydrated = useHydrated();

  const [size, setSize] = useState(product.sizes[0]);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const hasSale = typeof product.salePrice === 'number';
  const price = hasSale ? (product.salePrice as number) : product.price;
  const currency = t('common.currency');
  const soldOut = product.stock <= 0;

  const cartItem = () => ({
    productId: product.id,
    slug: product.slug,
    nameAr: product.name.ar,
    nameEn: product.name.en,
    brandAr: brand?.name.ar,
    brandEn: brand?.name.en,
    price,
    size,
    qty,
    accent: product.accent,
    image: product.images[0],
  });

  const onAdd = () => {
    if (soldOut) return;
    add(cartItem());
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1500);
  };

  const onBuyNow = () => {
    if (soldOut) return;
    add(cartItem());
    router.push(`/${locale}/checkout`);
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

  const stockBadge = soldOut
    ? { text: t('product.outOfStock'), cls: 'text-red-600 bg-red-50' }
    : product.stock <= 5
      ? { text: t('product.lowStock').replace('{n}', String(product.stock)), cls: 'text-gold bg-gold/10' }
      : { text: t('product.inStock'), cls: 'text-emerald-700 bg-emerald-50' };

  return (
    <div>
      {brand ? (
        <p className="text-xs uppercase tracking-[0.18em] text-muted">{loc(brand.name)}</p>
      ) : null}
      <h1 className="mt-2 font-display text-3xl text-ink sm:text-4xl">{loc(product.name)}</h1>

      <div className="mt-3 flex items-center gap-3">
        <span className="inline-flex items-center gap-1 text-sm text-ink">
          <Star className="h-4 w-4 fill-gold text-gold" />
          {product.rating.toFixed(1)}
        </span>
        <span className="text-sm text-muted">
          {product.reviewsCount} {t('product.reviews')}
        </span>
        <span className={cn('rounded-full px-2.5 py-0.5 text-xs font-medium', stockBadge.cls)}>
          {stockBadge.text}
        </span>
      </div>

      <div className="mt-5 flex items-baseline gap-3">
        <span className="font-display text-3xl text-ink">
          {formatPrice(price)} {currency}
        </span>
        {hasSale ? (
          <span className="text-base text-muted line-through">
            {formatPrice(product.price)} {currency}
          </span>
        ) : null}
      </div>

      <p className="mt-5 text-sm leading-relaxed text-muted">{loc(product.description)}</p>

      {/* Size */}
      <div className="mt-7">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
          {t('product.selectSize')}
        </p>
        <div className="flex flex-wrap gap-2">
          {product.sizes.map((s) => (
            <button
              key={s}
              onClick={() => setSize(s)}
              className={cn(
                'rounded-full border px-4 py-2 text-sm transition-colors',
                size === s
                  ? 'border-ink bg-ink text-ivory'
                  : 'border-line text-ink/70 hover:border-gold hover:text-gold',
              )}
            >
              {s} ml
            </button>
          ))}
        </div>
      </div>

      {/* Qty */}
      <div className="mt-5">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
          {t('common.quantity')}
        </p>
        <div className="inline-flex items-center rounded-full border border-line">
          <button
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="px-4 py-2 text-lg text-ink hover:text-gold"
            aria-label="-"
          >
            −
          </button>
          <span className="w-10 text-center text-sm">{qty}</span>
          <button
            onClick={() => setQty((q) => Math.min(product.stock || 99, q + 1))}
            className="px-4 py-2 text-lg text-ink hover:text-gold"
            aria-label="+"
          >
            +
          </button>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-7 flex flex-wrap items-center gap-3">
        <button
          onClick={onAdd}
          disabled={soldOut}
          className={cn(
            'inline-flex flex-1 items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50',
            added
              ? 'border border-gold bg-gold/10 text-goldDark'
              : 'bg-ink text-ivory shadow-card hover:bg-gold hover:text-ink',
          )}
        >
          {added ? <Check className="h-4 w-4" /> : <ShoppingBag className="h-4 w-4" />}
          {soldOut ? t('product.outOfStock') : added ? t('common.added') : t('product.addToCart')}
        </button>
        <button
          onClick={onBuyNow}
          disabled={soldOut}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-ink/25 px-6 py-3.5 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-ivory disabled:cursor-not-allowed disabled:opacity-50"
        >
          {t('product.buyNow')}
        </button>
        <button
          onClick={onToggle}
          aria-label={t('nav.wishlist')}
          className="rounded-full border border-line p-3.5 text-ink transition-colors hover:border-gold hover:text-gold"
        >
          <Heart className={cn('h-5 w-5', hydrated && inWishlist ? 'fill-gold text-gold' : '')} />
        </button>
      </div>
    </div>
  );
}
