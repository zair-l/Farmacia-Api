const express = require('express');
const router = express.Router();
const { registrarCompra } = require('../controllers/compraController');
const { verifyToken, checkRole } = require('../middlewares/authMiddleware');

// Solo ALMACEN y ADMIN pueden registrar compras
router.post('/', verifyToken, checkRole(['ADMIN', 'ALMACEN']), registrarCompra);

module.exports = router;