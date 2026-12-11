export type Category = 'laptops' | 'audio' | 'accessories' | 'displays';

export interface Product {
  slug: string;
  name: string;
  category: Category;
  priceBani: number;
  rating: number; // 0-5
  stock: number;
  icon: string;
  color: string;
  description: string;
}

export const categories: { value: Category; label: string }[] = [
  { value: 'laptops', label: 'Laptops' },
  { value: 'audio', label: 'Audio' },
  { value: 'accessories', label: 'Accessories' },
  { value: 'displays', label: 'Displays' },
];

const products: Product[] = [
  { slug: 'ultrabook-14', name: 'Ultrabook 14"', category: 'laptops', priceBani: 549_900, rating: 4.7, stock: 8, icon: '💻', color: '#6366f1', description: 'Light 1.2 kg aluminium laptop with 16 GB RAM, 1 TB SSD and an all-day battery.' },
  { slug: 'dev-laptop-16', name: 'Developer Laptop 16"', category: 'laptops', priceBani: 789_900, rating: 4.8, stock: 3, icon: '🖥️', color: '#0ea5e9', description: '32 GB RAM, 14-core CPU and a 120 Hz display. Compiles large projects in seconds.' },
  { slug: 'student-laptop-15', name: 'Student Laptop 15"', category: 'laptops', priceBani: 279_900, rating: 4.2, stock: 15, icon: '🎓', color: '#22c55e', description: 'Good value for coursework: 16 GB RAM, 512 GB SSD, comfortable keyboard.' },
  { slug: 'anc-headphones', name: 'ANC Headphones', category: 'audio', priceBani: 129_900, rating: 4.6, stock: 20, icon: '🎧', color: '#f97316', description: 'Active noise cancelling, 30-hour battery, multipoint Bluetooth.' },
  { slug: 'wireless-earbuds', name: 'Wireless Earbuds', category: 'audio', priceBani: 59_900, rating: 4.3, stock: 0, icon: '🎵', color: '#ec4899', description: 'Small, water resistant and with a wireless charging case.' },
  { slug: 'desk-speakers', name: 'Desk Speakers', category: 'audio', priceBani: 74_900, rating: 4.1, stock: 6, icon: '🔊', color: '#a855f7', description: 'Compact 2.0 speakers with USB-C audio and a headphone output.' },
  { slug: 'mechanical-keyboard', name: 'Mechanical Keyboard', category: 'accessories', priceBani: 44_900, rating: 4.9, stock: 12, icon: '⌨️', color: '#14b8a6', description: 'Hot-swappable switches, aluminium case and per-key RGB lighting.' },
  { slug: 'ergonomic-mouse', name: 'Ergonomic Mouse', category: 'accessories', priceBani: 32_900, rating: 4.5, stock: 25, icon: '🖱️', color: '#eab308', description: 'Vertical design that reduces wrist strain during long coding sessions.' },
  { slug: 'usb-c-dock', name: 'USB-C Dock', category: 'accessories', priceBani: 89_900, rating: 4.0, stock: 9, icon: '🔌', color: '#64748b', description: '11-in-1 dock: dual HDMI, Ethernet, SD card reader and 100 W pass-through.' },
  { slug: '4k-monitor-27', name: '27" 4K Monitor', category: 'displays', priceBani: 189_900, rating: 4.6, stock: 5, icon: '🖼️', color: '#3b82f6', description: 'Sharp IPS panel with accurate colors, USB-C with 90 W charging.' },
  { slug: 'ultrawide-34', name: '34" Ultrawide', category: 'displays', priceBani: 299_900, rating: 4.4, stock: 2, icon: '📺', color: '#ef4444', description: 'Curved 3440×1440 panel: an IDE and a browser side by side.' },
  { slug: 'portable-monitor', name: 'Portable Monitor 15"', category: 'displays', priceBani: 99_900, rating: 3.9, stock: 11, icon: '📱', color: '#84cc16', description: 'A second screen powered over a single USB-C cable.' },
];

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

export interface ProductFilters {
  q?: string;
  category?: string;
  sort?: string;
  inStock?: boolean;
}

/** Filters and sorts products. Called from Server Components and the API route. */
export function getProducts(filters: ProductFilters = {}): Product[] {
  const q = filters.q?.trim().toLowerCase();
  let result = products.filter(
    (p) =>
      (!q || p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)) &&
      (!filters.category || p.category === filters.category) &&
      (!filters.inStock || p.stock > 0),
  );

  switch (filters.sort as SortOption) {
    case 'price-asc':
      result = [...result].sort((a, b) => a.priceBani - b.priceBani);
      break;
    case 'price-desc':
      result = [...result].sort((a, b) => b.priceBani - a.priceBani);
      break;
    case 'rating':
      result = [...result].sort((a, b) => b.rating - a.rating);
      break;
  }
  return result;
}

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getRelated(product: Product, limit = 3): Product[] {
  return products.filter((p) => p.category === product.category && p.slug !== product.slug).slice(0, limit);
}

export function getAllSlugs(): string[] {
  return products.map((p) => p.slug);
}
