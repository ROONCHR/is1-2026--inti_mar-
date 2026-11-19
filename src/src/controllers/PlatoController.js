const PlatoService = require('../services/PlatoService');
const platoRepository = require('../repositories/PlatoRepository');
const AppError = require('../domain/AppError');

const platoService = new PlatoService(platoRepository);

function responderError(res, err) {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json(err.toErrorResponse());
  }
  console.error('[PlatoController] Error inesperado:', err);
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
    return responderError(res, err);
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
    return responderError(res, err);
  }
}

module.exports = { obtenerPlato, actualizarStock };