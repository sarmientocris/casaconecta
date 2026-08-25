const express = require('express');
const router = express.Router();
const { crearPedido, getPedidosPorUsuario, getPedidoDetalle } = require('../controllers/pedidos.controller');

router.post('/', crearPedido);
router.get('/usuario/:id_usuario', getPedidosPorUsuario);
router.get('/:id', getPedidoDetalle);

module.exports = router;