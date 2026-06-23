import { clsx, type ClassValue } from 'clsx';
import type { CartItem } from '@/lib/types';

export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}

export function formatPrice(value: number): string {
  return new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(value);
}

export const FREE_SHIPPING_THRESHOLD = 2000;
export const SHIPPING_FLAT = 60;

export interface CartTotals {
  count: number;
  subtotal: number;
  shipping: number;
  total: number;
}

export function cartTotals(items: CartItem[]): CartTotals {
  const count = items.reduce((n, i) => n + i.qty, 0);
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FLAT;
  return { count, subtotal, shipping, total: subtotal + shipping };
}
