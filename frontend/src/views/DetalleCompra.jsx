import { Link, useLocation, useParams } from 'react-router-dom'
import EstadoVacio from '../components/EstadoVacio'
import { useCarrito } from '../hooks/useCarrito'
import { formatearFecha, formatearPrecio } from '../utils/formato'

const DetalleCompra = () => {
  const { id } = useParams()
  const location = useLocation()
  const { misPedidos } = useCarrito()
  const pedido = misPedidos.find((p) => p.id === Number(id))

  if (!pedido) {
    return <EstadoVacio titulo="Pedido no encontrado" enlace="/perfil/compras" textoEnlace="Volver a Mis compras" />
  }

  return (
    <div>
      {location.state?.recienComprado && (
        <p className="mb-6 rounded-md bg-verde px-4 py-3 font-medium text-white">
          ¡Gracias por tu compra! Tu pedido quedó registrado.
        </p>
      )}
      <Link to="/perfil/compras" className="text-sm text-terracota hover:underline">← Mis compras</Link>
      <h1 className="mt-2 text-3xl font-bold">Pedido #{pedido.id}</h1>
      <p className="mt-1 text-cafe-suave">
        {formatearFecha(pedido.fecha)} · {pedido.estado}
      </p>
      <ul className="rounded-lg border border-borde bg-white mt-6 divide-y divide-borde">
        {pedido.libros.map((libro) => (
          <li key={libro.id} className="flex justify-between p-4">
            <Link to={`/libros/${libro.id}`} className="hover:text-terracota">{libro.titulo}</Link>
            <span>{formatearPrecio(libro.precio)}</span>
          </li>
        ))}
        <li className="flex justify-between p-4 font-semibold">
          <span>Total</span>
          <span>{formatearPrecio(pedido.total)}</span>
        </li>
      </ul>
    </div>
  )
}

export default DetalleCompra
