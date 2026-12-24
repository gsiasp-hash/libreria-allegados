const carritoModel = require('../models/carritoModel')
const librosModel = require('../models/librosModel')

const obtenerCarrito = async (req, res, next) => {
  try {
    const carrito = await carritoModel.obtenerCarrito(req.usuario.id)
    res.json(carrito)
  } catch (error) {
    next(error)
  }
}

const agregarAlCarrito = async (req, res, next) => {
  try {
    const vendido = await librosModel.estaVendido(req.body.libro_id)
    if (vendido === undefined) {
      return res.status(404).json({ error: 'El libro no existe' })
    }
    if (vendido) {
      return res.status(409).json({ error: 'El libro ya fue vendido' })
    }
    await carritoModel.agregarAlCarrito(req.usuario.id, req.body.libro_id)
    res.status(201).json({ mensaje: 'Libro agregado al carrito' })
  } catch (error) {
    next(error)
  }
}

const quitarDelCarrito = async (req, res, next) => {
  try {
    const eliminados = await carritoModel.quitarDelCarrito(req.usuario.id, req.params.libro_id)
    if (eliminados === 0) {
      return res.status(404).json({ error: 'El libro no está en tu carrito' })
    }
    res.json({ mensaje: 'Libro quitado del carrito' })
  } catch (error) {
    next(error)
  }
}

module.exports = { obtenerCarrito, agregarAlCarrito, quitarDelCarrito }
