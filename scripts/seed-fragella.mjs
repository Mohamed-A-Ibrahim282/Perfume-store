/**
 * Seed the local catalogue from the Fragella API.
 *
 *   node scripts/seed-fragella.mjs
 *
 * The free plan allows only ~20 requests / month, so we DO NOT call the API at
 * runtime. This script fetches once, maps each fragrance to our `Product`
 * shape, and writes src/lib/data/catalog.json which the app reads from.
 * Re-run it whenever you refresh the catalogue (or upgrade your plan).
 *
 * Reads FRAGELLA_API_KEY from the environment (.env.local).
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');

// --- load API key from env or .env.local -----------------------------------
function loadKey() {
  if (process.env.FRAGELLA_API_KEY) return process.env.FRAGELLA_API_KEY;
  try {
    const env = readFileSync(resolve(ROOT, '.env.local'), 'utf8');
    const m = env.match(/^FRAGELLA_API_KEY=(.+)$/m);
    if (m) return m[1].trim();
  } catch {}
  return null;
}
const API_KEY = loadKey();
if (!API_KEY) {
  console.error('Missing FRAGELLA_API_KEY (set it in .env.local).');
  process.exit(1);
}

const BASE = 'https://api.fragella.com/api/v1';
// Diverse search terms to build a catalogue across fragrance families.
// Each call costs 1 request — keep this list short to respect the quota.
const SEARCHES = ['oud', 'rose', 'amber', 'sandalwood', 'musk', 'citrus', 'vanilla', 'jasmine'];
const LIMIT = 40;

// --- deterministic helpers (stable across runs, no Math.random) -------------
function hashStr(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h >>> 0);
}
function slugify(s) {
  return String(s)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const ACCENTS = [
  '#6B4A2E', '#B57B6E', '#5A3E2B', '#3E5C57', '#B08D57', '#8A7E6A',
  '#9A6A8B', '#7C8AA0', '#7E8B6A', '#4A3320', '#3B342C', '#9C5B3B',
];
function accentFor(seed) {
  return ACCENTS[seed % ACCENTS.length];
}

// Map a fragrance to one of our six categories from its accords/notes.
const CATEGORIES = ['oud', 'floral', 'woody', 'fresh', 'amber', 'musk'];
function categoryFor(accords) {
  const a = accords.map((x) => String(x).toLowerCase());
  const has = (...keys) => a.some((x) => keys.some((k) => x.includes(k)));
  if (has('oud', 'agarwood')) return 'oud';
  if (has('floral', 'rose', 'jasmine', 'tuberose', 'violet', 'iris', 'lavender')) return 'floral';
  if (has('citrus', 'fresh', 'aquatic', 'green', 'aromatic', 'herbal', 'fruity')) return 'fresh';
  if (has('amber', 'warm spicy', 'sweet', 'vanilla', 'gourmand', 'balsamic', 'cinnamon', 'honey')) return 'amber';
  if (has('musk', 'powdery', 'aldehydic', 'clean')) return 'musk';
  return 'woody';
}
const FAMILY_AR = { oud: 'عود', floral: 'زهري', woody: 'خشبي', fresh: 'منعش', amber: 'عنبري', musk: 'مسك' };
const FAMILY_EN = { oud: 'Oud', floral: 'Floral', woody: 'Woody', fresh: 'Fresh', amber: 'Amber', musk: 'Musk' };

function concentrationFor(oilType) {
  const t = String(oilType || '').toLowerCase();
  if (t.includes('toilette')) return 'EDT';
  if (t.includes('cologne')) return 'EDC';
  if (t.includes('parfum') && !t.includes('eau de parfum')) return 'Parfum';
  if (t.includes('extrait')) return 'Parfum';
  return 'EDP';
}
function genderFor(g) {
  const t = String(g || '').toLowerCase();
  if (t.startsWith('m') && !t.includes('women')) return 'men';
  if (t.startsWith('w') || t.includes('female')) return 'women';
  return 'unisex';
}
function notesFrom(f) {
  const pick = (arr) => (Array.isArray(arr) ? arr.map((n) => (typeof n === 'string' ? n : n?.name)).filter(Boolean) : []);
  let top = pick(f?.Notes?.Top);
  let heart = pick(f?.Notes?.Middle);
  let base = pick(f?.Notes?.Base);
  if (!top.length && !heart.length && !base.length) {
    const gn = pick(f['General Notes']);
    const third = Math.ceil(gn.length / 3) || 1;
    top = gn.slice(0, third);
    heart = gn.slice(third, third * 2);
    base = gn.slice(third * 2);
  }
  return {
    top: top.slice(0, 5),
    heart: heart.slice(0, 5),
    base: base.slice(0, 5),
  };
}

async function fetchSearch(term) {
  const url = `${BASE}/fragrances?search=${encodeURIComponent(term)}&limit=${LIMIT}`;
  const res = await fetch(url, { headers: { 'x-api-key': API_KEY } });
  if (!res.ok) throw new Error(`API ${res.status} for "${term}": ${await res.text()}`);
  const data = await res.json();
  return Array.isArray(data) ? data : [];
}

function toProduct(f) {
  const id = String(f._id || slugify(`${f.Brand}-${f.Name}`));
  const seed = hashStr(id);
  const accords = Array.isArray(f['Main Accords']) ? f['Main Accords'] : [];
  const categoryId = categoryFor(accords);
  const brandId = slugify(f.Brand || 'house');

  // Auto-generated commerce fields (deterministic so they don't change per run).
  const price = 1500 + (seed % 90) * 50; // 1500–5950 EGP
  const onSale = seed % 4 === 0;
  const salePrice = onSale ? Math.round((price * 0.8) / 50) * 50 : undefined;
  const stock = seed % 9 === 0 ? 0 : (seed % 28) + 2; // a few sold out
  const apiRating = parseFloat(f.rating);
  const rating = Number.isFinite(apiRating) && apiRating > 0 ? Math.min(5, apiRating) : 3.8 + (seed % 12) / 10;

  const name = String(f.Name || 'Fragrance').trim();
  const img = f['Image URL'] || f['Image URL Transparent'] || '';

  return {
    id,
    slug: slugify(id),
    name: { ar: name, en: name },
    description: {
      ar: `${name} من ${f.Brand || ''} — ${FAMILY_AR[categoryId]} بنوتات مميزة.`.trim(),
      en: `${name} by ${f.Brand || ''} — a ${FAMILY_EN[categoryId].toLowerCase()} fragrance with a distinctive character.`.trim(),
    },
    brandId,
    categoryId,
    price,
    ...(salePrice ? { salePrice } : {}),
    sizes: [50, 100],
    stock,
    images: img ? [img] : [],
    gender: genderFor(f.Gender),
    concentration: concentrationFor(f.OilType),
    notes: notesFrom(f),
    family: { ar: FAMILY_AR[categoryId], en: FAMILY_EN[categoryId] },
    accent: accentFor(seed),
    isFeatured: rating >= 4.2,
    isNew: seed % 5 === 0,
    rating: Math.round(rating * 10) / 10,
    reviewsCount: 12 + (seed % 280),
  };
}

async function main() {
  console.log(`Fetching ${SEARCHES.length} searches from Fragella…`);
  const raw = [];
  for (const term of SEARCHES) {
    try {
      const list = await fetchSearch(term);
      console.log(`  ${term}: ${list.length}`);
      raw.push(...list);
    } catch (e) {
      console.error(`  ! ${term}: ${e.message}`);
    }
  }

  // Dedupe by _id.
  const byId = new Map();
  for (const f of raw) {
    const id = String(f._id || slugify(`${f.Brand}-${f.Name}`));
    if (!byId.has(id)) byId.set(id, f);
  }

  let products = [...byId.values()]
    .map(toProduct)
    .filter((p) => p.name.en && p.brandId);

  // Cap featured to a sensible number (top-rated first).
  const featuredSorted = [...products].sort((a, b) => b.rating - a.rating);
  const featuredIds = new Set(featuredSorted.slice(0, 8).map((p) => p.id));
  products = products.map((p) => ({ ...p, isFeatured: featuredIds.has(p.id) }));

  // Derive brands from the products.
  const brandMap = new Map();
  for (const p of products) {
    if (brandMap.has(p.brandId)) continue;
    const original = byId.get(p.id);
    const brandName = original?.Brand || p.brandId;
    brandMap.set(p.brandId, {
      id: p.brandId,
      slug: p.brandId,
      name: { ar: brandName, en: brandName },
      accent: p.accent,
    });
  }
  const brands = [...brandMap.values()].sort((a, b) => a.name.en.localeCompare(b.name.en));

  const out = { generatedAt: new Date().toISOString(), products, brands };
  const outPath = resolve(ROOT, 'src/lib/data/catalog.json');
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, JSON.stringify(out, null, 2));

  console.log(`\n✔ Wrote ${products.length} products, ${brands.length} brands → ${outPath}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
