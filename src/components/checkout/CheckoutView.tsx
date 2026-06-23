'use client';
import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useI18n } from '@/components/providers/I18nProvider';
import { useCart } from '@/lib/store/cart';
import { useHydrated } from '@/lib/hooks';
import { Container } from '@/components/ui/Container';
import { formatPrice, cartTotals } from '@/lib/utils';

function genOrderRef() {
  const n = Math.floor(Math.random() * 900000) + 100000;
  return `ATR-${n}`;
}

export function CheckoutView() {
  const { t, locale } = useI18n();
  const hydrated = useHydrated();
  const items = useCart((s) => s.items);
  const clear = useCart((s) => s.clear);

  const base = `/${locale}`;
  const currency = t('common.currency');
  const nameOf = (i: { nameAr: string; nameEn: string }) => (locale === 'ar' ? i.nameAr : i.nameEn);

  const [payment, setPayment] = useState<'cod' | 'card'>('cod');
  const [orderRef, setOrderRef] = useState<string | null>(null);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    // TODO(backend): POST the order (items + form data) to your /orders endpoint
    setOrderRef(genOrderRef());
    clear();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!hydrated) {
    return <Container className="py-24 text-center text-muted">{t('common.loading')}</Container>;
  }

  // Success state
  if (orderRef) {
    return (
      <Container className="py-24 text-center">
        <CheckCircle2 className="mx-auto h-14 w-14 text-gold" />
        <h1 className="mt-5 font-display text-3xl text-ink">{t('checkout.success')}</h1>
        <p className="mt-2 text-sm text-muted">{t('checkout.successDesc')}</p>
        <p className="mt-4 text-sm text-ink">
          {t('checkout.successId')}: <span className="font-semibold text-gold">{orderRef}</span>
        </p>
        <Link
          href={`${base}/products`}
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-ivory hover:bg-gold hover:text-ink"
        >
          {t('checkout.continueShopping')}
        </Link>
      </Container>
    );
  }

  // Empty cart
  if (items.length === 0) {
    return (
      <Container className="py-24 text-center">
        <p className="font-display text-2xl text-ink">{t('checkout.emptyRedirect')}</p>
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

  const field =
    'h-12 w-full rounded-xl border border-line bg-white px-4 text-sm text-ink placeholder:text-muted/60 focus:border-gold';

  return (
    <Container className="grid gap-10 py-12 sm:py-16 lg:grid-cols-[1fr_360px]">
      <form onSubmit={onSubmit} className="order-2 lg:order-1">
        {/* Contact */}
        <fieldset className="rounded-2xl border border-line bg-white p-6">
          <legend className="px-2 font-display text-lg text-ink">{t('checkout.contact')}</legend>
          <div className="grid gap-4 sm:grid-cols-2">
            <input className={field} required placeholder={t('checkout.name')} name="name" />
            <input className={field} required type="email" placeholder={t('checkout.email')} name="email" />
            <input className={field} required placeholder={t('checkout.phone')} name="phone" inputMode="tel" />
          </div>
        </fieldset>

        {/* Address */}
        <fieldset className="mt-6 rounded-2xl border border-line bg-white p-6">
          <legend className="px-2 font-display text-lg text-ink">{t('checkout.shippingAddress')}</legend>
          <div className="grid gap-4 sm:grid-cols-2">
            <input className={`${field} sm:col-span-2`} required placeholder={t('checkout.address')} name="address" />
            <input className={field} required placeholder={t('checkout.city')} name="city" />
            <input className={field} required placeholder={t('checkout.governorate')} name="governorate" />
            <textarea
              className="min-h-24 w-full rounded-xl border border-line bg-white p-4 text-sm text-ink placeholder:text-muted/60 focus:border-gold sm:col-span-2"
              placeholder={t('checkout.notes')}
              name="notes"
            />
          </div>
        </fieldset>

        {/* Payment */}
        <fieldset className="mt-6 rounded-2xl border border-line bg-white p-6">
          <legend className="px-2 font-display text-lg text-ink">{t('checkout.payment')}</legend>
          <div className="space-y-3">
            {(['cod', 'card'] as const).map((method) => (
              <label
                key={method}
                className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3.5 text-sm transition-colors ${
                  payment === method ? 'border-gold bg-ink/5' : 'border-line'
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  checked={payment === method}
                  onChange={() => setPayment(method)}
                  className="accent-gold"
                />
                {method === 'cod' ? t('checkout.cod') : t('checkout.card')}
              </label>
            ))}
          </div>
        </fieldset>

        <button
          type="submit"
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-ivory transition-colors hover:bg-gold hover:text-ink"
        >
          {t('checkout.placeOrder')}
        </button>
      </form>

      {/* Summary */}
      <aside className="order-1 lg:order-2 lg:sticky lg:top-28 lg:self-start">
        <div className="rounded-2xl border border-line bg-white p-6">
          <h2 className="font-display text-xl text-ink">{t('checkout.orderSummary')}</h2>
          <ul className="mt-4 space-y-3">
            {items.map((item) => (
              <li key={`${item.productId}-${item.size}`} className="flex justify-between gap-3 text-sm">
                <span className="text-ink">
                  {nameOf(item)}
                  <span className="text-muted">
                    {' '}
                    · {item.size}ml × {item.qty}
                  </span>
                </span>
                <span className="shrink-0 text-ink">{formatPrice(item.price * item.qty)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-5 space-y-3 border-t border-line pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted">{t('common.subtotal')}</dt>
              <dd className="text-ink">{formatPrice(subtotal)} {currency}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">{t('common.shipping')}</dt>
              <dd className="text-ink">
                {shipping === 0 ? t('common.free') : `${formatPrice(shipping)} ${currency}`}
              </dd>
            </div>
            <div className="flex justify-between border-t border-line pt-3 text-base font-semibold">
              <dt className="text-ink">{t('common.total')}</dt>
              <dd className="text-ink">{formatPrice(total)} {currency}</dd>
            </div>
          </dl>
        </div>
      </aside>
    </Container>
  );
}
