import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BadgeCheck, Sparkles, Gem } from 'lucide-react';
import { getAllProducts, getBrands } from '@/lib/api';
import { getDictionary } from '@/lib/i18n/getDictionary';
import { isLocale, type Locale } from '@/lib/i18n/config';
import { Container } from '@/components/ui/Container';
import { BottleVisual } from '@/components/product/BottleVisual';

export const metadata: Metadata = { title: 'About' };

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'ar';
  const dict = await getDictionary(locale);
  const a = dict.about;
  const base = `/${locale}`;

  const [products, brands] = await Promise.all([getAllProducts(), getBrands()]);

  const values = [
    { Icon: BadgeCheck, title: a.value1, desc: a.value1Desc },
    { Icon: Sparkles, title: a.value2, desc: a.value2Desc },
    { Icon: Gem, title: a.value3, desc: a.value3Desc },
  ];

  const stats = [
    { value: `${products.length}+`, label: a.stat1 },
    { value: `${brands.length}`, label: a.stat2 },
    { value: '8+', label: a.stat3 },
  ];

  return (
    <>
      {/* Hero */}
      <section className="border-b border-line bg-gradient-to-b from-sand to-ivory text-ink">
        <Container className="grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-2">
          <div>
            <p className="eyebrow">{a.eyebrow}</p>
            <h1 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">{a.title}</h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">{a.lead}</p>
          </div>
          <div className="relative mx-auto w-full max-w-sm">
            <BottleVisual accent="#B08D57" className="aspect-[4/5] rounded-3xl" />
          </div>
        </Container>
      </section>

      {/* Story */}
      <section className="py-16 sm:py-20">
        <Container className="max-w-3xl space-y-6 text-base leading-relaxed text-ink/80">
          <p>{a.body1}</p>
          <p>{a.body2}</p>
        </Container>
      </section>

      {/* Stats */}
      <section className="border-y border-line bg-sand">
        <Container className="grid grid-cols-3 gap-6 py-12 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="font-display text-3xl text-gold sm:text-4xl">{s.value}</div>
              <div className="mt-1 text-xs text-muted sm:text-sm">{s.label}</div>
            </div>
          ))}
        </Container>
      </section>

      {/* Values */}
      <section className="py-16 sm:py-20">
        <Container>
          <h2 className="mb-10 text-center font-display text-3xl text-ink">{a.valuesTitle}</h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {values.map(({ Icon, title, desc }) => (
              <div key={title} className="rounded-2xl border border-line bg-white p-7 text-center">
                <Icon className="mx-auto h-8 w-8 text-gold" />
                <h3 className="mt-4 font-display text-xl text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="bg-ink text-ivory">
        <Container className="flex flex-col items-center gap-6 py-16 text-center sm:py-20">
          <h2 className="max-w-xl font-display text-3xl sm:text-4xl">{a.ctaTitle}</h2>
          <p className="max-w-md text-ivory/70">{a.ctaDesc}</p>
          <Link
            href={`${base}/products`}
            className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-medium text-ink shadow-gold transition-colors hover:bg-goldDark"
          >
            {a.cta}
            <ArrowRight className="rtl-flip h-4 w-4" />
          </Link>
        </Container>
      </section>
    </>
  );
}
