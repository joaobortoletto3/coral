# 🎛️ Guia Completo do Painel Administrativo

## Visão Geral

O painel administrativo foi completamente remodelado para ser **totalmente editável em tempo real** com dados do banco de dados. Todos os dados que aparecem no site (produtos, pedidos, clientes, etc.) podem ser gerenciados diretamente pelo painel.

---

## 📊 Dashboard em Tempo Real

### Estatísticas Live
O dashboard mostra dados atualizados em tempo real:

- **📦 Pedidos Hoje**: Pedidos criados hoje
- **💰 Faturamento**: Total de vendas do dia
- **🚚 Entregas**: Entregas em andamento
- **👥 Clientes**: Total de clientes cadastrados
- **💸 Gastos Mês**: Despesas do mês atual
- **🪑 Reservas**: Reservas pendentes

### Pedidos Recentes
Tabela com os 5 últimos pedidos com status em tempo real.

### Ações Rápidas
Links diretos para as páginas mais usadas:
- 🍽️ Gerenciar Produtos
- 👥 Gerenciar Usuários
- 📦 Controlar Estoque

---

## 🔧 Páginas de Gerenciamento

### 1️⃣ **Pedidos** (`/admin/pedidos`)
Gerencie todos os pedidos de clientes.

**Campos editáveis:**
- Nome do cliente
- Email
- Telefone
- Endereço
- Total
- Status (novo, preparando, entrega, finalizado, cancelado)
- Método de pagamento

**Ações:**
- ✏️ Editar pedido
- 🗑️ Excluir pedido
- 🔍 Buscar por nome, email ou status

### 2️⃣ **Produtos/Menu** (`/admin/produtos` ou `/admin/menu`)
Controle completo do cardápio.

**Campos editáveis:**
- Categoria ID
- Nome
- Descrição
- Preço
- Imagem (URL)
- Ativo (Sim/Não)

**Ações:**
- ✏️ Editar produto
- 🗑️ Remover cardápio
- 📊 Exportar lista de produtos

### 3️⃣ **Clientes** (`/admin/clientes`)
Cadastre e edite clientes normais.

**Campos editáveis:**
- Nome
- Email
- Telefone
- Endereço

### 4️⃣ **Usuários** (`/admin/usuarios`)
Adicione administradores e funcionários.

**Campos editáveis:**
- Nome
- Email
- Senha
- Perfil (Admin, Cliente, Funcionário)
- Telefone
- Endereço

### 5️⃣ **Reservas** (`/admin/reservas`)
Controle de reservas de mesa.

**Campos editáveis:**
- Nome
- Email
- Telefone
- Data
- Horário
- Número de pessoas
- Status (Pendente, Confirmada, Cancelada)

### 6️⃣ **Entregas** (`/admin/entregas`)
Gerenciamento de entregas.

**Campos editáveis:**
- Pedido ID
- Nome do entregador
- Status (Aguardando, Saiu para entrega, Entregue, Cancelada)
- Taxa de entrega

### 7️⃣ **Estoque** (`/admin/estoque`)
Controle de ingredientes.

**Campos editáveis:**
- Item
- Quantidade
- Unidade
- Mínimo
- Custo

### 8️⃣ **Gastos** (`/admin/gastos`)
Registre despesas do restaurante.

**Campos editáveis:**
- Título
- Categoria
- Valor
- Data
- Observações

### 9️⃣ **Financeiro** (`/admin/financeiro`)
Mesmo que gastos, é apenas outra visualização.

---

## ✨ Recursos Principais do CRUD

### 📝 Adicionar Novo
1. Preencha o formulário no topo com os dados
2. Campos obrigatórios têm asterisco vermelho `*`
3. Validações automáticas:
   - Email deve conter `@`
   - Números devem ser numéricos
   - Campos obrigatórios não podem ficar vazios
4. Clique em **➕ Adicionar**

### ✏️ Editar Existente
1. Encontre o item na tabela
2. Clique em **✏️ Editar**
3. O formulário irá abrir com os dados preenchidos
4. Modifique o que precisar
5. Clique em **💾 Salvar edição**
6. Clique em **❌ Cancelar** para desistir

### 🗑️ Excluir
1. Clique em **🗑️ Excluir**
2. Confirme a exclusão (não pode ser desfeita!)
3. O registro será removido imediatamente

### 🔍 Buscar
- Use a barra **🔍 Buscar** para filtrar registros
- A busca funciona em múltiplos campos
- Os resultados atualizam em tempo real

### 📊 Exportar CSV
- Clique em **📊 Exportar CSV**
- Um arquivo será baixado com todos os dados
- Útil para análises em Excel/Sheets

### 📄 Paginação
- Se houver muitos registros, aparecerão controles de paginação
- 10 registros por página
- Botões: Primeira, Anterior, Próxima, Última
- Indicador mostra "Página X de Y"

---

## 🎨 Interface e Validações

### Mensagens de Status
- ✓ **Verde**: Operação concluída com sucesso
- ❌ **Vermelho**: Erro na operação
- ⏳ **Azul**: Processando

### Validação de Campos
- **Campos obrigatórios**: Mostram asterisco vermelho
- **Erros de validação**: Aparecem em vermelho abaixo do campo
- **Bordas**: Campo com erro fica com borda vermelha
- **Dicas**: Passe mouse para ver descrição dos campos

### Confirmações
- **Exclua**: Confirma antes de deletar
- **Edite**: Mostra se está em modo de edição
- **Salve**: Feedback visual durante o salvamento

---

## 🗄️ Estrutura do Banco de Dados

### Tabela: users
- id: ID único
- name: Nome
- email: Email único
- password_hash: Senha criptografada
- role: Tipo de usuário (admin, client, employee)
- phone: Telefone
- address: Endereço
- created_at: Data de criação

### Tabela: orders
- id: ID do pedido
- user_id: ID do cliente (pode ser nulo)
- customer_name: Nome do cliente
- customer_email: Email do cliente
- phone: Telefone
- address: Endereço de entrega
- total: Valor total
- status: Estado do pedido
- payment_method: Forma de pagamento
- created_at: Data da criação

### Tabela: products
- id: ID do produto
- category_id: Categoria
- name: Nome
- description: Descrição
- price: Preço
- image: URL da imagem
- active: Se está disponível

### Tabela: reservations
- id: ID da reserva
- name: Nome
- email: Email
- phone: Telefone
- reservation_date: Data
- reservation_time: Hora
- people: Número de pessoas
- status: Estado

### Tabela: deliveries
- id: ID da entrega
- order_id: ID do pedido
- driver_name: Nome do entregador
- status: Estado da entrega
- fee: Taxa

### Tabela: expenses
- id: ID do gasto
- title: Título
- category: Categoria
- amount: Valor
- expense_date: Data
- notes: Notas

### Tabela: inventory
- id: ID do item
- item_name: Nome do item
- qty: Quantidade
- unit: Unidade (kg, L, etc)
- min_qty: Quantidade mínima
- cost: Custo

---

## 💡 Dicas e Boas Práticas

✅ **Faça:**
- Revise os dados antes de salvar
- Use categorias e status padronizados
- Mantenha o estoque atualizado
- Registre todos os gastos
- Use a exportação CSV para backups

❌ **Não Faça:**
- Não exclua dados sem certeza
- Não deixe campos obrigatórios em branco
- Não adicione dados duplicados
- Não mude IDs manualmente

---

## 🔒 Segurança

- ✅ Apenas administradores podem acessar `/admin`
- ✅ Senhas são criptografadas com bcrypt
- ✅ Sessões expiram após 7 dias
- ✅ Dados sensíveis (senhas) não aparecem nas tabelas
- ✅ Confirmação obrigatória para exclusões

---

## 🚀 APIs Disponíveis

Todas as operações CRUD são feitas através de APIs RESTful:

```
GET    /api/users          - Listar usuários
POST   /api/users          - Criar usuário
PUT    /api/users          - Editar usuário
DELETE /api/users          - Excluir usuário

GET    /api/orders         - Listar pedidos
POST   /api/orders         - Criar pedido
PUT    /api/orders         - Editar pedido
DELETE /api/orders         - Excluir pedido

GET    /api/menu           - Listar produtos
POST   /api/menu           - Criar produto
PUT    /api/menu           - Editar produto
DELETE /api/menu           - Excluir produto

GET    /api/reservations   - Listar reservas
GET    /api/deliveries     - Listar entregas
GET    /api/expenses       - Listar gastos
GET    /api/inventory      - Listar estoque
GET    /api/admin/stats    - Estatísticas
```

---

## ❓ Troubleshooting

### "Erro ao carregar dados"
- Verifique conexão com internet
- Clique em **🔄 Atualizar**
- Recarregue a página

### "Campo obrigatório"
- Campos com `*` vermelho devem ser preenchidos
- Siga as validações (ex: email com @)

### "Erro ao salvar"
- Verifique os dados novamente
- Tente novamente em alguns segundos
- Se persistir, recarregue a página

### Nenhum dado aparece
- Clique em **🔄 Atualizar**
- Verifique se há registros no banco
- Comece adicionando um novo registro

---

## 📱 Responsividade

O painel é totalmente responsivo:
- ✅ Desktop: Interface completa
- ✅ Tablet: Layout adaptado
- ✅ Mobile: Navegação simplificada

---

**Última atualização**: Junho 2026
**Versão**: 2.0 - CRUD Completo e Dinâmico
