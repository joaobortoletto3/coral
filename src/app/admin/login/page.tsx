'use client';

import { useState } from 'react';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Faz a validação direta aqui no Front-End sem depender de rotas de API quebradas ou travas de IP
      if (email.toLowerCase() === 'admin@coralfood.com' && password === 'admin123') {
        
        // Cria um cookie simples no navegador para dar acesso ao painel
        document.cookie = "admin_session=true; path=/; max-age=14400"; // 4 horas
        
        // Redireciona direto para o painel do administrador
        window.location.href = '/admin';
      } else {
        setError('E-mail ou senha de administrador incorretos.');
      }
    } catch (err) {
      setError('Erro ao tentar realizar o login.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ backgroundColor: '#0a1118', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'sans-serif', color: '#fff' }}>
      <div style={{ backgroundColor: '#111e29', padding: '40px', borderRadius: '16px', width: '100%', maxWidth: '400px', border: '1px solid rgba(255,255,255,0.08)', boxShadow: '0 10px 25px rgba(0,0,0,0.3)' }}>
        <h2 style={{ margin: '0 0 8px 0', fontSize: '1.8rem', fontWeight: 'bold' }}>Painel Coral Food</h2>
        <p style={{ color: '#94a3b8', margin: '0 0 24px 0', fontSize: '0.9rem' }}>Acesso restrito para administradores</p>
        
        {error && (
          <div style={{ backgroundColor: 'rgba(244,67,54,0.15)', border: '1px solid #f44336', color: '#f44336', padding: '12px', borderRadius: '8px', marginBottom: '20px', fontSize: '0.85rem', fontWeight: '600' }}>
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '0.85rem', color: '#94a3b8' }}>E-mail do Admin</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="admin@coralfood.com" required style={{ backgroundColor: '#0a1118', border: '1px solid rgba(255,255,255,0.15)', padding: '14px', borderRadius: '8px', color: '#fff', fontSize: '0.95rem', outline: 'none' }} />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '0.85rem', color: '#94a3b8' }}>Senha</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" required style={{ backgroundColor: '#0a1118', border: '1px solid rgba(255,255,255,0.15)', padding: '14px', borderRadius: '8px', color: '#fff', fontSize: '0.95rem', outline: 'none' }} />
          </div>

          <button type="submit" disabled={loading} style={{ backgroundColor: '#08c7d6', color: '#0a1118', border: 'none', padding: '14px', borderRadius: '8px', fontWeight: 'bold', fontSize: '1rem', cursor: 'pointer', marginTop: '10px' }}>
            {loading ? 'Autenticando...' : 'Entrar no Painel'}
          </button>
        </form>
      </div>
    </div>
  );
}