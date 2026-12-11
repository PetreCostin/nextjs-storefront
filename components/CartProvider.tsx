'use client';

import { createContext, useContext, useEffect, useMemo, useReducer, useRef, type ReactNode } from 'react';
import { cartReducer, cartTotals, parseStoredCart, type CartAction, type CartItem } from '@/lib/cart';

const STORAGE_KEY = 'storefront-cart';

interface CartContextValue {
  items: CartItem[];
  totals: ReturnType<typeof cartTotals>;
  dispatch: (action: CartAction) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, dispatch] = useReducer(cartReducer, []);
  const hydrated = useRef(false);

  // Load the saved cart after the first render, so the server HTML and the
  // first client render match (no hydration mismatch).
  useEffect(() => {
    dispatch({ type: 'hydrate', items: parseStoredCart(localStorage.getItem(STORAGE_KEY)) });
    hydrated.current = true;
  }, []);

  useEffect(() => {
    if (hydrated.current) localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  // Keep several open tabs in sync.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) dispatch({ type: 'hydrate', items: parseStoredCart(e.newValue) });
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const value = useMemo(() => ({ items, totals: cartTotals(items), dispatch }), [items]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>');
  return ctx;
}
