import type { Product } from '@/lib/types';
import catalog from './catalog.json';

/**
 * Catalogue sourced from the Fragella API via `scripts/seed-fragella.mjs`.
 * The free plan is rate-limited, so we fetch once into catalog.json and read
 * from it here — no API calls at runtime. Re-run the seed to refresh.
 */
export const products = catalog.products as unknown as Product[];
