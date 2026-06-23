import { cookies } from 'next/headers';
import { createHash } from 'node:crypto';

/**
 * Minimal admin gate: a single password (ADMIN_PASSWORD env). On login we set
 * an httpOnly cookie whose value is a hash of the password — never the password
 * itself. Every admin page/action checks it server-side.
 */
export const ADMIN_COOKIE = 'attar_admin';

function expectedToken(): string {
  const pw = process.env.ADMIN_PASSWORD ?? '';
  return createHash('sha256').update(`attar-admin::${pw}`).digest('hex');
}

export function adminConfigured(): boolean {
  return Boolean(process.env.ADMIN_PASSWORD);
}

export function checkPassword(pw: string): boolean {
  return adminConfigured() && pw === process.env.ADMIN_PASSWORD;
}

export async function isAuthed(): Promise<boolean> {
  if (!adminConfigured()) return false;
  const store = await cookies();
  return store.get(ADMIN_COOKIE)?.value === expectedToken();
}

export async function setSession(): Promise<void> {
  const store = await cookies();
  store.set(ADMIN_COOKIE, expectedToken(), {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });
}

export async function clearSession(): Promise<void> {
  const store = await cookies();
  store.delete(ADMIN_COOKIE);
}
