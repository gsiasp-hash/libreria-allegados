const pool = require('../config/db')

const LIBROS_POR_PAGINA = 6

const COLUMNAS_RESUMEN = 'l.id, l.titulo, l.autor, l.precio, l.estado, l.imagen, NOT l.vendido AS disponible'

const ORDENES = {
  recientes: 'l.id DESC',
  precio_asc: 'l.precio ASC',
  precio_desc: 'l.precio DESC',
  valorados: 'promedio DESC, l.id DESC',
}

const obtenerLibros = async ({ buscar, categoria, estado, precio_min, precio_max, orden, pagina = 1 }) => {
  const filtros = ['l.vendido = false']
  const valores = []

  if (buscar) {
    valores.push(`%${buscar}%`)
    filtros.push(`(l.titulo ILIKE $${valores.length} OR l.autor ILIKE $${valores.length})`)
  }
  if (categoria) {
    valores.push(categoria)
    filtros.push(`l.categoria = $${valores.length}`)
  }
  if (estado) {
    valores.push(estado)
    filtros.push(`l.estado = $${valores.length}`)
  }
  if (precio_min) {
    valores.push(precio_min)
    filtros.push(`l.precio >= $${valores.length}`)
  }
  if (precio_max) {
    valores.push(precio_max)
    filtros.push(`l.precio <= $${valores.length}`)
  }

  const where = `WHERE ${filtros.join(' AND ')}`
  const ordenSql = ORDENES[orden] || ORDENES.recientes
  const offset = (Number(pagina) - 1) * LIBROS_POR_PAGINA

  const consultaTotal = `SELECT COUNT(*) FROM libros l ${where}`
  const { rows: total } = await pool.query(consultaTotal, valores)

  const consulta = `SELECT ${COLUMNAS_RESUMEN}, COALESCE(AVG(r.estrellas), 0) AS promedio
                    FROM libros l
                    LEFT JOIN resenas r ON r.libro_id = l.id
                    ${where}
                    GROUP BY l.id
                    ORDER BY ${ordenSql}
                    LIMIT ${LIBROS_POR_PAGINA} OFFSET ${offset}`
  const { rows } = await pool.query(consulta, valores)

  const libros = rows.map(({ promedio, ...libro }) => libro)
  return { total: Number(total[0].count), pagina: Number(pagina), libros }
}

const obtenerLibroPorId = async (id) => {
  const consulta = `SELECT l.id, l.titulo, l.autor, l.descripcion, l.precio, l.categoria, l.estado,
                           l.editorial, l.anio, l.imagen, NOT l.vendido AS disponible,
                           COALESCE(ROUND(AVG(r.estrellas), 1), 0)::FLOAT AS promedio_estrellas,
                           COUNT(r.id)::INT AS total_resenas
                    FROM libros l
                    LEFT JOIN resenas r ON r.libro_id = l.id
                    WHERE l.id = $1
                    GROUP BY l.id`
  const { rows } = await pool.query(consulta, [id])
  return rows[0]
}

const crearLibro = async (libro, usuarioId) => {
  const { titulo, autor, descripcion, precio, categoria, estado, editorial, anio, imagen } = libro
  const consulta = `INSERT INTO libros (titulo, autor, descripcion, precio, categoria, estado, editorial, anio, imagen, usuario_id)
                    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
                    RETURNING id`
  const valores = [titulo, autor, descripcion, precio, categoria, estado, editorial || null, anio || null, imagen, usuarioId]
  const { rows } = await pool.query(consulta, valores)
  return obtenerLibroPorId(rows[0].id)
}

const editarLibro = async (id, libro) => {
  const { titulo, autor, descripcion, precio, categoria, estado, editorial, anio, imagen } = libro
  const consulta = `UPDATE libros
                    SET titulo = $1, autor = $2, descripcion = $3, precio = $4, categoria = $5, estado = $6,
                        editorial = $7, anio = $8, imagen = COALESCE($9, imagen)
                    WHERE id = $10
                    RETURNING id`
  const valores = [titulo, autor, descripcion, precio, categoria, estado, editorial || null, anio || null, imagen, id]
  const { rows } = await pool.query(consulta, valores)
  if (rows.length === 0) return null
  return obtenerLibroPorId(id)
}

const eliminarLibro = async (id) => {
  const { rowCount } = await pool.query('DELETE FROM libros WHERE id = $1', [id])
  return rowCount
}

const estaVendido = async (id) => {
  const { rows } = await pool.query('SELECT vendido FROM libros WHERE id = $1', [id])
  return rows[0]?.vendido
}

const obtenerPublicaciones = async () => {
  const { rows } = await pool.query(`SELECT ${COLUMNAS_RESUMEN} FROM libros l ORDER BY l.id DESC`)
  return rows
}

module.exports = {
  obtenerLibros,
  obtenerLibroPorId,
  crearLibro,
  editarLibro,
  eliminarLibro,
  estaVendido,
  obtenerPublicaciones,
}
