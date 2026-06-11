import { crudHandlers } from '@/lib/crud';
const h = crudHandlers({ table: 'reservations', fields: ['name','email','phone','reservation_date','reservation_time','people','status'] });
export const GET = h.GET; export const POST = h.POST; export const PUT = h.PUT; export const DELETE = h.DELETE;
