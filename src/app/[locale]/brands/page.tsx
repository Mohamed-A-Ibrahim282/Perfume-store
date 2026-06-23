import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getBrands } from '@/lib/api';
import { getDictionary } from '@/lib/i18n/getDictionary';
import { isLocale, type Locale } from '@/lib/i18n/config';
import { Container } from '@/components/ui/Container';

export const metadata: Metadata = { title: 'Brands' };

export const dynamic = 'force-dynamic';

export default async function BrandsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'ar';
  const dict = await getDictionary(locale);
  const b = dict.brands;
  const base = `/${locale}`;
  const loc = (f: { ar: string; en: string }) => f[locale] ?? f.en;

  const brands = await getBrands();

  return (
    <>
      <section className="border-b border-line bg-gradient-to-b from-sand to-ivory">
        <Container className="py-12 sm:py-16">
          <p className="eyebrow">{b.eyebrow}</p>
          <h1 className="mt-3 font-display text-4xl text-ink sm:text-5xl">{b.title}</h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">{b.intro}</p>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {brands.map((brand) => (
              <Link
                key={brand.id}
                href={`${base}/products?brand=${brand.slug}`}
                className="group flex flex-col justify-between gap-6 rounded-2xl border border-line bg-white p-7 transition-colors hover:border-gold"
              >
                <div>
                  <div
                    className="flex h-14 w-14 items-center justify-center rounded-full font-display text-xl text-ivory"
                    style={{ background: brand.accent }}
                  >
                    {loc(brand.name).charAt(0)}
                  </div>
                  <h2 className="mt-5 font-display text-2xl text-ink">{loc(brand.name)}</h2>
                  {brand.description ? (
                    <p className="mt-2 text-sm leading-relaxed text-muted">{loc(brand.description)}</p>
                  ) : null}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted">
                    {brand.productsCount} {dict.common.scents}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-gold transition-colors group-hover:text-goldDark">
                    {b.explore}
                    <ArrowRight className="rtl-flip h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
