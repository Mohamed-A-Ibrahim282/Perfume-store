'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useI18n } from '@/components/providers/I18nProvider';

export function LanguageSwitcher() {
  const pathname = usePathname();
  const { locale } = useI18n();
  const other = locale === 'ar' ? 'en' : 'ar';

  const segments = pathname.split('/');
  segments[1] = other; // replace the locale segment
  const href = segments.join('/') || `/${other}`;

  return (
    <Link
      href={href}
      aria-label={other === 'ar' ? 'التبديل إلى العربية' : 'Switch to English'}
      className="ms-1 rounded-full border border-line px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-gold hover:text-gold"
    >
      {other === 'ar' ? 'ع' : 'EN'}
    </Link>
  );
}
