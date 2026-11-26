/**
 * Proceso de administración puntual (factor XII): crea la base de datos
 * indicada en DB_NAME y ejecuta db/schema.sql con los datos semilla.
 * Uso: npm run db:setup
 * La configuración se lee del entorno (factor III), sin valores por defecto.
 */
require('dotenv').config();

const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');
const { leerConfiguracionBD } = require('../src/config/configuracion');

async function main() {
  const { database, ...servidor } = leerConfiguracionBD();
  const sql = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');

  const connection = await mysql.createConnection({ ...servidor, multipleStatements: true });

  console.log('Conectado a MySQL. Ejecutando schema.sql...');
  await connection.query(
    `CREATE DATABASE IF NOT EXISTS ${mysql.escapeId(database)}
       CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
  );
  await connection.query(`USE ${mysql.escapeId(database)}`);
  await connection.query(sql);
  console.log(`Base de datos "${database}" creada/actualizada con datos semilla.`);

  await connection.end();
}

main().catch((err) => {
  console.error('Error al configurar la base de datos:', err.message);
  process.exit(1);
});