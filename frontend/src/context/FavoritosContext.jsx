import { createContext, useState } from 'react'

export const FavoritosContext = createContext()

export const FavoritosProvider = ({ children }) => {
  const [favoritos, setFavoritos] = useState([])

  const esFavorito = (id) => favoritos.some((libro) => libro.id === id)

  const agregarFavorito = (libro) => setFavoritos([...favoritos, libro])

  const quitarFavorito = (id) => setFavoritos(favoritos.filter((libro) => libro.id !== id))

  const vaciarFavoritos = () => setFavoritos([])

  return (
    <FavoritosContext.Provider value={{ favoritos, esFavorito, agregarFavorito, quitarFavorito, vaciarFavoritos }}>
      {children}
    </FavoritosContext.Provider>
  )
}
