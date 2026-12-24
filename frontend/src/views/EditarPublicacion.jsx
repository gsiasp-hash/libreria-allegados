import { useNavigate, useParams } from 'react-router-dom'
import EstadoVacio from '../components/EstadoVacio'
import FormularioLibro from '../components/FormularioLibro'
import { useLibros } from '../hooks/useLibros'

const EditarPublicacion = () => {
  const { id } = useParams()
  const { obtenerLibro, editarLibro } = useLibros()
  const navigate = useNavigate()
  const libro = obtenerLibro(id)

  if (!libro) {
    return <EstadoVacio titulo="Publicación no encontrada" enlace="/perfil/publicaciones" textoEnlace="Volver a Mis publicaciones" />
  }

  const guardar = (datos) => {
    editarLibro(libro.id, datos)
    navigate('/perfil/publicaciones')
  }

  return (
    <div>
      <h1 className="text-3xl font-bold">Editar publicación</h1>
      <p className="mt-1 mb-6 text-cafe-suave">{libro.titulo}</p>
      <FormularioLibro inicial={libro} textoBoton="Guardar cambios" onGuardar={guardar} onCancelar={() => navigate('/perfil/publicaciones')} />
    </div>
  )
}

export default EditarPublicacion
