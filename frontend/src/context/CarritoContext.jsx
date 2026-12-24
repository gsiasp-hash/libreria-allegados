import { createContext, useState } from 'react'
import { pedidos as pedidosIniciales } from '../data/pedidos'
import { useAuth } from '../hooks/useAuth'
import { useLibros } from '../hooks/useLibros'

export const CarritoContext = createContext()

export const CarritoProvider = ({ children }) => {
  const { usuario } = useAuth()
  const { marcarVendidos } = useLibros()
  const [carrito, setCarrito] = useState([])
  const [pedidos, setPedidos] = useState(pedidosIniciales)

  const total = carrito.reduce((suma, libro) => suma + libro.precio, 0)

  const estaEnCarrito = (id) => carrito.some((libro) => libro.id === id)

  const agregarAlCarrito = (libro) => {
    if (!estaEnCarrito(libro.id)) {
      setCarrito([...carrito, libro])
    }
  }

  const quitarDelCarrito = (id) => {
    setCarrito(carrito.filter((libro) => libro.id !== id))
  }

  const vaciarCarrito = () => setCarrito([])

  const pagar = () => {
    const pedido = {
      id: Date.now(),
      usuario_id: usuario.id,
      fecha: new Date().toISOString(),
      total,
      estado: 'Pagado',
      libros: carrito.map((libro) => ({ id: libro.id, titulo: libro.titulo, precio: libro.precio })),
    }
    setPedidos([pedido, ...pedidos])
    marcarVendidos(carrito.map((libro) => libro.id))
    vaciarCarrito()
    return pedido
  }

  const misPedidos = pedidos.filter((pedido) => pedido.usuario_id === usuario?.id)

  return (
    <CarritoContext.Provider
      value={{ carrito, total, estaEnCarrito, agregarAlCarrito, quitarDelCarrito, vaciarCarrito, pagar, misPedidos }}
    >
      {children}
    </CarritoContext.Provider>
  )
}
