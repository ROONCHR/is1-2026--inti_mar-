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
const registro = require('../src/registro/registroEventos');

async function main() {
  const { database, ...servidor } = leerConfiguracionBD();
  const sql = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');

  const connection = await mysql.createConnection({ ...servidor, multipleStatements: true });

  registro.info('db:setup', 'conectado', { base: database });
  await connection.query(
    `CREATE DATABASE IF NOT EXISTS ${mysql.escapeId(database)}
       CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
  );
  await connection.query(`USE ${mysql.escapeId(database)}`);
  await connection.query(sql);
  registro.info('db:setup', 'base creada con datos semilla', { base: database });

  await connection.end();
}

main().catch((err) => {
  registro.error('db:setup', err);
  process.exit(1);
});
