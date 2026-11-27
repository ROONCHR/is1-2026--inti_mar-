const pool = require('../../db/connection');

function crearErrorDeRepositorio(codigo, mensaje) {
  const error = new Error(mensaje);
  error.codigo = codigo;
  return error;
}

/**
 * PlatoRepository: acceso a la tabla "platos" de MySQL.
 * Recibe el pool por el constructor para poder probarse sin MySQL.
 */
class PlatoRepository {
  constructor(poolDeConexiones = pool) {
    this.pool = poolDeConexiones;
  }

  /**
   * @returns {Promise<object>} la fila del plato; nunca undefined
   * @throws {Error} con código 'PLATO_NO_ENCONTRADO' si el plato no existe
   */
  async buscarPorId(id) {
    const [rows] = await this.pool.query('SELECT * FROM platos WHERE id = ?', [id]);
    if (rows.length === 0) {
      throw crearErrorDeRepositorio('PLATO_NO_ENCONTRADO', `El plato con id ${id} no existe.`);
    }
    return rows[0];
  }

  /**
   * @throws {Error} con código 'PLATO_NO_ENCONTRADO' si el UPDATE no encontró el plato
   */
  async actualizarStock(id, nueva_cantidad, estado) {
    const [resultado] = await this.pool.query(
      'UPDATE platos SET cantidad_disponible = ?, estado_stock = ? WHERE id = ?',
      [nueva_cantidad, estado, id]
    );
    if (resultado.affectedRows === 0) {
      throw crearErrorDeRepositorio('PLATO_NO_ENCONTRADO', `El plato con id ${id} no existe.`);
    }

    return this.buscarPorId(id);
  }
}

module.exports = new PlatoRepository();
module.exports.PlatoRepository = PlatoRepository;