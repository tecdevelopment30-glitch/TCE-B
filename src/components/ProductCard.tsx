'use client';

import { formatPrice } from '@/lib/utils';
import type { Product } from '@/types';
import { useCart } from '@/components/StoreProvider';

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  return (
    <article className="product-card">
      <img src={product.image} alt={product.title} />
      <div className="card-body">
        <h3>{product.title}</h3>
        <div className="muted">{product.category}</div>
        <div className="price-row">
          <span className="price">{formatPrice(product.price)}</span>
          <button className="primary-button" onClick={() => addItem(product)}>
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}
