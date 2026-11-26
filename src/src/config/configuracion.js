/**
 * Configuración de la aplicación (factor III, Wiggins, 2017).
 *
 * Todo lo que cambia entre despliegues se lee del entorno. No hay valores
 * por defecto en el código: si falta una variable, el proceso falla al
 * arrancar y el mensaje nombra la variable, nunca su valor.
 * La plantilla con el significado de cada variable está en src/.env.example.
 */

const VARIABLES_BD = ['DB_HOST', 'DB_PORT', 'DB_USER', 'DB_PASSWORD', 'DB_NAME'];
const NOMBRE_BASE_PERMITIDO = /^[A-Za-z0-9_]+$/;

function exigirVariables(nombres, entorno) {
  const faltan = nombres.filter((nombre) => entorno[nombre] === undefined || entorno[nombre] === '');
  if (faltan.length > 0) {
    throw new Error(
      `Faltan variables de entorno: ${faltan.join(', ')}. Revisa la plantilla src/.env.example.`
    );
  }
}

function leerPuerto(nombre, entorno) {
  const puerto = Number(entorno[nombre]);
  if (!Number.isInteger(puerto) || puerto < 1 || puerto > 65535) {
    throw new Error(`La variable ${nombre} debe ser un puerto entre 1 y 65535.`);
  }
  return puerto;
}

/**
 * @param {object} entorno variables de entorno (por defecto, process.env)
 * @returns {{host:string, port:number, user:string, password:string, database:string}}
 * @throws {Error} si falta una variable o tiene un formato inválido
 */
function leerConfiguracionBD(entorno = process.env) {
  exigirVariables(VARIABLES_BD, entorno);

  if (!NOMBRE_BASE_PERMITIDO.test(entorno.DB_NAME)) {
    throw new Error('La variable DB_NAME solo admite letras, números y guion bajo.');
  }

  return {
    host: entorno.DB_HOST,
    port: leerPuerto('DB_PORT', entorno),
    user: entorno.DB_USER,
    password: entorno.DB_PASSWORD,
    database: entorno.DB_NAME,
  };
}

/**
 * @param {object} entorno variables de entorno (por defecto, process.env)
 * @returns {number} puerto en el que la API expone HTTP (factor VII)
 */
function leerPuertoHttp(entorno = process.env) {
  exigirVariables(['PORT'], entorno);
  return leerPuerto('PORT', entorno);
}

module.exports = { leerConfiguracionBD, leerPuertoHttp };