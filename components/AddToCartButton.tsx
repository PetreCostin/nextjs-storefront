'use client';

import { useState } from 'react';
import type { Product } from '@/lib/products';
import { useCart } from './CartProvider';

export function AddToCartButton({ product }: { product: Product }) {
  const { items, dispatch } = useCart();
  const [added, setAdded] = useState(false);
  const inCart = items.find((i) => i.slug === product.slug)?.quantity ?? 0;
  const soldOut = product.stock === 0;
  const atLimit = inCart >= product.stock;

  const add = () => {
    dispatch({
      type: 'add',
      item: { slug: product.slug, name: product.name, priceBani: product.priceBani, maxQuantity: product.stock },
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <button className="button" onClick={add} disabled={soldOut || atLimit}>
      {soldOut ? 'Out of stock' : atLimit ? 'Max quantity in cart' : added ? 'Added ✓' : 'Add to cart'}
    </button>
  );
}
