const pool = require('../config/db')

const obtenerCarrito = async (usuarioId) => {
  const consulta = `SELECT l.id, l.titulo, l.autor, l.precio, l.estado, l.imagen
                    FROM carrito c
                    JOIN libros l ON l.id = c.libro_id
                    WHERE c.usuario_id = $1 AND l.vendido = false
                    ORDER BY c.id`
  const { rows } = await pool.query(consulta, [usuarioId])
  const total = rows.reduce((suma, libro) => suma + libro.precio, 0)
  return { libros: rows, total }
}

const agregarAlCarrito = async (usuarioId, libroId) => {
  await pool.query('INSERT INTO carrito (usuario_id, libro_id) VALUES ($1, $2)', [usuarioId, libroId])
}

const quitarDelCarrito = async (usuarioId, libroId) => {
  const { rowCount } = await pool.query('DELETE FROM carrito WHERE usuario_id = $1 AND libro_id = $2', [usuarioId, libroId])
  return rowCount
}

module.exports = { obtenerCarrito, agregarAlCarrito, quitarDelCarrito }
