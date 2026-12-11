'use client';

import Link from 'next/link';
import { useCart } from '@/components/CartProvider';
import { formatPrice } from '@/lib/format';

export default function CartPage() {
  const { items, totals, dispatch } = useCart();

  if (items.length === 0) {
    return (
      <div className="empty">
        <h1>Your cart is empty</h1>
        <Link href="/products" className="button">
          Start shopping
        </Link>
      </div>
    );
  }

  return (
    <>
      <h1>Cart</h1>
      <div className="cart-layout">
        <ul className="cart-items">
          {items.map((item) => (
            <li key={item.slug} className="card cart-item">
              <Link href={`/products/${item.slug}`}>{item.name}</Link>
              <span className="muted">{formatPrice(item.priceBani)}</span>
              <div className="qty">
                <button
                  aria-label={`Decrease ${item.name}`}
                  onClick={() => dispatch({ type: 'setQuantity', slug: item.slug, quantity: item.quantity - 1 })}
                >
                  −
                </button>
                <span aria-live="polite">{item.quantity}</span>
                <button
                  aria-label={`Increase ${item.name}`}
                  disabled={item.quantity >= item.maxQuantity}
                  onClick={() => dispatch({ type: 'setQuantity', slug: item.slug, quantity: item.quantity + 1 })}
                >
                  +
                </button>
              </div>
              <strong>{formatPrice(item.priceBani * item.quantity)}</strong>
              <button className="link" onClick={() => dispatch({ type: 'remove', slug: item.slug })}>
                Remove
              </button>
            </li>
          ))}
        </ul>

        <aside className="card summary">
          <h2>Summary</h2>
          <dl>
            <dt>Subtotal</dt>
            <dd>{formatPrice(totals.subtotal)}</dd>
            <dt>Shipping</dt>
            <dd>{totals.shipping === 0 ? 'Free' : formatPrice(totals.shipping)}</dd>
            <dt className="total">Total</dt>
            <dd className="total">{formatPrice(totals.total)}</dd>
          </dl>
          {totals.remainingForFreeShipping > 0 && (
            <p className="muted">Add {formatPrice(totals.remainingForFreeShipping)} more for free shipping.</p>
          )}
          <button className="button" onClick={() => alert('Checkout is out of scope for this demo.')}>
            Checkout
          </button>
          <button className="link" onClick={() => dispatch({ type: 'clear' })}>
            Clear cart
          </button>
        </aside>
      </div>
    </>
  );
}
