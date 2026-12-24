import { useContext } from 'react'
import { LibrosContext } from '../context/LibrosContext'

export const useLibros = () => useContext(LibrosContext)
