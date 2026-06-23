'use client';
import { deleteProduct } from '@/app/admin/actions';

export function DeleteButton({ id, name }: { id: string; name: string }) {
  return (
    <form
      action={deleteProduct}
      onSubmit={(e) => {
        if (!confirm(`Delete "${name}"? This cannot be undone.`)) e.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button className="text-sm font-medium text-red-600 transition-colors hover:text-red-700">
        Delete
      </button>
    </form>
  );
}
