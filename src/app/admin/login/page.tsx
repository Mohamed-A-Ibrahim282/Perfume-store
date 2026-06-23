import { redirect } from 'next/navigation';
import { login } from '../actions';
import { isAuthed, adminConfigured } from '@/lib/admin/auth';

export const dynamic = 'force-dynamic';

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  if (await isAuthed()) redirect('/admin');
  const { error } = await searchParams;

  if (!adminConfigured()) {
    return (
      <div className="mx-auto max-w-md rounded-2xl border border-line bg-white p-8 text-center">
        <h1 className="font-display text-2xl">Admin not configured</h1>
        <p className="mt-3 text-sm text-muted">
          Set <code className="rounded bg-sand px-1.5 py-0.5">ADMIN_PASSWORD</code> (and the Supabase
          keys) in <code className="rounded bg-sand px-1.5 py-0.5">.env.local</code>, then restart.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-sm">
      <h1 className="font-display text-2xl">Admin login</h1>
      <p className="mt-1 text-sm text-muted">Enter the dashboard password.</p>
      <form action={login} className="mt-6 space-y-3">
        <input
          type="password"
          name="password"
          required
          autoFocus
          placeholder="Password"
          className="h-12 w-full rounded-xl border border-line bg-white px-4 text-sm focus:border-gold"
        />
        {error ? <p className="text-sm text-red-600">Wrong password. Try again.</p> : null}
        <button
          type="submit"
          className="h-12 w-full rounded-full bg-ink text-sm font-medium text-ivory transition-colors hover:bg-gold hover:text-ink"
        >
          Log in
        </button>
      </form>
    </div>
  );
}
