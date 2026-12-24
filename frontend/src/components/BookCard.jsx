import { Link } from 'react-router-dom'
import { formatearPrecio } from '../utils/formato'
import Portada from './Portada'

const BookCard = ({ libro, children }) => (
  <article className="rounded-lg border border-borde bg-white flex flex-col overflow-hidden transition-shadow hover:shadow-md">
    <Link to={`/libros/${libro.id}`} className="group flex flex-1 flex-col">
      <div className="relative">
        <Portada libro={libro} />
        <span className="absolute top-2 left-2 rounded bg-white px-2 py-0.5 text-xs font-medium">
          {libro.estado}
        </span>
        {!libro.disponible && (
          <span className="absolute inset-x-0 bottom-0 bg-cafe/90 py-1.5 text-center text-xs font-semibold tracking-wide text-crema uppercase">
            Vendido
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <h3 className="leading-snug font-semibold group-hover:text-terracota">{libro.titulo}</h3>
        <p className="text-sm text-cafe-suave">{libro.autor}</p>
        <p className="mt-auto pt-2 font-semibold">{formatearPrecio(libro.precio)}</p>
      </div>
    </Link>
    {children && <div className="border-t border-borde p-3">{children}</div>}
  </article>
)

export default BookCard
