# DevGear Storefront (Next.js)

![CI](https://github.com/PetreCostin/nextjs-storefront/actions/workflows/ci.yml/badge.svg)

An e-commerce storefront built with the **Next.js App Router**, **React Server Components** and **TypeScript**. The focus is frontend architecture: deciding what renders on the server and what runs on the client, keeping state in the URL, and shipping as little JavaScript as possible.

## Features

- Product listing with **search, category filter, sorting and an in-stock toggle**. Filters live in the URL, so results are shareable and bookmarkable and render on the server
- **Static generation** of every product page (`generateStaticParams`) with per-page SEO metadata, Open Graph tags and **schema.org JSON-LD**
- **Cart** with React Context and `useReducer`. It's saved to `localStorage`, stays in sync across tabs, and validates stored data on load
- Stock limits enforced in the cart, plus a free-shipping progress message
- Debounced search with `useTransition`, so the UI stays responsive while the server renders
- Loading skeletons (`loading.tsx`), a custom 404 page and an error boundary
- JSON route handler `GET /api/products` with CDN cache headers
- Money stored as integers (bani) and formatted with `Intl.NumberFormat('ro-RO')`
- Responsive, accessible markup (labels, `aria-live`, breadcrumbs)

## Rendering strategy

| Route | Rendering | Why |
| --- | --- | --- |
| `/` | Static (build time) | Same for everyone |
| `/products/[slug]` | SSG, 12 pages pre-rendered | Fast, SEO-friendly, cacheable on a CDN |
| `/products` | Dynamic server rendering | Depends on the search params |
| `/cart` | Client component | Per-user state stored in the browser |
| `/api/products` | Route handler | JSON for other clients |

Only small interactive pieces are Client Components (`FilterBar`, `AddToCartButton`, `CartLink`, the cart page). Product grids, cards and detail pages are Server Components and send no JavaScript for their content.

## Getting started

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

Deploying to Vercel takes no configuration: import the repository and deploy.

## Project structure

```
app/
  layout.tsx                 header, cart provider, metadata template
  page.tsx                   home (static)
  products/page.tsx          listing (reads searchParams on the server)
  products/[slug]/page.tsx   detail (SSG + metadata + JSON-LD)
  cart/page.tsx              cart (client)
  api/products/route.ts      JSON API
components/                  ProductCard, FilterBar, CartProvider, ...
lib/
  products.ts                data + filtering/sorting (shared by pages and API)
  cart.ts                    pure cart reducer and totals (unit tested)
  format.ts                  currency formatting
tests/                       Vitest unit tests
```

## Testing

```bash
npm test
```

## License

MIT
