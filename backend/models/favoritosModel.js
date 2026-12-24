const pool = require('../config/db')

const obtenerFavoritos = async (usuarioId) => {
  const consulta = `SELECT l.id, l.titulo, l.autor, l.precio, l.estado, l.imagen, NOT l.vendido AS disponible
                    FROM favoritos f
                    JOIN libros l ON l.id = f.libro_id
                    WHERE f.usuario_id = $1
                    ORDER BY f.id DESC`
  const { rows } = await pool.query(consulta, [usuarioId])
  return rows
}

const agregarFavorito = async (usuarioId, libroId) => {
  await pool.query('INSERT INTO favoritos (usuario_id, libro_id) VALUES ($1, $2)', [usuarioId, libroId])
}

const quitarFavorito = async (usuarioId, libroId) => {
  const { rowCount } = await pool.query('DELETE FROM favoritos WHERE usuario_id = $1 AND libro_id = $2', [usuarioId, libroId])
  return rowCount
}

module.exports = { obtenerFavoritos, agregarFavorito, quitarFavorito }
