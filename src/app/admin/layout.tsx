import type { Metadata } from 'next';
import Link from 'next/link';
import '../globals.css';
import { isAuthed } from '@/lib/admin/auth';
import { logout } from './actions';

export const metadata: Metadata = { title: 'Admin · ATTAR', robots: { index: false } };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const authed = await isAuthed();

  return (
    <html lang="en" dir="ltr">
      <body className="min-h-screen bg-ivory text-ink">
        <header className="border-b border-line bg-white">
          <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-5">
            <Link href="/admin" className="font-display text-lg font-semibold">
              ATTAR <span className="text-gold">Admin</span>
            </Link>
            <nav className="flex items-center gap-4 text-sm">
              <Link href="/ar" className="text-muted transition-colors hover:text-gold">
                View store ↗
              </Link>
              {authed ? (
                <form action={logout}>
                  <button className="rounded-full border border-line px-3 py-1.5 font-medium transition-colors hover:border-gold hover:text-gold">
                    Logout
                  </button>
                </form>
              ) : null}
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-5xl px-5 py-8">{children}</main>
      </body>
    </html>
  );
}
