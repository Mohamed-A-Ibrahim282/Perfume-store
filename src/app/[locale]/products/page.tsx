import type { Metadata } from 'next';
import { getAllProducts, getCategories, getBrands } from '@/lib/api';
import { getDictionary } from '@/lib/i18n/getDictionary';
import { isLocale, type Locale } from '@/lib/i18n/config';
import { Container } from '@/components/ui/Container';
import { ProductsBrowser } from '@/components/product/ProductsBrowser';

export const metadata: Metadata = { title: 'Shop' };

export const dynamic = 'force-dynamic';

export default async function ProductsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ category?: string; brand?: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'ar';
  const dict = await getDictionary(locale);
  const s = dict.shop;
  const { category = '', brand = '' } = await searchParams;

  const [products, categories, brands] = await Promise.all([
    getAllProducts(),
    getCategories(),
    getBrands(),
  ]);

  return (
    <>
      <section className="border-b border-line bg-gradient-to-b from-sand to-ivory">
        <Container className="py-12 sm:py-16">
          <p className="eyebrow">{s.eyebrow}</p>
          <h1 className="mt-3 font-display text-4xl text-ink sm:text-5xl">{s.title}</h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">{s.intro}</p>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container>
          <ProductsBrowser
            products={products}
            categories={categories}
            brands={brands}
            initialCategory={category}
            initialBrand={brand}
          />
        </Container>
      </section>
    </>
  );
}
