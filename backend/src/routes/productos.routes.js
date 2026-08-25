// backend/src/routes/productos.routes.js
const express = require('express');
const router = express.Router();
const { getProductos, getProductoPorId, crearProducto } = require('../controllers/productos.controller');

router.get('/', getProductos);
router.get('/:id', getProductoPorId);
router.post('/', crearProducto);

module.exports = router;
