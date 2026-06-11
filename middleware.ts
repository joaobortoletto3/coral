import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Verificar se é rota do admin
  if (request.nextUrl.pathname.startsWith('/admin')) {
    // Permitir acesso a /admin/login
    if (request.nextUrl.pathname === '/admin/login') {
      return NextResponse.next();
    }

    // Para outras rotas do admin, verificar sessão
    const sessionCookie = request.cookies.get('admin_session')?.value;

    // Se não tem sessão, redirecionar para login
    if (!sessionCookie) {
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }

    // Tentar decodificar a sessão
    try {
      const decoded = Buffer.from(sessionCookie, 'base64').toString('utf-8');
      JSON.parse(decoded);
      // Sessão válida, permitir acesso
      return NextResponse.next();
    } catch {
      // Sessão inválida, redirecionar para login
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
};
