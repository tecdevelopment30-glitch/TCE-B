'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, ShoppingCart, UserRound } from 'lucide-react';
import Link from 'next/link';
import { CartDrawer } from '@/components/CartDrawer';
import { ProductCard } from '@/components/ProductCard';
import { useCart } from '@/components/StoreProvider';
import { defaultProducts, siteConfig } from '@/lib/site';
import { formatPrice } from '@/lib/utils';

const categoryCards = [
  {
    name: 'Clothing',
    description: 'Elevated essentials built for everyday movement.',
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Electronics',
    description: 'Smart gadgets designed for seamless daily life.',
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Home Products',
    description: 'Thoughtful pieces that bring calm and style home.',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Beauty & Personal Care',
    description: 'Clean routines for confidence and self-care.',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80',
  },
];

export default function HomePage() {
  const { openCart, totalItems } = useCart();
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const products = useMemo(() => defaultProducts.filter((p) => p.featured), [ ]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [background, setBackground] = useState(products[0]?.color ?? '#f5d0c5');

  useEffect(() => {
    const current = products[activeIndex];
    if (current?.color) {
      setBackground(current.color);
    }
  }, [activeIndex, products]);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;

    const updateActive = () => {
      const rect = element.getBoundingClientRect();
      const progress = Math.min(Math.max((window.innerHeight - rect.top) / (window.innerHeight + rect.height / 2), 0), 1);
      const total = products.length;
      const segment = progress * total;
      const rawIndex = Math.min(Math.max(Math.floor(segment), 0), total - 1);
      setActiveIndex(rawIndex);
    };

    const onScroll = () => {
      updateActive();
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [products.length]);

  const activeProduct = products[activeIndex] ?? products[0];

  return (
    <div className="page-shell">
      <header className="navbar" style={{ background: 'rgba(255,255,255,0.18)' }}>
        <div className="nav-inner">
          <div className="logo">TCE-B</div>
          <nav className="nav-links" aria-label="Main navigation">
            {siteConfig.navItems.map((item) => (
              <Link key={item.label} href={item.href}>{item.label}</Link>
            ))}
          </nav>
          <div className="nav-icons">
            <button className="icon-button" aria-label="Search product">
              <Search size={17} />
            </button>
            <button className="icon-button" aria-label="Open cart" onClick={openCart} style={{ position: 'relative' }}>
              <ShoppingCart size={17} />
              {totalItems > 0 && <span className="badge">{totalItems}</span>}
            </button>
            <button className="icon-button" aria-label="Profile">
              <UserRound size={17} />
            </button>
          </div>
        </div>
      </header>

      <main>
        <section ref={sectionRef} className="featured-shell" style={{ background }}>
          <div className="featured-sticky" style={{ background }}>
            <div className="featured-inner">
              <div className="featured-copy">
                <div className="eyebrow">Curated essentials</div>
                <h1>{activeProduct?.title}</h1>
                <p>{activeProduct?.description}</p>
                <div className="featured-actions">
                  <Link href="/shop" className="primary-button" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                    Shop now <ArrowRight size={16} />
                  </Link>
                  <button className="secondary-button" onClick={() => openCart()}>Add to Cart</button>
                </div>
                <div style={{ marginTop: 28, fontWeight: 700, fontSize: '1.25rem' }}>
                  {formatPrice(activeProduct?.price ?? 0)}
                </div>
              </div>

              <div className="featured-visual" aria-live="polite">
                {products.map((product, index) => {
                  const isActive = index === activeIndex;
                  const offset = index - activeIndex;
                  return (
                    <div
                      key={product.id}
                      className="featured-product-card"
                      style={{
                        opacity: isActive ? 1 : 0,
                        transform: `translate3d(${offset * 18}px, ${Math.abs(offset) * 22}px, 0) rotateY(${offset * 12}deg) scale(${isActive ? 1 : 0.95})`,
                        zIndex: isActive ? 10 : 0,
                      }}
                    >
                      <img src={product.image} alt={product.title} />
                      <div className="overlay" />
                      <div className="product-meta">
                        <div>
                          <div className="muted" style={{ color: 'rgba(255,255,255,0.7)', marginBottom: 6 }}>Trending</div>
                          <h3>{product.title}</h3>
                        </div>
                        <div style={{ fontWeight: 700 }}>{formatPrice(product.price)}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-header">
              <h2>Featured Categories</h2>
              <p>Curated collections to match every part of your lifestyle.</p>
            </div>
            <div className="category-grid">
              {categoryCards.map((category) => (
                <article key={category.name} className="category-card">
                  <img src={category.image} alt={category.name} />
                  <div className="content">
                    <h3>{category.name}</h3>
                    <p>{category.description}</p>
                    <Link href="/categories" className="secondary-button" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', padding: '12px 18px' }}>
                      Shop Now
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-header">
              <h2>Best Sellers</h2>
              <p>Popular picks chosen for style, comfort, and everyday performance.</p>
            </div>
            <div className="product-grid">
              {defaultProducts.slice(0, 8).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      </main>

      <CartDrawer />
    </div>
  );
}
