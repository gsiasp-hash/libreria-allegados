const pool = require('../config/db')

const obtenerResenasDeLibro = async (libroId) => {
  const consulta = `SELECT r.id, r.estrellas, r.comentario, r.fecha,
                           json_build_object('nombre', u.nombre, 'foto', u.foto) AS usuario
                    FROM resenas r
                    JOIN usuarios u ON u.id = r.usuario_id
                    WHERE r.libro_id = $1
                    ORDER BY r.fecha DESC`
  const { rows } = await pool.query(consulta, [libroId])
  return rows
}

const crearResena = async (usuarioId, libroId, estrellas, comentario) => {
  const consulta = `INSERT INTO resenas (usuario_id, libro_id, estrellas, comentario) VALUES ($1, $2, $3, $4)
                    RETURNING id, estrellas, comentario, fecha`
  const { rows } = await pool.query(consulta, [usuarioId, libroId, estrellas, comentario])
  return rows[0]
}

const obtenerResenasDeUsuario = async (usuarioId) => {
  const consulta = `SELECT r.id, r.estrellas, r.comentario, r.fecha,
                           json_build_object('id', l.id, 'titulo', l.titulo, 'imagen', l.imagen) AS libro
                    FROM resenas r
                    JOIN libros l ON l.id = r.libro_id
                    WHERE r.usuario_id = $1
                    ORDER BY r.fecha DESC`
  const { rows } = await pool.query(consulta, [usuarioId])
  return rows
}

const obtenerResenaPorId = async (id) => {
  const { rows } = await pool.query('SELECT * FROM resenas WHERE id = $1', [id])
  return rows[0]
}

const editarResena = async (id, estrellas, comentario) => {
  const consulta = `UPDATE resenas SET estrellas = $1, comentario = $2 WHERE id = $3
                    RETURNING id, estrellas, comentario, fecha`
  const { rows } = await pool.query(consulta, [estrellas, comentario, id])
  return rows[0]
}

const eliminarResena = async (id) => {
  await pool.query('DELETE FROM resenas WHERE id = $1', [id])
}

module.exports = {
  obtenerResenasDeLibro,
  crearResena,
  obtenerResenasDeUsuario,
  obtenerResenaPorId,
  editarResena,
  eliminarResena,
}
