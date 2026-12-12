// Carga src/.env si existe (desarrollo local). En un contenedor no hay
// archivo .env: las variables llegan del entorno de ejecución (factor III).
require('dotenv').config();

const express = require('express');
const platoRoutes = require('./routes/platoRoutes');
const pedidoRoutes = require('./routes/pedidoRoutes');
const { leerConfiguracionBD, leerPuertoHttp } = require('./config/configuracion');
const registro = require('./registro/registroEventos');
const pool = require('../db/connection');
const { registrarApagadoElegante } = require('./servidor/apagadoElegante');

const app = express();
app.disable('x-powered-by');
app.use(express.json());

// El SAD define el servidor bajo /api (servers > url en el contrato OpenAPI)
app.use('/api', platoRoutes);
app.use('/api', pedidoRoutes);

// D2: express.json() rechaza un cuerpo mal escrito con 'entity.parse.failed'.
// Se responde 400 con ErrorResponse, como declara el contrato.
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({
      codigo: 'JSON_MALFORMADO',
      mensaje: 'El cuerpo de la petición no es un JSON válido.',
      timestamp: new Date().toISOString()
    });
  }
  return next(err);
});

// Arranca el servidor solo si este archivo se ejecuta directamente
// (evita levantar un puerto real durante las pruebas con supertest).
if (require.main === module) {
  // Falla al arrancar, y no en la primera petición, si falta configuración.
  leerConfiguracionBD();
  const PORT = leerPuertoHttp();
  const servidor = app.listen(PORT, () => {
    registro.info('arranque', 'escuchando', { puerto: PORT });
  });
  servidor.on('error', (err) => {
    registro.error('arranque', err, { puerto: PORT });
    process.exit(1);
  });
  registrarApagadoElegante({ servidor, pool, registro });
}
// Ensayo de reversión (S16): línea inofensiva; el PR siguiente la deshace.
module.exports = app;