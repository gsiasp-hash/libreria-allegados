import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import BookCard from '../components/BookCard'
import Estrellas from '../components/Estrellas'
import Portada from '../components/Portada'
import ResenaItem from '../components/ResenaItem'
import SelectorEstrellas from '../components/SelectorEstrellas'
import { useAuth } from '../hooks/useAuth'
import { useCarrito } from '../hooks/useCarrito'
import { useFavoritos } from '../hooks/useFavoritos'
import { useLibros } from '../hooks/useLibros'
import { formatearPrecio } from '../utils/formato'
import NotFound from './NotFound'

const DetalleLibro = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { usuario, esAdmin } = useAuth()
  const { libros, obtenerLibro, resenasDeLibro, promedioDeLibro, agregarResena } = useLibros()
  const { estaEnCarrito, agregarAlCarrito } = useCarrito()
  const { esFavorito, agregarFavorito, quitarFavorito } = useFavoritos()
  const [estrellas, setEstrellas] = useState(0)
  const [comentario, setComentario] = useState('')
  const [error, setError] = useState('')

  const libro = obtenerLibro(id)

  if (!libro) {
    return <NotFound />
  }

  const resenas = resenasDeLibro(libro.id)
  const promedio = promedioDeLibro(libro.id)
  const yaReseno = resenas.some((resena) => resena.usuario_id === usuario?.id)
  const relacionados = libros
    .filter((otro) => otro.categoria === libro.categoria && otro.id !== libro.id && otro.disponible)
    .slice(0, 4)

  const irAlLogin = () => navigate('/login', { state: { desde: `/libros/${libro.id}` } })

  const handleCarrito = () => {
    if (!usuario) return irAlLogin()
    agregarAlCarrito(libro)
  }

  const handleFavorito = () => {
    if (!usuario) return irAlLogin()
    if (esFavorito(libro.id)) {
      quitarFavorito(libro.id)
    } else {
      agregarFavorito(libro)
    }
  }

  const publicarResena = (e) => {
    e.preventDefault()
    if (estrellas === 0 || comentario.trim() === '') {
      setError('Elige una nota y escribe un comentario')
      return
    }
    agregarResena(libro.id, estrellas, comentario)
    setEstrellas(0)
    setComentario('')
    setError('')
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <p className="text-sm text-cafe-suave">
        <Link to="/tienda" className="hover:text-terracota">Tienda</Link> / {libro.categoria} /{' '}
        <span className="text-cafe">{libro.titulo}</span>
      </p>

      <div className="mt-6 grid gap-10 md:grid-cols-[380px_1fr]">
        <div className="overflow-hidden rounded-lg shadow-md">
          <Portada libro={libro} />
        </div>

        <div>
          <span className="rounded bg-papel px-2.5 py-1 text-sm font-medium">Estado: {libro.estado}</span>
          <h1 className="mt-4 text-4xl font-bold">{libro.titulo}</h1>
          <p className="mt-1 text-lg text-cafe-suave">{libro.autor}</p>
          <p className="mt-3 text-sm text-cafe-suave">
            <Estrellas valor={promedio} /> {resenas.length > 0 ? `${promedio.toFixed(1)} · ${resenas.length} reseñas` : 'Sin reseñas'}
          </p>
          <p className="mt-6 text-3xl font-semibold">{formatearPrecio(libro.precio)}</p>
          <p className="mt-6 leading-relaxed">{libro.descripcion}</p>

          {!libro.disponible && (
            <p className="mt-8 rounded-md bg-cafe px-4 py-3 font-semibold text-crema">Este ejemplar ya fue vendido.</p>
          )}

          {libro.disponible && esAdmin && (
            <Link to={`/perfil/publicaciones/${libro.id}/editar`} className="inline-flex items-center justify-center rounded-md px-4 py-2.5 text-sm font-medium disabled:opacity-50 border border-cafe/30 bg-white hover:bg-papel mt-8">Editar publicación</Link>
          )}

          {libro.disponible && !esAdmin && (
            <div className="mt-8 flex flex-wrap gap-3">
              {estaEnCarrito(libro.id) ? (
                <Link to="/carrito" className="inline-flex items-center justify-center rounded-md px-4 py-2.5 text-sm font-medium disabled:opacity-50 bg-terracota text-white hover:bg-terracota-oscuro px-6">Ver en el carrito</Link>
              ) : (
                <button className="inline-flex items-center justify-center rounded-md px-4 py-2.5 text-sm font-medium disabled:opacity-50 bg-terracota text-white hover:bg-terracota-oscuro px-6" onClick={handleCarrito}>Agregar al carrito</button>
              )}
              <button className="inline-flex items-center justify-center rounded-md px-4 py-2.5 text-sm font-medium disabled:opacity-50 border border-cafe/30 bg-white hover:bg-papel" onClick={handleFavorito}>
                {esFavorito(libro.id) ? 'Quitar de favoritos' : 'Agregar a favoritos'}
              </button>
            </div>
          )}
          <p className="mt-3 text-sm text-cafe-suave">Ejemplar único: al venderse, la publicación queda como vendida.</p>

          <div className="rounded-lg border border-borde bg-white mt-8 grid grid-cols-2 gap-4 p-5">
            <div>
              <p className="text-sm text-cafe-suave">Editorial</p>
              <p className="font-medium">{libro.editorial || '-'}</p>
            </div>
            <div>
              <p className="text-sm text-cafe-suave">Año</p>
              <p className="font-medium">{libro.anio || '-'}</p>
            </div>
          </div>
        </div>
      </div>

      <section className="mt-16 grid gap-10 md:grid-cols-[1fr_360px]">
        <div>
          <h2 className="text-2xl font-bold">Reseñas</h2>
          {resenas.length > 0 ? (
            <ul className="mt-2">
              {resenas.map((resena) => (
                <ResenaItem key={resena.id} resena={resena} />
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-cafe-suave">Este libro todavía no tiene reseñas.</p>
          )}
        </div>

        <div className="rounded-lg border border-borde bg-white h-fit p-5">
          <h3 className="text-lg font-semibold">Escribe tu reseña</h3>

          {!usuario && (
            <>
              <p className="mt-2 text-sm text-cafe-suave">Inicia sesión para escribir una reseña.</p>
              <button className="inline-flex items-center justify-center rounded-md px-4 py-2.5 text-sm font-medium disabled:opacity-50 bg-terracota text-white hover:bg-terracota-oscuro mt-4" onClick={irAlLogin}>Iniciar sesión</button>
            </>
          )}

          {esAdmin && <p className="mt-2 text-sm text-cafe-suave">Las reseñas las escriben los clientes.</p>}

          {usuario && !esAdmin && yaReseno && (
            <p className="mt-2 text-sm text-cafe-suave">
              Ya escribiste una reseña de este libro. Puedes editarla en{' '}
              <Link to="/perfil/resenas" className="font-semibold text-terracota hover:underline">Mis reseñas</Link>.
            </p>
          )}

          {usuario && !esAdmin && !yaReseno && (
            <form onSubmit={publicarResena} className="mt-3 flex flex-col gap-4">
              <SelectorEstrellas valor={estrellas} onCambiar={setEstrellas} />
              <div>
                <label htmlFor="comentario" className="mb-1.5 block text-sm font-medium">Comentario</label>
                <textarea id="comentario" rows="4" className="w-full rounded-md border border-borde bg-white px-3 py-2.5 text-sm focus:border-terracota focus:outline-none" value={comentario} onChange={(e) => setComentario(e.target.value)} />
              </div>
              {error && <p className="text-sm font-medium text-terracota">{error}</p>}
              <button type="submit" className="inline-flex items-center justify-center rounded-md px-4 py-2.5 text-sm font-medium disabled:opacity-50 bg-terracota text-white hover:bg-terracota-oscuro">Publicar reseña</button>
            </form>
          )}
        </div>
      </section>

      {relacionados.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-bold">Libros relacionados</h2>
          <div className="mt-6 grid grid-cols-2 gap-5 md:grid-cols-4">
            {relacionados.map((relacionado) => (
              <BookCard key={relacionado.id} libro={relacionado} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

export default DetalleLibro
