import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

const Registro = () => {
  const { registrar } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ nombre: '', email: '', password: '', repetir: '', terminos: false })
  const [error, setError] = useState('')

  const cambiar = (e) => {
    const { name, value, type, checked } = e.target
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value })
  }

  const enviar = (e) => {
    e.preventDefault()
    if (!form.nombre.trim() || !form.email.trim() || !form.password) {
      setError('Completa todos los campos')
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      setError('Ingresa un correo válido')
    } else if (form.password.length < 8) {
      setError('La contraseña debe tener al menos 8 caracteres')
    } else if (form.password !== form.repetir) {
      setError('Las contraseñas no coinciden')
    } else if (!form.terminos) {
      setError('Debes aceptar los términos y condiciones')
    } else {
      const respuesta = registrar(form.nombre, form.email, form.password)
      if (respuesta.error) {
        setError(respuesta.error)
      } else {
        navigate('/perfil')
      }
    }
  }

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <h1 className="text-center text-3xl font-bold">Crea tu cuenta</h1>
      <p className="mt-3 text-center text-cafe-suave">Regístrate para comprar, guardar favoritos y escribir reseñas.</p>
      <form onSubmit={enviar} className="rounded-lg border border-borde bg-white mt-8 flex flex-col gap-5 p-6" noValidate>
        <div>
          <label htmlFor="nombre" className="mb-1.5 block text-sm font-medium">Nombre completo</label>
          <input id="nombre" name="nombre" autoComplete="name" placeholder="Tu nombre" className="w-full rounded-md border border-borde bg-white px-3 py-2.5 text-sm focus:border-terracota focus:outline-none" value={form.nombre} onChange={cambiar} />
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium">Correo electrónico</label>
          <input id="email" name="email" type="email" autoComplete="email" placeholder="nombre@correo.cl" className="w-full rounded-md border border-borde bg-white px-3 py-2.5 text-sm focus:border-terracota focus:outline-none" value={form.email} onChange={cambiar} />
        </div>
        <div>
          <label htmlFor="password" className="mb-1.5 block text-sm font-medium">Contraseña</label>
          <input id="password" name="password" type="password" autoComplete="new-password" placeholder="Mínimo 8 caracteres" className="w-full rounded-md border border-borde bg-white px-3 py-2.5 text-sm focus:border-terracota focus:outline-none" value={form.password} onChange={cambiar} />
        </div>
        <div>
          <label htmlFor="repetir" className="mb-1.5 block text-sm font-medium">Repetir contraseña</label>
          <input id="repetir" name="repetir" type="password" autoComplete="new-password" className="w-full rounded-md border border-borde bg-white px-3 py-2.5 text-sm focus:border-terracota focus:outline-none" value={form.repetir} onChange={cambiar} />
        </div>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="terminos" checked={form.terminos} onChange={cambiar} className="h-4 w-4 accent-terracota" />
          Acepto los términos y condiciones
        </label>
        {error && <p className="text-sm font-medium text-terracota">{error}</p>}
        <button type="submit" className="inline-flex items-center justify-center rounded-md px-4 py-2.5 text-sm font-medium disabled:opacity-50 bg-terracota text-white hover:bg-terracota-oscuro">Crear cuenta</button>
        <p className="text-center text-sm text-cafe-suave">
          ¿Ya tienes cuenta?{' '}
          <Link to="/login" className="font-semibold text-terracota hover:underline">Inicia sesión</Link>
        </p>
      </form>
    </div>
  )
}

export default Registro
