'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError('');

    const response = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    const payload = await response.json();
    if (!response.ok) {
      setError(payload.error || 'Login failed');
      return;
    }

    router.push('/admin');
  };

  return (
    <div className="page-shell">
      <main className="container section">
        <div className="admin-box">
          <h2 style={{ marginTop: 0 }}>Admin Login</h2>
          <form onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="admin-email">Email</label>
              <input id="admin-email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="field">
              <label htmlFor="admin-password">Password</label>
              <input id="admin-password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
            {error ? <div style={{ color: '#b11d2f', fontSize: '0.9rem' }}>{error}</div> : null}
            <div className="form-actions">
              <button className="primary-button" type="submit">Login</button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
