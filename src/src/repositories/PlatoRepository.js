const pool = require('../../db/connection');

/**
 * PlatoRepository: acceso a la tabla "platos" de MySQL.
 */
class PlatoRepository {
  async buscarPorId(id) {
    const [rows] = await pool.query('SELECT * FROM platos WHERE id = ?', [id]);
    return rows[0];
  }

  async actualizarStock(id, nueva_cantidad, estado) {
    await pool.query(
      'UPDATE platos SET cantidad_disponible = ?, estado_stock = ? WHERE id = ?',
      [nueva_cantidad, estado, id]
    );

    return this.buscarPorId(id);
  }
}

module.exports = new PlatoRepository();