const express = require('express');
const router = express.Router();
const { getCategorias, crearCategoria } = require('../controllers/categorias.controller');

router.get('/', getCategorias);
router.post('/', crearCategoria);

module.exports = router;