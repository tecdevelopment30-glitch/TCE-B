'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/components/StoreProvider';
import { CartDrawer } from '@/components/CartDrawer';
import { formatPrice } from '@/lib/utils';
import type { OrderInput } from '@/types';

const defaultForm: OrderInput = {
  fullName: '',
  address: '',
  phoneNumber: '',
  whatsappNumber: '',
};

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, clearCart } = useCart();
  const [form, setForm] = useState<OrderInput>(defaultForm);
  const [submitted, setSubmitted] = useState(false);

  const total = useMemo(() => subtotal, [subtotal]);

  const updateField = (field: keyof OrderInput, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const canSubmit = form.fullName.trim() && form.address.trim() && form.phoneNumber.trim();

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!canSubmit) return;

    const orderInfo = {
      id: `ORD-${Date.now()}`,
      customer: form,
      items,
      total,
      createdAt: new Date().toISOString(),
    };

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          items: items.map((item) => ({
            id: item.id,
            title: item.title,
            price: item.price,
            quantity: item.quantity,
          })),
          total,
        }),
      });

      if (!response.ok) {
        throw new Error('Order submission failed');
      }

      localStorage.setItem('tceb-last-order', JSON.stringify(orderInfo));
      clearCart();
      setSubmitted(true);
      setTimeout(() => router.push('/'), 2000);
    } catch (error) {
      console.error(error);
      alert('Could not submit the order. Please try again.');
    }
  };

  if (submitted) {
    return (
      <div className="page-shell">
        <main className="container section" style={{ display: 'grid', placeItems: 'center', minHeight: '80vh' }}>
          <div className="panel checkout-success">
            <h2>Thank you for your order.</h2>
            <p>We have received your request and will contact you as soon as possible.</p>
          </div>
        </main>
      </div>
    );
  }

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
        <div className="page-hero">
          <h1>Checkout</h1>
        </div>

        <div className="layout-row">
          <form className="panel checkout-form" onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="fullName">Full Name</label>
              <input
                id="fullName"
                value={form.fullName}
                onChange={(e) => updateField('fullName', e.target.value)}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="address">Address</label>
              <input
                id="address"
                value={form.address}
                onChange={(e) => updateField('address', e.target.value)}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="phone">Phone Number</label>
              <input
                id="phone"
                value={form.phoneNumber}
                onChange={(e) => updateField('phoneNumber', e.target.value)}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="whatsapp">WhatsApp Number (Optional)</label>
              <input
                id="whatsapp"
                value={form.whatsappNumber ?? ''}
                onChange={(e) => updateField('whatsappNumber', e.target.value)}
              />
            </div>

            <div className="form-actions">
              <button className="primary-button" type="submit" disabled={!canSubmit}>
                Place Order
              </button>
            </div>
          </form>

          <aside className="panel summary-box">
            <h3>Order Summary</h3>
            <ul className="summary-list">
              {items.length === 0 ? (
                <li>Cart is empty.</li>
              ) : (
                items.map((item) => (
                  <li key={item.id}>
                    <span>
                      {item.title} x {item.quantity}
                    </span>
                    <strong>{formatPrice(item.price * item.quantity)}</strong>
                  </li>
                ))
              )}
            </ul>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontWeight: 700 }}>
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
          </aside>
        </div>
      </main>

      <CartDrawer />
    </div>
  );
}
