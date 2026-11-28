const PlatoService = require('../services/PlatoService');
const platoRepository = require('../repositories/PlatoRepository');
const AppError = require('../domain/AppError');
const registro = require('../registro/registroEventos');

const platoService = new PlatoService(platoRepository);

function responderError(res, err, operacion, contexto) {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json(err.toErrorResponse());
  }
  registro.error(operacion, err, contexto);
  return res.status(500).json({
    codigo: 'ERROR_INTERNO',
    mensaje: 'Ocurrió un error inesperado al procesar el plato.',
    timestamp: new Date().toISOString()
  });
}

async function obtenerPlato(req, res) {
  try {
    const plato = await platoService.obtenerPlato(Number(req.params.id));
    return res.status(200).json(plato);
  } catch (err) {
    return responderError(res, err, 'obtenerPlato', { plato_id: req.params.id });
  }
}

async function actualizarStock(req, res) {
  try {
    const plato = await platoService.actualizarStock(
      Number(req.params.id),
      req.body
    );

    return res.status(200).json(plato);
  } catch (err) {
    return responderError(res, err, 'actualizarStock', { plato_id: req.params.id });
  }
}

module.exports = { obtenerPlato, actualizarStock };
