import { crudHandlers } from '@/lib/crud';
const h = crudHandlers({ table: 'deliveries', fields: ['order_id','driver_name','status','fee'] });
export const GET = h.GET; export const POST = h.POST; export const PUT = h.PUT; export const DELETE = h.DELETE;
