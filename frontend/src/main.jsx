import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { AuthProvider } from './context/AuthContext'
import { CarritoProvider } from './context/CarritoContext'
import { FavoritosProvider } from './context/FavoritosContext'
import { LibrosProvider } from './context/LibrosContext'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <LibrosProvider>
          <CarritoProvider>
            <FavoritosProvider>
              <App />
            </FavoritosProvider>
          </CarritoProvider>
        </LibrosProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
