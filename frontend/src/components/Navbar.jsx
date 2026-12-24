import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useCarrito } from '../hooks/useCarrito'
import { useFavoritos } from '../hooks/useFavoritos'

const claseEnlace = ({ isActive }) =>
  isActive ? 'rounded-md bg-papel px-3 py-2 text-sm font-medium text-terracota' : 'rounded-md px-3 py-2 text-sm font-medium hover:bg-papel'

const Navbar = () => {
  const { usuario, esAdmin, logout } = useAuth()
  const { carrito, vaciarCarrito } = useCarrito()
  const { vaciarFavoritos } = useFavoritos()
  const [menuAbierto, setMenuAbierto] = useState(false)
  const navigate = useNavigate()

  const cerrarMenu = () => setMenuAbierto(false)

  const cerrarSesion = () => {
    logout()
    vaciarCarrito()
    vaciarFavoritos()
    cerrarMenu()
    navigate('/')
  }

  return (
    <header className="sticky top-0 z-20 border-b border-borde bg-crema">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-3">
        <Link to="/" className="flex items-center gap-2" onClick={cerrarMenu}>
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-cafe font-serif text-lg font-bold text-crema">A</span>
          <span className="font-serif text-xl font-bold">Allegados</span>
        </Link>

        <button className="inline-flex items-center justify-center rounded-md px-4 py-2.5 text-sm font-medium disabled:opacity-50 border border-cafe/30 bg-white hover:bg-papel md:hidden" onClick={() => setMenuAbierto(!menuAbierto)}>
          Menú
        </button>

        <div className={`${menuAbierto ? 'flex' : 'hidden'} w-full flex-col gap-1 pb-2 md:flex md:w-auto md:flex-row md:items-center md:pb-0`}>
          <NavLink to="/" end className={claseEnlace} onClick={cerrarMenu}>Inicio</NavLink>
          <NavLink to="/tienda" className={claseEnlace} onClick={cerrarMenu}>Tienda</NavLink>

          {esAdmin && (
            <>
              <NavLink to="/perfil/publicar" className={claseEnlace} onClick={cerrarMenu}>Crear publicación</NavLink>
              <NavLink to="/perfil/publicaciones" className={claseEnlace} onClick={cerrarMenu}>Mis publicaciones</NavLink>
            </>
          )}

          {usuario && !esAdmin && (
            <NavLink to="/carrito" className={claseEnlace} onClick={cerrarMenu}>Carrito ({carrito.length})</NavLink>
          )}

          {usuario ? (
            <>
              <NavLink to="/perfil" end className={claseEnlace} onClick={cerrarMenu}>
                {esAdmin ? 'Mi perfil · Admin' : 'Mi perfil'}
              </NavLink>
              <button onClick={cerrarSesion} className="inline-flex items-center justify-center rounded-md px-4 py-2.5 text-sm font-medium disabled:opacity-50 border border-cafe/30 bg-white hover:bg-papel md:ml-2">Cerrar sesión</button>
            </>
          ) : (
            <>
              <NavLink to="/registro" className={claseEnlace} onClick={cerrarMenu}>Regístrate</NavLink>
              <Link to="/login" className="inline-flex items-center justify-center rounded-md px-4 py-2.5 text-sm font-medium disabled:opacity-50 bg-terracota text-white hover:bg-terracota-oscuro md:ml-2" onClick={cerrarMenu}>Iniciar sesión</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  )
}

export default Navbar
