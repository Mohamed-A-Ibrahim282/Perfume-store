import Link from 'next/link';
import { ArrowRight, BadgeCheck, Truck, RotateCcw, Headphones } from 'lucide-react';
import {
  getFeaturedProducts,
  getNewArrivals,
  getAllProducts,
  getCategories,
  getBrands,
} from '@/lib/api';
import { getDictionary } from '@/lib/i18n/getDictionary';
import { isLocale, type Locale } from '@/lib/i18n/config';
import type { LocalizedString } from '@/lib/types';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ProductCard } from '@/components/product/ProductCard';
import { BottleVisual } from '@/components/product/BottleVisual';
import { NewsletterForm } from '@/components/home/NewsletterForm';

export const dynamic = 'force-dynamic';

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'ar';
  const dict = await getDictionary(locale);
  const h = dict.home;
  const loc = (f: LocalizedString) => f[locale] ?? f.en;
  const base = `/${locale}`;

  const [featured, newArrivals, allProducts, cats, brandList] = await Promise.all([
    getFeaturedProducts(),
    getNewArrivals(),
    getAllProducts(),
    getCategories(),
    getBrands(),
  ]);

  const features = [
    { Icon: BadgeCheck, title: h.featureAuthentic, desc: h.featureAuthenticDesc },
    { Icon: Truck, title: h.featureShipping, desc: h.featureShippingDesc },
    { Icon: RotateCcw, title: h.featureReturns, desc: h.featureReturnsDesc },
    { Icon: Headphones, title: h.featureSupport, desc: h.featureSupportDesc },
  ];

  const stats = [
    { value: `${allProducts.length}+`, label: h.heroStat1 },
    { value: `${brandList.length}`, label: h.heroStat2 },
    { value: '10K+', label: h.heroStat3 },
  ];

  const pyramid = [
    { name: h.pyramidTop, notes: h.pyramidTopNotes, desc: h.pyramidTopDesc, width: '64%', bg: 'linear-gradient(90deg,#C9A877,#B08D57)', fg: '#1C1714' },
    { name: h.pyramidHeart, notes: h.pyramidHeartNotes, desc: h.pyramidHeartDesc, width: '82%', bg: '#6B4A2E', fg: '#F6F1E9' },
    { name: h.pyramidBase, notes: h.pyramidBaseNotes, desc: h.pyramidBaseDesc, width: '100%', bg: '#2A2420', fg: '#F6F1E9' },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line bg-gradient-to-b from-sand to-ivory text-ink">
        <div
          className="pointer-events-none absolute -top-24 end-0 h-96 w-96 rounded-full opacity-40 blur-3xl"
          style={{ background: 'radial-gradient(circle, #A9842B 0%, transparent 70%)' }}
        />
        <div
          className="pointer-events-none absolute -bottom-32 start-0 h-80 w-80 rounded-full opacity-15 blur-3xl"
          style={{ background: 'radial-gradient(circle, #7A5733 0%, transparent 70%)' }}
        />
        <Container className="grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-2">
          <div>
            <p className="eyebrow">{h.heroEyebrow}</p>
            <h1 className="mt-5 font-display text-[2.6rem] font-semibold leading-[1.05] sm:text-6xl">
              {h.heroTitle}
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
              {h.heroSubtitle}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={`${base}/products`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-ivory shadow-card transition-colors hover:bg-gold hover:text-ink"
              >
                {h.heroCta}
                <ArrowRight className="rtl-flip h-4 w-4" />
              </Link>
              <Link
                href={`${base}/brands`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/20 px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-ivory"
              >
                {h.heroCtaSecondary}
              </Link>
            </div>
            <div className="mt-12 flex gap-10 border-t border-line pt-6">
              {stats.map((s) => (
                <div key={s.label}>
                  <div className="font-display text-3xl text-gold">{s.value}</div>
                  <div className="mt-1 text-xs text-muted">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-sm">
            <BottleVisual accent="#B08D57" className="aspect-[4/5] rounded-3xl" />
          </div>
        </Container>
      </section>

      {/* Features */}
      <section className="border-b border-line bg-sand">
        <Container className="grid grid-cols-2 gap-x-6 gap-y-8 py-10 sm:grid-cols-4">
          {features.map(({ Icon, title, desc }) => (
            <div key={title} className="flex items-start gap-3">
              <Icon className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
              <div>
                <p className="text-sm font-semibold text-ink">{title}</p>
                <p className="mt-0.5 text-xs text-muted">{desc}</p>
              </div>
            </div>
          ))}
        </Container>
      </section>

      {/* Categories */}
      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow={h.categoriesEyebrow}
            title={h.categoriesTitle}
            actionHref={`${base}/categories`}
            actionLabel={dict.common.viewAll}
          />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {cats.map((c) => (
              <Link
                key={c.id}
                href={`${base}/products?category=${c.slug}`}
                className="group relative overflow-hidden rounded-2xl border border-line transition-colors hover:border-gold/50"
              >
                <BottleVisual accent={c.accent} className="aspect-[4/5]" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="font-display text-lg text-ivory">{loc(c.name)}</p>
                  <p className="text-xs text-ivory/70">
                    {c.productsCount} {dict.common.scents}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Featured */}
      <section className="bg-sand py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow={h.featuredEyebrow}
            title={h.featuredTitle}
            actionHref={`${base}/products`}
            actionLabel={dict.common.viewAll}
          />
          <div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </Container>
      </section>

      {/* Fragrance pyramid — signature section */}
      <section className="py-16 sm:py-24">
        <Container>
          <div className="mx-auto mb-12 max-w-xl text-center">
            <p className="eyebrow">{h.pyramidEyebrow}</p>
            <h2 className="mt-3 font-display text-3xl text-ink sm:text-4xl">{h.pyramidTitle}</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">{h.pyramidIntro}</p>
          </div>
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-3">
            {pyramid.map((tier) => (
              <div
                key={tier.name}
                style={{ width: tier.width, background: tier.bg, color: tier.fg }}
                className="rounded-2xl px-6 py-5 transition-transform duration-300 hover:scale-[1.01]"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <span className="font-display text-2xl">{tier.name}</span>
                  <span className="text-xs uppercase tracking-[0.18em] opacity-80">{tier.notes}</span>
                </div>
                <p className="mt-1.5 text-sm opacity-90">{tier.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* New arrivals */}
      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow={h.newEyebrow}
            title={h.newTitle}
            actionHref={`${base}/products`}
            actionLabel={dict.common.viewAll}
          />
          <div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
            {newArrivals.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </Container>
      </section>

      {/* Brands */}
      <section className="bg-sand py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow={h.brandsEyebrow}
            title={h.brandsTitle}
            actionHref={`${base}/brands`}
            actionLabel={dict.common.viewAll}
          />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {brandList.map((b) => (
              <Link
                key={b.id}
                href={`${base}/brands`}
                className="group flex aspect-[3/2] items-center justify-center rounded-xl border border-line bg-white px-4 text-center transition-colors hover:border-gold hover:bg-sand"
              >
                <span className="font-display text-lg text-ink transition-colors group-hover:text-gold">{loc(b.name)}</span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Newsletter */}
      <section className="bg-ink text-ivory">
        <Container className="flex flex-col items-center gap-6 py-16 text-center sm:py-20">
          <h2 className="max-w-xl font-display text-3xl sm:text-4xl">{h.newsletterTitle}</h2>
          <p className="max-w-md text-ivory/70">{h.newsletterDesc}</p>
          <NewsletterForm />
        </Container>
      </section>
    </>
  );
}
