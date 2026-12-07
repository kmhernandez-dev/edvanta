import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import './styles/edvanta-ds.css'
import './styles/curso-ficha.css'
import './styles/carrito.css'
import './styles/caminos.css'
import './styles/inscripcion.css'
import './styles/marketing.css'
import './styles/contigo.css'
import App from './App.jsx'
import { CartProvider } from './context/CartContext.jsx'
import ErrorBoundary from './components/ErrorBoundary.jsx'

const raiz = document.getElementById('root')
// El texto que ya trae la página (HTML estático) se conserva mientras carga la
// aplicación: así no se borra lo que la persona ya estaba leyendo (App.jsx).
window.__EDVANTA_HTML_INICIAL__ = raiz.innerHTML.trim() || null

createRoot(raiz).render(
  <StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <CartProvider>
          <App />
        </CartProvider>
      </BrowserRouter>
    </ErrorBoundary>
  </StrictMode>,
)
