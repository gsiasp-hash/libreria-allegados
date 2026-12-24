import { formatearFecha } from '../utils/formato'
import Estrellas from './Estrellas'

const ResenaItem = ({ resena }) => (
  <li className="border-b border-borde py-5 last:border-0">
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
      <span className="font-semibold">{resena.usuario.nombre}</span>
      <Estrellas valor={resena.estrellas} />
      <span className="text-sm text-cafe-suave">{formatearFecha(resena.fecha)}</span>
    </div>
    <p className="mt-2 text-cafe-suave">{resena.comentario}</p>
  </li>
)

export default ResenaItem
