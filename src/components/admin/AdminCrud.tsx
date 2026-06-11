'use client';

import { useEffect, useMemo, useState } from 'react';

type Field = {
  key: string;
  label: string;
  type?: 'text' | 'email' | 'password' | 'number' | 'date' | 'time' | 'textarea' | 'select';
  options?: { label: string; value: string }[];
  required?: boolean;
};

type Props = {
  title: string;
  subtitle: string;
  endpoint: string;
  fields: Field[];
  searchKeys?: string[];
};

export default function AdminCrud({ title, subtitle, endpoint, fields, searchKeys = [] }: Props) {
  const empty = useMemo(() => Object.fromEntries(fields.map((f) => [f.key, ''])), [fields]);
  const [items, setItems] = useState<any[]>([]);
  const [form, setForm] = useState<any>(empty);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [page, setPage] = useState(1);
  const itemsPerPage = 10;

  async function load() {
    setLoading(true);
    try {
      const res = await fetch(endpoint, { cache: 'no-store' });
      if (!res.ok) throw new Error('Erro ao carregar dados');
      const data = await res.json();
      setItems(Array.isArray(data) ? data : []);
      setPage(1);
    } catch (err) {
      setMessage('❌ Erro ao carregar dados');
    }
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  function change(key: string, value: string) {
    setForm((old: any) => ({ ...old, [key]: value }));
    // Limpar erro ao começar a digitar
    setErrors((old) => ({ ...old, [key]: '' }));
  }

  function edit(item: any) {
    const next: any = {};
    fields.forEach((f) => { next[f.key] = item[f.key] ?? ''; });
    setForm(next);
    setEditingId(item.id);
    setErrors({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function clear() {
    setForm(empty);
    setEditingId(null);
    setMessage('');
    setErrors({});
  }

  function validateForm(): boolean {
    const newErrors: Record<string, string> = {};
    fields.forEach((f) => {
      if (f.required && !form[f.key]?.toString().trim()) {
        newErrors[f.key] = `${f.label} é obrigatório`;
      }
      if (f.type === 'email' && form[f.key] && !form[f.key].includes('@')) {
        newErrors[f.key] = 'Email inválido';
      }
      if (f.type === 'number' && form[f.key] && isNaN(Number(form[f.key]))) {
        newErrors[f.key] = 'Deve ser um número';
      }
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    
    if (!validateForm()) {
      setMessage('❌ Preencha os campos obrigatórios corretamente');
      return;
    }

    setMessage('⏳ Salvando...');
    const payload = { ...form };
    Object.keys(payload).forEach((k) => payload[k] === '' && delete payload[k]);
    
    try {
      const res = await fetch(endpoint, {
        method: editingId ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingId ? { id: editingId, ...payload } : payload),
      });
      const data = await res.json();
      
      if (!res.ok) { 
        setMessage(`❌ ${data.error || 'Erro ao salvar.'}`);
        return; 
      }
      
      setMessage(`✓ ${editingId ? 'Editado' : 'Adicionado'} com sucesso!`);
      clear();
      await load();
    } catch (err) {
      setMessage('❌ Erro de conexão');
    }
  }

  async function remove(id: number) {
    if (!confirm('Tem certeza que deseja excluir este registro? Esta ação não pode ser desfeita.')) return;
    
    setMessage('⏳ Excluindo...');
    try {
      const res = await fetch(endpoint, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      });
      
      if (!res.ok) { 
        const data = await res.json();
        setMessage(`❌ ${data.error || 'Erro ao excluir.'}`);
        return;
      }
      
      setMessage('✓ Excluído com sucesso!');
      await load();
    } catch (err) {
      setMessage('❌ Erro de conexão');
    }
  }

  function exportToCSV() {
    if (!filtered.length) {
      alert('Nenhum item para exportar');
      return;
    }

    const headers = ['ID', ...fields.filter((f) => f.type !== 'password').map((f) => f.label)];
    const rows = filtered.map((item) => [
      item.id,
      ...fields.filter((f) => f.type !== 'password').map((f) => item[f.key] ?? '-')
    ]);

    const csv = [
      headers.join(','),
      ...rows.map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${title.toLowerCase()}-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  }

  const filtered = items.filter((item) => {
    if (!search) return true;
    const keys = searchKeys.length ? searchKeys : fields.map((f) => f.key);
    return keys.some((k) => String(item[k] ?? '').toLowerCase().includes(search.toLowerCase()));
  });

  const paginatedItems = filtered.slice((page - 1) * itemsPerPage, page * itemsPerPage);
  const totalPages = Math.ceil(filtered.length / itemsPerPage);

  return (
    <>
      <p className="tag">✏️ Gerenciador</p>
      <h1 className="title">{title}</h1>
      <p className="muted" style={{ marginBottom: 24 }}>{subtitle}</p>

      {/* Formulário */}
      <form onSubmit={save} className="card card-body" style={{ marginBottom: 28, borderLeft: '4px solid #08c7d6' }}>
        <h2 style={{ marginTop: 0, display: 'flex', alignItems: 'center', gap: '10px' }}>
          {editingId ? '✏️ Editar' : '➕ Adicionar novo'}
        </h2>
        
        {message && (
          <div style={{
            padding: '12px 16px',
            borderRadius: '6px',
            marginBottom: '16px',
            backgroundColor: message.includes('❌') ? '#ffebee' : message.includes('⏳') ? '#e3f2fd' : '#f1f8e9',
            borderLeft: `4px solid ${message.includes('❌') ? '#ff7a7a' : message.includes('⏳') ? '#2196f3' : '#4caf50'}`,
            color: message.includes('❌') ? '#c62828' : message.includes('⏳') ? '#1565c0' : '#2e7d32'
          }}>
            {message}
          </div>
        )}

        <div className="crud-grid">
          {fields.map((field) => (
            <label key={field.key} className={field.type === 'textarea' ? 'wide' : ''}>
              <span style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                {field.label}
                {field.required && <span style={{ color: '#ff4b2d' }}>*</span>}
              </span>
              {errors[field.key] && (
                <small style={{ color: '#ff7a7a', fontWeight: 600 }}>
                  ⚠️ {errors[field.key]}
                </small>
              )}
              {field.type === 'textarea' ? (
                <textarea 
                  className="input" 
                  value={form[field.key] ?? ''} 
                  onChange={(e) => change(field.key, e.target.value)} 
                  required={field.required}
                  style={{ borderColor: errors[field.key] ? '#ff7a7a' : undefined }}
                />
              ) : field.type === 'select' ? (
                <select 
                  className="input" 
                  value={form[field.key] ?? ''} 
                  onChange={(e) => change(field.key, e.target.value)} 
                  required={field.required}
                  style={{ borderColor: errors[field.key] ? '#ff7a7a' : undefined }}
                >
                  <option value="">Selecione...</option>
                  {field.options?.map((op) => <option key={op.value} value={op.value}>{op.label}</option>)}
                </select>
              ) : (
                <input 
                  className="input" 
                  type={field.type || 'text'} 
                  value={form[field.key] ?? ''} 
                  onChange={(e) => change(field.key, e.target.value)} 
                  required={field.required}
                  style={{ borderColor: errors[field.key] ? '#ff7a7a' : undefined }}
                />
              )}
            </label>
          ))}
        </div>
        <div className="actions">
          <button className="btn cyan" type="submit">
            {editingId ? '💾 Salvar edição' : '➕ Adicionar'}
          </button>
          {editingId && <button className="btn" type="button" onClick={clear}>❌ Cancelar</button>}
        </div>
      </form>

      {/* Lista */}
      <div className="card card-body">
        <div className="actions" style={{ justifyContent: 'space-between', marginBottom: '16px', flexWrap: 'wrap', gap: '12px' }}>
          <input 
            className="input" 
            style={{ maxWidth: 420, flex: 1 }} 
            placeholder="🔍 Buscar..." 
            value={search} 
            onChange={(e) => { setSearch(e.target.value); setPage(1); }} 
          />
          <div style={{ display: 'flex', gap: '8px' }}>
            <button className="btn" onClick={load} disabled={loading}>
              {loading ? '⏳' : '🔄'} Atualizar
            </button>
            <button className="btn cyan" onClick={exportToCSV}>
              📊 Exportar CSV
            </button>
          </div>
        </div>

        {/* Tabela */}
        <div style={{ overflowX: 'auto' }}>
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                {fields.filter((f) => f.type !== 'password').map((f) => <th key={f.key}>{f.label}</th>)}
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {paginatedItems.map((item) => (
                <tr key={item.id}>
                  <td>#{item.id}</td>
                  {fields.filter((f) => f.type !== 'password').map((f) => (
                    <td key={f.key} style={{ maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {String(item[f.key] ?? '-')}
                    </td>
                  ))}
                  <td className="table-actions">
                    <button className="btn" onClick={() => edit(item)}>✏️ Editar</button>
                    <button className="btn danger" onClick={() => remove(item.id)}>🗑️ Excluir</button>
                  </td>
                </tr>
              ))}
              {!filtered.length && <tr><td colSpan={fields.length + 2} style={{ textAlign: 'center', padding: '24px' }}>Nenhum registro encontrado.</td></tr>}
            </tbody>
          </table>
        </div>

        {/* Paginação */}
        {totalPages > 1 && (
          <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            gap: '8px', 
            marginTop: '24px',
            flexWrap: 'wrap',
            alignItems: 'center'
          }}>
            <button 
              className="btn" 
              onClick={() => setPage(1)} 
              disabled={page === 1}
            >
              ⏮️ Primeira
            </button>
            <button 
              className="btn" 
              onClick={() => setPage(p => Math.max(1, p - 1))} 
              disabled={page === 1}
            >
              ◀️ Anterior
            </button>
            
            <span style={{ color: '#8aa0ad', fontWeight: 'bold', minWidth: '100px', textAlign: 'center' }}>
              Página {page} de {totalPages}
            </span>
            
            <button 
              className="btn" 
              onClick={() => setPage(p => Math.min(totalPages, p + 1))} 
              disabled={page === totalPages}
            >
              Próxima ▶️
            </button>
            <button 
              className="btn" 
              onClick={() => setPage(totalPages)} 
              disabled={page === totalPages}
            >
              Última ⏭️
            </button>
          </div>
        )}

        {/* Resumo */}
        <div style={{
          marginTop: '24px',
          padding: '12px 16px',
          backgroundColor: '#09202c',
          borderRadius: '6px',
          color: '#8aa0ad',
          fontSize: '0.9em'
        }}>
          📊 Total: <strong>{filtered.length}</strong> registro{filtered.length !== 1 ? 's' : ''} | 
          Exibindo: <strong>{paginatedItems.length}</strong> por página
        </div>
      </div>
    </>
  );
}
