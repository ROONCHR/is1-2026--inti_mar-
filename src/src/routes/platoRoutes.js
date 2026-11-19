const express = require('express');
const { obtenerPlato } = require('../controllers/PlatoController');

const router = express.Router();

// GET /api/platos/{id}  (operationId: obtenerPlato del contrato OpenAPI)
router.get('/platos/:id', obtenerPlato);

module.exports = router;