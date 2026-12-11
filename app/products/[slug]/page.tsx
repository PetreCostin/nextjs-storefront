import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { AddToCartButton } from '@/components/AddToCartButton';
import { ProductCard, ProductThumb } from '@/components/ProductCard';
import { formatPrice } from '@/lib/format';
import { categories, getAllSlugs, getProduct, getRelated } from '@/lib/products';

type Params = Promise<{ slug: string }>;

// Every product page is pre-rendered at build time (static site generation).
export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const product = getProduct((await params).slug);
  if (!product) return { title: 'Product not found' };
  return {
    title: product.name,
    description: product.description,
    openGraph: { title: product.name, description: product.description },
  };
}

export default async function ProductPage({ params }: { params: Params }) {
  const product = getProduct((await params).slug);
  if (!product) notFound();

  const category = categories.find((c) => c.value === product.category);
  const related = getRelated(product);

  // Structured data so search engines can show price and rating.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    aggregateRating: { '@type': 'AggregateRating', ratingValue: product.rating, bestRating: 5 },
    offers: {
      '@type': 'Offer',
      price: (product.priceBani / 100).toFixed(2),
      priceCurrency: 'RON',
      availability: product.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
    },
  };

  return (
    <>
      <nav className="breadcrumbs muted" aria-label="Breadcrumb">
        <Link href="/products">Products</Link> /{' '}
        <Link href={`/products?category=${product.category}`}>{category?.label}</Link> / {product.name}
      </nav>

      <article className="product-detail">
        <ProductThumb product={product} large />
        <div>
          <h1>{product.name}</h1>
          <p className="muted">★ {product.rating.toFixed(1)} / 5</p>
          <p className="price price-large">{formatPrice(product.priceBani)}</p>
          <p>{product.description}</p>
          <p className={product.stock > 0 ? 'stock' : 'stock out'}>
            {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
          </p>
          <AddToCartButton product={product} />
        </div>
      </article>

      {related.length > 0 && (
        <section>
          <h2>You might also like</h2>
          <div className="grid">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}

      <script
        type="application/ld+json"
        // Escape "<" so product text can never close the script tag (XSS-safe JSON-LD).
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
    </>
  );
}
