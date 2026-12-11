import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { CartLink } from '@/components/CartLink';
import { CartProvider } from '@/components/CartProvider';
import './globals.css';

export const metadata: Metadata = {
  title: { default: 'DevGear Store', template: '%s · DevGear Store' },
  description: 'Laptops, monitors and accessories for developers.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <header className="site-header">
            <nav className="container nav">
              <Link href="/" className="logo">
                DevGear
              </Link>
              <div className="nav-links">
                <Link href="/products">Products</Link>
                <CartLink />
              </div>
            </nav>
          </header>
          <main className="container">{children}</main>
          <footer className="container footer muted">Demo store built with Next.js App Router</footer>
        </CartProvider>
      </body>
    </html>
  );
}
