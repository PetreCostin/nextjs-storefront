'use client';

import Link from 'next/link';
import { useCart } from './CartProvider';

export function CartLink() {
  const { totals } = useCart();
  return (
    <Link href="/cart" className="cart-link" aria-label={`Cart, ${totals.count} items`}>
      🛒 <span className="badge">{totals.count}</span>
    </Link>
  );
}
