
const { validarActualizacionStock } = require('../../src/domain/reglasStock');

describe('validarActualizacionStock', () => {

  test('ciclo 1: acepta una cantidad y un estado válidos', () => {

    expect(() => validarActualizacionStock({
      nueva_cantidad: 8,
      estado: 'DISPONIBLE'
    })).not.toThrow();

  });

});
