const request = require('supertest');
const app = require('../../src/app');
const pool = require('../../db/connection');
const { prefijo, validarContraEsquema, clavesDeEsquema } = require('./ayudas');

afterAll(() => pool.end());

// D2: un cuerpo con JSON mal escrito debe responder 400 con ErrorResponse.
const CUERPO_MALFORMADO = '{x';

const casos = [
  ['POST /pedidos', 'post', '/pedidos'],
  ['PUT /platos/15', 'put', '/platos/15']
];

describe('JSON malformado - contrato 400 (ISS-105)', () => {
  test.each(casos)('%s responde 400 con ErrorResponse', async (_nombre, metodo, ruta) => {
    const res = await request(app)[metodo](`${prefijo}${ruta}`)
      .set('Content-Type', 'application/json')
      .send(CUERPO_MALFORMADO);

    expect(res.statusCode).toBe(400);
    const { valido, errores } = validarContraEsquema('ErrorResponse', res.body);
    expect(errores).toBeNull();
    expect(valido).toBe(true);
    expect(Object.keys(res.body).sort()).toEqual(clavesDeEsquema('ErrorResponse').sort());
  });
});