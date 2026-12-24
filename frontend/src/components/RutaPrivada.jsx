import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

const RutaPrivada = ({ rol, children }) => {
  const { usuario } = useAuth()
  const location = useLocation()

  if (!usuario) {
    return <Navigate to="/login" replace state={{ desde: location.pathname }} />
  }

  if (rol && usuario.rol !== rol) {
    return <Navigate to="/perfil" replace />
  }

  return children
}

export default RutaPrivada
