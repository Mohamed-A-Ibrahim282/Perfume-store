import { createClient, type SupabaseClient } from '@supabase/supabase-js';

/**
 * Supabase access — server side only.
 *  - read client  : anon key, used for public storefront reads.
 *  - admin client : service_role key, used by admin server actions (write).
 *
 * If the env vars are missing, helpers return null and the app falls back to
 * the local catalogue (src/lib/data/catalog.json) so nothing breaks pre-setup.
 */
const URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const ANON = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const SERVICE = process.env.SUPABASE_SERVICE_ROLE_KEY;

export function supabaseConfigured(): boolean {
  return Boolean(URL && ANON);
}

export function serviceConfigured(): boolean {
  return Boolean(URL && SERVICE);
}

export function getReadClient(): SupabaseClient | null {
  if (!URL || !ANON) return null;
  return createClient(URL, ANON, { auth: { persistSession: false } });
}

export function getAdminClient(): SupabaseClient | null {
  if (!URL || !SERVICE) return null;
  return createClient(URL, SERVICE, { auth: { persistSession: false } });
}
