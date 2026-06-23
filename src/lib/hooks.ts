'use client';
import { useEffect, useState } from 'react';

/**
 * Returns true once the component has mounted on the client.
 * Use it to gate values that come from persisted stores (cart / wishlist)
 * so server and client render the same markup and avoid hydration mismatch.
 */
export function useHydrated(): boolean {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    setHydrated(true);
  }, []);
  return hydrated;
}
