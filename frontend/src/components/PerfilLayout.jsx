import { NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

const ENLACES = {
  cliente: [
    { to: '/perfil', texto: 'Mi perfil', end: true },
    { to: '/perfil/favoritos', texto: 'Mis favoritos' },
    { to: '/perfil/compras', texto: 'Mis compras' },
    { to: '/perfil/resenas', texto: 'Mis reseñas' },
  ],
  admin: [
    { to: '/perfil', texto: 'Mi perfil', end: true },
    { to: '/perfil/publicar', texto: 'Crear publicación' },
    { to: '/perfil/publicaciones', texto: 'Mis publicaciones' },
  ],
}

const PerfilLayout = () => {
  const { usuario } = useAuth()

  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-[220px_1fr]">
      <aside className="rounded-lg border border-borde bg-white h-fit p-4">
        <div className="mb-4 flex items-center gap-3 border-b border-borde pb-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-papel font-serif font-bold">
            {usuario.foto ? <img src={usuario.foto} alt="" className="h-full w-full object-cover" /> : usuario.nombre[0]}
          </span>
          <div className="min-w-0">
            <p className="truncate font-semibold">{usuario.nombre}</p>
            <p className="text-xs text-cafe-suave">{usuario.rol === 'admin' ? 'Administrador' : 'Cliente'}</p>
          </div>
        </div>
        <nav className="flex flex-col gap-1">
          {ENLACES[usuario.rol].map((e) => (
            <NavLink
              key={e.to}
              to={e.to}
              end={e.end}
              className={({ isActive }) =>
                `rounded-md px-3 py-2 text-sm ${isActive ? 'bg-papel font-semibold text-terracota' : 'hover:bg-papel'}`
              }
            >
              {e.texto}
            </NavLink>
          ))}
        </nav>
      </aside>
      <section>
        <Outlet />
      </section>
    </div>
  )
}

export default PerfilLayout
