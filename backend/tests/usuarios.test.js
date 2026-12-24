const request = require('supertest')
const app = require('../app')
const pool = require('../config/db')
const { cargarTablasYDatos } = require('../database/setup')
const { obtenerToken } = require('./helpers')

beforeAll(async () => {
  await cargarTablasYDatos()
})

afterAll(async () => {
  await pool.end()
})

describe('POST /usuarios', () => {
  it('registra un usuario nuevo y responde 201', async () => {
    const respuesta = await request(app)
      .post('/usuarios')
      .send({ nombre: 'Lectora Nueva', email: 'nueva@correo.cl', password: '12345678' })
    expect(respuesta.status).toBe(201)
    expect(respuesta.body.rol).toBe('cliente')
    expect(respuesta.body.password_hash).toBeUndefined()
  })

  it('responde 400 si faltan datos', async () => {
    const respuesta = await request(app).post('/usuarios').send({ email: 'sin-nombre@correo.cl' })
    expect(respuesta.status).toBe(400)
  })

  it('responde 409 si el email ya existe', async () => {
    const respuesta = await request(app)
      .post('/usuarios')
      .send({ nombre: 'Otra', email: 'cliente@allegados.cl', password: '12345678' })
    expect(respuesta.status).toBe(409)
  })
})

describe('POST /login', () => {
  it('responde 200 con un token si las credenciales son correctas', async () => {
    const respuesta = await request(app).post('/login').send({ email: 'cliente@allegados.cl', password: '12345678' })
    expect(respuesta.status).toBe(200)
    expect(respuesta.body.token).toBeDefined()
    expect(respuesta.body.usuario.email).toBe('cliente@allegados.cl')
  })

  it('responde 401 si la contraseña es incorrecta', async () => {
    const respuesta = await request(app).post('/login').send({ email: 'cliente@allegados.cl', password: 'otra-clave' })
    expect(respuesta.status).toBe(401)
  })
})

describe('GET /usuarios/perfil', () => {
  it('responde 401 sin token', async () => {
    const respuesta = await request(app).get('/usuarios/perfil')
    expect(respuesta.status).toBe(401)
  })

  it('responde 200 con el perfil si el token es válido', async () => {
    const token = await obtenerToken('cliente@allegados.cl')
    const respuesta = await request(app).get('/usuarios/perfil').set('Authorization', `Bearer ${token}`)
    expect(respuesta.status).toBe(200)
    expect(respuesta.body.nombre).toBe('Camila Rojas')
  })
})
