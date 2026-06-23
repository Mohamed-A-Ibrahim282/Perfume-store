import type { Category } from '@/lib/types';

export const categories: Category[] = [
  { id: 'oud', slug: 'oud', name: { ar: 'عود', en: 'Oud' }, accent: '#6B4A2E' },
  { id: 'floral', slug: 'floral', name: { ar: 'زهري', en: 'Floral' }, accent: '#B57B6E' },
  { id: 'woody', slug: 'woody', name: { ar: 'خشبي', en: 'Woody' }, accent: '#5A3E2B' },
  { id: 'fresh', slug: 'fresh', name: { ar: 'منعش', en: 'Fresh' }, accent: '#3E5C57' },
  { id: 'amber', slug: 'amber', name: { ar: 'عنبري', en: 'Amber' }, accent: '#B08D57' },
  { id: 'musk', slug: 'musk', name: { ar: 'مسك', en: 'Musk' }, accent: '#8A7E6A' },
];
