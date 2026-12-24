import BookCard from '../components/BookCard'
import EstadoVacio from '../components/EstadoVacio'
import { useFavoritos } from '../hooks/useFavoritos'

const Favoritos = () => {
  const { favoritos, quitarFavorito } = useFavoritos()

  return (
    <div>
      <h1 className="text-3xl font-bold">Mis favoritos</h1>
      <p className="mt-1 text-cafe-suave">
        {favoritos.length} libro{favoritos.length === 1 ? '' : 's'} guardado{favoritos.length === 1 ? '' : 's'}
      </p>
      <div className="mt-6">
        {favoritos.length ? (
          <div className="grid grid-cols-2 gap-5 lg:grid-cols-3">
            {favoritos.map((libro) => (
              <BookCard key={libro.id} libro={libro}>
                <button className="w-full text-sm text-terracota hover:underline" onClick={() => quitarFavorito(libro.id)}>
                  Quitar de favoritos
                </button>
              </BookCard>
            ))}
          </div>
        ) : (
          <EstadoVacio titulo="Aún no tienes favoritos" texto="Guarda los libros que te interesan para verlos después." enlace="/tienda" textoEnlace="Ir a la tienda" />
        )}
      </div>
    </div>
  )
}

export default Favoritos
