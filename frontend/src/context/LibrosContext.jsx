import { createContext, useState } from 'react'
import { libros as librosIniciales } from '../data/libros'
import { resenas as resenasIniciales } from '../data/resenas'
import { useAuth } from '../hooks/useAuth'

export const LibrosContext = createContext()

export const LibrosProvider = ({ children }) => {
  const { usuario } = useAuth()
  const [libros, setLibros] = useState(librosIniciales)
  const [resenas, setResenas] = useState(resenasIniciales)

  const obtenerLibro = (id) => libros.find((libro) => libro.id === Number(id))

  const crearLibro = (datos) => {
    const nuevo = { ...datos, id: Date.now(), disponible: true }
    setLibros([nuevo, ...libros])
    return nuevo
  }

  const editarLibro = (id, datos) => {
    setLibros(libros.map((libro) => (libro.id === id ? { ...libro, ...datos } : libro)))
  }

  const eliminarLibro = (id) => {
    setLibros(libros.filter((libro) => libro.id !== id))
  }

  const marcarVendidos = (ids) => {
    setLibros(libros.map((libro) => (ids.includes(libro.id) ? { ...libro, disponible: false } : libro)))
  }

  const resenasDeLibro = (libroId) => resenas.filter((resena) => resena.libro_id === Number(libroId))

  const promedioDeLibro = (libroId) => {
    const lista = resenasDeLibro(libroId)
    if (lista.length === 0) return 0
    const suma = lista.reduce((total, resena) => total + resena.estrellas, 0)
    return suma / lista.length
  }

  const misResenas = resenas.filter((resena) => resena.usuario_id === usuario?.id)

  const agregarResena = (libroId, estrellas, comentario) => {
    const nueva = {
      id: Date.now(),
      libro_id: Number(libroId),
      usuario_id: usuario.id,
      estrellas,
      comentario,
      fecha: new Date().toISOString(),
      usuario: { nombre: usuario.nombre, foto: usuario.foto },
    }
    setResenas([nueva, ...resenas])
  }

  const editarResena = (id, estrellas, comentario) => {
    setResenas(resenas.map((resena) => (resena.id === id ? { ...resena, estrellas, comentario } : resena)))
  }

  const eliminarResena = (id) => {
    setResenas(resenas.filter((resena) => resena.id !== id))
  }

  return (
    <LibrosContext.Provider
      value={{
        libros,
        obtenerLibro,
        crearLibro,
        editarLibro,
        eliminarLibro,
        marcarVendidos,
        resenasDeLibro,
        promedioDeLibro,
        misResenas,
        agregarResena,
        editarResena,
        eliminarResena,
      }}
    >
      {children}
    </LibrosContext.Provider>
  )
}
