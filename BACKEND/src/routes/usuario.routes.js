const express = require('express');
const router = express.Router();
const { registrar, login, obtenerTodos, obtenerPorId, actualizar, eliminar } = require('../controllers/usuario.controller');
const { verificarToken } = require('../middlewares/auth.middleware');

router.post('/registro', registrar);
router.post('/login', login);
router.get('/', verificarToken, obtenerTodos);
router.get('/:id', verificarToken, obtenerPorId);
router.put('/:id', verificarToken, actualizar);
router.delete('/:id', verificarToken, eliminar);

module.exports = router;
