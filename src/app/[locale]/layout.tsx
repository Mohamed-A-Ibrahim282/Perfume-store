import type { Metadata } from 'next';
import { Playfair_Display, Manrope, Cairo } from 'next/font/google';
import '../globals.css';
import { notFound } from 'next/navigation';
import { isLocale, localeDirection, locales } from '@/lib/i18n/config';
import { getDictionary } from '@/lib/i18n/getDictionary';
import { I18nProvider } from '@/components/providers/I18nProvider';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
});
const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
});
const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cairo',
  display: 'swap',
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const dynamicParams = false;

export const metadata: Metadata = {
  title: { default: 'ATTAR — House of Fine Fragrance', template: '%s · ATTAR' },
  description:
    'Authentic luxury fragrance — oud, amber and rare florals. Shop curated perfumes across Egypt and the Arab world.',
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = await getDictionary(locale);
  const dir = localeDirection[locale];
  const fontVars = `${playfair.variable} ${manrope.variable} ${cairo.variable}`;

  return (
    <html lang={locale} dir={dir} className={fontVars}>
      <body>
        <I18nProvider locale={locale} dict={dict}>
          <Header />
          <main>{children}</main>
          <Footer />
        </I18nProvider>
      </body>
    </html>
  );
}
