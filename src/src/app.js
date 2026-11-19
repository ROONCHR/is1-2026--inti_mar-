const express = require('express');
const platoRoutes = require('./routes/platoRoutes');
const pedidoRoutes = require('./routes/pedidoRoutes');

const app = express();
app.disable('x-powered-by');
app.use(express.json());

// El SAD define el servidor bajo /api (servers > url en el contrato OpenAPI)
app.use('/api', platoRoutes);
app.use('/api', pedidoRoutes);

// Arranca el servidor solo si este archivo se ejecuta directamente
// (evita levantar un puerto real durante las pruebas con supertest).
if (require.main === module) {
  const PORT = process.env.PORT || 8080;
  app.listen(PORT, () => {
    console.log(`INTIMAR API escuchando en http://localhost:${PORT}/api`);
  });
}

module.exports = app;
