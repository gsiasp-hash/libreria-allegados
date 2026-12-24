import { Link } from 'react-router-dom'

const EstadoVacio = ({ titulo, texto, enlace, textoEnlace }) => (
  <div className="rounded-lg border border-borde bg-white px-6 py-14 text-center">
    <h2 className="text-xl font-semibold">{titulo}</h2>
    {texto && <p className="mt-2 text-cafe-suave">{texto}</p>}
    {enlace && (
      <Link to={enlace} className="inline-flex items-center justify-center rounded-md px-4 py-2.5 text-sm font-medium disabled:opacity-50 bg-terracota text-white hover:bg-terracota-oscuro mt-6">
        {textoEnlace}
      </Link>
    )}
  </div>
)

export default EstadoVacio
