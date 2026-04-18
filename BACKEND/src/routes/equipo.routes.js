const express = require('express');
const router = express.Router();
const { crear, obtenerTodos, obtenerPorId, actualizar, eliminar } = require('../controllers/equipo.controller');
const { verificarToken } = require('../middlewares/auth.middleware');

router.post('/', verificarToken, crear);
router.get('/', obtenerTodos);
router.get('/:id', obtenerPorId);
router.put('/:id', verificarToken, actualizar);
router.delete('/:id', verificarToken, eliminar);

module.exports = router;
