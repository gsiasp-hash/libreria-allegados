import { useState } from 'react'
import BookCard from '../components/BookCard'
import EstadoVacio from '../components/EstadoVacio'
import FiltrosTienda from '../components/FiltrosTienda'
import Paginacion from '../components/Paginacion'
import { LIBROS_POR_PAGINA, ORDENES } from '../data/opciones'
import { useLibros } from '../hooks/useLibros'

const filtrosIniciales = { buscar: '', categoria: '', estado: '', precioMin: '', precioMax: '' }

const Tienda = () => {
  const { libros, promedioDeLibro } = useLibros()
  const [filtros, setFiltros] = useState(filtrosIniciales)
  const [orden, setOrden] = useState('recientes')
  const [pagina, setPagina] = useState(1)

  const cambiarFiltro = (nombre, valor) => {
    setFiltros({ ...filtros, [nombre]: valor })
    setPagina(1)
  }

  const limpiarFiltros = () => {
    setFiltros(filtrosIniciales)
    setPagina(1)
  }

  const texto = filtros.buscar.toLowerCase()

  const filtrados = libros.filter((libro) => {
    if (!libro.disponible) return false
    if (texto && !libro.titulo.toLowerCase().includes(texto) && !libro.autor.toLowerCase().includes(texto)) return false
    if (filtros.categoria && libro.categoria !== filtros.categoria) return false
    if (filtros.estado && libro.estado !== filtros.estado) return false
    if (filtros.precioMin && libro.precio < Number(filtros.precioMin)) return false
    if (filtros.precioMax && libro.precio > Number(filtros.precioMax)) return false
    return true
  })

  const ordenados = [...filtrados].sort((a, b) => {
    if (orden === 'precio_asc') return a.precio - b.precio
    if (orden === 'precio_desc') return b.precio - a.precio
    if (orden === 'valorados') return promedioDeLibro(b.id) - promedioDeLibro(a.id)
    return b.id - a.id
  })

  const totalPaginas = Math.ceil(ordenados.length / LIBROS_POR_PAGINA)
  const inicio = (pagina - 1) * LIBROS_POR_PAGINA
  const visibles = ordenados.slice(inicio, inicio + LIBROS_POR_PAGINA)

  const cambiarPagina = (numero) => {
    setPagina(numero)
    window.scrollTo(0, 0)
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-4xl font-bold">Tienda</h1>

      <div className="mt-6 flex flex-col gap-3 md:flex-row md:items-end">
        <div className="flex-1">
          <label htmlFor="buscar" className="mb-1.5 block text-sm font-medium">Buscar libros</label>
          <input
            id="buscar"
            type="search"
            className="w-full rounded-md border border-borde bg-white px-3 py-2.5 text-sm focus:border-terracota focus:outline-none"
            placeholder="Buscar por título o autor"
            value={filtros.buscar}
            onChange={(e) => cambiarFiltro('buscar', e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="orden" className="mb-1.5 block text-sm font-medium">Ordenar por</label>
          <select id="orden" className="w-full rounded-md border border-borde bg-white px-3 py-2.5 text-sm focus:border-terracota focus:outline-none" value={orden} onChange={(e) => setOrden(e.target.value)}>
            {ORDENES.map((opcion) => (
              <option key={opcion.valor} value={opcion.valor}>{opcion.texto}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-8 grid gap-8 md:grid-cols-[240px_1fr]">
        <FiltrosTienda filtros={filtros} onCambiar={cambiarFiltro} onLimpiar={limpiarFiltros} />

        <div>
          <p className="mb-4 text-sm text-cafe-suave">
            Mostrando {visibles.length} de {ordenados.length} libros
          </p>
          {visibles.length > 0 ? (
            <div className="grid grid-cols-2 gap-5 lg:grid-cols-3">
              {visibles.map((libro) => (
                <BookCard key={libro.id} libro={libro} />
              ))}
            </div>
          ) : (
            <EstadoVacio titulo="No encontramos libros" texto="Prueba con otra búsqueda o quita algunos filtros." />
          )}
          <Paginacion pagina={pagina} totalPaginas={totalPaginas} onCambiar={cambiarPagina} />
        </div>
      </div>
    </div>
  )
}

export default Tienda
