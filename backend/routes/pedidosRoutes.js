const express = require('express')
const pedidosController = require('../controllers/pedidosController')
const verificarToken = require('../middlewares/verificarToken')

const router = express.Router()

router.post('/pedidos', verificarToken, pedidosController.crearPedido)
router.get('/pedidos', verificarToken, pedidosController.obtenerPedidos)
router.get('/pedidos/:id', verificarToken, pedidosController.obtenerPedido)

module.exports = router
