const { EventEmitter } = require('events');
const { registrarApagadoElegante } = require('../../src/servidor/apagadoElegante');

// Dobles de prueba: proceso, servidor HTTP, pool y registro, sin red ni MySQL
function dobles({ errorAlCerrar = null } = {}) {
  const proceso = Object.assign(new EventEmitter(), { exit: jest.fn() });
  const orden = [];
  const servidor = {
    close: jest.fn((alTerminar) => { orden.push('servidor'); alTerminar(errorAlCerrar); }),
  };
  const pool = { end: jest.fn(async () => { orden.push('pool'); }) };
  const registro = { info: jest.fn(), error: jest.fn() };
  return { proceso, servidor, pool, registro, orden };
}

describe('registrarApagadoElegante', () => {
  test('ciclo 1: ante SIGTERM deja de aceptar peticiones, cierra el pool y sale con 0', async () => {
    const d = dobles();
    const apagar = registrarApagadoElegante(d);

    await apagar('SIGTERM');

    expect(d.orden).toEqual(['servidor', 'pool']);
    expect(d.proceso.exit).toHaveBeenCalledWith(0);
    expect(d.registro.info).toHaveBeenCalledWith('apagado', 'completado', { senal: 'SIGTERM' });
  });

  test('ciclo 2: queda escuchando SIGTERM y SIGINT del gestor de procesos', () => {
    const d = dobles();
    registrarApagadoElegante(d);

    expect(d.proceso.listenerCount('SIGTERM')).toBe(1);
    expect(d.proceso.listenerCount('SIGINT')).toBe(1);
  });

  test('ciclo 3: una segunda señal durante el apagado no lo repite', async () => {
    const d = dobles();
    const apagar = registrarApagadoElegante(d);

    await Promise.all([apagar('SIGTERM'), apagar('SIGINT')]);

    expect(d.servidor.close).toHaveBeenCalledTimes(1);
    expect(d.pool.end).toHaveBeenCalledTimes(1);
  });

  test('ciclo 4: si el cierre falla, registra el error con contexto y sale con 1', async () => {
    const d = dobles({ errorAlCerrar: new Error('el servidor no estaba escuchando') });
    const apagar = registrarApagadoElegante(d);

    await apagar('SIGTERM');

    expect(d.registro.error).toHaveBeenCalledWith('apagado', expect.any(Error), { senal: 'SIGTERM' });
    expect(d.proceso.exit).toHaveBeenCalledWith(1);
  });
});