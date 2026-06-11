# Coral Food - Next.js + MySQL

Projeto completo com site, carrinho, checkout, login de cliente e painel administrador com CRUD.

## Rodar

```bash
npm install --registry=https://registry.npmjs.org/
npm run dev
```

## Banco

Importe `database/schema.sql` no MySQL e configure o arquivo `.env`.

## Admin

Acesse: `http://localhost:3000/admin/login`

Email padrão: `admin@coralfood.com`
Senha padrão: `admin123`

## O que o admin consegue fazer

- Adicionar, editar, excluir e buscar usuários
- Adicionar, editar, excluir e buscar clientes
- Adicionar, editar, excluir e buscar produtos/menu
- Adicionar, editar, excluir e buscar pedidos
- Adicionar, editar, excluir e buscar reservas
- Adicionar, editar, excluir e buscar entregas
- Adicionar, editar, excluir e buscar estoque
- Adicionar, editar, excluir e buscar gastos/financeiro
