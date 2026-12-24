const express = require('express')
const usuariosController = require('../controllers/usuariosController')
const verificarToken = require('../middlewares/verificarToken')
const subirImagen = require('../middlewares/subirImagen')
const { validarRegistro, validarLogin } = require('../middlewares/validarDatos')

const router = express.Router()

router.post('/usuarios', validarRegistro, usuariosController.registrar)
router.post('/login', validarLogin, usuariosController.login)
router.get('/usuarios/perfil', verificarToken, usuariosController.obtenerPerfil)
router.put('/usuarios/perfil', verificarToken, subirImagen.single('foto'), usuariosController.actualizarPerfil)
router.put('/usuarios/password', verificarToken, usuariosController.cambiarPassword)

module.exports = router
