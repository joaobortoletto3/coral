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
INSERT INTO products(category_id,name,description,price,image) VALUES
(1,'Ameijoas à Bulhão Pato','Com coentros, alho e azeite',14.90,'/images/menu-entradas.jpg'),
(1,'Camarão ao Alho','Salteado em azeite com alho',16.50,'/images/dish-shrimp.jpg'),
(2,'Peixe Grelhado','Fresco do dia com limão',24.90,'/images/dish-fish.jpg'),
(3,'Risotto de Marisco','Camarão e mexilhão',27.50,'/images/dish-risotto.jpg'),
(3,'Mariscada Coral','Seleção premium',49.90,'/images/menu-mariscos.jpg');
