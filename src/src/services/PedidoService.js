const pedidoRepository = require('../repositories/PedidoRepository');
const Pedido = require('../domain/Pedido');
const AppError = require('../domain/AppError');

const CANALES_VALIDOS = ['PRESENCIAL_MESA', 'PRESENCIAL_LLEVAR', 'VIRTUAL_DELIVERY', 'VIRTUAL_RECOJO'];
const METODOS_PAGO_VALIDOS = ['YAPE_SIMULADO', 'EFECTIVO'];
const CANALES_VIRTUALES = ['VIRTUAL_DELIVERY', 'VIRTUAL_RECOJO'];
const esEnteroPositivo = (valor) => Number.isInteger(valor) && valor >= 1;
const esCanalVirtual = (canal) => CANALES_VIRTUALES.includes(canal);
/**
 * PedidoService (<<Facade>>, SAD v1.0 §5.3 y §5.6).
 * Orquesta la validación de entrada y delega al repositorio la
 * verificación de stock (RF-007.3) y la persistencia transaccional en MySQL.
 */
class PedidoService {
    constructor(repositorio = pedidoRepository) {
      this.pedidoRepository = repositorio;
  }
  /**
   * @param {object} pedidoRequest cuerpo recibido según el schema PedidoRequest
   * @returns {Promise<object>} PedidoResponse
   * @throws {AppError} 400 si faltan datos, 409 si hay platos agotados
   */
  async registrarPedido(pedidoRequest) {
    this._validarCamposObligatorios(pedidoRequest);
    this._validarDatosPorCanal(pedidoRequest);

    const pedidoBorrador = this._construirBorrador(pedidoRequest);

    try {
      // Verificación de stock (RF-007.3) + persistencia, en una sola
      // transacción MySQL con SELECT...FOR UPDATE (ADR-003).
      const filaGuardada = await this.pedidoRepository.registrarPedidoTransaccional(pedidoBorrador, pedidoRequest.items);
      return Pedido.fromRow(filaGuardada).toResponse();

    } catch (err) {
      throw this._traducirErrorDeRepositorio(err, pedidoRequest);
    }
  }

  _construirBorrador({ canal_origen, numero_mesa, cliente_telefono, direccion_entrega, metodo_pago, items }) {
    return new Pedido({
      canalOrigen: canal_origen,
      numeroMesa: numero_mesa,
      clienteTelefono: cliente_telefono,
      direccionEntrega: direccion_entrega,
      metodoPago: metodo_pago,
      items,
      montoTotal: 0
    });
  }

  /**
   * Convierte los errores conocidos del repositorio en AppError.
   * Los inesperados (BD) se envuelven con el contexto de la operación,
   * sin datos personales, y el controller responde 500.
   */
  _traducirErrorDeRepositorio(err, { canal_origen, items }) {
    if (err.codigo === 'PLATO_AGOTADO') {
      return new AppError(409, 'PLATO_AGOTADO', err.message);
    }
    if (err.codigo === 'PLATO_NO_ENCONTRADO') {
      return new AppError(400, 'PLATO_NO_ENCONTRADO', err.message);
    }
    return this._envolverErrorInesperado(err, canal_origen, items.length);
  }

  /**
   * Da contexto a la excepción (Martin, 2008, cap. 7, p. 107): qué operación
   * falló y con qué entrada, conservando el error original en `cause`.
   */
  _envolverErrorInesperado(causa, canal, cantidadItems) {
    const error = new Error(
      `registrarPedido falló (canal ${canal}, ${cantidadItems} ítem(s)): ${causa.message}`,
      { cause: causa }
    );
    error.codigo = 'ERROR_REGISTRANDO_PEDIDO';
    return error;
  }

  _validarDatosPorCanal({ canal_origen, numero_mesa, cliente_telefono, direccion_entrega }) {
    if (canal_origen === 'PRESENCIAL_MESA' && !numero_mesa) {
      throw new AppError(400, 'NUMERO_MESA_REQUERIDO', 'numero_mesa es obligatorio cuando canal_origen = PRESENCIAL_MESA.');
    }
    if (canal_origen === 'PRESENCIAL_MESA' && !esEnteroPositivo(numero_mesa)) {
      throw new AppError(400, 'NUMERO_MESA_INVALIDO', 'numero_mesa debe ser un entero mayor o igual a 1.');
    }
    if (esCanalVirtual(canal_origen) && !cliente_telefono) {
      throw new AppError(400, 'TELEFONO_REQUERIDO', 'cliente_telefono es obligatorio para pedidos virtuales.');
    }
    if (canal_origen === 'VIRTUAL_DELIVERY' && !direccion_entrega) {
      throw new AppError(400, 'DIRECCION_REQUERIDA', 'direccion_entrega es obligatoria cuando canal_origen = VIRTUAL_DELIVERY.');
    }
  }

  _validarCamposObligatorios(body) {
    this._validarCuerpo(body);
    this._validarCanalYPago(body);
    this._validarItems(body.items);
  }

  _validarCuerpo(body) {
    if (!body || typeof body !== 'object') {
      throw new AppError(400, 'CUERPO_INVALIDO', 'El cuerpo de la petición debe ser un objeto JSON.');
    }
  }

  _validarCanalYPago({ canal_origen, metodo_pago }) {
    if (!canal_origen || !CANALES_VALIDOS.includes(canal_origen)) {
      throw new AppError(400, 'CANAL_ORIGEN_INVALIDO', 'canal_origen es obligatorio y debe ser uno de: ' + CANALES_VALIDOS.join(', '));
    }
    if (!metodo_pago || !METODOS_PAGO_VALIDOS.includes(metodo_pago)) {
      throw new AppError(400, 'METODO_PAGO_INVALIDO', 'metodo_pago es obligatorio y debe ser YAPE_SIMULADO o EFECTIVO.');
    }
  }

  _validarItems(items) {
    if (!Array.isArray(items) || items.length < 1) {
      throw new AppError(400, 'ITEMS_INVALIDOS', 'items es obligatorio y debe contener al menos un elemento.');
    }

    items.forEach((item, idx) => {
      if (!esEnteroPositivo(item.plato_id)) {
        throw new AppError(400, 'ITEM_INVALIDO', `items[${idx}].plato_id es obligatorio y debe ser >= 1.`);
      }
      if (!esEnteroPositivo(item.cantidad)) {
        throw new AppError(400, 'ITEM_INVALIDO', `items[${idx}].cantidad es obligatorio y debe ser >= 1.`);
      }
    });
  }
}

module.exports = new PedidoService();
module.exports.PedidoService = PedidoService;