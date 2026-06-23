import Link from 'next/link';
import { redirect } from 'next/navigation';
import { isAuthed } from '@/lib/admin/auth';
import { serviceConfigured } from '@/lib/supabase/server';
import { getAllProducts } from '@/lib/api';
import { formatPrice } from '@/lib/utils';
import { DeleteButton } from '@/components/admin/DeleteButton';

export const dynamic = 'force-dynamic';

export default async function AdminHome() {
  if (!(await isAuthed())) redirect('/admin/login');

  const products = await getAllProducts();
  const writable = serviceConfigured();

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl">Products</h1>
          <p className="mt-1 text-sm text-muted">{products.length} items</p>
        </div>
        <Link
          href="/admin/products/new"
          className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-ivory transition-colors hover:bg-gold hover:text-ink"
        >
          + New product
        </Link>
      </div>

      {!writable ? (
        <div className="mt-5 rounded-xl border border-gold/40 bg-gold/10 p-4 text-sm">
          Supabase write key is missing. Set <code>NEXT_PUBLIC_SUPABASE_URL</code>,{' '}
          <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> and <code>SUPABASE_SERVICE_ROLE_KEY</code> in{' '}
          <code>.env.local</code> and run <code>supabase/schema.sql</code> to enable editing. (Showing
          local catalogue for now.)
        </div>
      ) : null}

      <div className="mt-6 overflow-x-auto rounded-2xl border border-line bg-white">
        <table className="w-full text-sm">
          <thead className="border-b border-line text-left text-xs uppercase tracking-wider text-muted">
            <tr>
              <th className="px-4 py-3 font-semibold">Name</th>
              <th className="px-4 py-3 font-semibold">Brand</th>
              <th className="px-4 py-3 font-semibold">Category</th>
              <th className="px-4 py-3 font-semibold">Price</th>
              <th className="px-4 py-3 font-semibold">Stock</th>
              <th className="px-4 py-3 font-semibold"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {products.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-muted">
                  No products yet. Click “New product” to add one.
                </td>
              </tr>
            ) : (
              products.map((p) => (
                <tr key={p.id} className="hover:bg-sand/40">
                  <td className="px-4 py-3 font-medium">{p.name.en}</td>
                  <td className="px-4 py-3 text-muted">{p.brandId}</td>
                  <td className="px-4 py-3 text-muted">{p.categoryId}</td>
                  <td className="px-4 py-3">
                    {formatPrice(p.salePrice ?? p.price)}
                    {p.salePrice ? (
                      <span className="ms-1 text-xs text-muted line-through">{formatPrice(p.price)}</span>
                    ) : null}
                  </td>
                  <td className="px-4 py-3">{p.stock}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-4">
                      <Link
                        href={`/admin/products/${p.id}/edit`}
                        className="text-sm font-medium text-gold hover:text-goldDark"
                      >
                        Edit
                      </Link>
                      <DeleteButton id={p.id} name={p.name.en} />
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
