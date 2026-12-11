'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState, useTransition } from 'react';
import { categories } from '@/lib/products';

/**
 * Filters live in the URL (?q=&category=&sort=), so results are shareable,
 * bookmarkable and rendered on the server. This component only updates the URL.
 */
export function FilterBar() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const [query, setQuery] = useState(params.get('q') ?? '');

  const update = (key: string, value: string | null) => {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    startTransition(() => router.replace(`${pathname}?${next.toString()}`, { scroll: false }));
  };

  // Debounce typing so we don't re-render the server page on every keystroke.
  useEffect(() => {
    if (query === (params.get('q') ?? '')) return;
    const timer = setTimeout(() => update('q', query.trim() || null), 300);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  return (
    <div className="filters" data-pending={isPending || undefined}>
      <input
        type="search"
        placeholder="Search products…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Search products"
      />
      <select
        value={params.get('category') ?? ''}
        onChange={(e) => update('category', e.target.value || null)}
        aria-label="Category"
      >
        <option value="">All categories</option>
        {categories.map((c) => (
          <option key={c.value} value={c.value}>
            {c.label}
          </option>
        ))}
      </select>
      <select value={params.get('sort') ?? 'featured'} onChange={(e) => update('sort', e.target.value)} aria-label="Sort">
        <option value="featured">Featured</option>
        <option value="price-asc">Price: low to high</option>
        <option value="price-desc">Price: high to low</option>
        <option value="rating">Top rated</option>
      </select>
      <label className="checkbox">
        <input
          type="checkbox"
          checked={params.get('inStock') === '1'}
          onChange={(e) => update('inStock', e.target.checked ? '1' : null)}
        />
        In stock only
      </label>
    </div>
  );
}
