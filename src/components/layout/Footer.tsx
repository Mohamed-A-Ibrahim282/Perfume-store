'use client';
import Link from 'next/link';
import { Instagram, Facebook, Twitter } from 'lucide-react';
import { useI18n } from '@/components/providers/I18nProvider';
import { Container } from '@/components/ui/Container';

export function Footer() {
  const { t, locale } = useI18n();
  const base = `/${locale}`;
  const year = new Date().getFullYear();

  const col = (title: string, links: { href: string; label: string }[]) => (
    <div>
      <h4 className="mb-4 font-display text-sm uppercase tracking-wider text-ink">
        {title}
      </h4>
      <ul className="space-y-2.5">
        {links.map((l) => (
          <li key={l.label}>
            <Link href={l.href} className="text-sm text-muted transition-colors hover:text-gold">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <footer className="border-t border-line bg-sand">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <span className="font-display text-2xl font-semibold text-ink">
            {t('brand.name')}
            <span className="text-gold">.</span>
          </span>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
            {t('footer.blurb')}
          </p>
          <div className="mt-5 flex gap-3">
            {[Instagram, Facebook, Twitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="social"
                className="rounded-full border border-line p-2 text-ink transition-colors hover:border-gold hover:text-gold"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {col(t('footer.shop'), [
          { href: `${base}/products`, label: t('nav.products') },
          { href: `${base}/categories`, label: t('nav.categories') },
          { href: `${base}/brands`, label: t('nav.brands') },
        ])}

        {col(t('footer.company'), [
          { href: `${base}/about`, label: t('nav.about') },
          { href: `${base}/contact`, label: t('nav.contact') },
        ])}

        {col(t('footer.support'), [
          { href: `${base}/contact`, label: t('footer.shipping') },
          { href: `${base}/contact`, label: t('footer.returns') },
          { href: `${base}/contact`, label: t('footer.privacy') },
          { href: `${base}/contact`, label: t('footer.terms') },
        ])}
      </Container>

      <div className="border-t border-line">
        <Container className="flex flex-col items-center justify-between gap-2 py-5 text-xs text-muted sm:flex-row">
          <span>
            © {year} {t('brand.name')}. {t('footer.rights')}.
          </span>
          <span>Cairo, Egypt</span>
        </Container>
      </div>
    </footer>
  );
}
