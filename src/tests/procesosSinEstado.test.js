const request = require('supertest');

/**
 * Factor VI (Wiggins, 2017): los procesos no tienen estado y no comparten
 * nada. Se cargan dos instancias independientes de la API (cada una con su
 * propio pool, como dos procesos) y se comprueba que lo que una escribe lo
 * lee la otra: el estado vive en MySQL, no en la memoria del proceso.
 * Prueba de integración: necesita MySQL con los datos semilla (npm test).
 */
function cargarInstancia() {
  let instancia;
  jest.isolateModules(() => {
    instancia = {
      app: require('../src/app'),
      pool: require('../db/connection'),
    };
  });
  return instancia;
}

const procesoA = cargarInstancia();
const procesoB = cargarInstancia();

afterAll(async () => {
  await procesoA.pool.end();
  await procesoB.pool.end();
});

describe('Procesos sin estado (factor VI)', () => {
  test('el stock que descuenta un proceso lo ve el otro proceso', async () => {
    const antes = await request(procesoB.app).get('/api/platos/15');
    expect(antes.statusCode).toBe(200);

    const pedido = await request(procesoA.app)
      .post('/api/pedidos')
      .send({
        canal_origen: 'PRESENCIAL_LLEVAR',
        metodo_pago: 'EFECTIVO',
        items: [{ plato_id: 15, cantidad: 1 }],
      });
    expect(pedido.statusCode).toBe(201);

    const despues = await request(procesoB.app).get('/api/platos/15');
    expect(despues.body.cantidad_disponible).toBe(antes.body.cantidad_disponible - 1);
  });

  test('las dos instancias no comparten el pool en memoria', () => {
    expect(procesoA.pool).not.toBe(procesoB.pool);
  });
});