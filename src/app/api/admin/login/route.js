import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { pool } from '@/lib/db'; // Mantém a importação do pool exatamente como está na sua lib

export async function POST(req) {
  try {
    const { email, password } = await req.json();

    // 1. Validação básica de entrada
    if (!email || !password) {
      return NextResponse.json({ ok: false, message: 'Informe email e senha.' }, { status: 400 });
    }

    // 2. Busca o administrador direto no seu banco de dados usando o pool da lib
    const [users] = await pool.execute(
      'SELECT id, name, email, password, role FROM users WHERE email = ? AND role = "admin" LIMIT 1',
      [email]
    );

    // Se não achar o usuário ou se ele não for admin
    if (users.length === 0) {
      return NextResponse.json({ ok: false, message: 'Email ou senha incorretos ou acesso não autorizado.' }, { status: 401 });
    }

    const admin = users[0];

    // 3. Valida a senha (comparação direta)
    if (password !== admin.password) {
      return NextResponse.json({ ok: false, message: 'Email ou senha incorretos.' }, { status: 401 });
    }

    // 4. Cria a sessão salvando os dados em um Cookie seguro
    const cookieStore = await cookies();
    cookieStore.set('admin_session', JSON.stringify({ id: admin.id, name: admin.name, email: admin.email, role: 'admin' }), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 4, // Sessão válida por 4 horas
      sameSite: 'lax',
      path: '/',
    });

    // Retorna o formato exato que o seu front-end espera receber
    return NextResponse.json({ 
      ok: true, 
      user: {
        id: admin.id,
        name: admin.name,
        email: admin.email,
        role: 'admin'
      } 
    });

  } catch (error) {
    console.error('Erro na rota de login:', error);
    return NextResponse.json({ ok: false, message: 'Erro ao fazer login.' }, { status: 500 });
  }
}