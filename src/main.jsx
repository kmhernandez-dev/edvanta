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

// ErrorBoundary recarga con «?v=<hora>» para saltar la caché tras un
// despliegue. Ya cargada la versión nueva, el parámetro sobra: se quita de
// la barra (sin recargar) para que no se comparta ni lo descubra Google
// como otra dirección (Search Console listaba ~40 «alternativas» con ?v=).
try {
  const actual = new URL(window.location.href);
  if (/^\d{10,}$/.test(actual.searchParams.get('v') || '')) {
    actual.searchParams.delete('v');
    window.history.replaceState(window.history.state, '', `${actual.pathname}${actual.search}${actual.hash}`);
  }
} catch { /* sin URL o sin history: no hay nada que limpiar */ }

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
