import { describe, expect, it } from 'vitest';
import { formatPrice } from '@/lib/format';
import { getProduct, getProducts, getRelated } from '@/lib/products';

describe('getProducts', () => {
  it('filters by category and search text (case-insensitive)', () => {
    expect(getProducts({ category: 'displays' }).every((p) => p.category === 'displays')).toBe(true);
    expect(getProducts({ q: 'MECHANICAL' }).map((p) => p.slug)).toEqual(['mechanical-keyboard']);
    // Search covers descriptions too: the student laptop mentions its keyboard.
    expect(getProducts({ q: 'keyboard' }).map((p) => p.slug)).toEqual(['student-laptop-15', 'mechanical-keyboard']);
    expect(getProducts({ q: 'nothing-matches-this' })).toEqual([]);
  });

  it('sorts by price and rating', () => {
    const asc = getProducts({ sort: 'price-asc' }).map((p) => p.priceBani);
    expect(asc).toEqual([...asc].sort((a, b) => a - b));
    const rating = getProducts({ sort: 'rating' }).map((p) => p.rating);
    expect(rating).toEqual([...rating].sort((a, b) => b - a));
  });

  it('can hide out-of-stock products', () => {
    expect(getProducts({ inStock: true }).some((p) => p.stock === 0)).toBe(false);
  });

  it('ignores unknown sort values', () => {
    expect(getProducts({ sort: 'drop table' })).toHaveLength(getProducts().length);
  });
});

describe('product helpers', () => {
  it('finds related products in the same category', () => {
    const product = getProduct('ultrabook-14')!;
    const related = getRelated(product);
    expect(related.length).toBeGreaterThan(0);
    expect(related.every((p) => p.category === 'laptops' && p.slug !== product.slug)).toBe(true);
  });

  it('formats prices in RON', () => {
    expect(formatPrice(549_900).replace(/\s/g, ' ')).toBe('5.499,00 RON');
  });
});
