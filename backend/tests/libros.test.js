const request = require('supertest')
const app = require('../app')
const pool = require('../config/db')
const { cargarTablasYDatos } = require('../database/setup')
const { obtenerToken } = require('./helpers')

const libroNuevo = {
  titulo: 'Pedro Páramo',
  autor: 'Juan Rulfo',
  descripcion: 'Novela corta en buen estado.',
  precio: 4000,
  categoria: 'Novela',
  estado: 'Buen estado',
}

let tokenAdmin
let tokenCliente

beforeAll(async () => {
  await cargarTablasYDatos()
  tokenAdmin = await obtenerToken('admin@allegados.cl')
  tokenCliente = await obtenerToken('cliente@allegados.cl')
})

afterAll(async () => {
  await pool.end()
})

describe('GET /libros', () => {
  it('responde 200 con la lista paginada de libros disponibles', async () => {
    const respuesta = await request(app).get('/libros')
    expect(respuesta.status).toBe(200)
    expect(respuesta.body.libros.length).toBeLessThanOrEqual(6)
    expect(respuesta.body.total).toBe(13)
  })

  it('filtra por categoría', async () => {
    const respuesta = await request(app).get('/libros?categoria=Poesía')
    expect(respuesta.status).toBe(200)
    expect(respuesta.body.total).toBe(2)
  })
})

describe('GET /libros/:id', () => {
  it('responde 200 con el detalle del libro', async () => {
    const respuesta = await request(app).get('/libros/1')
    expect(respuesta.status).toBe(200)
    expect(respuesta.body.titulo).toBe('Cien años de soledad')
  })

  it('responde 404 si el libro no existe', async () => {
    const respuesta = await request(app).get('/libros/9999')
    expect(respuesta.status).toBe(404)
  })
})

describe('POST /libros', () => {
  it('responde 401 sin token', async () => {
    const respuesta = await request(app).post('/libros').send(libroNuevo)
    expect(respuesta.status).toBe(401)
  })

  it('responde 403 si el usuario no es admin', async () => {
    const respuesta = await request(app).post('/libros').set('Authorization', `Bearer ${tokenCliente}`).send(libroNuevo)
    expect(respuesta.status).toBe(403)
  })

  it('responde 400 si faltan datos', async () => {
    const respuesta = await request(app)
      .post('/libros')
      .set('Authorization', `Bearer ${tokenAdmin}`)
      .send({ titulo: 'Solo título' })
    expect(respuesta.status).toBe(400)
  })

  it('responde 201 cuando el admin publica un libro', async () => {
    const respuesta = await request(app).post('/libros').set('Authorization', `Bearer ${tokenAdmin}`).send(libroNuevo)
    expect(respuesta.status).toBe(201)
    expect(respuesta.body.titulo).toBe('Pedro Páramo')
    expect(respuesta.body.disponible).toBe(true)
  })
})

describe('DELETE /libros/:id', () => {
  it('responde 409 si el libro ya fue vendido', async () => {
    const respuesta = await request(app).delete('/libros/12').set('Authorization', `Bearer ${tokenAdmin}`)
    expect(respuesta.status).toBe(409)
  })

  it('responde 200 al eliminar un libro disponible', async () => {
    const respuesta = await request(app).delete('/libros/2').set('Authorization', `Bearer ${tokenAdmin}`)
    expect(respuesta.status).toBe(200)
  })
})
