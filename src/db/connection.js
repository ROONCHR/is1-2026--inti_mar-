const mysql = require('mysql2/promise');
const { leerConfiguracionBD } = require('../src/config/configuracion');

/**
 * Pool de conexiones a MySQL 8.0 (SAD v1.0, ADR-003).
 * La configuración se lee del entorno la primera vez que se usa el pool
 * (factor III): sin valores por defecto ni credenciales en el código.
 * Así, cargar este módulo no exige una base de datos (pruebas unitarias).
 */
const TAMANO_DEL_POOL = 10;

let pool = null;

function obtenerPool() {
  if (!pool) {
    pool = mysql.createPool({
      ...leerConfiguracionBD(),
      waitForConnections: true,
      connectionLimit: TAMANO_DEL_POOL
    });
  }
  return pool;
}

module.exports = {
  query: (...argumentos) => obtenerPool().query(...argumentos),
  getConnection: () => obtenerPool().getConnection(),
  /** Cierra el pool si se llegó a crear (apagado elegante y fin de pruebas). */
  end: async () => {
    if (pool) {
      const poolAbierto = pool;
      pool = null;
      await poolAbierto.end();
    }
  }
};