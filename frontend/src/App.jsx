import { Route, Routes } from 'react-router-dom'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import PerfilLayout from './components/PerfilLayout'
import RutaPrivada from './components/RutaPrivada'
import Carrito from './views/Carrito'
import Compras from './views/Compras'
import CrearPublicacion from './views/CrearPublicacion'
import DetalleCompra from './views/DetalleCompra'
import DetalleLibro from './views/DetalleLibro'
import EditarPublicacion from './views/EditarPublicacion'
import Favoritos from './views/Favoritos'
import Home from './views/Home'
import Login from './views/Login'
import MisPublicaciones from './views/MisPublicaciones'
import MisResenas from './views/MisResenas'
import NotFound from './views/NotFound'
import Perfil from './views/Perfil'
import Registro from './views/Registro'
import Tienda from './views/Tienda'

const App = () => (
  <div className="flex min-h-screen flex-col">
    <Navbar />
    <main className="flex-1">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/login" element={<Login />} />
        <Route path="/tienda" element={<Tienda />} />
        <Route path="/libros/:id" element={<DetalleLibro />} />

        <Route path="/carrito" element={<RutaPrivada rol="cliente"><Carrito /></RutaPrivada>} />

        <Route path="/perfil" element={<RutaPrivada><PerfilLayout /></RutaPrivada>}>
          <Route index element={<Perfil />} />
          <Route path="favoritos" element={<RutaPrivada rol="cliente"><Favoritos /></RutaPrivada>} />
          <Route path="compras" element={<RutaPrivada rol="cliente"><Compras /></RutaPrivada>} />
          <Route path="compras/:id" element={<RutaPrivada rol="cliente"><DetalleCompra /></RutaPrivada>} />
          <Route path="resenas" element={<RutaPrivada rol="cliente"><MisResenas /></RutaPrivada>} />
          <Route path="publicar" element={<RutaPrivada rol="admin"><CrearPublicacion /></RutaPrivada>} />
          <Route path="publicaciones" element={<RutaPrivada rol="admin"><MisPublicaciones /></RutaPrivada>} />
          <Route path="publicaciones/:id/editar" element={<RutaPrivada rol="admin"><EditarPublicacion /></RutaPrivada>} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
    <Footer />
  </div>
)

export default App
