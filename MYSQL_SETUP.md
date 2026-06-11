# 🐬 Guia Completo: Instalação e Configuração do MySQL

## 📋 Índice
1. [Instalação do MySQL](#instalação-do-mysql)
2. [Configuração do Banco de Dados](#configuração-do-banco-de-dados)
3. [Configurar Variáveis de Ambiente](#configurar-variáveis-de-ambiente)
4. [Testar Conexão](#testar-conexão)
5. [Troubleshooting](#troubleshooting)

---

## 🚀 Instalação do MySQL

### Windows

#### Opção 1: MySQL Community Server (Recomendado)

1. **Baixe o installer**
   - Acesse: https://dev.mysql.com/downloads/windows/installer/
   - Baixe o arquivo `mysql-installer-community-X.X.X.msi`

2. **Execute o installer**
   - Clique duas vezes no arquivo baixado
   - Selecione: **"Custom Setup"**

3. **Selecione componentes**
   - ✅ MySQL Server
   - ✅ MySQL Workbench (opcional, para gerenciar visualmente)
   - Clique **"Next"**

4. **Configuração do servidor**
   - **Port**: 3306 (padrão)
   - Clique **"Next"**

5. **Configuração do MySQL Service**
   - Marque: **"Configure MySQL Server as a Windows Service"**
   - Clique **"Next"**

6. **Credenciais**
   - **User**: root
   - **Password**: (deixe vazio ou use uma senha forte)
   - Clique **"Next"** → **"Finish"**

7. **Verifique a instalação**
   ```bash
   mysql --version
   ```
   Deve exibir: `mysql Ver 8.X.X`

---

#### Opção 2: MySQL via Chocolatey (mais rápido)

```bash
# Se não tem Chocolatey, instale primeiro:
# https://chocolatey.org/install

choco install mysql
```

---

#### Opção 3: Docker (mais fácil, sem dependências)

Se tiver Docker instalado:

```bash
docker run --name coral-food-mysql \
  -e MYSQL_ROOT_PASSWORD=root123 \
  -e MYSQL_DATABASE=coral_food \
  -p 3306:3306 \
  -d mysql:8.0
```

✅ Pronto! MySQL rodando em `localhost:3306`

---

### macOS

```bash
# Via Homebrew (recomendado)
brew install mysql

# Iniciar o MySQL
brew services start mysql

# Verificar
mysql --version
```

---

### Linux (Ubuntu/Debian)

```bash
# Instalar
sudo apt-get update
sudo apt-get install mysql-server

# Iniciar
sudo systemctl start mysql

# Verificar
mysql --version
```

---

## 🗄️ Configuração do Banco de Dados

### 1️⃣ Conectar ao MySQL

```bash
# Abra o terminal/prompt e conecte:
mysql -u root -p

# Pressione Enter (se não tem senha) ou digite a senha
```

### 2️⃣ Criar o Banco de Dados

```sql
-- Copie e cole todo este código no terminal MySQL

CREATE DATABASE IF NOT EXISTS coral_food CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE coral_food;

-- Tabela de usuários
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120),
  email VARCHAR(160) UNIQUE,
  password_hash VARCHAR(255),
  role ENUM('admin','client','employee') DEFAULT 'client',
  phone VARCHAR(40),
  address VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de categorias
CREATE TABLE categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL
);

-- Tabela de produtos
CREATE TABLE products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  category_id INT,
  name VARCHAR(140),
  description TEXT,
  price DECIMAL(10,2),
  image VARCHAR(255),
  active BOOLEAN DEFAULT TRUE,
  FOREIGN KEY(category_id) REFERENCES categories(id)
);

-- Tabela de pedidos
CREATE TABLE orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NULL,
  customer_name VARCHAR(140),
  customer_email VARCHAR(160),
  phone VARCHAR(40),
  address VARCHAR(255),
  total DECIMAL(10,2),
  status ENUM('novo','preparando','entrega','finalizado','cancelado') DEFAULT 'novo',
  payment_method VARCHAR(40),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de itens do pedido
CREATE TABLE order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT,
  product_id INT,
  name VARCHAR(140),
  qty INT,
  price DECIMAL(10,2),
  FOREIGN KEY(order_id) REFERENCES orders(id)
);

-- Tabela de reservas
CREATE TABLE reservations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120),
  email VARCHAR(160),
  phone VARCHAR(40),
  reservation_date DATE,
  reservation_time TIME,
  people INT,
  status VARCHAR(40) DEFAULT 'pendente'
);

-- Tabela de entregas
CREATE TABLE deliveries (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT,
  driver_name VARCHAR(120),
  status VARCHAR(60),
  fee DECIMAL(10,2),
  FOREIGN KEY(order_id) REFERENCES orders(id)
);

-- Tabela de gastos
CREATE TABLE expenses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(160),
  category VARCHAR(100),
  amount DECIMAL(10,2),
  expense_date DATE,
  notes TEXT
);

-- Tabela de estoque
CREATE TABLE inventory (
  id INT AUTO_INCREMENT PRIMARY KEY,
  item_name VARCHAR(140),
  qty DECIMAL(10,2),
  unit VARCHAR(20),
  min_qty DECIMAL(10,2),
  cost DECIMAL(10,2)
);

-- Inserir categorias
INSERT INTO categories(name) VALUES 
  ('Entradas'),
  ('Peixes'),
  ('Mariscos'),
  ('Bebidas'),
  ('Sobremesas'),
  ('Acompanhamentos');

-- Inserir produtos
INSERT INTO products(category_id,name,description,price,image,active) VALUES
  (1,'Ameijoas à Bulhão Pato','Com coentros, alho e azeite',14.90,'/images/menu-entradas.jpg',TRUE),
  (1,'Camarão ao Alho','Salteado em azeite com alho',16.50,'/images/dish-shrimp.jpg',TRUE),
  (2,'Peixe Grelhado','Fresco do dia com limão',24.90,'/images/dish-fish.jpg',TRUE),
  (3,'Risotto de Marisco','Camarão e mexilhão',27.50,'/images/dish-risotto.jpg',TRUE),
  (3,'Mariscada Coral','Seleção premium',49.90,'/images/menu-mariscos.jpg',TRUE);

-- Inserir usuário admin
INSERT INTO users(name,email,password_hash,role,phone,address) VALUES
  ('Administrador','admin@coralfood.com','admin123','admin','000000000','Restaurante Coral');

-- Verificar criação
SHOW TABLES;
```

### 3️⃣ Verificar se Funcionou

```sql
-- Execute estes comandos para verificar
SHOW TABLES;                    -- Deve listar todas as 9 tabelas
SELECT * FROM categories;       -- Deve mostrar 6 categorias
SELECT * FROM products;         -- Deve mostrar 5 produtos
SELECT * FROM users;            -- Deve mostrar 1 admin
```

---

## 🔐 Configurar Variáveis de Ambiente

### 1️⃣ Criar arquivo `.env.local`

Crie o arquivo na raiz do projeto:
```
c:\Users\aluno2\Documents\work-space-front-end\coral-food\.env.local
```

### 2️⃣ Adicione as seguintes variáveis:

```env
# 🐬 MySQL Configuration
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=coral_food

# 🔐 Admin Credentials
ADMIN_EMAIL=admin@coralfood.com
ADMIN_PASSWORD=admin123

# 🔑 JWT Secret (para segurança)
JWT_SECRET=your-super-secret-key-change-this

# 🌍 Node Environment
NODE_ENV=development
```

**Notas importantes:**
- `DB_PASSWORD`: Deixe vazio se não configurou senha durante instalação
- Se configurou uma senha, coloque aqui (ex: `DB_PASSWORD=minhasenha123`)
- Nunca commitir `.env.local` no Git (já está em `.gitignore`)

### 3️⃣ Se Usou Docker:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=root123
DB_NAME=coral_food
```

---

## ✅ Testar Conexão

### Terminal Node.js

```bash
cd c:\Users\aluno2\Documents\work-space-front-end\coral-food

# Instale se não tiver (já deveria ter)
npm install mysql2

# Teste a conexão
node -e "const mysql = require('mysql2/promise'); const pool = mysql.createPool({host: 'localhost', user: 'root', database: 'coral_food'}); pool.getConnection().then(conn => { console.log('✅ Conectado ao MySQL!'); conn.release(); process.exit(0); }).catch(err => { console.error('❌ Erro:', err.message); process.exit(1); });"
```

Se aparecer `✅ Conectado ao MySQL!` → tudo certo!

### Via Next.js

1. **Reinicie o servidor**
```bash
npm run dev
```

2. **Acesse `/admin`**
   - Email: `admin@coralfood.com`
   - Senha: `admin123`

3. **Verifique o Dashboard**
   - Os dados devem vir do MySQL agora
   - Tente adicionar/editar um produto

---

## 🐛 Troubleshooting

### ❌ "Can't connect to MySQL server"

**Possíveis causas:**

1. **MySQL não está rodando**
   ```bash
   # Windows
   net start mysql80
   
   # macOS
   brew services start mysql
   
   # Linux
   sudo systemctl start mysql
   ```

2. **Porta 3306 ocupada**
   ```bash
   # Verifique qual processo usa a porta
   netstat -ano | findstr :3306
   
   # Ou mude a porta em .env.local
   DB_PORT=3307
   ```

3. **Variáveis de ambiente erradas**
   - Verifique `.env.local`
   - Restart do servidor Next.js após editar

### ❌ "Access denied for user 'root'"

**Solução:**
```bash
# Resete a senha do root
mysql -u root
# Se pedir senha e não souber, use uma ferramente como MySQL Workbench
```

### ❌ "Unknown database 'coral_food'"

**Solução:**
- Execute os scripts SQL de criação novamente
- Verifique: `SHOW DATABASES;`

### ❌ "Timeout ou conexão lenta"

**Possível solução:**
```env
# Aumente o timeout em .env.local (adicione)
DB_CONNECTION_TIMEOUT=10000
```

---

## 🔍 Verificar Instalação

```bash
# 1. MySQL rodando?
mysql --version

# 2. Conexão funciona?
mysql -u root -e "SELECT 1;"

# 3. Banco existe?
mysql -u root -e "SHOW DATABASES;" | grep coral_food

# 4. Tabelas criadas?
mysql -u root -D coral_food -e "SHOW TABLES;"

# 5. Dados existem?
mysql -u root -D coral_food -e "SELECT COUNT(*) as total FROM products;"
```

---

## 📚 Recursos Úteis

- **MySQL Docs**: https://dev.mysql.com/doc/
- **MySQL Workbench**: https://www.mysql.com/products/workbench/
- **Alternativa GUI**: https://dbeaver.io/
- **Docker Hub MySQL**: https://hub.docker.com/_/mysql

---

## ✨ Próximos Passos

1. ✅ MySQL instalado e rodando
2. ✅ Banco de dados criado
3. ✅ `.env.local` configurado
4. ✅ Server Next.js reiniciado
5. 🎯 Acesse `/admin` e teste!

**Tudo funcionando?** 🎉 Parabéns! Agora pode:
- Gerenciar produtos
- Criar pedidos
- Adicionar clientes
- E muito mais!

---

**Precisa de ajuda?** Mensione qualquer erro que aparecer!
