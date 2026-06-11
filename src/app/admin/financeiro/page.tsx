import AdminShell from '@/components/admin/AdminShell';
import AdminCrud from '@/components/admin/AdminCrud';
export default function Page(){return <AdminShell><AdminCrud title="Financeiro" subtitle="Use esta área para lançar despesas e acompanhar a parte financeira." endpoint="/api/expenses" searchKeys={["title","category"]} fields={[{key:'title',label:'Título',required:true},{key:'category',label:'Categoria'},{key:'amount',label:'Valor',type:'number',required:true},{key:'expense_date',label:'Data',type:'date'},{key:'notes',label:'Observações',type:'textarea'}]}/></AdminShell>}
