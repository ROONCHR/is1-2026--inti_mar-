const express = require('express');
const {
  obtenerPlato,
  actualizarStock
} = require('../controllers/PlatoController');

const router = express.Router();

// GET /api/platos/{id} (operationId: obtenerPlato)
router.get('/platos/:id', obtenerPlato);

// PUT /api/platos/{id} (actualizar cantidad y estado del stock)
router.put('/platos/:id', actualizarStock);

module.exports = router;
