const PlatoService = require('../../src/services/PlatoService');

// Repositorio simulado: cada prueba arma el suyo, sin MySQL
function repositorioCon(fila) {
  return { buscarPorId: jest.fn().mockResolvedValue(fila) };
}

const CEVICHE = { id: 12, nombre: 'Ceviche Mixto', precio: '32.50', estado_stock: 'DISPONIBLE', cantidad_disponible: 10 };

describe('PlatoService.obtenerPlato', () => {
  test('ciclo 1: devuelve el plato con el precio como número', async () => {
    const servicio = new PlatoService(repositorioCon(CEVICHE));
    const plato = await servicio.obtenerPlato(12);
    expect(plato).toEqual({ id: 12, nombre: 'Ceviche Mixto', precio: 32.5, estado_stock: 'DISPONIBLE', cantidad_disponible: 10 });
  });

  test('ciclo 2: responde 404 si el plato no existe', async () => {
  // El repositorio ya no devuelve undefined: lanza PLATO_NO_ENCONTRADO (Clean Code, p. 110)
  const repositorio = {
    buscarPorId: jest.fn().mockRejectedValue(
      Object.assign(new Error('El plato con id 99 no existe.'), { codigo: 'PLATO_NO_ENCONTRADO' }))
    };
    const servicio = new PlatoService(repositorio);
    await expect(servicio.obtenerPlato(99))
      .rejects.toMatchObject({ statusCode: 404, codigo: 'PLATO_NO_ENCONTRADO' });
  });
  
  test('ciclo 3: responde 400 si el id no es un entero mayor o igual a 1', async () => {
    const servicio = new PlatoService(repositorioCon(CEVICHE));
    await expect(servicio.obtenerPlato(0))
      .rejects.toMatchObject({ statusCode: 400, codigo: 'ID_INVALIDO' });
  });
});

describe('PlatoService.actualizarStock', () => {
  test('ciclo 5: actualiza la cantidad y el estado del stock', async () => {
    const repositorio = {
      buscarPorId: jest.fn().mockResolvedValue(CEVICHE),
      actualizarStock: jest.fn().mockResolvedValue({
        ...CEVICHE,
        cantidad_disponible: 5,
        estado_stock: 'DISPONIBLE'
      })
    };

    const servicio = new PlatoService(repositorio);

    const plato = await servicio.actualizarStock(12, {
      nueva_cantidad: 5,
      estado: 'DISPONIBLE'
    });

    expect(repositorio.actualizarStock).toHaveBeenCalledWith(
      12,
      5,
      'DISPONIBLE'
    );

    expect(plato.cantidad_disponible).toBe(5);
    expect(plato.estado_stock).toBe('DISPONIBLE');
  });
});

describe('PlatoService.actualizarStock: el plato desaparece entre la consulta y el UPDATE', () => {
  test('ciclo 6: responde 404 y no 500 si el repositorio informa PLATO_NO_ENCONTRADO al actualizar', async () => {
    const repositorio = {
      buscarPorId: jest.fn().mockResolvedValue(CEVICHE),
      actualizarStock: jest.fn().mockRejectedValue(
        Object.assign(new Error('El plato con id 12 no existe.'), { codigo: 'PLATO_NO_ENCONTRADO' }))
    };
    const servicio = new PlatoService(repositorio);

    await expect(servicio.actualizarStock(12, { nueva_cantidad: 5, estado: 'DISPONIBLE' }))
      .rejects.toMatchObject({ statusCode: 404, codigo: 'PLATO_NO_ENCONTRADO' });
  });
});