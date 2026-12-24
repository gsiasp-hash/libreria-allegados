const pool = require('../config/db')

const crearUsuario = async (nombre, email, passwordHash) => {
  const consulta = `INSERT INTO usuarios (nombre, email, password_hash) VALUES ($1, $2, $3)
                    RETURNING id, nombre, email, rol`
  const { rows } = await pool.query(consulta, [nombre, email, passwordHash])
  return rows[0]
}

const buscarPorEmail = async (email) => {
  const { rows } = await pool.query('SELECT * FROM usuarios WHERE email = $1', [email])
  return rows[0]
}

const buscarPorId = async (id) => {
  const consulta = 'SELECT id, nombre, email, rol, telefono, direccion, foto FROM usuarios WHERE id = $1'
  const { rows } = await pool.query(consulta, [id])
  return rows[0]
}

const obtenerPasswordHash = async (id) => {
  const { rows } = await pool.query('SELECT password_hash FROM usuarios WHERE id = $1', [id])
  return rows[0].password_hash
}

const actualizarPerfil = async (id, { nombre, email, telefono, direccion, foto }) => {
  const consulta = `UPDATE usuarios
                    SET nombre = $1, email = $2, telefono = $3, direccion = $4, foto = COALESCE($5, foto)
                    WHERE id = $6
                    RETURNING id, nombre, email, rol, telefono, direccion, foto`
  const { rows } = await pool.query(consulta, [nombre, email, telefono, direccion, foto, id])
  return rows[0]
}

const actualizarPassword = async (id, passwordHash) => {
  await pool.query('UPDATE usuarios SET password_hash = $1 WHERE id = $2', [passwordHash, id])
}

module.exports = { crearUsuario, buscarPorEmail, buscarPorId, obtenerPasswordHash, actualizarPerfil, actualizarPassword }
