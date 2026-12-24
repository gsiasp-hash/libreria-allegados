const request = require('supertest')
const app = require('../app')

const obtenerToken = async (email) => {
  const respuesta = await request(app).post('/login').send({ email, password: '12345678' })
  return respuesta.body.token
}

module.exports = { obtenerToken }
