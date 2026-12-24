import { Link, useNavigate } from 'react-router-dom'
import EstadoVacio from '../components/EstadoVacio'
import Portada from '../components/Portada'
import { useCarrito } from '../hooks/useCarrito'
import { formatearPrecio } from '../utils/formato'

const Carrito = () => {
  const { carrito, total, quitarDelCarrito, pagar } = useCarrito()
  const navigate = useNavigate()

  const irAPagar = () => {
    const pedido = pagar()
    if (pedido) navigate(`/perfil/compras/${pedido.id}`, { state: { recienComprado: true } })
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-4xl font-bold">Carrito</h1>

      {!carrito.length ? (
        <div className="mt-8">
          <EstadoVacio titulo="Tu carrito está vacío" texto="Explora la tienda y agrega los libros que quieras llevar." enlace="/tienda" textoEnlace="Ir a la tienda" />
        </div>
      ) : (
        <div className="mt-8 grid gap-8 md:grid-cols-[1fr_320px]">
          <div>
            <ul className="rounded-lg border border-borde bg-white divide-y divide-borde">
              {carrito.map((libro) => (
                <li key={libro.id} className="flex gap-4 p-4">
                  <Link to={`/libros/${libro.id}`} className="w-20 shrink-0 overflow-hidden rounded">
                    <Portada libro={libro} mini />
                  </Link>
                  <div className="flex flex-1 flex-col">
                    <Link to={`/libros/${libro.id}`} className="font-semibold hover:text-terracota">{libro.titulo}</Link>
                    <p className="text-sm text-cafe-suave">{libro.autor}</p>
                    <p className="text-sm text-cafe-suave">{libro.estado}</p>
                    <button className="mt-auto w-fit text-sm text-terracota hover:underline" onClick={() => quitarDelCarrito(libro.id)}>
                      Eliminar
                    </button>
                  </div>
                  <p className="font-semibold">{formatearPrecio(libro.precio)}</p>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-cafe-suave">Cada libro es un ejemplar único, por eso no hay cantidad.</p>
            <Link to="/tienda" className="mt-4 inline-block text-sm font-semibold text-terracota hover:underline">
              Seguir comprando
            </Link>
          </div>

          <aside className="rounded-lg border border-borde bg-white h-fit p-5">
            <h2 className="text-xl font-semibold">Resumen</h2>
            <dl className="mt-4 flex flex-col gap-2 text-sm">
              <div className="flex justify-between">
                <dt>Subtotal ({carrito.length} libro{carrito.length > 1 ? 's' : ''})</dt>
                <dd>{formatearPrecio(total)}</dd>
              </div>
              <div className="flex justify-between">
                <dt>Envío</dt>
                <dd className="text-cafe-suave">[Por definir]</dd>
              </div>
              <div className="mt-2 flex justify-between border-t border-borde pt-3 text-base font-semibold">
                <dt>Total</dt>
                <dd>{formatearPrecio(total)}</dd>
              </div>
            </dl>
            <button className="inline-flex items-center justify-center rounded-md px-4 py-2.5 text-sm font-medium disabled:opacity-50 bg-terracota text-white hover:bg-terracota-oscuro mt-5 w-full" onClick={irAPagar}>Ir a pagar</button>
          </aside>
        </div>
      )}
    </div>
  )
}

export default Carrito
