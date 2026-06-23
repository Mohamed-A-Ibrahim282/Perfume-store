import type { Metadata } from 'next';
import { getDictionary } from '@/lib/i18n/getDictionary';
import { isLocale, type Locale } from '@/lib/i18n/config';
import { Container } from '@/components/ui/Container';
import { CartView } from '@/components/cart/CartView';

export const metadata: Metadata = { title: 'Cart' };

export default async function CartPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'ar';
  const dict = await getDictionary(locale);

  return (
    <>
      <section className="border-b border-line bg-gradient-to-b from-sand to-ivory">
        <Container className="py-12 sm:py-16">
          <p className="eyebrow">{dict.cart.eyebrow}</p>
          <h1 className="mt-3 font-display text-4xl text-ink sm:text-5xl">{dict.cart.title}</h1>
        </Container>
      </section>
      <CartView />
    </>
  );
}
