import Link from 'next/link';
import { redirect } from 'next/navigation';
import { isAuthed } from '@/lib/admin/auth';
import { getAllProducts, getBrands } from '@/lib/api';
import { ProductForm } from '@/components/admin/ProductForm';

export const dynamic = 'force-dynamic';

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  if (!(await isAuthed())) redirect('/admin/login');
  const { id } = await params;

  const [products, brands] = await Promise.all([getAllProducts(), getBrands()]);
  const product = products.find((p) => p.id === id);
  if (!product) {
    return (
      <div>
        <Link href="/admin" className="text-sm text-muted hover:text-gold">
          ← Back
        </Link>
        <p className="mt-6 text-muted">Product not found.</p>
      </div>
    );
  }
  const brandName = brands.find((b) => b.id === product.brandId)?.name.en ?? product.brandId;

  return (
    <div>
      <Link href="/admin" className="text-sm text-muted hover:text-gold">
        ← Back
      </Link>
      <h1 className="mt-3 font-display text-2xl">Edit · {product.name.en}</h1>
      <div className="mt-6">
        <ProductForm product={product} brandName={brandName} />
      </div>
    </div>
  );
}
