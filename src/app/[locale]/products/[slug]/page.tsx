import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { getProductBySlug, getAllProducts, getBrands, getCategories } from '@/lib/api';
import { getDictionary } from '@/lib/i18n/getDictionary';
import { isLocale, type Locale } from '@/lib/i18n/config';
import { Container } from '@/components/ui/Container';
import { ProductImage } from '@/components/product/ProductImage';
import { BuyBox } from '@/components/product/BuyBox';
import { ProductCard } from '@/components/product/ProductCard';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'ar';
  const product = await getProductBySlug(slug);
  if (!product) return { title: 'Not found' };
  return { title: product.name[locale] ?? product.name.en };
}

export const dynamic = 'force-dynamic';

export default async function ProductPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'ar';
  const dict = await getDictionary(locale);
  const p = dict.product;
  const base = `/${locale}`;
  const loc = (f: { ar: string; en: string }) => f[locale] ?? f.en;

  const [product, brands, categories, all] = await Promise.all([
    getProductBySlug(slug),
    getBrands(),
    getCategories(),
    getAllProducts(),
  ]);

  if (!product) {
    return (
      <Container className="py-28 text-center">
        <h1 className="font-display text-3xl text-ink">{p.notFound}</h1>
        <p className="mt-3 text-muted">{p.notFoundDesc}</p>
        <Link
          href={`${base}/products`}
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-ivory transition-colors hover:bg-gold hover:text-ink"
        >
          {dict.common.backToShop}
        </Link>
      </Container>
    );
  }

  const brand = brands.find((b) => b.id === product.brandId);
  const category = categories.find((c) => c.id === product.categoryId);
  const related = all
    .filter((x) => x.id !== product.id && x.categoryId === product.categoryId)
    .slice(0, 4);

  const noteGroups = [
    { title: p.notesTop, notes: product.notes.top },
    { title: p.notesHeart, notes: product.notes.heart },
    { title: p.notesBase, notes: product.notes.base },
  ];

  const detailRows = [
    { label: p.concentration, value: product.concentration },
    { label: p.family, value: loc(product.family) },
    {
      label: p.gender,
      value:
        product.gender === 'men'
          ? dict.shop.men
          : product.gender === 'women'
            ? dict.shop.women
            : dict.shop.unisex,
    },
  ];

  return (
    <>
      <Container className="pt-8">
        <Link
          href={`${base}/products`}
          className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-gold"
        >
          <ArrowLeft className="rtl-flip h-4 w-4" />
          {dict.common.backToShop}
        </Link>
      </Container>

      <Container className="grid gap-10 py-8 lg:grid-cols-2 lg:gap-16">
        {/* Visual */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <ProductImage
            src={product.images[0]}
            accent={product.accent}
            label={loc(product.family)}
            className="aspect-[4/5] rounded-3xl border border-line"
          />
        </div>

        {/* Buy box */}
        <BuyBox product={product} brand={brand} />
      </Container>

      {/* Notes + details */}
      <section className="border-y border-line bg-sand py-14">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl text-ink">{p.notes}</h2>
            <div className="mt-6 space-y-5">
              {noteGroups.map((g) => (
                <div key={g.title}>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">{g.title}</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {g.notes.map((n) => (
                      <span
                        key={n}
                        className="rounded-full border border-line bg-white px-3 py-1 text-sm text-ink"
                      >
                        {n}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-display text-2xl text-ink">{p.details}</h2>
            <dl className="mt-6 divide-y divide-line rounded-2xl border border-line bg-white">
              {detailRows.map((row) => (
                <div key={row.label} className="flex items-center justify-between px-5 py-4">
                  <dt className="text-sm text-muted">{row.label}</dt>
                  <dd className="text-sm font-medium text-ink">{row.value}</dd>
                </div>
              ))}
              {category ? (
                <div className="flex items-center justify-between px-5 py-4">
                  <dt className="text-sm text-muted">{dict.shop.category}</dt>
                  <dd>
                    <Link
                      href={`${base}/products?category=${category.slug}`}
                      className="text-sm font-medium text-gold hover:text-goldDark"
                    >
                      {loc(category.name)}
                    </Link>
                  </dd>
                </div>
              ) : null}
            </dl>
          </div>
        </Container>
      </section>

      {/* Related */}
      {related.length > 0 ? (
        <section className="py-14 sm:py-20">
          <Container>
            <h2 className="mb-9 font-display text-2xl text-ink sm:text-3xl">{p.related}</h2>
            <div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
              {related.map((r) => (
                <ProductCard key={r.id} product={r} />
              ))}
            </div>
          </Container>
        </section>
      ) : null}
    </>
  );
}
