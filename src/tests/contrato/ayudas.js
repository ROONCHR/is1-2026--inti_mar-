// Ayudas para las pruebas de contrato (ISS-87).
// Leen el contrato del repositorio y validan cuerpos contra sus esquemas.
const fs = require('fs');
const path = require('path');
const YAML = require('yaml');
const Ajv2020 = require('ajv/dist/2020');
const addFormats = require('ajv-formats');

// El contrato se lee del repo, no de una copia: src/tests/contrato -> raíz del repo.
const RUTA_CONTRATO = path.join(
  __dirname, '..', '..', '..', 'docs', 'contratos', 'openapi 3.2.0.txt'
);

const contrato = YAML.parse(fs.readFileSync(RUTA_CONTRATO, 'utf8'));

// Prefijo de la API derivado de servers[0].url (http://localhost:8080/api -> /api).
const prefijo = new URL(contrato.servers[0].url).pathname;

// Ajv en modo JSON Schema 2020-12 (el que usa OpenAPI 3.1+).
const ajv = new Ajv2020({ allErrors: true });
addFormats(ajv); // date-time y demás formatos estándar

// "double" es un formato de OpenAPI, no de JSON Schema: Ajv estricto lo rechaza.
// Se registra como formato numérico que acepta cualquier número.
ajv.addFormat('double', { type: 'number', validate: () => true });

// "components" no es palabra de JSON Schema; se declara para que Ajv estricto
// acepte el contenedor y resuelva los $ref '#/components/schemas/...'.
ajv.addKeyword('components');
ajv.addSchema({ $id: 'contrato', components: contrato.components });

// Devuelve el esquema por nombre o falla si el contrato no lo declara.
function esquema(nombre) {
  if (!contrato.components.schemas[nombre]) {
    throw new Error(`El contrato no declara el esquema ${nombre}`);
  }
  return contrato.components.schemas[nombre];
}

// Valida un cuerpo contra un esquema del contrato por su nombre.
// Devuelve { valido, errores } para poder mostrar los errores si falla.
function validarContraEsquema(nombre, cuerpo) {
  esquema(nombre);
  const validar = ajv.getSchema(`contrato#/components/schemas/${nombre}`);
  const valido = validar(cuerpo);
  return { valido, errores: validar.errors };
}

// Claves declaradas en las propiedades de un esquema, para comprobar
// que la respuesta trae exactamente esas claves.
function clavesDeEsquema(nombre) {
  return Object.keys(esquema(nombre).properties);
}

module.exports = { contrato, prefijo, validarContraEsquema, clavesDeEsquema };