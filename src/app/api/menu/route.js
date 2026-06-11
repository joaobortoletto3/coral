import { NextResponse } from 'next/server';
import { pool } from '../../../../lib/db';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (id) {
      const [rows] = await pool.execute('SELECT * FROM products WHERE id = ? LIMIT 1', [id]);
      const products = rows as any[];
      if (products.length === 0) return NextResponse.json({ error: 'Não encontrado.' }, { status: 404 });
      return NextResponse.json(products[0]);
    }

    const [rows] = await pool.execute('SELECT * FROM products ORDER BY id DESC');
    return NextResponse.json(rows);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { category_id, name, description, price, image, active } = body;
    const [result] = await pool.execute(
      'INSERT INTO products (category_id, name, description, price, image, active) VALUES (?, ?, ?, ?, ?, ?)',
      [category_id || null, name, description || '', price, image || '', active !== undefined ? active : 1]
    );
    return NextResponse.json({ success: true, id: (result as any).insertId }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}