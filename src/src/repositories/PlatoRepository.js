const pool = require('../../db/connection');

/**
 * PlatoRepository: acceso a la tabla "platos" de MySQL.
 */
class PlatoRepository {
  async buscarPorId(id) {
    const [rows] = await pool.query('SELECT * FROM platos WHERE id = ?', [id]);
    return rows[0];
  }
}

module.exports = new PlatoRepository();