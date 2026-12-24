const librosModel = require('../models/librosModel')

const obtenerLibros = async (req, res, next) => {
  try {
    const resultado = await librosModel.obtenerLibros(req.query)
    res.json(resultado)
  } catch (error) {
    next(error)
  }
}

const obtenerLibro = async (req, res, next) => {
  try {
    const libro = await librosModel.obtenerLibroPorId(req.params.id)
    if (!libro) {
      return res.status(404).json({ error: 'Libro no encontrado' })
    }
    res.json(libro)
  } catch (error) {
    next(error)
  }
}

const crearLibro = async (req, res, next) => {
  try {
    const imagen = req.file ? `/uploads/${req.file.filename}` : null
    const libro = await librosModel.crearLibro({ ...req.body, imagen }, req.usuario.id)
    res.status(201).json(libro)
  } catch (error) {
    next(error)
  }
}

const editarLibro = async (req, res, next) => {
  try {
    const imagen = req.file ? `/uploads/${req.file.filename}` : null
    const libro = await librosModel.editarLibro(req.params.id, { ...req.body, imagen })
    if (!libro) {
      return res.status(404).json({ error: 'Libro no encontrado' })
    }
    res.json(libro)
  } catch (error) {
    next(error)
  }
}

const eliminarLibro = async (req, res, next) => {
  try {
    const vendido = await librosModel.estaVendido(req.params.id)
    if (vendido === undefined) {
      return res.status(404).json({ error: 'Libro no encontrado' })
    }
    if (vendido) {
      return res.status(409).json({ error: 'No se puede eliminar un libro que ya fue vendido' })
    }
    await librosModel.eliminarLibro(req.params.id)
    res.json({ mensaje: 'Libro eliminado' })
  } catch (error) {
    next(error)
  }
}

const obtenerPublicaciones = async (req, res, next) => {
  try {
    const libros = await librosModel.obtenerPublicaciones()
    res.json(libros)
  } catch (error) {
    next(error)
  }
}

module.exports = { obtenerLibros, obtenerLibro, crearLibro, editarLibro, eliminarLibro, obtenerPublicaciones }
