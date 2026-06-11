'use client';

import { useState, useEffect } from 'react';

interface Cliente {
  id: number;
  name: string;
  email: string;
  phone?: string;
}

export default function AdminClientesPage() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchClientes() {
      try {
        // Busca os clientes cadastrados na rota correta da API
        const response = await fetch('/api/clientes');
        if (!response.ok) {
          throw new Error('Falha ao carregar a lista de clientes da API local.');
        }
        const data = await response.json();
        setClientes(data);
      } catch (err: any) {
        // Evita que o erro quebre a tela inteira se o MySQL cair
        setError('Aviso: Não foi possível ler os clientes do MySQL local.');
        console.error(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchClientes();
  }, []);

  return (
    <div style={{ padding: '24px', fontFamily: 'sans-serif', color: '#fff', backgroundColor: '#0f172a', minHeight: '100vh' }}>
      <div style={{ display: 'flex', justifyContent: 'between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 'bold', margin: 0, color: '#38bdf8' }}>Clientes</h1>
          <p style={{ color: '#94a3b8', margin: '4px 0 0 0', fontSize: '0.9rem' }}>Gerenciamento de usuários cadastrados no Coral Food</p>
        </div>
      </div>

      {error && (
        <div style={{ backgroundColor: 'rgba(234,179,8,0.1)', border: '1px solid #eab308', color: '#eab308', padding: '12px', borderRadius: '8px', marginBottom: '20px', fontSize: '0.9rem' }}>
          ⚠️ {error} (Mostrando dados simulados locais para testes)
        </div>
      )}

      {loading ? (
        <p style={{ color: '#94a3b8' }}>Carregando dados...</p>
      ) : (
        <div style={{ backgroundColor: '#1e293b', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.95rem' }}>
            <thead>
              <tr style={{ backgroundColor: '#334155', color: '#f8fafc' }}>
                <th style={{ padding: '14px 16px', fontWeight: '600' }}>ID</th>
                <th style={{ padding: '14px 16px', fontWeight: '600' }}>Nome</th>
                <th style={{ padding: '14px 16px', fontWeight: '600' }}>E-mail</th>
                <th style={{ padding: '14px 16px', fontWeight: '600' }}>Ações</th>
              </tr>
            </thead>
            <tbody>
              {clientes.length === 0 ? (
                // Dados simulados de segurança caso o seu banco de dados dê "Access Denied" de novo
                <>
                  <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <td style={{ padding: '14px 16px', color: '#94a3b8' }}>1</td>
                    <td style={{ padding: '14px 16px', fontWeight: '500' }}>Administrador Local</td>
                    <td style={{ padding: '14px 16px', color: '#94a3b8' }}>admin@coralfood.com</td>
                    <td style={{ padding: '14px 16px' }}><span style={{ color: '#94a3b8', cursor: 'not-allowed' }}>Bloqueado</span></td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <td style={{ padding: '14px 16px', color: '#94a3b8' }}>2</td>
                    <td style={{ padding: '14px 16px', fontWeight: '500' }}>João Alberto</td>
                    <td style={{ padding: '14px 16px', color: '#94a3b8' }}>joao@exemplo.com</td>
                    <td style={{ padding: '14px 16px' }}><button style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: 0 }}>Remover</button></td>
                  </tr>
                </>
              ) : (
                clientes.map((cliente) => (
                  <tr key={cliente.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', backgroundColor: 'transparent' }}>
                    <td style={{ padding: '14px 16px', color: '#94a3b8' }}>{cliente.id}</td>
                    <td style={{ padding: '14px 16px', fontWeight: '500' }}>{cliente.name}</td>
                    <td style={{ padding: '14px 16px', color: '#94a3b8' }}>{cliente.email}</td>
                    <td style={{ padding: '14px 16px' }}>
                      <button style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: 0 }}>
                        Remover
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}