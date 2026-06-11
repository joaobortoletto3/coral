import Link from 'next/link';
import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import AdminLogoutButton from './AdminLogoutButton';

const links = ['pedidos', 'produtos', 'menu', 'clientes', 'usuarios', 'reservas', 'entregas', 'estoque', 'gastos', 'financeiro'];

export default async function AdminShell({ children }: { children: React.ReactNode }) {
  // 1. Pega os cookies de forma segura no Server Component
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get('admin_session');

  // 2. Se não existir o cookie de sessão, manda direto pro login
  if (!sessionCookie) {
    redirect('/cliente/login');
  }

  let adminName = 'Administrador';

  try {
    // 3. Decodifica os dados salvos no cookie
    const session = JSON.parse(sessionCookie.value);
    
    // 4. Se não for admin de verdade, barra o acesso
    if (session.role !== 'admin') {
      redirect('/cliente/login');
    }
    
    adminName = session.name || 'Administrador';
  } catch (error) {
    // Caso o JSON esteja corrompido ou quebrado, força o login novamente
    redirect('/cliente/login');
  }

  return (
    <div className="admin">
      <aside className="sidebar">
        <img src="/images/logo.png" style={{ height: 70 }} alt="Logo" />
        <h2>Painel Admin</h2>
        <p style={{ color: '#8aa0ad', fontSize: 14 }}>Olá, {adminName}</p>
        
        <Link className="side-link" href="/admin">Dashboard</Link>
        
        {links.map((l) => (
          <Link className="side-link" key={l} href={`/admin/${l}`}>
            {l[0].toUpperCase() + l.slice(1)}
          </Link>
        ))}
        
        <Link className="side-link" href="/">Voltar ao site</Link>
        <AdminLogoutButton />
      </aside>
      
      <main className="admin-main">{children}</main>
    </div>
  );
}