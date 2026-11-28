const pedidoService = require('../services/PedidoService');
const AppError = require('../domain/AppError');
const registro = require('../registro/registroEventos');

/**
 * PedidoController (SAD v1.0 §5.3, API Layer).
 * Recibe la petición HTTP, delega la lógica al PedidoService (Facade)
 * y traduce el resultado (o error) a la respuesta HTTP definida en
 * el contrato OpenAPI (operationId: crearPedido).
 */
async function crearPedido(req, res) {
  try {
    const pedidoResponse = await pedidoService.registrarPedido(req.body);
    return res.status(201).json(pedidoResponse);
  } catch (err) {
    if (err instanceof AppError) {
      return res.status(err.statusCode).json(err.toErrorResponse());
    }
    // Error no controlado: se registra con contexto (sin datos personales)
    // y no se filtran detalles internos al cliente.
    registro.error('crearPedido', err, { canal_origen: req.body?.canal_origen });
    return res.status(500).json({
      codigo: 'ERROR_INTERNO',
      mensaje: 'Ocurrió un error inesperado al procesar el pedido.',
      timestamp: new Date().toISOString()
    });
  }
}

module.exports = { crearPedido };

