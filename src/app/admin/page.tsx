'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { defaultProducts } from '@/lib/site';
import type { Product } from '@/types';

const emptyProductForm = {
  title: '',
  description: '',
  price: 0,
  category: 'Clothing',
  image: '',
  featured: false,
};

export default function AdminDashboardPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [products, setProducts] = useState<Product[]>(defaultProducts);
  const [form, setForm] = useState(emptyProductForm);

  useEffect(() => {
    const token = localStorage.getItem('tceb-admin-token');
    if (!token) {
      router.push('/admin/login');
      return;
    }

    fetch('/api/products')
      .then((response) => response.json())
      .then((payload) => {
        if (payload.products) setProducts(payload.products);
      })
      .catch(() => setProducts(defaultProducts))
      .finally(() => setIsLoading(false));
  }, [router]);

  const handleChange = (field: string, value: string | number | boolean) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const uploadForm = new FormData();
    uploadForm.append('file', file);

    const response = await fetch('/api/upload', {
      method: 'POST',
      body: uploadForm,
    });

    const payload = await response.json();
    if (response.ok && payload.url) {
      setForm((prev) => ({ ...prev, image: payload.url }));
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const payload = {
      ...form,
      id: `prod-${Date.now()}`,
    };

    const response = await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      const result = await response.json();
      setProducts((prev) => [...prev, result.product]);
      setForm(emptyProductForm);
    }
  };

  const handleDelete = async (id: string) => {
    const response = await fetch(`/api/products?id=${id}`, { method: 'DELETE' });
    if (response.ok) {
      setProducts((prev) => prev.filter((product) => product.id !== id));
    }
  };

  if (isLoading) {
    return <div className="page-shell"><main className="container section">Loading...</main></div>;
  }

  return (
    <div className="page-shell">
      <main className="container section">
        <h1>Admin Dashboard</h1>
        <div className="layout-row">
          <form className="panel checkout-form" onSubmit={handleSubmit}>
            <div className="field">
              <label>Title</label>
              <input value={form.title} onChange={(e) => handleChange('title', e.target.value)} required />
            </div>
            <div className="field">
              <label>Description</label>
              <textarea value={form.description} onChange={(e) => handleChange('description', e.target.value)} required />
            </div>
            <div className="field">
              <label>Price</label>
              <input type="number" min="0" value={form.price} onChange={(e) => handleChange('price', Number(e.target.value))} required />
            </div>
            <div className="field">
              <label>Category</label>
              <select value={form.category} onChange={(e) => handleChange('category', e.target.value)}>
                <option>Clothing</option>
                <option>Electronics</option>
                <option>Home Products</option>
                <option>Beauty &amp; Personal Care</option>
              </select>
            </div>
            <div className="field">
              <label>Image URL</label>
              <input value={form.image} onChange={(e) => handleChange('image', e.target.value)} placeholder="https://..." />
            </div>
            <div className="field">
              <label htmlFor="image-upload">Upload image from device</label>
              <input id="image-upload" type="file" accept="image/*" onChange={handleFileUpload} />
            </div>
            <div className="field">
              <label>
                <input type="checkbox" checked={form.featured} onChange={(e) => handleChange('featured', e.target.checked)} /> Featured product
              </label>
            </div>
            <div className="form-actions">
              <button className="primary-button" type="submit">Add Product</button>
            </div>
          </form>

          <div className="panel summary-box">
            <h3>Current Products</h3>
            <ul className="summary-list">
              {products.map((product) => (
                <li key={product.id}>
                  <span>{product.title}</span>
                  <button className="ghost-button" onClick={() => handleDelete(product.id)}>Delete</button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}
