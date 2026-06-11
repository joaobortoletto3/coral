# ⚡ Guia Rápido: MySQL no Windows

## 3 Passos para Começar

### Passo 1️⃣: Instalar MySQL

**Opção A: Download Direto (Recomendado)**
1. Acesse: https://dev.mysql.com/downloads/windows/installer/
2. Baixe `mysql-installer-community-X.X.X.msi`
3. Execute e siga: Custom Setup → MySQL Server → Configure como Windows Service
4. Na tela de credenciais, deixe **Password vazio** (mais fácil)

**Opção B: Docker (Mais Rápido)**
```bash
docker run --name mysql-coral -e MYSQL_ROOT_PASSWORD=root123 -e MYSQL_DATABASE=coral_food -p 3306:3306 -d mysql:8.0
```

### Passo 2️⃣: Criar o Banco

Abra **Command Prompt (CMD)** ou **PowerShell**:

```bash
mysql -u root
```

Vai aparecer `mysql>`. Agora copie e cole todo este código:

```sql
CREATE DATABASE IF NOT EXISTS coral_food CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE coral_food;

CREATE TABLE users (id INT AUTO_INCREMENT PRIMARY KEY,name VARCHAR(120),email VARCHAR(160) UNIQUE,password_hash VARCHAR(255),role ENUM('admin','client','employee') DEFAULT 'client',phone VARCHAR(40),address VARCHAR(255),created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP);

CREATE TABLE categories (id INT AUTO_INCREMENT PRIMARY KEY,name VARCHAR(100) NOT NULL);

CREATE TABLE products (id INT AUTO_INCREMENT PRIMARY KEY,category_id INT,name VARCHAR(140),description TEXT,price DECIMAL(10,2),image VARCHAR(255),active BOOLEAN DEFAULT TRUE,FOREIGN KEY(category_id) REFERENCES categories(id));

CREATE TABLE orders (id INT AUTO_INCREMENT PRIMARY KEY,user_id INT NULL,customer_name VARCHAR(140),customer_email VARCHAR(160),phone VARCHAR(40),address VARCHAR(255),total DECIMAL(10,2),status ENUM('novo','preparando','entrega','finalizado','cancelado') DEFAULT 'novo',payment_method VARCHAR(40),created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP);

CREATE TABLE order_items (id INT AUTO_INCREMENT PRIMARY KEY,order_id INT,product_id INT,name VARCHAR(140),qty INT,price DECIMAL(10,2),FOREIGN KEY(order_id) REFERENCES orders(id));

CREATE TABLE reservations (id INT AUTO_INCREMENT PRIMARY KEY,name VARCHAR(120),email VARCHAR(160),phone VARCHAR(40),reservation_date DATE,reservation_time TIME,people INT,status VARCHAR(40) DEFAULT 'pendente');

CREATE TABLE deliveries (id INT AUTO_INCREMENT PRIMARY KEY,order_id INT,driver_name VARCHAR(120),status VARCHAR(60),fee DECIMAL(10,2),FOREIGN KEY(order_id) REFERENCES orders(id));

CREATE TABLE expenses (id INT AUTO_INCREMENT PRIMARY KEY,title VARCHAR(160),category VARCHAR(100),amount DECIMAL(10,2),expense_date DATE,notes TEXT);

CREATE TABLE inventory (id INT AUTO_INCREMENT PRIMARY KEY,item_name VARCHAR(140),qty DECIMAL(10,2),unit VARCHAR(20),min_qty DECIMAL(10,2),cost DECIMAL(10,2));

INSERT INTO categories(name) VALUES ('Entradas'),('Peixes'),('Mariscos'),('Bebidas'),('Sobremesas'),('Acompanhamentos');

INSERT INTO products(category_id,name,description,price,image,active) VALUES
(1,'Ameijoas à Bulhão Pato','Com coentros, alho e azeite',14.90,'/images/menu-entradas.jpg',TRUE),
(1,'Camarão ao Alho','Salteado em azeite com alho',16.50,'/images/dish-shrimp.jpg',TRUE),
(2,'Peixe Grelhado','Fresco do dia com limão',24.90,'/images/dish-fish.jpg',TRUE),
(3,'Risotto de Marisco','Camarão e mexilhão',27.50,'/images/dish-risotto.jpg',TRUE),
(3,'Mariscada Coral','Seleção premium',49.90,'/images/menu-mariscos.jpg',TRUE);

INSERT INTO users(name,email,password_hash,role,phone,address) VALUES
('Administrador','admin@coralfood.com','admin123','admin','000000000','Restaurante Coral');

EXIT;
```

✅ Se chegou até aqui, tudo pronto!

### Passo 3️⃣: Configurar o Frontend

1. **Crie o arquivo `.env.local`** na pasta do projeto:
```
c:\Users\aluno2\Documents\work-space-front-end\coral-food\.env.local
```

2. **Cole este conteúdo:**
```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=coral_food

ADMIN_EMAIL=admin@coralfood.com
ADMIN_PASSWORD=admin123

JWT_SECRET=your-secret-key-123

NODE_ENV=development
```

3. **Reinicie o servidor:**
```bash
npm run dev
```

4. **Acesse:** http://localhost:3000/admin

**Login:**
- Email: `admin@coralfood.com`
- Senha: `admin123`

---

## ✅ Verificar Tudo Funcionando

**1. MySQL rodando?**
```bash
mysql -u root -e "SELECT 1;"
```
Deve retornar `1`

**2. Banco existe?**
```bash
mysql -u root -e "SHOW DATABASES;" | findstr coral_food
```

**3. Tabelas criadas?**
```bash
mysql -u root -D coral_food -e "SHOW TABLES;"
```

**4. Dados existem?**
```bash
mysql -u root -D coral_food -e "SELECT COUNT(*) as total FROM products;"
```

---

## 🆘 Se Deu Erro

| Erro | Solução |
|------|---------|
| "Can't connect to MySQL" | MySQL não está rodando. Inicie em Serviços Windows |
| "Access denied" | Use `mysql -u root` sem `-p` (sem senha) |
| "Unknown database" | Execute os comandos SQL novamente |
| "Timeout" | Aumenta timeout em .env.local |

---

## 📖 Documentação Completa

Leia [MYSQL_SETUP.md](MYSQL_SETUP.md) para instruções detalhadas.

---

**Pronto!** Seu MySQL está conectado e pronto para usar! 🚀
