import { crudHandlers } from '@/lib/crud';
const h = crudHandlers({ table: 'orders', fields: ['user_id','customer_name','customer_email','phone','address','total','status','payment_method'] });
export const GET = h.GET; export const POST = h.POST; export const PUT = h.PUT; export const DELETE = h.DELETE;
