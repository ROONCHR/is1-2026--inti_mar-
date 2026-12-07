const request = require('supertest');
const app = require('../../src/app');
const pool = require('../../db/connection');
const { prefijo, validarContraEsquema, clavesDeEsquema } = require('./ayudas');

afterAll(() => pool.end());

// Semilla: el plato 20 está AGOTADO (stock 0) y el plato 12 tiene stock 10.
// Decisión D6 (custodia, issue #96): el 409 cubre los dos casos.
const casos = [
  ['el plato está agotado', { plato_id: 20, cantidad: 1 }],
  ['la cantidad supera el stock', { plato_id: 12, cantidad: 1000 }]
];

describe('POST /pedidos - contrato 409 (ISS-96)', () => {
  test.each(casos)('responde 409 con ErrorResponse si %s', async (_nombre, item) => {
    const res = await request(app).post(`${prefijo}/pedidos`).send({
      canal_origen: 'VIRTUAL_DELIVERY',
      cliente_telefono: '952123456',
      direccion_entrega: 'Av. Bolognesi 456, Tacna',
      metodo_pago: 'YAPE_SIMULADO',
      items: [item]
    });

    expect(res.statusCode).toBe(409);
    const { valido, errores } = validarContraEsquema('ErrorResponse', res.body);
    expect(errores).toBeNull();
    expect(valido).toBe(true);
    expect(Object.keys(res.body).sort()).toEqual(clavesDeEsquema('ErrorResponse').sort());
  });
});