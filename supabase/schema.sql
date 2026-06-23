-- ════════════════════════════════════════════════════════════════════
--  ATTAR · Supabase schema
--  Run this once in the Supabase SQL editor (Dashboard → SQL → New query).
-- ════════════════════════════════════════════════════════════════════

-- ---------- brands ----------
create table if not exists public.brands (
  id              text primary key,            -- slug, e.g. "maison-noir"
  slug            text not null unique,
  name_ar         text not null,
  name_en         text not null,
  accent          text not null default '#B08D57',
  description_ar  text,
  description_en  text,
  created_at      timestamptz not null default now()
);

-- ---------- products ----------
create table if not exists public.products (
  id              uuid primary key default gen_random_uuid(),
  slug            text not null unique,
  name_ar         text not null,
  name_en         text not null,
  description_ar  text not null default '',
  description_en  text not null default '',
  brand_id        text not null,               -- references brands.slug (loose)
  category_id     text not null,               -- one of: oud, floral, woody, fresh, amber, musk
  price           numeric not null default 0,
  sale_price      numeric,
  sizes           int[]  not null default '{50,100}',
  stock           int    not null default 0,
  images          text[] not null default '{}',
  gender          text   not null default 'unisex',  -- men | women | unisex
  concentration   text   not null default 'EDP',     -- EDP | EDT | Parfum | EDC
  notes           jsonb  not null default '{"top":[],"heart":[],"base":[]}'::jsonb,
  family_ar       text   not null default '',
  family_en       text   not null default '',
  accent          text   not null default '#B08D57',
  is_featured     boolean not null default false,
  is_new          boolean not null default false,
  rating          numeric not null default 4.5,
  reviews_count   int     not null default 0,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create index if not exists products_brand_idx    on public.products (brand_id);
create index if not exists products_category_idx on public.products (category_id);

-- keep updated_at fresh
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

drop trigger if exists products_set_updated_at on public.products;
create trigger products_set_updated_at
  before update on public.products
  for each row execute function public.set_updated_at();

-- ---------- Row Level Security ----------
-- Public can READ the storefront. All WRITES happen server-side with the
-- service_role key (which bypasses RLS), gated behind the admin password.
alter table public.products enable row level security;
alter table public.brands   enable row level security;

drop policy if exists "public read products" on public.products;
create policy "public read products" on public.products
  for select using (true);

drop policy if exists "public read brands" on public.brands;
create policy "public read brands" on public.brands
  for select using (true);

-- ---------- Storage bucket for product images ----------
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

drop policy if exists "public read product images" on storage.objects;
create policy "public read product images" on storage.objects
  for select using (bucket_id = 'product-images');
