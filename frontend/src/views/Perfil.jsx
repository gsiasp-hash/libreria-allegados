import { useState } from 'react'
import { useAuth } from '../hooks/useAuth'

const Perfil = () => {
  const { usuario, esAdmin, actualizarPerfil, cambiarPassword } = useAuth()
  const [datos, setDatos] = useState({
    nombre: usuario.nombre,
    email: usuario.email,
    telefono: usuario.telefono || '',
    direccion: usuario.direccion || '',
  })
  const [mensaje, setMensaje] = useState('')
  const [claves, setClaves] = useState({ actual: '', nueva: '' })
  const [mensajeClave, setMensajeClave] = useState({ texto: '', error: false })

  const cambiar = (e) => setDatos({ ...datos, [e.target.name]: e.target.value })

  const guardar = (e) => {
    e.preventDefault()
    if (!datos.nombre.trim() || !datos.email.trim()) {
      setMensaje('El nombre y el correo son obligatorios')
      return
    }
    actualizarPerfil(datos)
    setMensaje('Cambios guardados')
  }

  const cambiarFoto = (e) => {
    const archivo = e.target.files[0]
    if (archivo) actualizarPerfil({ foto: URL.createObjectURL(archivo) })
  }

  const guardarClave = (e) => {
    e.preventDefault()
    if (claves.nueva.length < 8) {
      setMensajeClave({ texto: 'La nueva contraseña debe tener al menos 8 caracteres', error: true })
      return
    }
    const respuesta = cambiarPassword(claves.actual, claves.nueva)
    setMensajeClave({ texto: respuesta.error || respuesta.mensaje, error: Boolean(respuesta.error) })
    if (!respuesta.error) setClaves({ actual: '', nueva: '' })
  }

  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-3xl font-bold">{esAdmin ? 'Mi perfil · Administrador' : 'Mi perfil'}</h1>

      <form onSubmit={guardar} className="rounded-lg border border-borde bg-white grid gap-5 p-6 md:grid-cols-2" noValidate>
        <div className="flex items-center gap-4 md:col-span-2">
          <span className="grid h-20 w-20 place-items-center overflow-hidden rounded-full bg-papel font-serif text-3xl font-bold">
            {usuario.foto ? <img src={usuario.foto} alt="Tu foto de perfil" className="h-full w-full object-cover" /> : usuario.nombre[0]}
          </span>
          <label className="inline-flex items-center justify-center rounded-md px-4 py-2.5 text-sm font-medium disabled:opacity-50 border border-cafe/30 bg-white hover:bg-papel cursor-pointer">
            Cambiar foto
            <input type="file" accept="image/*" className="sr-only" onChange={cambiarFoto} />
          </label>
        </div>
        <div>
          <label htmlFor="nombre" className="mb-1.5 block text-sm font-medium">Nombre completo</label>
          <input id="nombre" name="nombre" className="w-full rounded-md border border-borde bg-white px-3 py-2.5 text-sm focus:border-terracota focus:outline-none" value={datos.nombre} onChange={cambiar} />
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium">Correo electrónico</label>
          <input id="email" name="email" type="email" className="w-full rounded-md border border-borde bg-white px-3 py-2.5 text-sm focus:border-terracota focus:outline-none" value={datos.email} onChange={cambiar} />
        </div>
        {!esAdmin && (
          <>
            <div>
              <label htmlFor="telefono" className="mb-1.5 block text-sm font-medium">Teléfono</label>
              <input id="telefono" name="telefono" className="w-full rounded-md border border-borde bg-white px-3 py-2.5 text-sm focus:border-terracota focus:outline-none" placeholder="+56 9" value={datos.telefono} onChange={cambiar} />
            </div>
            <div>
              <label htmlFor="direccion" className="mb-1.5 block text-sm font-medium">Dirección de envío</label>
              <input id="direccion" name="direccion" className="w-full rounded-md border border-borde bg-white px-3 py-2.5 text-sm focus:border-terracota focus:outline-none" value={datos.direccion} onChange={cambiar} />
            </div>
          </>
        )}
        <div className="flex items-center gap-4 md:col-span-2">
          <button type="submit" className="inline-flex items-center justify-center rounded-md px-4 py-2.5 text-sm font-medium disabled:opacity-50 bg-terracota text-white hover:bg-terracota-oscuro">Guardar cambios</button>
          {mensaje && <p className="text-sm">{mensaje}</p>}
        </div>
      </form>

      <form onSubmit={guardarClave} className="rounded-lg border border-borde bg-white grid gap-5 p-6 md:grid-cols-2" noValidate>
        <h2 className="text-xl font-semibold md:col-span-2">Cambiar contraseña</h2>
        <div>
          <label htmlFor="actual" className="mb-1.5 block text-sm font-medium">Contraseña actual</label>
          <input id="actual" type="password" autoComplete="current-password" className="w-full rounded-md border border-borde bg-white px-3 py-2.5 text-sm focus:border-terracota focus:outline-none" value={claves.actual} onChange={(e) => setClaves({ ...claves, actual: e.target.value })} />
        </div>
        <div>
          <label htmlFor="nueva" className="mb-1.5 block text-sm font-medium">Nueva contraseña</label>
          <input id="nueva" type="password" autoComplete="new-password" className="w-full rounded-md border border-borde bg-white px-3 py-2.5 text-sm focus:border-terracota focus:outline-none" value={claves.nueva} onChange={(e) => setClaves({ ...claves, nueva: e.target.value })} />
        </div>
        <div className="flex items-center gap-4 md:col-span-2">
          <button type="submit" className="inline-flex items-center justify-center rounded-md px-4 py-2.5 text-sm font-medium disabled:opacity-50 border border-cafe/30 bg-white hover:bg-papel">Cambiar contraseña</button>
          {mensajeClave.texto && (
            <p className={`text-sm ${mensajeClave.error ? 'text-terracota' : ''}`}>{mensajeClave.texto}</p>
          )}
        </div>
      </form>
    </div>
  )
}

export default Perfil
