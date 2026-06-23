'use client';
import Link from 'next/link';
import { ShoppingBag, X, ArrowRight } from 'lucide-react';
import { useI18n } from '@/components/providers/I18nProvider';
import { useCart } from '@/lib/store/cart';
import { useHydrated } from '@/lib/hooks';
import { ProductImage } from '@/components/product/ProductImage';
import { Container } from '@/components/ui/Container';
import { formatPrice, cartTotals } from '@/lib/utils';

export function CartView() {
  const { t, locale } = useI18n();
  const hydrated = useHydrated();
  const items = useCart((s) => s.items);
  const updateQty = useCart((s) => s.updateQty);
  const remove = useCart((s) => s.remove);
  const clear = useCart((s) => s.clear);

  const base = `/${locale}`;
  const currency = t('common.currency');
  const nameOf = (i: { nameAr: string; nameEn: string }) => (locale === 'ar' ? i.nameAr : i.nameEn);
  const brandOf = (i: { brandAr?: string; brandEn?: string }) =>
    locale === 'ar' ? i.brandAr : i.brandEn;

  if (!hydrated) {
    return <Container className="py-24 text-center text-muted">{t('common.loading')}</Container>;
  }

  if (items.length === 0) {
    return (
      <Container className="py-24 text-center">
        <ShoppingBag className="mx-auto h-12 w-12 text-line" />
        <p className="mt-5 font-display text-2xl text-ink">{t('cart.empty')}</p>
        <p className="mt-2 text-sm text-muted">{t('cart.emptyHint')}</p>
        <Link
          href={`${base}/products`}
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-ivory hover:bg-gold hover:text-ink"
        >
          {t('cart.browse')}
        </Link>
      </Container>
    );
  }

  const { subtotal, shipping, total } = cartTotals(items);

  return (
    <Container className="grid gap-10 py-12 sm:py-16 lg:grid-cols-[1fr_360px]">
      {/* Items */}
      <div>
        <div className="mb-5 flex items-center justify-between">
          <p className="text-sm text-muted">
            {items.length} {items.length === 1 ? t('common.product') : t('common.productsCount')}
          </p>
          <button onClick={clear} className="text-sm font-medium text-muted hover:text-gold">
            {t('cart.clear')}
          </button>
        </div>

        <ul className="divide-y divide-line rounded-2xl border border-line bg-white">
          {items.map((item) => (
            <li key={`${item.productId}-${item.size}`} className="flex gap-4 p-4 sm:p-5">
              <Link
                href={`${base}/products/${item.slug}`}
                className="h-24 w-20 shrink-0 overflow-hidden rounded-xl"
              >
                <ProductImage src={item.image} accent={item.accent} className="h-full w-full" />
              </Link>

              <div className="flex flex-1 flex-col">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <Link
                      href={`${base}/products/${item.slug}`}
                      className="font-display text-lg leading-snug text-ink hover:text-gold"
                    >
                      {nameOf(item)}
                    </Link>
                    {brandOf(item) ? (
                      <p className="text-xs uppercase tracking-wider text-muted">{brandOf(item)}</p>
                    ) : null}
                    <p className="mt-1 text-xs text-muted">
                      {t('common.size')}: {item.size} ml
                    </p>
                  </div>
                  <button
                    onClick={() => remove(item.productId, item.size)}
                    aria-label={t('common.remove')}
                    className="rounded-full p-1.5 text-muted transition-colors hover:bg-sand hover:text-ink"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-auto flex items-center justify-between pt-3">
                  <div className="inline-flex items-center rounded-full border border-line">
                    <button
                      onClick={() => updateQty(item.productId, item.size, item.qty - 1)}
                      className="px-3 py-1.5 text-ink hover:text-gold"
                      aria-label="-"
                    >
                      −
                    </button>
                    <span className="w-8 text-center text-sm">{item.qty}</span>
                    <button
                      onClick={() => updateQty(item.productId, item.size, item.qty + 1)}
                      className="px-3 py-1.5 text-ink hover:text-gold"
                      aria-label="+"
                    >
                      +
                    </button>
                  </div>
                  <span className="text-sm font-semibold text-ink">
                    {formatPrice(item.price * item.qty)} {currency}
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <Link
          href={`${base}/products`}
          className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-gold hover:text-goldDark"
        >
          {t('cart.continueShopping')}
        </Link>
      </div>

      {/* Summary */}
      <aside className="lg:sticky lg:top-28 lg:self-start">
        <div className="rounded-2xl border border-line bg-white p-6">
          <h2 className="font-display text-xl text-ink">{t('cart.summary')}</h2>
          <dl className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted">{t('common.subtotal')}</dt>
              <dd className="text-ink">
                {formatPrice(subtotal)} {currency}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">{t('common.shipping')}</dt>
              <dd className="text-ink">
                {shipping === 0 ? t('common.free') : `${formatPrice(shipping)} ${currency}`}
              </dd>
            </div>
            <div className="flex justify-between border-t border-line pt-3 text-base font-semibold">
              <dt className="text-ink">{t('common.total')}</dt>
              <dd className="text-ink">
                {formatPrice(total)} {currency}
              </dd>
            </div>
          </dl>
          <Link
            href={`${base}/checkout`}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-ivory transition-colors hover:bg-gold hover:text-ink"
          >
            {t('cart.checkout')}
            <ArrowRight className="rtl-flip h-4 w-4" />
          </Link>
        </div>
      </aside>
    </Container>
  );
}
