import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getCategories } from '@/lib/api';
import { getDictionary } from '@/lib/i18n/getDictionary';
import { isLocale, type Locale } from '@/lib/i18n/config';
import { Container } from '@/components/ui/Container';
import { BottleVisual } from '@/components/product/BottleVisual';

export const metadata: Metadata = { title: 'Categories' };

export const dynamic = 'force-dynamic';

export default async function CategoriesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'ar';
  const dict = await getDictionary(locale);
  const c = dict.categories;
  const base = `/${locale}`;
  const loc = (f: { ar: string; en: string }) => f[locale] ?? f.en;

  const categories = await getCategories();

  return (
    <>
      <section className="border-b border-line bg-gradient-to-b from-sand to-ivory">
        <Container className="py-12 sm:py-16">
          <p className="eyebrow">{c.eyebrow}</p>
          <h1 className="mt-3 font-display text-4xl text-ink sm:text-5xl">{c.title}</h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">{c.intro}</p>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container>
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`${base}/products?category=${cat.slug}`}
                className="group relative overflow-hidden rounded-2xl border border-line transition-shadow hover:shadow-lg"
              >
                <BottleVisual accent={cat.accent} className="aspect-[5/4]" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-ink/55 to-transparent p-5">
                  <div>
                    <p className="font-display text-xl text-ivory">{loc(cat.name)}</p>
                    <p className="text-xs text-ivory/75">
                      {cat.productsCount} {dict.common.scents}
                    </p>
                  </div>
                  <ArrowRight className="rtl-flip h-5 w-5 text-ivory opacity-0 transition-opacity group-hover:opacity-100" />
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
