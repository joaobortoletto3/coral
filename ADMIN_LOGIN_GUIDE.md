# Sistema de Login Admin - Documentação

## Alterações Realizadas

O sistema de autenticação do admin foi **simplificado e melhorado**, removendo a dependência de JWT e criando um sistema mais direto e seguro.

### ✅ Mudanças Implementadas

#### 1. **Nova Camada de Autenticação** (`/src/lib/session.ts`)
- ✨ Sistema sem JWT
- 🔐 Cookies httpOnly e seguros
- 📝 Sessões armazenadas em base64
- ⏱️ Expirações automáticas (7 dias)

#### 2. **API de Login Simplificada** (`/api/admin/login/route.ts`)
- ✅ Validação básica de email/senha
- 📊 Criação automática de sessão
- ⚡ Resposta rápida e clara

#### 3. **Página de Login Melhorada** (`/admin/login/page.tsx`)
- 🎨 UI aprimorada com feedback visual
- ✔️ Validações de entrada
- 🎯 Mensagens de sucesso/erro
- 🚀 Redirecionamento automático após login

#### 4. **Middleware de Proteção** (`/middleware.ts`)
- 🛡️ Proteção automática de todas as rotas `/admin/*`
- 🚪 Redirecionamento para login se não autenticado
- ✨ Validação de sessão transparente

#### 5. **AdminShell Atualizado** (`/components/admin/AdminShell.tsx`)
- 📱 Integração com novo sistema de sessão
- 🎯 Emojis nos links do menu
- 💫 Melhor UX

#### 6. **Logout Melhorado** (`/components/admin/AdminLogoutButton.tsx`)
- ⚠️ Confirmação antes de sair
- 🔄 Feedback de carregamento
- ✅ Melhor experiência

## 🔧 Como Usar

### Credenciais Padrão
```
Email: admin@coralfood.com
Senha: admin123
```

### Alterar Credenciais
Edite o arquivo `.env.local`:
```env
ADMIN_EMAIL=seu_email@exemplo.com
ADMIN_PASSWORD=sua_nova_senha
```

### Teste de Login
1. Acesse `/admin/login`
2. Digite as credenciais
3. Clique em "Entrar no Painel"
4. Você será redirecionado para `/admin`

### Teste de Proteção
1. Faça logout
2. Tente acessar qualquer rota `/admin/*` diretamente
3. Você será automaticamente redirecionado para login

## 🔐 Segurança

- ✅ Cookies httpOnly (não acessíveis via JavaScript)
- ✅ Validação de sessão no middleware
- ✅ Proteção contra CSRF (sameSite: 'lax')
- ✅ Secure flag em produção
- ✅ Expiração automática (7 dias)

## 📁 Arquivos Modificados

- ✏️ `/src/app/api/admin/login/route.ts`
- ✏️ `/src/app/api/admin/logout/route.ts`
- ✏️ `/src/app/admin/login/page.tsx`
- ✏️ `/src/components/admin/AdminShell.tsx`
- ✏️ `/src/components/admin/AdminLogoutButton.tsx`
- ✨ `/src/lib/session.ts` (novo)
- ✨ `/middleware.ts` (novo)

## 🚀 Próximas Melhorias Sugeridas

- [ ] Adicionar recuperação de senha
- [ ] Implementar 2FA
- [ ] Adicionar logs de acesso
- [ ] Sistema de permissões por usuário
- [ ] Dashboard de segurança
