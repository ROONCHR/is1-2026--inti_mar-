const { leerConfiguracionBD, leerPuertoHttp } = require('../../src/config/configuracion');

// Entorno de ejemplo: valores inofensivos, nunca credenciales reales
function entornoCompleto(cambios = {}) {
  return {
    DB_HOST: 'localhost',
    DB_PORT: '3306',
    DB_USER: 'intimar_app',
    DB_PASSWORD: 'cambia-esto',
    DB_NAME: 'intimar_db',
    PORT: '8080',
    ...cambios,
  };
}

describe('leerConfiguracionBD', () => {
  test('ciclo 1: arma la configuración de MySQL desde el entorno', () => {
    expect(leerConfiguracionBD(entornoCompleto())).toEqual({
      host: 'localhost',
      port: 3306,
      user: 'intimar_app',
      password: 'cambia-esto',
      database: 'intimar_db',
    });
  });

  test('ciclo 2: falla nombrando las variables que faltan, sin usar valores por defecto', () => {
    const entorno = entornoCompleto({ DB_USER: undefined, DB_PASSWORD: '' });
    expect(() => leerConfiguracionBD(entorno)).toThrow(/DB_USER, DB_PASSWORD/);
  });

  test('ciclo 3: el mensaje de error nunca incluye el valor de un secreto', () => {
    const entorno = entornoCompleto({ DB_PORT: 'no-es-numero', DB_PASSWORD: 'secreto-que-no-debe-salir' });
    expect(() => leerConfiguracionBD(entorno)).toThrow(/DB_PORT/);
    try {
      leerConfiguracionBD(entorno);
    } catch (err) {
      expect(err.message).not.toContain('secreto-que-no-debe-salir');
    }
  });

  test('ciclo 4: rechaza un nombre de base con caracteres no permitidos', () => {
    expect(() => leerConfiguracionBD(entornoCompleto({ DB_NAME: 'intimar; DROP' })))
      .toThrow(/DB_NAME/);
  });
});

describe('leerPuertoHttp', () => {
  test('ciclo 5: lee el puerto HTTP del entorno', () => {
    expect(leerPuertoHttp(entornoCompleto({ PORT: '9090' }))).toBe(9090);
  });

  test('ciclo 6: falla si PORT falta o no es un puerto válido', () => {
    expect(() => leerPuertoHttp(entornoCompleto({ PORT: undefined }))).toThrow(/PORT/);
    expect(() => leerPuertoHttp(entornoCompleto({ PORT: '70000' }))).toThrow(/PORT/);
  });
});