import { NextResponse, type NextRequest } from 'next/server';
import { getProducts } from '@/lib/products';

/** JSON API with the same filters as the products page: GET /api/products?q=&category=&sort=&inStock=1 */
export function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const products = getProducts({
    q: params.get('q') ?? undefined,
    category: params.get('category') ?? undefined,
    sort: params.get('sort') ?? undefined,
    inStock: params.get('inStock') === '1',
  });
  return NextResponse.json(
    { data: products, count: products.length },
    { headers: { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300' } },
  );
}
