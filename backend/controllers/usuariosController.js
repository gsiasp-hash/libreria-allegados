const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const usuariosModel = require('../models/usuariosModel')

const registrar = async (req, res, next) => {
  try {
    const { nombre, email, password } = req.body
    const existe = await usuariosModel.buscarPorEmail(email)
    if (existe) {
      return res.status(409).json({ error: 'Ya existe una cuenta con ese email' })
    }
    const passwordHash = await bcrypt.hash(password, 10)
    const usuario = await usuariosModel.crearUsuario(nombre, email, passwordHash)
    res.status(201).json(usuario)
  } catch (error) {
    next(error)
  }
}

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body
    const usuario = await usuariosModel.buscarPorEmail(email)
    if (!usuario) {
      return res.status(401).json({ error: 'Email o contraseña incorrectos' })
    }
    const passwordCorrecta = await bcrypt.compare(password, usuario.password_hash)
    if (!passwordCorrecta) {
      return res.status(401).json({ error: 'Email o contraseña incorrectos' })
    }
    const token = jwt.sign({ id: usuario.id, rol: usuario.rol }, process.env.JWT_SECRET, { expiresIn: '1d' })
    res.json({
      token,
      usuario: { id: usuario.id, nombre: usuario.nombre, email: usuario.email, rol: usuario.rol, foto: usuario.foto },
    })
  } catch (error) {
    next(error)
  }
}

const obtenerPerfil = async (req, res, next) => {
  try {
    const usuario = await usuariosModel.buscarPorId(req.usuario.id)
    if (!usuario) {
      return res.status(404).json({ error: 'Usuario no encontrado' })
    }
    res.json(usuario)
  } catch (error) {
    next(error)
  }
}

const actualizarPerfil = async (req, res, next) => {
  try {
    const { nombre, email, telefono, direccion } = req.body
    if (!nombre || !email) {
      return res.status(400).json({ error: 'Nombre y email son obligatorios' })
    }
    const foto = req.file ? `/uploads/${req.file.filename}` : null
    const usuario = await usuariosModel.actualizarPerfil(req.usuario.id, { nombre, email, telefono, direccion, foto })
    res.json(usuario)
  } catch (error) {
    next(error)
  }
}

const cambiarPassword = async (req, res, next) => {
  try {
    const { password_actual, password_nueva } = req.body
    if (!password_actual || !password_nueva) {
      return res.status(400).json({ error: 'Debes enviar la contraseña actual y la nueva' })
    }
    if (password_nueva.length < 8) {
      return res.status(400).json({ error: 'La nueva contraseña debe tener al menos 8 caracteres' })
    }
    const passwordHash = await usuariosModel.obtenerPasswordHash(req.usuario.id)
    const passwordCorrecta = await bcrypt.compare(password_actual, passwordHash)
    if (!passwordCorrecta) {
      return res.status(401).json({ error: 'La contraseña actual no es correcta' })
    }
    const nuevoHash = await bcrypt.hash(password_nueva, 10)
    await usuariosModel.actualizarPassword(req.usuario.id, nuevoHash)
    res.json({ mensaje: 'Contraseña actualizada' })
  } catch (error) {
    next(error)
  }
}

module.exports = { registrar, login, obtenerPerfil, actualizarPerfil, cambiarPassword }
