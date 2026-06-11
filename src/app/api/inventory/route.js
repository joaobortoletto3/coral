import { crudHandlers } from '@/lib/crud';
const h = crudHandlers({ table: 'inventory', fields: ['item_name','qty','unit','min_qty','cost'] });
export const GET = h.GET; export const POST = h.POST; export const PUT = h.PUT; export const DELETE = h.DELETE;
