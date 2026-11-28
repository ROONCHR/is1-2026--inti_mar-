/**
 * Registro de eventos como flujo (factor XI, Wiggins, 2017).
 *
 * Cada evento es UNA línea JSON en la salida estándar, sin búfer y sin
 * archivos: el entorno de ejecución decide quién la ve y dónde se guarda.
 * Pauta del equipo: momento, nivel, operación y resultado, más el contexto
 * mínimo para ubicar el error (ids, canal). Nunca datos personales
 * (teléfonos, direcciones) ni secretos (contraseñas, tokens).
 */

function describirError(err) {
  return {
    tipo: err.name,
    codigo: err.codigo ?? err.code,
    mensaje: err.message
  };
}

/**
 * @param {{write: function(string)}} salida flujo donde se escribe (process.stdout)
 * @param {function(): Date} reloj fuente del momento del evento
 */
function crearRegistroEventos(salida = process.stdout, reloj = () => new Date()) {
  function escribir(nivel, operacion, resultado, contexto) {
    const fijos = { momento: reloj().toISOString(), nivel, operacion, resultado };
    // Los campos fijos van primero en la línea y el contexto no puede pisarlos.
    const evento = Object.assign({}, fijos, contexto, fijos);
    salida.write(`${JSON.stringify(evento)}\n`);
  }

  return {
    info(operacion, resultado, contexto = {}) {
      escribir('info', operacion, resultado, contexto);
    },
    error(operacion, err, contexto = {}) {
      escribir('error', operacion, 'fallo', { ...contexto, error: describirError(err) });
    }
  };
}

module.exports = crearRegistroEventos();
module.exports.crearRegistroEventos = crearRegistroEventos;
