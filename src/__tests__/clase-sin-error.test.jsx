/**
 * Clase abierta con sus datos en el HTML (11-dic-2026).
 *
 * La prueba en tiempo real de Search Console mostró «Esta clase no está
 * disponible. No pudimos cargar la clase.»: robots.txt bloqueaba
 * /api/clase-publica y la app reemplazaba la clase del servidor por el error.
 * Aquí la API falla siempre: con los datos del HTML la clase debe verse.
 *
 * Fixture: respuesta pública de /api/clase-publica/curso-de-farmacologia-respiratoria/
 * agonistas-beta-2-saba-y-laba-salbutamol-formoterol, tomada de producción el 11-dic-2026.
 */
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import ClasePublica from '../pages/ClasePublica.jsx';
import fixture from './fixtures/clase-agonistas-beta-2.json';

vi.mock('../components/edvanta/SiteHeader', () => ({ default: () => null }));
vi.mock('../components/edvanta/SiteFooter', () => ({ default: () => null }));

const RUTA = 'curso-de-farmacologia-respiratoria/clase/agonistas-beta-2-saba-y-laba-salbutamol-formoterol';

const pintar = () => render(
  <MemoryRouter initialEntries={[`/${RUTA}`]}>
    <Routes>
      <Route path="/:slugPublico/clase/:claseSlug" element={<ClasePublica />} />
    </Routes>
  </MemoryRouter>,
);

describe('clase abierta: sin «No pudimos cargar la clase» cuando el HTML trae los datos', () => {
  const fetchOriginal = globalThis.fetch;
  beforeEach(() => {
    window.scrollTo = vi.fn();
    window.matchMedia = window.matchMedia || (() => ({ matches: true, addEventListener() {}, removeEventListener() {} }));
    globalThis.IntersectionObserver = class { observe() {} disconnect() {} unobserve() {} };
    globalThis.fetch = vi.fn(() => Promise.reject(new TypeError('bloqueado por robots.txt')));
  });
  afterEach(() => {
    globalThis.fetch = fetchOriginal;
    document.getElementById('datos-iniciales')?.remove();
  });

  it('con datos en el HTML pinta la clase aunque la API falle', async () => {
    const s = document.createElement('script');
    s.type = 'application/json';
    s.id = 'datos-iniciales';
    s.textContent = JSON.stringify({ tipo: 'clase', ref: RUTA, data: fixture.data });
    document.head.appendChild(s);
    pintar();
    const h1 = await screen.findByRole('heading', { level: 1 });
    expect(h1.textContent).toMatch(/Agonistas beta-2/);
    expect(screen.queryByText(/No pudimos cargar la clase/)).toBeNull();
  });

  it('sin datos en el HTML y con la API bloqueada muestra el error (lo que veía Google)', async () => {
    pintar();
    expect(await screen.findByText(/No pudimos cargar la clase/)).toBeTruthy();
  });
});
