import { NextResponse } from 'next/server';
import { destroyAdminSession } from '@/lib/session';

export async function POST() {
  try {
    await destroyAdminSession();
    return NextResponse.json({ ok: true, message: 'Logout realizado com sucesso.' });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ ok: false, message: 'Erro ao fazer logout.' }, { status: 500 });
  }
}
