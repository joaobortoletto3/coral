'use client';

import { useState } from 'react';

export default function ClienteLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);

    const formatEmail = email.toLowerCase().trim();

    // 1. LOGIN DE ADMINISTRADOR
    if (formatEmail === 'admin@coralfood.com' && password === 'admin123') {
      document.cookie = "admin_session=true; path=/; max-age=14400";
      window.location.href = '/admin/pedidos';
      return;
    }

    // 2. LOGIN DE CLIENTE COMUM (Direto, simulado para não quebrar com banco fora do ar)
    if (formatEmail.includes('@') && password.length >= 4) {
      window.location.href = '/';
    } else {
      setError('Credenciais inválidas. Verifique o e-mail e a senha.');
      setLoading(false);
    }
  }

  return (
    <div style={{ backgroundColor: '#060b11', minHeight: '100vh', display: 'flex', flexDirection: 'column', fontFamily: 'sans-serif', color: '#fff' }}>
      

      {/* Caixa de Login Centralizada */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', paddingBottom: '60px' }}>
        <div style={{ backgroundColor: '#0d1622', padding: '48px', borderRadius: '12px', width: '100%', maxWidth: '460px', border: '1px solid rgba(255,255,255,0.03)', boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }}>
          <h2 style={{ margin: '0 0 8px 0', fontSize: '2.3rem', fontWeight: 'bold' }}>Login</h2>
          <p style={{ color: '#627d98', margin: '0 0 32px 0', fontSize: '1rem' }}>Entre com as suas credenciais de acesso</p>

          {error && (
            <div style={{ backgroundColor: 'rgba(239,68,68,0.1)', border: '1px solid #ef4444', color: '#ef4444', padding: '12px', borderRadius: '6px', marginBottom: '20px', fontSize: '0.95rem' }}>
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '0.95rem', color: '#9fb3c8' }}>Email</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="seuemail@exemplo.com" required style={{ backgroundColor: '#070c14', border: '1px solid #102a43', borderRadius: '6px', padding: '16px', color: '#fff', fontSize: '1rem', outline: 'none' }} />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '0.95rem', color: '#9fb3c8' }}>Senha</label>
              <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" required style={{ backgroundColor: '#070c14', border: '1px solid #102a43', borderRadius: '6px', padding: '16px', color: '#fff', fontSize: '1rem', outline: 'none' }} />
            </div>

            <button type="submit" disabled={loading} style={{ backgroundColor: '#00ced1', color: '#060b11', border: 'none', borderRadius: '6px', padding: '16px', fontSize: '1.1rem', fontWeight: 'bold', cursor: 'pointer', marginTop: '8px' }}>
              {loading ? 'Entrando...' : 'Entrar'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}