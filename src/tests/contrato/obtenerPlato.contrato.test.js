const request = require('supertest');
const app = require('../../src/app');
const pool = require('../../db/connection');
const { prefijo, validarContraEsquema, clavesDeEsquema } = require('./ayudas');

afterAll(() => pool.end());

// Semilla: el plato 12 (Ceviche Mixto) existe; el id 99999 no existe.
// Contrato 1.1.0: paths > /platos/{id} > get > responses: "200", "400" y "404".

describe('GET /platos/{id} - contrato 200 (ISS-92)', () => {
  test('responde 200 con un Plato que cumple el esquema', async () => {
    const res = await request(app).get(`${prefijo}/platos/12`);

    expect(res.statusCode).toBe(200);
    const { valido, errores } = validarContraEsquema('Plato', res.body);
    expect(errores).toBeNull();
    expect(valido).toBe(true);
  });

  test('no trae propiedades que el esquema Plato no declara', async () => {
    const res = await request(app).get(`${prefijo}/platos/12`);

    expect(res.statusCode).toBe(200);
    expect(Object.keys(res.body).sort()).toEqual(clavesDeEsquema('Plato').sort());
  });
});

describe('GET /platos/{id} - contrato 404 (ISS-92)', () => {
  test('responde 404 con ErrorResponse si el plato no existe', async () => {
    const res = await request(app).get(`${prefijo}/platos/99999`);

    expect(res.statusCode).toBe(404);
    const { valido, errores } = validarContraEsquema('ErrorResponse', res.body);
    expect(errores).toBeNull();
    expect(valido).toBe(true);
    expect(Object.keys(res.body).sort()).toEqual(clavesDeEsquema('ErrorResponse').sort());
  });
});

describe('GET /platos/{id} - contrato 400 (ISS-92)', () => {
  test.each(['abc', '0'])('responde 400 con ErrorResponse si el id es %s', async (id) => {
    const res = await request(app).get(`${prefijo}/platos/${id}`);

    expect(res.statusCode).toBe(400);
    const { valido, errores } = validarContraEsquema('ErrorResponse', res.body);
    expect(errores).toBeNull();
    expect(valido).toBe(true);
    expect(Object.keys(res.body).sort()).toEqual(clavesDeEsquema('ErrorResponse').sort());
  });
});