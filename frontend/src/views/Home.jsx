import { Link } from 'react-router-dom'
import BookCard from '../components/BookCard'
import Portada from '../components/Portada'
import { useAuth } from '../hooks/useAuth'
import { useLibros } from '../hooks/useLibros'

const PASOS = [
  { titulo: 'Nos traes tus libros', texto: 'Recibimos los libros que ya no quieres tener en casa.' },
  { titulo: 'Los revisamos y publicamos', texto: 'Cada libro se publica en la tienda con su estado y su precio.' },
  { titulo: 'Otro lector lo compra', texto: 'A un precio mucho más económico que un libro nuevo.' },
]

const Home = () => {
  const { usuario } = useAuth()
  const { libros } = useLibros()
  const recientes = libros.filter((l) => l.disponible).slice(0, 4)

  return (
    <>
      <section className="border-b border-borde bg-papel">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
          <div>
            <p className="text-sm font-semibold tracking-widest text-terracota uppercase">Librería de usados</p>
            <h1 className="mt-3 text-4xl leading-tight font-bold md:text-5xl">Libros con una segunda vida</h1>
            <p className="mt-5 text-lg text-cafe-suave">
              En Allegados recibimos los libros que ya no necesitas y los vendemos a precios accesibles para que sigan
              siendo leídos.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/tienda" className="inline-flex items-center justify-center rounded-md px-4 py-2.5 text-sm font-medium disabled:opacity-50 bg-terracota text-white hover:bg-terracota-oscuro px-6">Ver tienda</Link>
              {!usuario && <Link to="/registro" className="inline-flex items-center justify-center rounded-md px-4 py-2.5 text-sm font-medium disabled:opacity-50 border border-cafe/30 bg-white hover:bg-papel px-6">Crear cuenta</Link>}
            </div>
          </div>
          <div className="hidden grid-cols-3 gap-4 md:grid">
            {libros.slice(0, 3).map((libro, i) => (
              <div key={libro.id} className={`overflow-hidden rounded-md shadow-lg ${i === 1 ? '-translate-y-6' : ''}`}>
                <Portada libro={libro} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-center text-3xl font-bold">¿Cómo funciona?</h2>
        <ol className="mt-10 grid gap-6 md:grid-cols-3">
          {PASOS.map((paso, i) => (
            <li key={paso.titulo} className="rounded-lg border border-borde bg-white p-6">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-terracota font-serif text-lg font-bold text-white">
                {i + 1}
              </span>
              <h3 className="mt-4 text-lg font-semibold">{paso.titulo}</h3>
              <p className="mt-1 text-cafe-suave">{paso.texto}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-6xl px-4">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-3xl font-bold">Recién llegados</h2>
          <Link to="/tienda" className="text-sm font-semibold text-terracota hover:underline">
            Ver todos los libros
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-5 md:grid-cols-4">
          {recientes.map((libro) => (
            <BookCard key={libro.id} libro={libro} />
          ))}
        </div>
      </section>
    </>
  )
}

export default Home
