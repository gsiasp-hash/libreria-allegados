import { useContext } from 'react'
import { FavoritosContext } from '../context/FavoritosContext'

export const useFavoritos = () => useContext(FavoritosContext)
