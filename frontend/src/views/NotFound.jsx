import EstadoVacio from '../components/EstadoVacio'

const NotFound = () => (
  <div className="mx-auto max-w-xl px-4 py-20">
    <EstadoVacio
      titulo="Página no encontrada"
      texto="La página que buscas no existe o fue movida."
      enlace="/"
      textoEnlace="Volver al inicio"
    />
  </div>
)

export default NotFound
