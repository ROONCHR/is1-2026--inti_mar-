
const { validarActualizacionStock } = require('../../src/domain/reglasStock');

describe('validarActualizacionStock', () => {

  test('ciclo 1: acepta una cantidad y un estado válidos', () => {

    expect(() => validarActualizacionStock({
      nueva_cantidad: 8,
      estado: 'DISPONIBLE'
    })).not.toThrow();

  });

  test('ciclo 2: rechaza cantidades negativas', () => {

    expect(() => validarActualizacionStock({
      nueva_cantidad: -1,
      estado: 'DISPONIBLE'
    })).toThrow(expect.objectContaining({
      statusCode: 400,
      codigo: 'CANTIDAD_INVALIDA'
    }));

  });

  test('ciclo 3: rechaza estados inválidos', () => {

    expect(() => validarActualizacionStock({
      nueva_cantidad: 5,
      estado: 'VENDIDO'
    })).toThrow(expect.objectContaining({
      statusCode: 400,
      codigo: 'ESTADO_INVALIDO'
    }));

  });

  test('ciclo 4: rechaza cantidad cero con estado DISPONIBLE', () => {

    expect(() => validarActualizacionStock({
      nueva_cantidad: 0,
      estado: 'DISPONIBLE'
    })).toThrow(expect.objectContaining({
      statusCode: 400,
      codigo: 'ESTADO_INCOHERENTE'
    }));

  });

});
