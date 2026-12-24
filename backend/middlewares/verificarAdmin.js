const verificarAdmin = (req, res, next) => {
  if (req.usuario.rol !== 'admin') {
    return res.status(403).json({ error: 'Solo el administrador puede hacer esta acción' })
  }
  next()
}

module.exports = verificarAdmin
