const express = require('express')
const resenasController = require('../controllers/resenasController')
const verificarToken = require('../middlewares/verificarToken')
const { validarResena } = require('../middlewares/validarDatos')

const router = express.Router()

router.get('/libros/:id/resenas', resenasController.obtenerResenasDeLibro)
router.post('/libros/:id/resenas', verificarToken, validarResena, resenasController.crearResena)
router.get('/resenas', verificarToken, resenasController.obtenerMisResenas)
router.put('/resenas/:id', verificarToken, validarResena, resenasController.editarResena)
router.delete('/resenas/:id', verificarToken, resenasController.eliminarResena)

module.exports = router
