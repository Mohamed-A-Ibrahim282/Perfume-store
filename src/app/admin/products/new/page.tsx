import Link from 'next/link';
import { redirect } from 'next/navigation';
import { isAuthed } from '@/lib/admin/auth';
import { ProductForm } from '@/components/admin/ProductForm';

export const dynamic = 'force-dynamic';

export default async function NewProductPage() {
  if (!(await isAuthed())) redirect('/admin/login');

  return (
    <div>
      <Link href="/admin" className="text-sm text-muted hover:text-gold">
        ← Back
      </Link>
      <h1 className="mt-3 font-display text-2xl">New product</h1>
      <div className="mt-6">
        <ProductForm />
      </div>
    </div>
  );
}
