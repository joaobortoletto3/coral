import { NextResponse } from 'next/server';
import { query } from '../../../../../lib/db';

export async function GET() {
  try {
    // Pedidos de hoje
    const ordersToday = await query<{ count: number }>(
      `SELECT COUNT(*) as count FROM orders WHERE DATE(created_at) = CURDATE()`
    );

    // Total de faturamento de hoje
    const revenueToday = await query<{ total: number }>(
      `SELECT SUM(total) as total FROM orders WHERE DATE(created_at) = CURDATE()`
    );

    // Entregas em andamento
    const deliveriesActive = await query<{ count: number }>(
      `SELECT COUNT(*) as count FROM deliveries WHERE status IN ('aguardando', 'saiu')`
    );

    // Total de clientes
    const totalClients = await query<{ count: number }>(
      `SELECT COUNT(*) as count FROM users WHERE role = 'client'`
    );

    // Gastos do mês
    const expensesMonth = await query<{ total: number }>(
      `SELECT SUM(amount) as total FROM expenses WHERE MONTH(expense_date) = MONTH(CURDATE()) AND YEAR(expense_date) = YEAR(CURDATE())`
    );

    // Reservas pendentes
    const reservationsPending = await query<{ count: number }>(
      `SELECT COUNT(*) as count FROM reservations WHERE status = 'pendente'`
    );

    // Pedidos recentes
    const recentOrders = await query(
      `SELECT id, customer_name, total, status FROM orders ORDER BY created_at DESC LIMIT 5`
    );

    return NextResponse.json({
      stats: {
        orders: ordersToday[0]?.count || 0,
        revenue: revenueToday[0]?.total || 0,
        deliveries: deliveriesActive[0]?.count || 0,
        customers: totalClients[0]?.count || 0,
        expenses: expensesMonth[0]?.total || 0,
        reservations: reservationsPending[0]?.count || 0
      },
      recentOrders
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({
      stats: {
        orders: 0,
        revenue: 0,
        deliveries: 0,
        customers: 0,
        expenses: 0,
        reservations: 0
      },
      recentOrders: [],
      error: 'Usando dados padrão'
    });
  }
}
