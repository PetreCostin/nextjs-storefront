import { describe, expect, it } from 'vitest';
import { cartReducer, cartTotals, FREE_SHIPPING_THRESHOLD, parseStoredCart, SHIPPING_COST, type CartItem } from '@/lib/cart';

const keyboard = { slug: 'kb', name: 'Keyboard', priceBani: 20_000, maxQuantity: 3 };
const mouse = { slug: 'ms', name: 'Mouse', priceBani: 5_000, maxQuantity: 10 };

describe('cartReducer', () => {
  it('adds new items and increments existing ones', () => {
    let cart = cartReducer([], { type: 'add', item: keyboard });
    cart = cartReducer(cart, { type: 'add', item: keyboard });
    cart = cartReducer(cart, { type: 'add', item: mouse, quantity: 2 });
    expect(cart.map((i) => [i.slug, i.quantity])).toEqual([
      ['kb', 2],
      ['ms', 2],
    ]);
  });

  it('never exceeds available stock', () => {
    let cart = cartReducer([], { type: 'add', item: keyboard, quantity: 5 });
    expect(cart[0]!.quantity).toBe(3);
    cart = cartReducer(cart, { type: 'setQuantity', slug: 'kb', quantity: 99 });
    expect(cart[0]!.quantity).toBe(3);
  });

  it('removes an item when its quantity drops to zero', () => {
    const cart = cartReducer([{ ...keyboard, quantity: 1 }], { type: 'setQuantity', slug: 'kb', quantity: 0 });
    expect(cart).toEqual([]);
  });

  it('does not mutate the previous state', () => {
    const before: CartItem[] = [{ ...keyboard, quantity: 1 }];
    const after = cartReducer(before, { type: 'add', item: keyboard });
    expect(before[0]!.quantity).toBe(1);
    expect(after).not.toBe(before);
  });
});

describe('cartTotals', () => {
  it('charges shipping below the free-shipping threshold', () => {
    const totals = cartTotals([{ ...mouse, quantity: 2 }]);
    expect(totals).toMatchObject({ count: 2, subtotal: 10_000, shipping: SHIPPING_COST });
    expect(totals.total).toBe(10_000 + SHIPPING_COST);
    expect(totals.remainingForFreeShipping).toBe(FREE_SHIPPING_THRESHOLD - 10_000);
  });

  it('ships free at or above the threshold, and an empty cart costs nothing', () => {
    expect(cartTotals([{ ...keyboard, quantity: 3 }]).shipping).toBe(0);
    expect(cartTotals([]).total).toBe(0);
  });
});

describe('parseStoredCart', () => {
  it('ignores corrupted or tampered localStorage data', () => {
    expect(parseStoredCart(null)).toEqual([]);
    expect(parseStoredCart('not json')).toEqual([]);
    expect(parseStoredCart('{"a":1}')).toEqual([]);
    const valid = { ...keyboard, quantity: 1 };
    const raw = JSON.stringify([valid, { slug: 'x', quantity: -5 }, { ...valid, priceBani: '1' }]);
    expect(parseStoredCart(raw)).toEqual([valid]);
  });
});
