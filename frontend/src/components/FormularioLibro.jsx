import { useState } from 'react'
import { CATEGORIAS, ESTADOS } from '../data/opciones'

const VACIO = {
  titulo: '',
  autor: '',
  categoria: '',
  precio: '',
  estado: '',
  editorial: '',
  anio: '',
  descripcion: '',
  imagen: '',
}

const FormularioLibro = ({ inicial = VACIO, textoBoton, onGuardar, onCancelar }) => {
  const [datos, setDatos] = useState(inicial)
  const [vistaPrevia, setVistaPrevia] = useState(inicial.imagen)
  const [error, setError] = useState('')

  const elegirImagen = (e) => {
    const archivo = e.target.files[0]
    setVistaPrevia(archivo ? URL.createObjectURL(archivo) : inicial.imagen)
  }

  const cambiar = (e) => setDatos({ ...datos, [e.target.name]: e.target.value })

  const enviar = (e) => {
    e.preventDefault()
    const obligatorios = ['titulo', 'autor', 'categoria', 'precio', 'estado', 'descripcion']
    if (obligatorios.some((campo) => !String(datos[campo]).trim())) {
      setError('Completa todos los campos obligatorios (*)')
      return
    }
    if (Number(datos.precio) <= 0) {
      setError('El precio debe ser mayor a 0')
      return
    }
    setError('')
    onGuardar({
      ...datos,
      precio: Number(datos.precio),
      anio: datos.anio ? Number(datos.anio) : null,
      imagen: vistaPrevia,
    })
  }

  return (
    <form onSubmit={enviar} className="rounded-lg border border-borde bg-white grid gap-5 p-6 md:grid-cols-2" noValidate>
      <div className="md:col-span-2">
        <label htmlFor="titulo" className="mb-1.5 block text-sm font-medium">Título *</label>
        <input id="titulo" name="titulo" className="w-full rounded-md border border-borde bg-white px-3 py-2.5 text-sm focus:border-terracota focus:outline-none" value={datos.titulo} onChange={cambiar} />
      </div>
      <div>
        <label htmlFor="autor" className="mb-1.5 block text-sm font-medium">Autor *</label>
        <input id="autor" name="autor" className="w-full rounded-md border border-borde bg-white px-3 py-2.5 text-sm focus:border-terracota focus:outline-none" value={datos.autor} onChange={cambiar} />
      </div>
      <div>
        <label htmlFor="categoria" className="mb-1.5 block text-sm font-medium">Categoría *</label>
        <select id="categoria" name="categoria" className="w-full rounded-md border border-borde bg-white px-3 py-2.5 text-sm focus:border-terracota focus:outline-none" value={datos.categoria} onChange={cambiar}>
          <option value="">Selecciona una categoría</option>
          {CATEGORIAS.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="precio" className="mb-1.5 block text-sm font-medium">Precio (CLP) *</label>
        <input id="precio" name="precio" type="number" min="1" className="w-full rounded-md border border-borde bg-white px-3 py-2.5 text-sm focus:border-terracota focus:outline-none" value={datos.precio} onChange={cambiar} />
      </div>
      <div>
        <label htmlFor="estado" className="mb-1.5 block text-sm font-medium">Estado del ejemplar *</label>
        <select id="estado" name="estado" className="w-full rounded-md border border-borde bg-white px-3 py-2.5 text-sm focus:border-terracota focus:outline-none" value={datos.estado} onChange={cambiar}>
          <option value="">Selecciona el estado</option>
          {ESTADOS.map((e) => (
            <option key={e}>{e}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="editorial" className="mb-1.5 block text-sm font-medium">Editorial</label>
        <input id="editorial" name="editorial" className="w-full rounded-md border border-borde bg-white px-3 py-2.5 text-sm focus:border-terracota focus:outline-none" value={datos.editorial} onChange={cambiar} />
      </div>
      <div>
        <label htmlFor="anio" className="mb-1.5 block text-sm font-medium">Año</label>
        <input id="anio" name="anio" type="number" className="w-full rounded-md border border-borde bg-white px-3 py-2.5 text-sm focus:border-terracota focus:outline-none" value={datos.anio ?? ''} onChange={cambiar} />
      </div>
      <div className="md:col-span-2">
        <label htmlFor="descripcion" className="mb-1.5 block text-sm font-medium">Descripción *</label>
        <textarea
          id="descripcion"
          name="descripcion"
          rows="4"
          className="w-full rounded-md border border-borde bg-white px-3 py-2.5 text-sm focus:border-terracota focus:outline-none"
          placeholder="Sinopsis y detalles del ejemplar"
          value={datos.descripcion}
          onChange={cambiar}
        />
      </div>
      <div className="md:col-span-2">
        <label htmlFor="imagen" className="mb-1.5 block text-sm font-medium">Imagen</label>
        <div className="flex items-center gap-4">
          {vistaPrevia && <img src={vistaPrevia} alt="Vista previa" className="h-24 w-18 rounded object-cover" />}
          <input
            id="imagen"
            type="file"
            accept="image/*"
            className="text-sm file:mr-3 file:rounded-md file:border-0 file:bg-papel file:px-4 file:py-2 file:text-sm file:font-medium"
            onChange={elegirImagen}
          />
        </div>
      </div>

      {error && (
        <p className="text-sm font-medium text-terracota md:col-span-2">
          {error}
        </p>
      )}

      <div className="flex gap-3 md:col-span-2">
        <button type="submit" className="inline-flex items-center justify-center rounded-md px-4 py-2.5 text-sm font-medium disabled:opacity-50 bg-terracota text-white hover:bg-terracota-oscuro">{textoBoton}</button>
        <button type="button" className="inline-flex items-center justify-center rounded-md px-4 py-2.5 text-sm font-medium disabled:opacity-50 border border-cafe/30 bg-white hover:bg-papel" onClick={onCancelar}>Cancelar</button>
      </div>
    </form>
  )
}

export default FormularioLibro
