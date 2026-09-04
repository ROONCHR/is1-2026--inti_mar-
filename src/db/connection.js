const mysql = require('mysql2/promise');
require('dotenv').config();

/**
 * Pool de conexiones a MySQL 8.0 (SAD v1.0, ADR-003).
 * Las credenciales se leen de variables de entorno (.env) y nunca
 * se escriben directamente en el código fuente.
 */
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'intimar_db',
  waitForConnections: true,
  connectionLimit: 10
});

module.exports = pool;
