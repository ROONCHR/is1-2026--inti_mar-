const { PlatoRepository } = require('../../src/repositories/PlatoRepository');

// Pool simulado: devuelve las filas indicadas, sin MySQL real
function poolQueDevuelve(filas) {
  return { query: jest.fn().mockResolvedValue([filas]) };
}

const CEVICHE = { id: 12, nombre: 'Ceviche Mixto', precio: '32.50', estado_stock: 'DISPONIBLE', cantidad_disponible: 10 };

describe('PlatoRepository.buscarPorId (error escondido: valor nulo devuelto)', () => {
  test('ciclo 1: devuelve la fila del plato cuando existe', async () => {
    const repositorio = new PlatoRepository(poolQueDevuelve([CEVICHE]));
    await expect(repositorio.buscarPorId(12)).resolves.toEqual(CEVICHE);
  });

  test('ciclo 2: si el plato no existe lanza PLATO_NO_ENCONTRADO con el id, en vez de devolver undefined', async () => {
    const repositorio = new PlatoRepository(poolQueDevuelve([]));
    await expect(repositorio.buscarPorId(99)).rejects.toMatchObject({
      codigo: 'PLATO_NO_ENCONTRADO',
      message: expect.stringContaining('99'),
    });
  });
});