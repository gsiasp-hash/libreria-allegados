import { createContext, useState } from 'react'
import { usuariosDePrueba } from '../data/usuarios'

export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('token'))
  const [usuario, setUsuario] = useState(JSON.parse(localStorage.getItem('usuario')))
  const [usuarios, setUsuarios] = useState(usuariosDePrueba)

  const guardarSesion = (nuevoToken, datosUsuario) => {
    localStorage.setItem('token', nuevoToken)
    localStorage.setItem('usuario', JSON.stringify(datosUsuario))
    setToken(nuevoToken)
    setUsuario(datosUsuario)
  }

  const login = (email, password) => {
    const encontrado = usuarios.find((u) => u.email === email && u.password === password)
    if (!encontrado) {
      return { error: 'Correo o contraseña incorrectos' }
    }
    const datosUsuario = {
      id: encontrado.id,
      nombre: encontrado.nombre,
      email: encontrado.email,
      rol: encontrado.rol,
      telefono: encontrado.telefono,
      direccion: encontrado.direccion,
      foto: encontrado.foto,
    }
    guardarSesion('token-de-prueba', datosUsuario)
    return { usuario: datosUsuario }
  }

  const registrar = (nombre, email, password) => {
    if (usuarios.find((u) => u.email === email)) {
      return { error: 'Ya existe una cuenta con ese correo' }
    }
    const nuevo = { id: Date.now(), nombre, email, password, rol: 'cliente', telefono: '', direccion: '', foto: '' }
    setUsuarios([...usuarios, nuevo])
    guardarSesion('token-de-prueba', { ...nuevo, password: undefined })
    return { usuario: nuevo }
  }

  const actualizarPerfil = (cambios) => {
    guardarSesion(token, { ...usuario, ...cambios })
  }

  const cambiarPassword = (actual, nueva) => {
    const registrado = usuarios.find((u) => u.id === usuario.id)
    if (registrado.password !== actual) {
      return { error: 'La contraseña actual no es correcta' }
    }
    setUsuarios(usuarios.map((u) => (u.id === usuario.id ? { ...u, password: nueva } : u)))
    return { mensaje: 'Contraseña actualizada' }
  }

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('usuario')
    setToken(null)
    setUsuario(null)
  }

  const esAdmin = usuario?.rol === 'admin'

  return (
    <AuthContext.Provider value={{ token, usuario, esAdmin, login, registrar, logout, actualizarPerfil, cambiarPassword }}>
      {children}
    </AuthContext.Provider>
  )
}
