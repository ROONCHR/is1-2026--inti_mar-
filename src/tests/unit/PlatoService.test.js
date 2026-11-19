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
});