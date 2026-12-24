const express = require('express')
const cors = require('cors')
const path = require('path')

const usuariosRoutes = require('./routes/usuariosRoutes')
const librosRoutes = require('./routes/librosRoutes')
const favoritosRoutes = require('./routes/favoritosRoutes')
const carritoRoutes = require('./routes/carritoRoutes')
const pedidosRoutes = require('./routes/pedidosRoutes')
const resenasRoutes = require('./routes/resenasRoutes')
const manejarErrores = require('./middlewares/manejarErrores')

const app = express()

app.use(cors())
app.use(express.json())
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))

app.use(usuariosRoutes)
app.use(librosRoutes)
app.use(favoritosRoutes)
app.use(carritoRoutes)
app.use(pedidosRoutes)
app.use(resenasRoutes)

app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' })
})

app.use(manejarErrores)

module.exports = app
