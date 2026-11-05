const pool = require('../../db/connection');

const CENTIMOS_POR_SOL = 100;

function crearErrorDeRepositorio(codigo, mensaje) {
  const error = new Error(mensaje);
  error.code = codigo;
  return error;
}

/**
 * PedidoRepository (equivalente a MySQLPedidoRepository, SAD §5.3).
 * Encapsula el acceso a MySQL para que la capa de servicio no dependa
 * directamente del motor de persistencia (patrón Repository, SAD §5.6).
 */
class PedidoRepository {
  /**
   * Bloquea cada plato (FOR UPDATE) y verifica que exista y tenga stock.
   * @returns {Promise<Array<{plato:object, cantidad:number}>>}
   */
  async _reservarPlatos(conn, items) {
    const platosResueltos = [];
    for (const item of items) {
      const [rows] = await conn.query(
        'SELECT * FROM platos WHERE id = ? FOR UPDATE',
        [item.plato_id]
      );
      const plato = rows[0];
      if (!plato) {
        throw crearErrorDeRepositorio('PLATO_NO_ENCONTRADO', `El plato con id ${item.plato_id} no existe.`);
      }
      if (plato.estado_stock === 'AGOTADO' || plato.cantidad_disponible < item.cantidad) {
        throw crearErrorDeRepositorio('PLATO_AGOTADO', `El plato '${plato.nombre}' no cuenta con stock disponible.`);
      }
      platosResueltos.push({ plato, cantidad: item.cantidad });
    }
    return platosResueltos;
  }
  async findPlatoById(id) {
    const [rows] = await pool.query('SELECT * FROM platos WHERE id = ?', [id]);
    return rows[0] || null;
  }

  /**
   * Verifica stock y descuenta cantidad, y guarda el pedido completo,
   * todo dentro de UNA transacción con bloqueo de filas (SELECT ... FOR UPDATE),
   * tal como lo especifica el ADR-003 del SAD para evitar condiciones de
   * carrera entre pedidos simultáneos.
   *
   * @param {object} pedido instancia de dominio Pedido (sin id todavía)
   * @param {Array<{plato_id:number, cantidad:number}>} items
   * @throws {Error} con código 'STOCK_INSUFICIENTE' si algún plato no alcanza
   */
  async _insertarPedido(conn, pedido, montoTotal) {
    const [result] = await conn.query(
      `INSERT INTO pedidos (canal_origen, numero_mesa, cliente_telefono, direccion_entrega, metodo_pago, estado, monto_total)
       VALUES (?, ?, ?, ?, ?, 'RECIBIDO_COCINA', ?)`,
      [
        pedido.canalOrigen,
        pedido.numeroMesa,
        pedido.clienteTelefono,
        pedido.direccionEntrega,
        pedido.metodoPago,
        Math.round(montoTotal * CENTIMOS_POR_SOL) / CENTIMOS_POR_SOL
      ]
    );
    return result.insertId;
  }

  async _insertarItem(conn, pedidoId, plato, cantidad) {
    await conn.query(
      'INSERT INTO pedido_items (pedido_id, plato_id, cantidad, precio_unitario) VALUES (?, ?, ?, ?)',
      [pedidoId, plato.id, cantidad, plato.precio]
    );
  }

  async _descontarStock(conn, plato, cantidad) {
    const nuevaCantidad = plato.cantidad_disponible - cantidad;
    const nuevoEstado = nuevaCantidad <= 0 ? 'AGOTADO' : 'DISPONIBLE';
    await conn.query(
      'UPDATE platos SET cantidad_disponible = ?, estado_stock = ? WHERE id = ?',
      [Math.max(nuevaCantidad, 0), nuevoEstado, plato.id]
    );
  }
  
  async registrarPedidoTransaccional(pedido, items) {
    const conn = await pool.getConnection();
    try {
      await conn.beginTransaction();

      const platosResueltos = await this._reservarPlatos(conn, items);

      const montoTotal = platosResueltos.reduce(
        (acc, { plato, cantidad }) => acc + Number(plato.precio) * cantidad,
        0
      );

      const pedidoId = await this._insertarPedido(conn, pedido, montoTotal);

      for (const { plato, cantidad } of platosResueltos) {
        await this._insertarItem(conn, pedidoId, plato, cantidad);

        await this._descontarStock(conn, plato, cantidad);
      }

      await conn.commit();

      const [pedidoRows] = await conn.query('SELECT * FROM pedidos WHERE id = ?', [pedidoId]);
      return pedidoRows[0];

    } catch (err) {
      await conn.rollback();
      throw err;
    } finally {
      conn.release();
    }
  }
}

module.exports = new PedidoRepository();
