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

  if (nueva_cantidad === 0 && estado === 'DISPONIBLE') {
    throw new AppError(
      400,
      'ESTADO_INCOHERENTE',
      'Un plato con cantidad cero debe tener estado AGOTADO.'
    );
  }

}

module.exports = { validarActualizacionStock };