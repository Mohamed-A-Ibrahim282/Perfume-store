'use client';
import { createContext, useContext, type ReactNode } from 'react';
import type enDict from '@/dictionaries/en.json';
import type { Locale } from '@/lib/i18n/config';
import type { LocalizedString } from '@/lib/types';

type Dict = typeof enDict;

interface I18nValue {
  locale: Locale;
  dict: Dict;
  t: (path: string) => string;
  loc: (field: LocalizedString) => string;
}

const I18nContext = createContext<I18nValue | null>(null);

export function I18nProvider({
  locale,
  dict,
  children,
}: {
  locale: Locale;
  dict: Dict;
  children: ReactNode;
}) {
  const t = (path: string): string => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const value = path.split('.').reduce<any>((acc, key) => acc?.[key], dict);
    return typeof value === 'string' ? value : path;
  };
  const loc = (field: LocalizedString): string => field[locale] ?? field.en;

  return (
    <I18nContext.Provider value={{ locale, dict, t, loc }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
}
