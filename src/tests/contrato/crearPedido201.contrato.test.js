const request = require('supertest');
const app = require('../../src/app');
const pool = require('../../db/connection');
const {
  prefijo,
  validarContraEsquema,
  clavesDeEsquema
} = require('./ayudas');

afterAll(() => pool.end());

// Ejemplo del contrato, con un solo ítem: plato 12, cantidad 1.
const PEDIDO_VALIDO = {
  canal_origen: 'VIRTUAL_DELIVERY',
  cliente_telefono: '952123456',
  direccion_entrega: 'Av. Bolognesi 456, Tacna',
  metodo_pago: 'YAPE_SIMULADO',
  items: [{ plato_id: 12, cantidad: 1 }]
};

describe('POST /pedidos - contrato 201 (ISS-85)', () => {
  let res;

  // Una sola petición para las tres pruebas: se registra un único pedido.
  beforeAll(async () => {
    res = await request(app)
      .post(`${prefijo}/pedidos`)
      .send(PEDIDO_VALIDO);
  });

  test('responde 201 con cuerpo JSON', () => {
    expect(res.statusCode).toBe(201);
    expect(res.headers['content-type']).toMatch(/application\/json/);
  });

  test('responde con un PedidoResponse', () => {
    const { valido, errores } = validarContraEsquema('PedidoResponse', res.body);
    expect(errores).toBeNull();
    expect(valido).toBe(true);
  });

  test('trae exactamente las claves declaradas, sin ninguna de más', () => {
    expect(Object.keys(res.body).sort()).toEqual(clavesDeEsquema('PedidoResponse').sort());
  });
});