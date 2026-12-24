const fs = require('fs')
const path = require('path')
const { Client } = require('pg')
const bcrypt = require('bcryptjs')

const datosConexion = {
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
}

const crearBaseSiNoExiste = async () => {
  const cliente = new Client({ ...datosConexion, database: 'postgres' })
  await cliente.connect()
  const { rowCount } = await cliente.query('SELECT 1 FROM pg_database WHERE datname = $1', [process.env.DB_NAME])
  if (rowCount === 0) {
    await cliente.query(`CREATE DATABASE ${process.env.DB_NAME}`)
    console.log(`Base de datos ${process.env.DB_NAME} creada`)
  }
  await cliente.end()
}

const cargarTablasYDatos = async () => {
  const cliente = new Client({ ...datosConexion, database: process.env.DB_NAME })
  await cliente.connect()

  const schema = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8')
  await cliente.query(schema)

  const passwordHash = await bcrypt.hash('12345678', 10)
  await cliente.query(
    `INSERT INTO usuarios (nombre, email, password_hash, rol, telefono, direccion) VALUES
     ('Administración Allegados', 'admin@allegados.cl', $1, 'admin', NULL, NULL),
     ('Camila Rojas', 'cliente@allegados.cl', $1, 'cliente', '+56 9 1234 5678', 'Av. Siempre Viva 123, Santiago')`,
    [passwordHash],
  )

  const seed = fs.readFileSync(path.join(__dirname, 'seed.sql'), 'utf8')
  await cliente.query(seed)

  await cliente.end()
}

const setup = async () => {
  await crearBaseSiNoExiste()
  await cargarTablasYDatos()
}

if (require.main === module) {
  setup()
    .then(() => console.log(`Tablas y datos de ${process.env.DB_NAME} listos`))
    .catch((error) => {
      console.error('Error al preparar la base de datos:', error.message)
      process.exit(1)
    })
}

module.exports = { setup, cargarTablasYDatos }
