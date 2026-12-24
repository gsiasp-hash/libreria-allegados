const ESTADOS = ['Como nuevo', 'Buen estado', 'Con detalles']

const validarRegistro = (req, res, next) => {
  const { nombre, email, password } = req.body

  if (!nombre || !email || !password) {
    return res.status(400).json({ error: 'Nombre, email y contraseña son obligatorios' })
  }
  if (!email.includes('@')) {
    return res.status(400).json({ error: 'El email no es válido' })
  }
  if (password.length < 8) {
    return res.status(400).json({ error: 'La contraseña debe tener al menos 8 caracteres' })
  }
  next()
}

const validarLogin = (req, res, next) => {
  const { email, password } = req.body

  if (!email || !password) {
    return res.status(400).json({ error: 'Email y contraseña son obligatorios' })
  }
  next()
}

const validarLibro = (req, res, next) => {
  const { titulo, autor, descripcion, precio, categoria, estado } = req.body

  if (!titulo || !autor || !descripcion || !precio || !categoria || !estado) {
    return res.status(400).json({ error: 'Faltan datos obligatorios del libro' })
  }
  if (Number(precio) <= 0) {
    return res.status(400).json({ error: 'El precio debe ser mayor a 0' })
  }
  if (!ESTADOS.includes(estado)) {
    return res.status(400).json({ error: `El estado debe ser: ${ESTADOS.join(', ')}` })
  }
  next()
}

const validarResena = (req, res, next) => {
  const { estrellas, comentario } = req.body

  if (!estrellas || !comentario) {
    return res.status(400).json({ error: 'Estrellas y comentario son obligatorios' })
  }
  if (estrellas < 1 || estrellas > 5) {
    return res.status(400).json({ error: 'Las estrellas deben ser de 1 a 5' })
  }
  next()
}

const validarLibroId = (req, res, next) => {
  if (!req.body.libro_id) {
    return res.status(400).json({ error: 'Falta el libro_id' })
  }
  next()
}

module.exports = { validarRegistro, validarLogin, validarLibro, validarResena, validarLibroId }
