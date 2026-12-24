const pool = require('../config/db')

const crearPedido = async (usuarioId) => {
  const cliente = await pool.connect()

  try {
    await cliente.query('BEGIN')

    const { rows: libros } = await cliente.query(
      `SELECT l.id, l.titulo, l.precio
       FROM carrito c
       JOIN libros l ON l.id = c.libro_id
       WHERE c.usuario_id = $1 AND l.vendido = false`,
      [usuarioId],
    )

    if (libros.length === 0) {
      await cliente.query('ROLLBACK')
      return null
    }

    const total = libros.reduce((suma, libro) => suma + libro.precio, 0)
    const { rows } = await cliente.query(
      'INSERT INTO pedidos (usuario_id, total) VALUES ($1, $2) RETURNING id, fecha, total, estado',
      [usuarioId, total],
    )
    const pedido = rows[0]

    for (const libro of libros) {
      await cliente.query('INSERT INTO detalle_pedidos (pedido_id, libro_id, precio) VALUES ($1, $2, $3)', [
        pedido.id,
        libro.id,
        libro.precio,
      ])
      await cliente.query('UPDATE libros SET vendido = true WHERE id = $1', [libro.id])
    }

    await cliente.query('DELETE FROM carrito WHERE usuario_id = $1', [usuarioId])
    await cliente.query('COMMIT')

    return { ...pedido, libros }
  } catch (error) {
    await cliente.query('ROLLBACK')
    throw error
  } finally {
    cliente.release()
  }
}

const obtenerPedidos = async (usuarioId) => {
  const consulta = `SELECT p.id, p.fecha, p.total, p.estado, COUNT(d.id)::INT AS cantidad_libros
                    FROM pedidos p
                    LEFT JOIN detalle_pedidos d ON d.pedido_id = p.id
                    WHERE p.usuario_id = $1
                    GROUP BY p.id
                    ORDER BY p.fecha DESC`
  const { rows } = await pool.query(consulta, [usuarioId])
  return rows
}

const obtenerPedidoPorId = async (id, usuarioId) => {
  const { rows } = await pool.query(
    'SELECT id, fecha, total, estado FROM pedidos WHERE id = $1 AND usuario_id = $2',
    [id, usuarioId],
  )
  if (rows.length === 0) return null

  const { rows: libros } = await pool.query(
    `SELECT l.id, l.titulo, d.precio
     FROM detalle_pedidos d
     JOIN libros l ON l.id = d.libro_id
     WHERE d.pedido_id = $1`,
    [id],
  )
  return { ...rows[0], libros }
}

module.exports = { crearPedido, obtenerPedidos, obtenerPedidoPorId }
