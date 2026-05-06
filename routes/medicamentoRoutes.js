const express = require('express');
const router = express.Router();
const { obtenerMedicamentos, crearMedicamento, actualizarMedicamento, eliminarMedicamento } = require('../controllers/medicamentoController');
const { verifyToken, checkRole } = require('../middlewares/authMiddleware');

// Todos los autenticados pueden ver
router.get('/', verifyToken, obtenerMedicamentos);

router.post('/', verifyToken, checkRole(['ADMIN', 'ALMACEN']), crearMedicamento);
router.put('/:id', verifyToken, checkRole(['ADMIN', 'ALMACEN']), actualizarMedicamento);

router.delete('/:id', verifyToken, checkRole(['ADMIN']), eliminarMedicamento);

module.exports = router;