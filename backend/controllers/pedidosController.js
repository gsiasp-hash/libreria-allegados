const pedidosModel = require('../models/pedidosModel')

const crearPedido = async (req, res, next) => {
  try {
    const pedido = await pedidosModel.crearPedido(req.usuario.id)
    if (!pedido) {
      return res.status(400).json({ error: 'El carrito está vacío' })
    }
    res.status(201).json(pedido)
  } catch (error) {
    next(error)
  }
}

const obtenerPedidos = async (req, res, next) => {
  try {
    const pedidos = await pedidosModel.obtenerPedidos(req.usuario.id)
    res.json(pedidos)
  } catch (error) {
    next(error)
  }
}

const obtenerPedido = async (req, res, next) => {
  try {
    const pedido = await pedidosModel.obtenerPedidoPorId(req.params.id, req.usuario.id)
    if (!pedido) {
      return res.status(404).json({ error: 'Pedido no encontrado' })
    }
    res.json(pedido)
  } catch (error) {
    next(error)
  }
}

module.exports = { crearPedido, obtenerPedidos, obtenerPedido }
