const librosModel = require('../models/librosModel')
const resenasModel = require('../models/resenasModel')

const obtenerResenasDeLibro = async (req, res, next) => {
  try {
    const resenas = await resenasModel.obtenerResenasDeLibro(req.params.id)
    res.json(resenas)
  } catch (error) {
    next(error)
  }
}

const crearResena = async (req, res, next) => {
  try {
    const libro = await librosModel.obtenerLibroPorId(req.params.id)
    if (!libro) {
      return res.status(404).json({ error: 'Libro no encontrado' })
    }
    const { estrellas, comentario } = req.body
    const resena = await resenasModel.crearResena(req.usuario.id, req.params.id, estrellas, comentario)
    res.status(201).json(resena)
  } catch (error) {
    if (error.code === '23505') {
      return res.status(409).json({ error: 'Ya escribiste una reseña de este libro' })
    }
    next(error)
  }
}

const obtenerMisResenas = async (req, res, next) => {
  try {
    const resenas = await resenasModel.obtenerResenasDeUsuario(req.usuario.id)
    res.json(resenas)
  } catch (error) {
    next(error)
  }
}

const buscarResenaPropia = async (req, res) => {
  const resena = await resenasModel.obtenerResenaPorId(req.params.id)
  if (!resena) {
    res.status(404).json({ error: 'Reseña no encontrada' })
    return null
  }
  if (resena.usuario_id !== req.usuario.id) {
    res.status(403).json({ error: 'Solo puedes modificar tus propias reseñas' })
    return null
  }
  return resena
}

const editarResena = async (req, res, next) => {
  try {
    const resena = await buscarResenaPropia(req, res)
    if (!resena) return
    const { estrellas, comentario } = req.body
    const editada = await resenasModel.editarResena(req.params.id, estrellas, comentario)
    res.json(editada)
  } catch (error) {
    next(error)
  }
}

const eliminarResena = async (req, res, next) => {
  try {
    const resena = await buscarResenaPropia(req, res)
    if (!resena) return
    await resenasModel.eliminarResena(req.params.id)
    res.json({ mensaje: 'Reseña eliminada' })
  } catch (error) {
    next(error)
  }
}

module.exports = { obtenerResenasDeLibro, crearResena, obtenerMisResenas, editarResena, eliminarResena }
