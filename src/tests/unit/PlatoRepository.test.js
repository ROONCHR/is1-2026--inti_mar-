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

describe('PlatoRepository.actualizarStock (error escondido: retorno que nadie revisa)', () => {
  test('ciclo 3: si el UPDATE no afectó ninguna fila lanza PLATO_NO_ENCONTRADO y no vuelve a consultar', async () => {
    const pool = { query: jest.fn().mockResolvedValue([{ affectedRows: 0 }]) };
    const repositorio = new PlatoRepository(pool);

    await expect(repositorio.actualizarStock(99, 5, 'DISPONIBLE')).rejects.toMatchObject({
      codigo: 'PLATO_NO_ENCONTRADO',
      message: expect.stringContaining('99'),
    });
    expect(pool.query).toHaveBeenCalledTimes(1);
  });
});