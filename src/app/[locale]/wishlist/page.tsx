import type { Metadata } from 'next';
import { getDictionary } from '@/lib/i18n/getDictionary';
import { isLocale, type Locale } from '@/lib/i18n/config';
import { Container } from '@/components/ui/Container';
import { WishlistView } from '@/components/wishlist/WishlistView';

export const metadata: Metadata = { title: 'Wishlist' };

export default async function WishlistPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'ar';
  const dict = await getDictionary(locale);
  const w = dict.wishlist;

  return (
    <>
      <section className="border-b border-line bg-gradient-to-b from-sand to-ivory">
        <Container className="py-12 sm:py-16">
          <p className="eyebrow">{w.eyebrow}</p>
          <h1 className="mt-3 font-display text-4xl text-ink sm:text-5xl">{w.title}</h1>
        </Container>
      </section>
      <WishlistView />
    </>
  );
}
