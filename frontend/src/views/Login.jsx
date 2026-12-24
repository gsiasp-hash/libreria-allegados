import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

const Login = () => {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')

  const cambiar = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const enviar = (e) => {
    e.preventDefault()
    if (!form.email || !form.password) {
      setError('Ingresa tu correo y tu contraseña')
      return
    }
    const respuesta = login(form.email, form.password)
    if (respuesta.error) {
      setError(respuesta.error)
      return
    }
    navigate(location.state?.desde || '/perfil', { replace: true })
  }

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <h1 className="text-center text-3xl font-bold">Iniciar sesión</h1>
      {location.state?.desde && (
        <p className="mt-3 text-center text-sm text-cafe-suave">Inicia sesión para continuar.</p>
      )}
      <form onSubmit={enviar} className="rounded-lg border border-borde bg-white mt-8 flex flex-col gap-5 p-6" noValidate>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium">Correo electrónico</label>
          <input id="email" name="email" type="email" autoComplete="email" placeholder="nombre@correo.cl" className="w-full rounded-md border border-borde bg-white px-3 py-2.5 text-sm focus:border-terracota focus:outline-none" value={form.email} onChange={cambiar} />
        </div>
        <div>
          <label htmlFor="password" className="mb-1.5 block text-sm font-medium">Contraseña</label>
          <input id="password" name="password" type="password" autoComplete="current-password" className="w-full rounded-md border border-borde bg-white px-3 py-2.5 text-sm focus:border-terracota focus:outline-none" value={form.password} onChange={cambiar} />
        </div>
        {error && <p className="text-sm font-medium text-terracota">{error}</p>}
        <button type="submit" className="inline-flex items-center justify-center rounded-md px-4 py-2.5 text-sm font-medium disabled:opacity-50 bg-terracota text-white hover:bg-terracota-oscuro">Ingresar</button>
        <p className="text-center text-sm text-cafe-suave">
          ¿No tienes cuenta?{' '}
          <Link to="/registro" className="font-semibold text-terracota hover:underline">Regístrate</Link>
        </p>
      </form>
      <div className="mt-6 rounded-md border border-dashed border-borde p-4 text-sm text-cafe-suave">
        <p className="font-semibold text-cafe">Usuarios de prueba (contraseña 12345678)</p>
        <p>Cliente: cliente@allegados.cl</p>
        <p>Administrador: admin@allegados.cl</p>
      </div>
    </div>
  )
}

export default Login
