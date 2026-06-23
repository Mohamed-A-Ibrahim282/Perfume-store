import type { Locale } from './config';
import type enDict from '@/dictionaries/en.json';

// The shape of every dictionary (ar.json must mirror en.json exactly).
export type Dictionary = typeof enDict;

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  ar: () => import('@/dictionaries/ar.json').then((m) => m.default as Dictionary),
  en: () => import('@/dictionaries/en.json').then((m) => m.default as Dictionary),
};

export async function getDictionary(locale: Locale): Promise<Dictionary> {
  return dictionaries[locale]();
}
