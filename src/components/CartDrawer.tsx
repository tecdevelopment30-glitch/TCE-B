'use client';

import Link from 'next/link';
import { ShoppingCart, Minus, Plus, X } from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import { useCart } from '@/components/StoreProvider';

export function CartDrawer() {
  const { items, isCartOpen, closeCart, removeItem, updateQuantity, subtotal, totalItems } = useCart();

  return (
    <>
      <div
        className={`overlay ${isCartOpen ? 'visible' : ''}`}
        onClick={closeCart}
        aria-hidden="true"
      />
      <aside className={`cart-sidebar ${isCartOpen ? 'open' : ''}`} aria-label="Shopping cart">
        <div className="cart-header" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <ShoppingCart size={20} />
            <strong>Cart ({totalItems})</strong>
          </div>
          <button className="icon-button" onClick={closeCart} aria-label="Close cart">
            <X size={16} />
          </button>
        </div>

        <div className="cart-items">
          {items.length === 0 ? (
            <div className="empty-state">Your cart is empty.</div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.title} />
                <div>
                  <h4>{item.title}</h4>
                  <div className="muted">{formatPrice(item.price)}</div>
                  <div className="qty-box">
                    <div className="qty-controls">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)} aria-label={`Decrease quantity for ${item.title}`}>
                        <Minus size={14} />
                      </button>
                      <span style={{ minWidth: 26, textAlign: 'center', display: 'inline-block' }}>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} aria-label={`Increase quantity for ${item.title}`}>
                        <Plus size={14} />
                      </button>
                    </div>
                    <button className="ghost-button" onClick={() => removeItem(item.id)}>
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="cart-footer">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 18 }}>
            <span>Subtotal</span>
            <strong>{formatPrice(subtotal)}</strong>
          </div>
          <Link href="/checkout" className="primary-button" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '100%' }} onClick={closeCart}>
            Checkout
          </Link>
        </div>
      </aside>
    </>
  );
}
