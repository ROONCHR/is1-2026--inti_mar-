const express = require('express');
const { crearPedido } = require('../controllers/PedidoController');

const router = express.Router();

// POST /api/pedidos  (coincide con paths > /pedidos > post del contrato OpenAPI)
router.post('/pedidos', crearPedido);

module.exports = router;
