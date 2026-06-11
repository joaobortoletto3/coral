import { crudHandlers } from '@/lib/crud';
const h = crudHandlers({ table: 'expenses', fields: ['title','category','amount','expense_date','notes'] });
export const GET = h.GET; export const POST = h.POST; export const PUT = h.PUT; export const DELETE = h.DELETE;
