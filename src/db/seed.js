/**
 * Ejecuta db/schema.sql contra el servidor MySQL configurado en .env.
 * Uso: npm run db:setup
 * Crea la base de datos si no existe y la deja con los datos semilla.
 */
const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');
require('dotenv').config();

async function main() {
  const sql = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');

  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    multipleStatements: true
  });

  console.log('Conectado a MySQL. Ejecutando schema.sql...');
  await connection.query(sql);
  console.log('Base de datos "intimar_db" creada/actualizada con datos semilla.');

  await connection.end();
}

main().catch((err) => {
  console.error('Error al configurar la base de datos:', err.message);
  process.exit(1);
});
