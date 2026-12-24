export const formatearPrecio = (valor) => `$${valor.toLocaleString('es-CL')}`

export const formatearFecha = (fecha) =>
  new Date(fecha).toLocaleDateString('es-CL', { day: 'numeric', month: 'long', year: 'numeric' })
