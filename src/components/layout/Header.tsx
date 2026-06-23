'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, type ReactNode } from 'react';
import { Heart, ShoppingBag, Menu, X, Search } from 'lucide-react';
import { useI18n } from '@/components/providers/I18nProvider';
import { useCart } from '@/lib/store/cart';
import { useWishlist } from '@/lib/store/wishlist';
import { useHydrated } from '@/lib/hooks';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Container } from '@/components/ui/Container';
import { cn } from '@/lib/utils';

function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="absolute end-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[0.6rem] font-semibold text-ink">
      {children}
    </span>
  );
}

export function Header() {
  const { t, locale } = useI18n();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const hydrated = useHydrated();
  const cartCount = useCart((s) => s.items.reduce((n, i) => n + i.qty, 0));
  const wishCount = useWishlist((s) => s.items.length);

  const base = `/${locale}`;
  const links = [
    { href: base, label: t('nav.home') },
    { href: `${base}/products`, label: t('nav.products') },
    { href: `${base}/categories`, label: t('nav.categories') },
    { href: `${base}/brands`, label: t('nav.brands') },
    { href: `${base}/about`, label: t('nav.about') },
    { href: `${base}/contact`, label: t('nav.contact') },
  ];
  const isActive = (href: string) =>
    href === base ? pathname === base : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-ink py-2 text-center text-[0.72rem] tracking-wide text-ivory/85">
        {t('announcement')}
      </div>

      <div className="border-b border-line bg-ivory/85 backdrop-blur">
        <Container className="flex h-16 items-center justify-between gap-4">
          <button
            className="lg:hidden"
            onClick={() => setOpen(true)}
            aria-label={t('common.menu')}
          >
            <Menu className="h-5 w-5" />
          </button>

          <Link
            href={base}
            className="font-display text-2xl font-semibold tracking-tight text-ink"
          >
            {t('brand.name')}
            <span className="text-gold">.</span>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  'text-sm transition-colors hover:text-gold',
                  isActive(l.href) ? 'text-gold' : 'text-ink/70',
                )}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1 sm:gap-2">
            <Link
              href={`${base}/products`}
              className="rounded-full p-2 hover:bg-sand"
              aria-label={t('nav.search')}
            >
              <Search className="h-5 w-5" />
            </Link>
            <Link
              href={`${base}/wishlist`}
              className="relative rounded-full p-2 hover:bg-sand"
              aria-label={t('nav.wishlist')}
            >
              <Heart className="h-5 w-5" />
              {hydrated && wishCount > 0 ? <Badge>{wishCount}</Badge> : null}
            </Link>
            <Link
              href={`${base}/cart`}
              className="relative rounded-full p-2 hover:bg-sand"
              aria-label={t('nav.cart')}
            >
              <ShoppingBag className="h-5 w-5" />
              {hydrated && cartCount > 0 ? <Badge>{cartCount}</Badge> : null}
            </Link>
            <LanguageSwitcher />
          </div>
        </Container>
      </div>

      {open ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-ink/40" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 start-0 w-72 max-w-[80%] border-e border-line bg-white p-6">
            <div className="mb-8 flex items-center justify-between">
              <span className="font-display text-xl text-ink">
                {t('brand.name')}
                <span className="text-gold">.</span>
              </span>
              <button onClick={() => setOpen(false)} aria-label={t('common.close')}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex flex-col gap-1">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    'rounded-lg px-3 py-3 text-base',
                    isActive(l.href) ? 'bg-sand text-gold' : 'text-ink/70',
                  )}
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      ) : null}
    </header>
  );
}
