import { Link } from 'react-router-dom'
import EstadoVacio from '../components/EstadoVacio'
import { useCarrito } from '../hooks/useCarrito'
import { formatearFecha, formatearPrecio } from '../utils/formato'

const Compras = () => {
  const { misPedidos } = useCarrito()

  return (
    <div>
      <h1 className="text-3xl font-bold">Mis compras</h1>
      <div className="mt-6">
        {misPedidos.length ? (
          <div className="rounded-lg border border-borde bg-white overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="border-b border-borde bg-papel">
                <tr>
                  <th className="p-3 font-semibold">N° pedido</th>
                  <th className="p-3 font-semibold">Fecha</th>
                  <th className="p-3 font-semibold">Libros</th>
                  <th className="p-3 font-semibold">Total</th>
                  <th className="p-3 font-semibold">Estado</th>
                  <th className="p-3"><span className="sr-only">Acciones</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-borde">
                {misPedidos.map((p) => (
                  <tr key={p.id}>
                    <td className="p-3">#{p.id}</td>
                    <td className="p-3">{formatearFecha(p.fecha)}</td>
                    <td className="p-3">{p.libros.length}</td>
                    <td className="p-3">{formatearPrecio(p.total)}</td>
                    <td className="p-3">{p.estado}</td>
                    <td className="p-3 text-right">
                      <Link to={`/perfil/compras/${p.id}`} className="font-semibold text-terracota hover:underline">Ver detalle</Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <EstadoVacio titulo="Aún no tienes compras" enlace="/tienda" textoEnlace="Ir a la tienda" />
        )}
      </div>
    </div>
  )
}

export default Compras
