const manejarErrores = (error, req, res, next) => {
  console.error(error.message)

  if (error.code === '23505') {
    return res.status(409).json({ error: 'El registro ya existe' })
  }
  if (error.code === '23503') {
    return res.status(404).json({ error: 'El libro no existe' })
  }
  if (error.code === '22P02') {
    return res.status(400).json({ error: 'El id no es válido' })
  }
  if (error.message === 'Solo se permiten imágenes' || error.name === 'MulterError') {
    return res.status(400).json({ error: error.message })
  }

  res.status(500).json({ error: 'Error interno del servidor' })
}

module.exports = manejarErrores
