/** Pure cart logic: no React, so it's easy to unit test. */

export interface CartItem {
  slug: string;
  name: string;
  priceBani: number;
  quantity: number;
  maxQuantity: number;
}

export type CartAction =
  | { type: 'add'; item: Omit<CartItem, 'quantity'>; quantity?: number }
  | { type: 'setQuantity'; slug: string; quantity: number }
  | { type: 'remove'; slug: string }
  | { type: 'clear' }
  | { type: 'hydrate'; items: CartItem[] };

export const FREE_SHIPPING_THRESHOLD = 50_000; // 500 RON
export const SHIPPING_COST = 1_999;

export function cartReducer(items: CartItem[], action: CartAction): CartItem[] {
  switch (action.type) {
    case 'add': {
      const qty = action.quantity ?? 1;
      const existing = items.find((i) => i.slug === action.item.slug);
      if (existing) {
        return items.map((i) =>
          i.slug === action.item.slug ? { ...i, quantity: Math.min(i.quantity + qty, i.maxQuantity) } : i,
        );
      }
      return [...items, { ...action.item, quantity: Math.min(qty, action.item.maxQuantity) }];
    }
    case 'setQuantity':
      if (action.quantity <= 0) return items.filter((i) => i.slug !== action.slug);
      return items.map((i) =>
        i.slug === action.slug ? { ...i, quantity: Math.min(action.quantity, i.maxQuantity) } : i,
      );
    case 'remove':
      return items.filter((i) => i.slug !== action.slug);
    case 'clear':
      return [];
    case 'hydrate':
      return action.items;
  }
}

export function cartTotals(items: CartItem[]) {
  const subtotal = items.reduce((sum, i) => sum + i.priceBani * i.quantity, 0);
  const count = items.reduce((sum, i) => sum + i.quantity, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  return {
    count,
    subtotal,
    shipping,
    total: subtotal + shipping,
    remainingForFreeShipping: Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal),
  };
}

/** Validates data read from localStorage, which a user could have edited. */
export function parseStoredCart(raw: string | null): CartItem[] {
  if (!raw) return [];
  try {
    const data = JSON.parse(raw);
    if (!Array.isArray(data)) return [];
    return data.filter(
      (i): i is CartItem =>
        typeof i?.slug === 'string' &&
        typeof i?.name === 'string' &&
        Number.isInteger(i?.priceBani) &&
        Number.isInteger(i?.quantity) &&
        i.quantity > 0 &&
        Number.isInteger(i?.maxQuantity),
    );
  } catch {
    return [];
  }
}
