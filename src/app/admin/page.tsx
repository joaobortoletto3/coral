'use client';

import AdminShell from '@/components/admin/AdminShell';

export default function AdminDashboard() {
  return (
    <AdminShell>
      <div>
        <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '8px', color: '#00ced1' }}>
          Dashboard Coral Food
        </h1>
        <p style={{ color: '#94a3b8', fontSize: '1rem', marginBottom: '32px' }}>
          Bem-vindo ao painel de gerenciamento administrativo do restaurante.
        </p>

        {/* Cards Resumos */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
          <div style={{ backgroundColor: '#111e29', padding: '24px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
            <h3 style={{ margin: '0 0 8px 0', fontSize: '0.9rem', color: '#627d98', textTransform: 'uppercase' }}>Pedidos Hoje</h3>
            <p style={{ margin: 0, fontSize: '2rem', fontWeight: 'bold', color: '#fff' }}>12</p>
          </div>

          <div style={{ backgroundColor: '#111e29', padding: '24px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
            <h3 style={{ margin: '0 0 8px 0', fontSize: '0.9rem', color: '#627d98', textTransform: 'uppercase' }}>Novos Clientes</h3>
            <p style={{ margin: 0, fontSize: '2rem', fontWeight: 'bold', color: '#fff' }}>4</p>
          </div>

          <div style={{ backgroundColor: '#111e29', padding: '24px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
            <h3 style={{ margin: '0 0 8px 0', fontSize: '0.9rem', color: '#627d98', textTransform: 'uppercase' }}>Status do Banco</h3>
            <p style={{ margin: 0, fontSize: '1.2rem', fontWeight: 'bold', color: '#ffb020' }}>Simulado Offline</p>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}