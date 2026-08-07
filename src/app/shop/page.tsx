import { ProductCard } from '@/components/ProductCard';
import { defaultProducts } from '@/lib/site';
import { CartDrawer } from '@/components/CartDrawer';

export default function ShopPage() {
  return (
    <div className="page-shell">
      <header className="navbar">
        <div className="nav-inner">
          <a href="/" className="logo">TCE-B</a>
          <nav className="nav-links" aria-label="Main navigation">
            <a href="/">Home</a>
            <a href="/shop">Shop</a>
            <a href="/categories">Categories</a>
            <a href="/contact">Contact</a>
          </nav>
        </div>
      </header>

      <main className="container section">
        <div className="section-header">
          <h2>Shop</h2>
          <p>Browse our essentials across all categories.</p>
        </div>
        <div className="product-grid">
          {defaultProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </main>

      <CartDrawer />
    </div>
  );
}
