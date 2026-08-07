import { CartDrawer } from '@/components/CartDrawer';

export default function ContactPage() {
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
          <h2>Contact</h2>
          <p>We’re here to help with orders, support, and product questions.</p>
        </div>
        <div className="contact-grid">
          <div className="panel contact-card">
            <h3>Customer Support</h3>
            <p>Email: hello@tce-b.com</p>
            <p>Phone: +1 (555) 014-8791</p>
            <p>Hours: Monday to Saturday, 9:00 AM – 6:00 PM</p>
          </div>
          <div className="panel contact-card">
            <h3>Store Address</h3>
            <p>8 Mercer Street</p>
            <p>New York, NY 10013</p>
            <p>United States</p>
          </div>
        </div>
      </main>

      <CartDrawer />
    </div>
  );
}
