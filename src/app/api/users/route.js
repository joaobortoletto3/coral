import { crudHandlers } from '@/lib/crud';
const h = crudHandlers({ table: 'users', fields: ['name','email','password','role','phone','address'], passwordField: 'password', passwordColumn: 'password_hash' });
export const GET = h.GET; export const POST = h.POST; export const PUT = h.PUT; export const DELETE = h.DELETE;
