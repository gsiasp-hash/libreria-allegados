const express = require('express')
const librosController = require('../controllers/librosController')
const verificarToken = require('../middlewares/verificarToken')
const verificarAdmin = require('../middlewares/verificarAdmin')
const subirImagen = require('../middlewares/subirImagen')
const { validarLibro } = require('../middlewares/validarDatos')

const router = express.Router()

router.get('/libros', librosController.obtenerLibros)
router.get('/libros/:id', librosController.obtenerLibro)
router.post('/libros', verificarToken, verificarAdmin, subirImagen.single('imagen'), validarLibro, librosController.crearLibro)
router.put('/libros/:id', verificarToken, verificarAdmin, subirImagen.single('imagen'), validarLibro, librosController.editarLibro)
router.delete('/libros/:id', verificarToken, verificarAdmin, librosController.eliminarLibro)
router.get('/usuarios/publicaciones', verificarToken, verificarAdmin, librosController.obtenerPublicaciones)

module.exports = router
