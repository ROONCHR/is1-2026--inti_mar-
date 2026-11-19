const AppError = require('./AppError');

function validarActualizacionStock(datos) {

  const { nueva_cantidad } = datos;

  if (!Number.isInteger(nueva_cantidad) || nueva_cantidad < 0) {
    throw new AppError(
      400,
      'CANTIDAD_INVALIDA',
      'La cantidad debe ser un entero mayor o igual a cero.'
    );
  }

}

module.exports = { validarActualizacionStock };