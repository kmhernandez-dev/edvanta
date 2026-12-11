/**
 * Ficha de curso servida por la API con sus datos en el HTML (11-dic-2026).
 *
 * Antes la aplicación borraba la ficha del servidor y mostraba «Cargando el
 * curso…» (sin H1) hasta que respondía /api/ficha. Firecrawl tomó la foto en
 * ese momento. Aquí la API no responde nunca: la página debe pintarse igual,
 * con su H1, desde los datos del HTML.
 *
 * El fixture es la respuesta pública de /api/ficha/curso-de-manipulacion-de-alimentos
 * tomada de producción el 11-dic-2026.
 */
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import FichaDeCurso from '../pages/FichaDeCurso.jsx';
import { CartProvider } from '../context/CartContext';
import fixture from './fixtures/ficha-manipulacion-de-alimentos.json';

// Cabecera, pie y comentarios dependen de la sesión; no son lo que se prueba.
vi.mock('../components/edvanta/SiteHeader', () => ({ default: () => null }));
vi.mock('../components/edvanta/SiteFooter', () => ({ default: () => null }));
vi.mock('../components/opiniones/Comentarios', () => ({ default: () => null }));

const SLUG = 'curso-de-manipulacion-de-alimentos';

function pintar() {
  return render(
    <CartProvider>
      <MemoryRouter initialEntries={[`/${SLUG}`]}>
        <Routes>
          <Route path="/:slugPublico" element={<FichaDeCurso modo="publico" />} />
        </Routes>
      </MemoryRouter>
    </CartProvider>,
  );
}

describe('ficha de curso: sin «Cargando el curso…» cuando el HTML trae los datos', () => {
  const fetchOriginal = globalThis.fetch;
  beforeEach(() => {
    window.scrollTo = vi.fn();
    globalThis.IntersectionObserver = class { observe() {} disconnect() {} unobserve() {} };
    // /api/ficha nunca responde; lo demás responde vacío.
    globalThis.fetch = vi.fn((url) => (String(url).includes('/api/ficha/')
      ? new Promise(() => {})
      : Promise.resolve(new Response(JSON.stringify({ ok: false }), { status: 404, headers: { 'Content-Type': 'application/json' } }))));
  });
  afterEach(() => {
    globalThis.fetch = fetchOriginal;
    document.getElementById('datos-iniciales')?.remove();
  });

  it('con datos en el HTML pinta el H1 aunque la API no haya respondido', async () => {
    const s = document.createElement('script');
    s.type = 'application/json';
    s.id = 'datos-iniciales';
    s.textContent = JSON.stringify({ tipo: 'ficha', ref: SLUG, data: fixture.data });
    document.head.appendChild(s);
    pintar();
    expect(await screen.findByRole('heading', { level: 1 })).toBeTruthy();
    expect(screen.queryByText(/Cargando el curso/)).toBeNull();
  });

  it('sin datos en el HTML sigue mostrando la espera (comportamiento anterior)', () => {
    pintar();
    expect(screen.getByText(/Cargando el curso/)).toBeTruthy();
  });
});
