import { useNavigate } from 'react-router-dom'
import FormularioLibro from '../components/FormularioLibro'
import { useLibros } from '../hooks/useLibros'

const CrearPublicacion = () => {
  const { crearLibro } = useLibros()
  const navigate = useNavigate()

  const guardar = (datos) => {
    const nuevo = crearLibro(datos)
    navigate(`/libros/${nuevo.id}`)
  }

  return (
    <div>
      <h1 className="text-3xl font-bold">Crear publicación</h1>
      <p className="mt-1 mb-6 text-cafe-suave">Publica un libro recibido en la librería.</p>
      <FormularioLibro textoBoton="Publicar" onGuardar={guardar} onCancelar={() => navigate('/perfil/publicaciones')} />
    </div>
  )
}

export default CrearPublicacion
