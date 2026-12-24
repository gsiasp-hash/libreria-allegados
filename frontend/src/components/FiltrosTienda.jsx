import { CATEGORIAS, ESTADOS } from '../data/opciones'

const FiltrosTienda = ({ filtros, onCambiar, onLimpiar }) => {
  const cambiar = (e) => onCambiar(e.target.name, e.target.value)

  return (
    <div className="rounded-lg border border-borde bg-white flex h-fit flex-col gap-5 p-5">
      <h2 className="text-lg font-semibold">Filtros</h2>
      <div>
        <label htmlFor="categoria" className="mb-1.5 block text-sm font-medium">Categoría</label>
        <select id="categoria" name="categoria" className="w-full rounded-md border border-borde bg-white px-3 py-2.5 text-sm focus:border-terracota focus:outline-none" value={filtros.categoria} onChange={cambiar}>
          <option value="">Todas</option>
          {CATEGORIAS.map((categoria) => (
            <option key={categoria}>{categoria}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="estado" className="mb-1.5 block text-sm font-medium">Estado del ejemplar</label>
        <select id="estado" name="estado" className="w-full rounded-md border border-borde bg-white px-3 py-2.5 text-sm focus:border-terracota focus:outline-none" value={filtros.estado} onChange={cambiar}>
          <option value="">Todos</option>
          {ESTADOS.map((estado) => (
            <option key={estado}>{estado}</option>
          ))}
        </select>
      </div>
      <div>
        <p className="mb-1.5 block text-sm font-medium">Precio</p>
        <div className="flex gap-2">
          <input name="precioMin" type="number" placeholder="Desde" className="w-full rounded-md border border-borde bg-white px-3 py-2.5 text-sm focus:border-terracota focus:outline-none" value={filtros.precioMin} onChange={cambiar} />
          <input name="precioMax" type="number" placeholder="Hasta" className="w-full rounded-md border border-borde bg-white px-3 py-2.5 text-sm focus:border-terracota focus:outline-none" value={filtros.precioMax} onChange={cambiar} />
        </div>
      </div>
      <button type="button" className="text-sm text-terracota hover:underline" onClick={onLimpiar}>
        Limpiar filtros
      </button>
    </div>
  )
}

export default FiltrosTienda
