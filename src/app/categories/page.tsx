import Link from 'next/link';
import { CartDrawer } from '@/components/CartDrawer';

const categories = [
  { name: 'Clothing', image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80' },
  { name: 'Electronics', image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=80' },
  { name: 'Home Products', image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80' },
  { name: 'Beauty & Personal Care', image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80' },
];

export default function CategoriesPage() {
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
          <h2>Categories</h2>
          <p>Discover our handpicked collections for everyday living.</p>
        </div>
        <div className="category-grid">
          {categories.map((category) => (
            <article key={category.name} className="category-card">
              <img src={category.image} alt={category.name} />
              <div className="content">
                <h3>{category.name}</h3>
                <Link href="/shop" className="secondary-button" style={{ display: 'inline-flex', justifyContent: 'center' }}>
                  Shop Now
                </Link>
              </div>
            </article>
          ))}
        </div>
      </main>

      <CartDrawer />
    </div>
  );
}
