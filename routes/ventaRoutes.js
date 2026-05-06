const express = require('express');
const router = express.Router();
const { registrarVenta } = require('../controllers/ventaController');
const { verifyToken, checkRole } = require('../middlewares/authMiddleware');

router.post('/', verifyToken, checkRole(['ADMIN', 'VENDEDOR']), registrarVenta);

module.exports = router;