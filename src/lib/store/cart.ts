'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem } from '@/lib/types';

interface CartState {
  items: CartItem[];
  add: (item: CartItem) => void;
  remove: (productId: string, size: number) => void;
  updateQty: (productId: string, size: number, qty: number) => void;
  clear: () => void;
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      add: (item) => {
        const items = [...get().items];
        const idx = items.findIndex(
          (i) => i.productId === item.productId && i.size === item.size,
        );
        if (idx > -1) {
          items[idx] = { ...items[idx], qty: items[idx].qty + item.qty };
        } else {
          items.push(item);
        }
        set({ items });
      },
      remove: (productId, size) =>
        set({
          items: get().items.filter(
            (i) => !(i.productId === productId && i.size === size),
          ),
        }),
      updateQty: (productId, size, qty) =>
        set({
          items: get().items.map((i) =>
            i.productId === productId && i.size === size
              ? { ...i, qty: Math.max(1, qty) }
              : i,
          ),
        }),
      clear: () => set({ items: [] }),
    }),
    { name: 'attar-cart' },
  ),
);
