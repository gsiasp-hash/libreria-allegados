import { useState } from 'react'
import { Link } from 'react-router-dom'
import EstadoVacio from '../components/EstadoVacio'
import Estrellas from '../components/Estrellas'
import Portada from '../components/Portada'
import SelectorEstrellas from '../components/SelectorEstrellas'
import { useLibros } from '../hooks/useLibros'
import { formatearFecha } from '../utils/formato'

const MisResenas = () => {
  const { misResenas, obtenerLibro, editarResena, eliminarResena } = useLibros()
  const [editando, setEditando] = useState(null)

  const guardar = (e) => {
    e.preventDefault()
    if (editando.comentario.trim() === '') return
    editarResena(editando.id, editando.estrellas, editando.comentario)
    setEditando(null)
  }

  return (
    <div>
      <h1 className="text-3xl font-bold">Mis reseñas</h1>
      <div className="mt-6">
        {misResenas.length > 0 ? (
          <ul className="flex flex-col gap-4">
            {misResenas.map((r) => {
              const libro = obtenerLibro(r.libro_id)
              return (
                <li key={r.id} className="rounded-lg border border-borde bg-white flex gap-4 p-4">
                  {libro && (
                    <Link to={`/libros/${libro.id}`} className="w-16 shrink-0 overflow-hidden rounded">
                      <Portada libro={libro} mini />
                    </Link>
                  )}
                  <div className="flex-1">
                    <p className="font-semibold">{libro ? libro.titulo : 'Libro eliminado'}</p>
                    {editando?.id === r.id ? (
                      <form onSubmit={guardar} className="mt-2 flex flex-col gap-3">
                        <SelectorEstrellas valor={editando.estrellas} onCambiar={(n) => setEditando({ ...editando, estrellas: n })} />
                        <label htmlFor={`comentario-${r.id}`} className="sr-only">Comentario</label>
                        <textarea
                          id={`comentario-${r.id}`}
                          rows="3"
                          className="w-full rounded-md border border-borde bg-white px-3 py-2.5 text-sm focus:border-terracota focus:outline-none"
                          value={editando.comentario}
                          onChange={(e) => setEditando({ ...editando, comentario: e.target.value })}
                        />
                        <div className="flex gap-2">
                          <button type="submit" className="inline-flex items-center justify-center rounded-md px-4 py-2.5 text-sm font-medium disabled:opacity-50 bg-terracota text-white hover:bg-terracota-oscuro">Guardar</button>
                          <button type="button" className="inline-flex items-center justify-center rounded-md px-4 py-2.5 text-sm font-medium disabled:opacity-50 border border-cafe/30 bg-white hover:bg-papel" onClick={() => setEditando(null)}>Cancelar</button>
                        </div>
                      </form>
                    ) : (
                      <>
                        <div className="mt-1 flex items-center gap-2 text-sm text-cafe-suave">
                          <Estrellas valor={r.estrellas} /> · {formatearFecha(r.fecha)}
                        </div>
                        <p className="mt-2 text-cafe-suave">{r.comentario}</p>
                        <div className="mt-3 flex gap-4 text-sm">
                          <button className="font-semibold text-terracota hover:underline" onClick={() => setEditando(r)}>Editar</button>
                          <button className="text-cafe-suave hover:underline" onClick={() => eliminarResena(r.id)}>Eliminar</button>
                        </div>
                      </>
                    )}
                  </div>
                </li>
              )
            })}
          </ul>
        ) : (
          <EstadoVacio titulo="Aún no escribes reseñas" texto="Cuéntale a otros lectores qué te parecieron tus libros." />
        )}
      </div>
    </div>
  )
}

export default MisResenas
