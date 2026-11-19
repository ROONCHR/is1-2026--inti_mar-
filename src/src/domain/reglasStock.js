const AppError = require('./AppError');

const ESTADOS_STOCK = ['DISPONIBLE', 'AGOTADO'];

function validarActualizacionStock(datos) {

  const { nueva_cantidad, estado } = datos;

  if (!Number.isInteger(nueva_cantidad) || nueva_cantidad < 0) {
    throw new AppError(
      400,
      'CANTIDAD_INVALIDA',
      'La cantidad debe ser un entero mayor o igual a cero.'
    );
  }

  if (!ESTADOS_STOCK.includes(estado)) {
    throw new AppError(
      400,
      'ESTADO_INVALIDO',
      'El estado debe ser DISPONIBLE o AGOTADO.'
    );
  }

}

module.exports = { validarActualizacionStock };