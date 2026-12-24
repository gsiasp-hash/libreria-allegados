import { Link } from 'react-router-dom'
import EstadoVacio from '../components/EstadoVacio'
import { useLibros } from '../hooks/useLibros'
import { formatearPrecio } from '../utils/formato'

const MisPublicaciones = () => {
  const { libros, eliminarLibro } = useLibros()

  const handleEliminar = (libro) => {
    if (window.confirm(`¿Eliminar "${libro.titulo}"?`)) {
      eliminarLibro(libro.id)
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold">Mis publicaciones</h1>
        <Link to="/perfil/publicar" className="inline-flex items-center justify-center rounded-md px-4 py-2.5 text-sm font-medium disabled:opacity-50 bg-terracota text-white hover:bg-terracota-oscuro">+ Nueva publicación</Link>
      </div>

      <div className="mt-6">
        {libros.length ? (
          <div className="rounded-lg border border-borde bg-white overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-borde bg-papel">
                <tr>
                  <th className="p-3 font-semibold">Libro</th>
                  <th className="p-3 font-semibold">Precio</th>
                  <th className="p-3 font-semibold">Estado</th>
                  <th className="p-3 font-semibold">Disponibilidad</th>
                  <th className="p-3 text-right font-semibold">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-borde">
                {libros.map((libro) => (
                  <tr key={libro.id}>
                    <td className="p-3">
                      <Link to={`/libros/${libro.id}`} className="font-semibold hover:text-terracota">{libro.titulo}</Link>
                      <p className="text-cafe-suave">{libro.autor}</p>
                    </td>
                    <td className="p-3">{formatearPrecio(libro.precio)}</td>
                    <td className="p-3">{libro.estado}</td>
                    <td className="p-3">
                      <span className={`rounded px-2 py-0.5 text-xs font-semibold ${libro.disponible ? 'bg-verde/15 text-verde' : 'bg-cafe/10'}`}>
                        {libro.disponible ? 'Disponible' : 'Vendido'}
                      </span>
                    </td>
                    <td className="p-3 text-right whitespace-nowrap">
                      <Link to={`/perfil/publicaciones/${libro.id}/editar`} className="mr-4 font-semibold text-terracota hover:underline">Editar</Link>
                      <button className="text-cafe-suave hover:underline" onClick={() => handleEliminar(libro)}>Eliminar</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <EstadoVacio titulo="No hay publicaciones" enlace="/perfil/publicar" textoEnlace="Crear publicación" />
        )}
      </div>
    </div>
  )
}

export default MisPublicaciones
