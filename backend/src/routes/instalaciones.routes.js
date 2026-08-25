const express = require('express');
const router = express.Router();
const { getInstalacionesPorUsuario, actualizarEstadoInstalacion } = require('../controllers/instalaciones.controller');

router.get('/usuario/:id_usuario', getInstalacionesPorUsuario);
router.put('/:id/estado', actualizarEstadoInstalacion);

module.exports = router;