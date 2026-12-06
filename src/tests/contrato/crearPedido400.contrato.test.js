const request = require('supertest');
const app = require('../../src/app');
const pool = require('../../db/connection');
const {
  prefijo,
  validarContraEsquema,
  clavesDeEsquema
} = require('./ayudas');

afterAll(() => pool.end());

const CASOS_INVALIDOS = [
  {
    nombre: 'falta canal_origen',
    body: {
      metodo_pago: 'EFECTIVO',
      items: [{ plato_id: 12, cantidad: 1 }]
    }
  },
  {
    nombre: 'falta metodo_pago',
    body: {
      canal_origen: 'VIRTUAL_RECOJO',
      cliente_telefono: '952123456',
      items: [{ plato_id: 12, cantidad: 1 }]
    }
  },
  {
    nombre: 'items vacío',
    body: {
      canal_origen: 'VIRTUAL_RECOJO',
      cliente_telefono: '952123456',
      metodo_pago: 'EFECTIVO',
      items: []
    }
  },
  {
    nombre: 'cantidad 0',
    body: {
      canal_origen: 'VIRTUAL_RECOJO',
      cliente_telefono: '952123456',
      metodo_pago: 'EFECTIVO',
      items: [{ plato_id: 12, cantidad: 0 }]
    }
  },
  {
    nombre: 'valor fuera del enum',
    body: {
      canal_origen: 'CANAL_INEXISTENTE',
      metodo_pago: 'EFECTIVO',
      items: [{ plato_id: 12, cantidad: 1 }]
    }
  }
];

describe('POST /pedidos - contrato 400 (ISS-90)', () => {
  test.each(CASOS_INVALIDOS)(
    'responde 400 con ErrorResponse: $nombre',
    async ({ body }) => {
      const res = await request(app)
        .post(`${prefijo}/pedidos`)
        .send(body);

      expect(res.statusCode).toBe(400);

      const { valido, errores } = validarContraEsquema('ErrorResponse', res.body);
      expect(errores).toBeNull();
      expect(valido).toBe(true);

      expect(Object.keys(res.body).sort()).toEqual(clavesDeEsquema('ErrorResponse').sort());
    }
  );
});
