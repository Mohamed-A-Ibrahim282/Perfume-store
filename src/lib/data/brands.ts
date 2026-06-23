import type { Brand } from '@/lib/types';
import catalog from './catalog.json';

/**
 * Brands derived from the Fragella catalogue (see scripts/seed-fragella.mjs).
 */
export const brands = catalog.brands as unknown as Brand[];
