import AdminShell from '@/components/admin/AdminShell';
import AdminCrud from '@/components/admin/AdminCrud';
export default function Page(){return <AdminShell><AdminCrud title="Estoque" subtitle="Controle ingredientes, quantidade, unidade, estoque mínimo e custo." endpoint="/api/inventory" searchKeys={["item_name","unit"]} fields={[{key:'item_name',label:'Item',required:true},{key:'qty',label:'Quantidade',type:'number'},{key:'unit',label:'Unidade'},{key:'min_qty',label:'Mínimo',type:'number'},{key:'cost',label:'Custo',type:'number'}]}/></AdminShell>}
