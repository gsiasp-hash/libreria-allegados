const request = require('supertest')
const app = require('../app')
const pool = require('../config/db')
const { cargarTablasYDatos } = require('../database/setup')
const { obtenerToken } = require('./helpers')

let token

beforeAll(async () => {
  await cargarTablasYDatos()
  token = await obtenerToken('cliente@allegados.cl')
})

afterAll(async () => {
  await pool.end()
})

describe('Carrito y pedidos', () => {
  it('responde 400 al pagar con el carrito vacío', async () => {
    const respuesta = await request(app).post('/pedidos').set('Authorization', `Bearer ${token}`)
    expect(respuesta.status).toBe(400)
  })

  it('responde 409 al agregar al carrito un libro vendido', async () => {
    const respuesta = await request(app).post('/carrito').set('Authorization', `Bearer ${token}`).send({ libro_id: 12 })
    expect(respuesta.status).toBe(409)
  })

  it('responde 201 al agregar un libro al carrito', async () => {
    const respuesta = await request(app).post('/carrito').set('Authorization', `Bearer ${token}`).send({ libro_id: 4 })
    expect(respuesta.status).toBe(201)
  })

  it('responde 201 al pagar: crea el pedido, vacía el carrito y marca el libro como vendido', async () => {
    const respuesta = await request(app).post('/pedidos').set('Authorization', `Bearer ${token}`)
    expect(respuesta.status).toBe(201)
    expect(respuesta.body.total).toBe(5000)
    expect(respuesta.body.libros).toHaveLength(1)

    const carrito = await request(app).get('/carrito').set('Authorization', `Bearer ${token}`)
    expect(carrito.body.libros).toHaveLength(0)

    const libro = await request(app).get('/libros/4')
    expect(libro.body.disponible).toBe(false)
  })

  it('responde 200 con el historial de compras', async () => {
    const respuesta = await request(app).get('/pedidos').set('Authorization', `Bearer ${token}`)
    expect(respuesta.status).toBe(200)
    expect(respuesta.body).toHaveLength(2)
  })
})
