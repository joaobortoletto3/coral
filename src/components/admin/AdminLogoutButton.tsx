'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function AdminLogoutButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleLogout() {
    if (confirm('Tem certeza que deseja sair?')) {
      setLoading(true);
      try {
        const res = await fetch('/api/admin/logout', { method: 'POST' });
        if (res.ok) {
          router.push('/admin/login');
          router.refresh();
        } else {
          alert('Erro ao fazer logout. Tente novamente.');
        }
      } catch (err) {
        alert('Erro de conexão.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
  }

  return (
    <button
      className="side-link"
      onClick={handleLogout}
      disabled={loading}
      style={{
        width: '100%',
        textAlign: 'left',
        border: 0,
        cursor: loading ? 'not-allowed' : 'pointer',
        opacity: loading ? 0.6 : 1,
        marginTop: '12px',
        borderTop: '1px solid #e0e0e0',
        paddingTop: '12px'
      }}
    >
      {loading ? '⏳ Saindo...' : '🚪 Sair'}
    </button>
  );
}
