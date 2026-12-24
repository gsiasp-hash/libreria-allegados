const express = require('express')
const favoritosController = require('../controllers/favoritosController')
const verificarToken = require('../middlewares/verificarToken')
const { validarLibroId } = require('../middlewares/validarDatos')

const router = express.Router()

router.get('/favoritos', verificarToken, favoritosController.obtenerFavoritos)
router.post('/favoritos', verificarToken, validarLibroId, favoritosController.agregarFavorito)
router.delete('/favoritos/:libro_id', verificarToken, favoritosController.quitarFavorito)

module.exports = router
