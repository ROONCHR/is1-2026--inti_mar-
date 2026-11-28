const { crearRegistroEventos } = require('../../src/registro/registroEventos');

// Salida simulada: guarda lo escrito en vez de imprimirlo
function salidaFalsa() {
  const lineas = [];
  return { lineas, write: (texto) => lineas.push(texto) };
}

const MOMENTO_FIJO = () => new Date('2026-11-24T18:00:00.000Z');

describe('registroEventos', () => {
  test('ciclo 1: escribe un evento informativo como una línea JSON con momento, nivel, operación y resultado', () => {
    const salida = salidaFalsa();
    const registro = crearRegistroEventos(salida, MOMENTO_FIJO);

    registro.info('arranque', 'escuchando', { puerto: 8080 });

    expect(salida.lineas).toHaveLength(1);
    expect(salida.lineas[0].endsWith('\n')).toBe(true);
    expect(JSON.parse(salida.lineas[0])).toEqual({
      momento: '2026-11-24T18:00:00.000Z',
      nivel: 'info',
      operacion: 'arranque',
      resultado: 'escuchando',
      puerto: 8080,
    });
  });

  test('ciclo 2: un evento de error lleva el contexto y el motivo legible del error', () => {
    const salida = salidaFalsa();
    const registro = crearRegistroEventos(salida, MOMENTO_FIJO);
    const err = Object.assign(new Error('connect ECONNREFUSED'), { code: 'ECONNREFUSED' });

    registro.error('obtenerPlato', err, { plato_id: 12 });

    expect(JSON.parse(salida.lineas[0])).toEqual({
      momento: '2026-11-24T18:00:00.000Z',
      nivel: 'error',
      operacion: 'obtenerPlato',
      resultado: 'fallo',
      plato_id: 12,
      error: { tipo: 'Error', codigo: 'ECONNREFUSED', mensaje: 'connect ECONNREFUSED' },
    });
  });

  test('ciclo 3: el contexto no puede pisar los campos fijos del evento', () => {
    const salida = salidaFalsa();
    const registro = crearRegistroEventos(salida, MOMENTO_FIJO);

    registro.info('arranque', 'escuchando', { nivel: 'falso', momento: 'falso' });

    const evento = JSON.parse(salida.lineas[0]);
    expect(evento.nivel).toBe('info');
    expect(evento.momento).toBe('2026-11-24T18:00:00.000Z');
  });
});
