const favoritosModel = require('../models/favoritosModel')

const obtenerFavoritos = async (req, res, next) => {
  try {
    const favoritos = await favoritosModel.obtenerFavoritos(req.usuario.id)
    res.json(favoritos)
  } catch (error) {
    next(error)
  }
}

const agregarFavorito = async (req, res, next) => {
  try {
    await favoritosModel.agregarFavorito(req.usuario.id, req.body.libro_id)
    res.status(201).json({ mensaje: 'Libro agregado a favoritos' })
  } catch (error) {
    next(error)
  }
}

const quitarFavorito = async (req, res, next) => {
  try {
    const eliminados = await favoritosModel.quitarFavorito(req.usuario.id, req.params.libro_id)
    if (eliminados === 0) {
      return res.status(404).json({ error: 'El libro no está en tus favoritos' })
    }
    res.json({ mensaje: 'Libro quitado de favoritos' })
  } catch (error) {
    next(error)
  }
}

module.exports = { obtenerFavoritos, agregarFavorito, quitarFavorito }
