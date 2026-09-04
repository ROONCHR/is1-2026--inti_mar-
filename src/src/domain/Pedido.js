/**
 * Entidad de dominio "Pedido" / "Comanda" (SAD v1.0, §4.1).
 * No depende de infraestructura (DIP, SAD §3.4 principio 2).
 */
class Pedido {
  constructor({ id, canalOrigen, numeroMesa, clienteTelefono, direccionEntrega, metodoPago, items, montoTotal }) {
    this.id = id;
    this.canalOrigen = canalOrigen;
    this.numeroMesa = numeroMesa ?? null;
    this.clienteTelefono = clienteTelefono ?? null;
    this.direccionEntrega = direccionEntrega ?? null;
    this.metodoPago = metodoPago;
    this.items = items;
    this.montoTotal = montoTotal;
    this.estado = 'RECIBIDO_COCINA';
    this.timestamp = new Date().toISOString();
  }

  generarCodigoComanda() {
    const fecha = this.timestamp.slice(0, 10).replace(/-/g, '');
    return `CMD-${fecha}-${this.id}`;
  }

  toResponse() {
    return {
      pedido_id: this.id,
      codigo_comanda: this.generarCodigoComanda(),
      estado: this.estado,
      monto_total: this.montoTotal,
      timestamp: this.timestamp
    };
  }

  /**
   * Reconstruye la entidad de dominio a partir de una fila de la tabla
   * "pedidos" en MySQL (mapeo Persistencia -> Dominio, SAD §5.7).
   */
  static fromRow(row) {
    const pedido = new Pedido({
      id: row.id,
      canalOrigen: row.canal_origen,
      numeroMesa: row.numero_mesa,
      clienteTelefono: row.cliente_telefono,
      direccionEntrega: row.direccion_entrega,
      metodoPago: row.metodo_pago,
      items: [],
      montoTotal: Number(row.monto_total)
    });
    pedido.estado = row.estado;
    pedido.timestamp = new Date(row.creado_en).toISOString();
    return pedido;
  }
}

module.exports = Pedido;
