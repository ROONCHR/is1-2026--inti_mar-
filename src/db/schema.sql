-- Tablas del Sistema de Pedidos INTIMAR (SAD v1.0, §5.7)
-- Se ejecuta con `npm run db:setup`, que crea la base indicada en DB_NAME
-- y la selecciona antes de correr este script (factor III: el nombre de la
-- base no se fija aquí). En MySQL Workbench, selecciona primero la base.

DROP TABLE IF EXISTS pedido_items;
DROP TABLE IF EXISTS pedidos;
DROP TABLE IF EXISTS platos;

CREATE TABLE platos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(120) NOT NULL,
  precio DECIMAL(10,2) NOT NULL,
  estado_stock ENUM('DISPONIBLE', 'AGOTADO') NOT NULL DEFAULT 'DISPONIBLE',
  cantidad_disponible INT NOT NULL DEFAULT 0
) ENGINE=InnoDB;

CREATE TABLE pedidos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  canal_origen ENUM('PRESENCIAL_MESA','PRESENCIAL_LLEVAR','VIRTUAL_DELIVERY','VIRTUAL_RECOJO') NOT NULL,
  numero_mesa INT NULL,
  cliente_telefono VARCHAR(20) NULL,
  direccion_entrega VARCHAR(255) NULL,
  metodo_pago ENUM('YAPE_SIMULADO','EFECTIVO') NOT NULL,
  estado ENUM('RECIBIDO_COCINA','EN_PREPARACION','LISTO','ENTREGADO','CANCELADO') NOT NULL DEFAULT 'RECIBIDO_COCINA',
  monto_total DECIMAL(10,2) NOT NULL,
  creado_en DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE pedido_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  pedido_id INT NOT NULL,
  plato_id INT NOT NULL,
  cantidad INT NOT NULL,
  precio_unitario DECIMAL(10,2) NOT NULL,
  FOREIGN KEY (pedido_id) REFERENCES pedidos(id) ON DELETE CASCADE,
  FOREIGN KEY (plato_id) REFERENCES platos(id)
) ENGINE=InnoDB;

-- Datos semilla (equivalentes a los que usábamos en memoria)
INSERT INTO platos (id, nombre, precio, estado_stock, cantidad_disponible) VALUES
  (12, 'Ceviche Mixto', 32.50, 'DISPONIBLE', 10),
  (15, 'Tiradito Bicolor', 30.00, 'DISPONIBLE', 5),
  (20, 'Arroz con Mariscos', 38.00, 'AGOTADO', 0);
