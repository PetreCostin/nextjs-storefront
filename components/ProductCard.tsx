import Link from 'next/link';
import { formatPrice } from '@/lib/format';
import type { Product } from '@/lib/products';

export function ProductThumb({ product, large = false }: { product: Product; large?: boolean }) {
  return (
    <div
      className={large ? 'thumb thumb-large' : 'thumb'}
      style={{ background: `linear-gradient(135deg, ${product.color}, #0f172a)` }}
      aria-hidden
    >
      {product.icon}
    </div>
  );
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.slug}`} className="card product-card">
      <ProductThumb product={product} />
      <div className="product-info">
        <h3>{product.name}</h3>
        <p className="muted">
          ★ {product.rating.toFixed(1)} · {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
        </p>
        <p className="price">{formatPrice(product.priceBani)}</p>
      </div>
    </Link>
  );
}
