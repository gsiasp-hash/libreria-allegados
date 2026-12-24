const request = require('supertest')
const app = require('../app')
const pool = require('../config/db')
const { cargarTablasYDatos } = require('../database/setup')
const { obtenerToken } = require('./helpers')

let tokenCliente
let tokenAdmin

beforeAll(async () => {
  await cargarTablasYDatos()
  tokenCliente = await obtenerToken('cliente@allegados.cl')
  tokenAdmin = await obtenerToken('admin@allegados.cl')
})

afterAll(async () => {
  await pool.end()
})

describe('Reseñas', () => {
  it('responde 200 con las reseñas de un libro', async () => {
    const respuesta = await request(app).get('/libros/1/resenas')
    expect(respuesta.status).toBe(200)
    expect(respuesta.body).toHaveLength(1)
  })

  it('responde 201 al publicar una reseña', async () => {
    const respuesta = await request(app)
      .post('/libros/2/resenas')
      .set('Authorization', `Bearer ${tokenCliente}`)
      .send({ estrellas: 4, comentario: 'Muy buen libro' })
    expect(respuesta.status).toBe(201)
  })

  it('responde 409 si el cliente ya reseñó el libro', async () => {
    const respuesta = await request(app)
      .post('/libros/2/resenas')
      .set('Authorization', `Bearer ${tokenCliente}`)
      .send({ estrellas: 5, comentario: 'Otra reseña' })
    expect(respuesta.status).toBe(409)
  })

  it('responde 400 si las estrellas no están entre 1 y 5', async () => {
    const respuesta = await request(app)
      .post('/libros/3/resenas')
      .set('Authorization', `Bearer ${tokenCliente}`)
      .send({ estrellas: 8, comentario: 'Fuera de rango' })
    expect(respuesta.status).toBe(400)
  })

  it('responde 403 si alguien intenta borrar una reseña ajena', async () => {
    const respuesta = await request(app).delete('/resenas/1').set('Authorization', `Bearer ${tokenAdmin}`)
    expect(respuesta.status).toBe(403)
  })
})
