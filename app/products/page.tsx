import type { Metadata } from 'next';
import { Suspense } from 'react';
import { FilterBar } from '@/components/FilterBar';
import { ProductCard } from '@/components/ProductCard';
import { getProducts } from '@/lib/products';

export const metadata: Metadata = { title: 'Products' };

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default async function ProductsPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const products = getProducts({
    q: first(params.q),
    category: first(params.category),
    sort: first(params.sort),
    inStock: first(params.inStock) === '1',
  });

  return (
    <>
      <h1>Products</h1>
      <Suspense>
        <FilterBar />
      </Suspense>
      <p className="muted" aria-live="polite">
        {products.length} {products.length === 1 ? 'product' : 'products'}
      </p>
      {products.length === 0 ? (
        <p className="empty">No products match your filters.</p>
      ) : (
        <div className="grid">
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      )}
    </>
  );
}
