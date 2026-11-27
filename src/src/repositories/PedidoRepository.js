const pool = require('../../db/connection');

const { calcularMontoTotal } = require('../domain/calculoPedido');

/**
 * Junta en un solo ítem las cantidades pedidas del mismo plato,
 * para verificar el stock contra el total pedido.
 */
function agruparItemsPorPlato(items) {
  const cantidades = new Map();
  for (const { plato_id, cantidad } of items) {
    cantidades.set(plato_id, (cantidades.get(plato_id) || 0) + cantidad);
  }
  return [...cantidades].map(([plato_id, cantidad]) => ({ plato_id, cantidad }));
}

function crearErrorDeRepositorio(codigo, mensaje) {
  const error = new Error(mensaje);
  error.codigo = codigo;
  return error;
}

/**
 * PedidoRepository (equivalente a MySQLPedidoRepository, SAD §5.3).
 * Encapsula el acceso a MySQL para que la capa de servicio no dependa
 * directamente del motor de persistencia (patrón Repository, SAD §5.6).
 */
class PedidoRepository {
  constructor(poolDeConexiones = pool) {
    this.pool = poolDeConexiones;
  }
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
        montoTotal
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
  /**
   * Deshace la transacción. Si el rollback también falla, ese error se
   * adjunta al original en vez de reemplazarlo: el que sube sigue siendo
   * la causa real (SWEBOK KA 4, § 4.5: no esconder la excepción).
   */
  async _deshacerSinPerderElError(conn, errorOriginal) {
    try {
      await conn.rollback();
    } catch (errorDeRollback) {
      errorOriginal.errorDeRollback = errorDeRollback;
    }
  }

  /**
   * Verifica stock y descuenta cantidad, y guarda el pedido completo,
   * todo dentro de UNA transacción con bloqueo de filas (SELECT ... FOR UPDATE),
   * tal como lo especifica el ADR-003 del SAD para evitar condiciones de
   * carrera entre pedidos simultáneos.
   *
   * @param {object} pedido instancia de dominio Pedido (sin id todavía)
   * @param {Array<{plato_id:number, cantidad:number}>} items
   * @throws {Error} con código 'PLATO_NO_ENCONTRADO' si el plato no existe
   *   o 'PLATO_AGOTADO' si no alcanza el stock
   */
  async registrarPedidoTransaccional(pedido, items) {
    const conn = await this.pool.getConnection();
    try {
      await conn.beginTransaction();

      // Se agrupa solo para verificar y descontar el stock del total pedido.
      const platosReservados = await this._reservarPlatos(conn, agruparItemsPorPlato(items));
      const platoPorId = new Map(platosReservados.map(({ plato }) => [plato.id, plato]));

      const montoTotal = calcularMontoTotal(platosReservados);

      const pedidoId = await this._insertarPedido(conn, pedido, montoTotal);

      // Los INSERT conservan una fila por cada ítem pedido.
      for (const { plato_id, cantidad } of items) {
        await this._insertarItem(conn, pedidoId, platoPorId.get(plato_id), cantidad);
      }

      for (const { plato, cantidad } of platosReservados) {
        await this._descontarStock(conn, plato, cantidad);
      }

      await conn.commit();

      const [pedidoRows] = await conn.query('SELECT * FROM pedidos WHERE id = ?', [pedidoId]);
      return pedidoRows[0];

    } catch (err) {
      await this._deshacerSinPerderElError(conn, err);
      throw err;
    } finally {
      conn.release();
    }
  }
}

module.exports = new PedidoRepository();
module.exports.PedidoRepository = PedidoRepository;

