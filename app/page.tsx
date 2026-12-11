import Link from 'next/link';
import { ProductCard } from '@/components/ProductCard';
import { categories, getProducts } from '@/lib/products';

// Server Component: rendered at build time, so no JavaScript ships for this page's content.
export default function HomePage() {
  const topRated = getProducts({ sort: 'rating', inStock: true }).slice(0, 4);

  return (
    <>
      <section className="hero">
        <h1>Gear for people who build things</h1>
        <p className="muted">Laptops, monitors and accessories, picked for long coding sessions.</p>
        <Link href="/products" className="button">
          Browse all products
        </Link>
      </section>

      <section>
        <h2>Shop by category</h2>
        <div className="chips">
          {categories.map((c) => (
            <Link key={c.value} href={`/products?category=${c.value}`} className="chip">
              {c.label}
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2>Top rated</h2>
        <div className="grid">
          {topRated.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>
    </>
  );
}
