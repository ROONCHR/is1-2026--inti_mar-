const request = require('supertest');
const app = require('../src/app');
const pool = require('../db/connection');

// Cierra el pool al final para que Jest termine sin quedarse colgado.
afterAll(() => pool.end());

describe('POST /api/pedidos', () => {

  test('201 - crea un pedido virtual de delivery con stock disponible', async () => {
    const res = await request(app)
      .post('/api/pedidos')
      .send({
        canal_origen: 'VIRTUAL_DELIVERY',
        cliente_telefono: '952123456',
        direccion_entrega: 'Av. Bolognesi 456, Tacna',
        metodo_pago: 'YAPE_SIMULADO',
        items: [{ plato_id: 12, cantidad: 1 }]
      });

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('pedido_id');
    expect(res.body).toHaveProperty('codigo_comanda');
    expect(res.body.estado).toBe('RECIBIDO_COCINA');
    expect(res.body.monto_total).toBeGreaterThan(0);
    expect(res.body).toHaveProperty('timestamp');
  });

  test('400 - rechaza el pedido si falta canal_origen', async () => {
    const res = await request(app)
      .post('/api/pedidos')
      .send({
        metodo_pago: 'EFECTIVO',
        items: [{ plato_id: 12, cantidad: 1 }]
      });

    expect(res.statusCode).toBe(400);
    expect(res.body).toHaveProperty('codigo');
    expect(res.body).toHaveProperty('mensaje');
    expect(res.body).toHaveProperty('timestamp');
  });

  test('409 - rechaza el pedido si el plato está agotado (id 20)', async () => {
    const res = await request(app)
      .post('/api/pedidos')
      .send({
        canal_origen: 'VIRTUAL_RECOJO',
        cliente_telefono: '952123456',
        metodo_pago: 'EFECTIVO',
        items: [{ plato_id: 20, cantidad: 1 }]
      });

    expect(res.statusCode).toBe(409);
    expect(res.body.codigo).toBe('PLATO_AGOTADO');
  });

  test('400 - rechaza pedido PRESENCIAL_MESA sin numero_mesa (deuda DS-01 relacionada)', async () => {
    const res = await request(app)
      .post('/api/pedidos')
      .send({
        canal_origen: 'PRESENCIAL_MESA',
        metodo_pago: 'EFECTIVO',
        items: [{ plato_id: 15, cantidad: 1 }]
      });

    expect(res.statusCode).toBe(400);
    expect(res.body.codigo).toBe('NUMERO_MESA_REQUERIDO');
  });

});
