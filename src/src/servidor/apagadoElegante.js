/**
 * Apagado elegante (factor IX, Wiggins, 2017).
 *
 * Ante SIGTERM (o SIGINT con Ctrl+C) el proceso deja de escuchar en el
 * puerto, espera a que terminen las peticiones en curso, cierra el pool de
 * MySQL y sale. Si no termina dentro del plazo, sale con código 1.
 */
const PLAZO_DE_APAGADO_MS = 10000;

function cerrarServidor(servidor) {
  return new Promise((resolver, rechazar) => {
    servidor.close((err) => (err ? rechazar(err) : resolver()));
  });
}

/**
 * @param {object} dependencias
 * @param {import('http').Server} dependencias.servidor servidor HTTP en escucha
 * @param {{end: function(): Promise}} dependencias.pool pool de conexiones
 * @param {{info: function, error: function}} dependencias.registro registro de eventos
 * @param {NodeJS.Process} [dependencias.proceso] proceso que recibe las señales
 * @returns {function(string): Promise<void>} la función de apagado (para pruebas)
 */
function registrarApagadoElegante({ servidor, pool, registro, proceso = process, plazoMs = PLAZO_DE_APAGADO_MS }) {
  let apagado = null;

  function apagar(senal) {
    if (apagado) return apagado;

    apagado = (async () => {
      registro.info('apagado', 'iniciado', { senal });
      const limite = setTimeout(() => {
        registro.error('apagado', new Error(`No terminó en ${plazoMs} ms`), { senal });
        proceso.exit(1);
      }, plazoMs);
      limite.unref();

      try {
        await cerrarServidor(servidor);
        await pool.end();
        registro.info('apagado', 'completado', { senal });
        proceso.exit(0);
      } catch (err) {
        registro.error('apagado', err, { senal });
        proceso.exit(1);
      } finally {
        clearTimeout(limite);
      }
    })();

    return apagado;
  }

  proceso.on('SIGTERM', () => apagar('SIGTERM'));
  proceso.on('SIGINT', () => apagar('SIGINT'));
  return apagar;
}

module.exports = { registrarApagadoElegante };