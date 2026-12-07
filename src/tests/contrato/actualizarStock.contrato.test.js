const request = require('supertest');
const app = require('../../src/app');
const pool = require('../../db/connection');
const {
  prefijo,
  validarContraEsquema,
  clavesDeEsquema
} = require('./ayudas');

afterAll(() => pool.end());

const CUERPO_VALIDO = { nueva_cantidad: 8, estado: 'DISPONIBLE' };

function actualizar(id, body) {
  return request(app).put(`${prefijo}/platos/${id}`).send(body);
}

function comprobarErrorResponse(res) {
  const { valido, errores } = validarContraEsquema('ErrorResponse', res.body);
  expect(errores).toBeNull();
  expect(valido).toBe(true);
  expect(Object.keys(res.body).sort()).toEqual(clavesDeEsquema('ErrorResponse').sort());
}

describe('PUT /platos/{id} - contrato 200 (ISS-86)', () => {
  test('responde 200 con un cuerpo que cumple el esquema Plato', async () => {
    const res = await actualizar(15, CUERPO_VALIDO);

    expect(res.statusCode).toBe(200);

    const { valido, errores } = validarContraEsquema('Plato', res.body);
    expect(errores).toBeNull();
    expect(valido).toBe(true);
  });

  test('el cuerpo del 200 trae exactamente las claves declaradas, ni una más', async () => {
    const res = await actualizar(15, CUERPO_VALIDO);

    expect(res.statusCode).toBe(200);
    expect(Object.keys(res.body).sort()).toEqual(clavesDeEsquema('Plato').sort());
  });
});

describe('PUT /platos/{id} - contrato 400 (ISS-86)', () => {
  test.each([
    {
      nombre: 'cantidad negativa y estado fuera del enum',
      id: 15,
      body: { nueva_cantidad: -5, estado: 'INVALIDO' }
    },
    {
      nombre: 'id que no es un entero',
      id: 'abc',
      body: CUERPO_VALIDO
    }
  ])('responde 400 con ErrorResponse: $nombre', async ({ id, body }) => {
    const res = await actualizar(id, body);

    expect(res.statusCode).toBe(400);
    comprobarErrorResponse(res);
  });
});

describe('PUT /platos/{id} - contrato 404 (ISS-86)', () => {
  test('responde 404 con ErrorResponse si el plato no existe (cuerpo válido)', async () => {
    const res = await actualizar(99999, CUERPO_VALIDO);

    expect(res.statusCode).toBe(404);
    comprobarErrorResponse(res);
  });
});