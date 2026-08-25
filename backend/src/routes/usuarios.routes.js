const express = require('express');
const router = express.Router();
const { registrarUsuario, loginUsuario, getUsuarioPorId } = require('../controllers/usuarios.controller');

router.post('/registro', registrarUsuario);
router.post('/login', loginUsuario);
router.get('/:id', getUsuarioPorId);

module.exports = router;