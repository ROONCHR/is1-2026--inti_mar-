const request = require('supertest');
const app = require('../../src/app');
const pool = require('../../db/connection');
const {
  prefijo,
  validarContraEsquema,
  clavesDeEsquema
} = require('./ayudas');

afterAll(() => pool.end());

// El plato 20 está AGOTADO en la semilla (stock 0) y ninguna prueba lo modifica.
describe('POST /pedidos - contrato 409 (ISS-96)', () => {
  test('responde 409 con ErrorResponse si el plato está agotado', async () => {
    const res = await request(app)
      .post(`${prefijo}/pedidos`)
      .send({
        canal_origen: 'VIRTUAL_DELIVERY',
        cliente_telefono: '952123456',
        direccion_entrega: 'Av. Bolognesi 456, Tacna',
        metodo_pago: 'YAPE_SIMULADO',
        items: [{ plato_id: 20, cantidad: 1 }]
      });

    expect(res.statusCode).toBe(409);

    const { valido, errores } = validarContraEsquema('ErrorResponse', res.body);
    expect(errores).toBeNull();
    expect(valido).toBe(true);

    expect(Object.keys(res.body).sort()).toEqual(clavesDeEsquema('ErrorResponse').sort());
  });
});