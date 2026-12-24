const express = require('express')
const carritoController = require('../controllers/carritoController')
const verificarToken = require('../middlewares/verificarToken')
const { validarLibroId } = require('../middlewares/validarDatos')

const router = express.Router()

router.get('/carrito', verificarToken, carritoController.obtenerCarrito)
router.post('/carrito', verificarToken, validarLibroId, carritoController.agregarAlCarrito)
router.delete('/carrito/:libro_id', verificarToken, carritoController.quitarDelCarrito)

module.exports = router
