/**
 * Lote de indexación del 11-dic-2026:
 *  - los sitemaps vacíos no se publican ni se anuncian;
 *  - el índice no pone la fecha del build como lastmod;
 *  - el verificador lee bien los XML y detecta sus defectos;
 *  - la ficha de curso arranca con los datos que el servidor dejó en el HTML.
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { cabeceraDeHtml, leerXml } from '../../scripts/verificar-sitemaps.mjs';
import { fichaDelHtml } from '../pages/FichaDeCurso.jsx';

const leer = (...p) => readFileSync(path.join(process.cwd(), ...p), 'utf8');

describe('generador de sitemaps', () => {
  const sm = leer('scripts', 'generar-sitemaps.mjs');

  it('no escribe ni anuncia un sitemap sin URL', () => {
    expect(sm).toMatch(/const publicados = segmentos\.filter\(\(\[, lista\]\) => lista\.length\)/);
    expect(sm).toMatch(/for \(const \[archivo, lista\] of publicados\)/);
    expect(sm).not.toMatch(/for \(const \[archivo, lista\] of segmentos\)/);
  });

  it('no usa la fecha del build como lastmod', () => {
    expect(sm).not.toMatch(/new Date\(\)\.toISOString\(\)/);
    expect(sm).not.toMatch(/statSync/);
  });
});

describe('verificador de sitemaps', () => {
  it('lee un urlset válido', () => {
    const xml = leerXml('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>https://edvanta.co/a?x=1&amp;y=2</loc><lastmod>2026-12-01</lastmod></url>\n</urlset>\n');
    expect(xml).toMatchObject({ declaracion: true, tipo: 'urlset', ns: 'http://www.sitemaps.org/schemas/sitemap/0.9', cerrado: true });
    expect(xml.entradas).toEqual([{ loc: 'https://edvanta.co/a?x=1&y=2', lastmod: '2026-12-01' }]);
  });

  it('un urlset vacío no tiene entradas (el error que daba Search Console)', () => {
    const xml = leerXml('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n</urlset>\n');
    expect(xml.entradas).toHaveLength(0);
  });

  it('lee robots, canonical y H1 de una página', () => {
    const c = cabeceraDeHtml('<meta name="robots" content="noindex, follow" /><link rel="canonical" href="https://edvanta.co/x" /><h1>Hola <em>mundo</em></h1>');
    expect(c).toEqual({ robots: 'noindex, follow', canonicals: ['https://edvanta.co/x'], h1: 'Hola mundo' });
  });
});

describe('ficha de curso con datos del HTML', () => {
  const doc = (contenido) => {
    const d = document.implementation.createHTMLDocument('x');
    d.body.innerHTML = `<script type="application/json" id="datos-iniciales">${contenido}</script>`;
    return d;
  };
  const datos = { tipo: 'ficha', ref: 'curso-de-manipulacion-de-alimentos', data: { id: 'edvanta-7', url: '/curso-de-manipulacion-de-alimentos', titulo: 'Curso' } };

  it('usa la ficha solo si es la del curso pedido', () => {
    expect(fichaDelHtml('curso-de-manipulacion-de-alimentos', doc(JSON.stringify(datos)))?.data.titulo).toBe('Curso');
    expect(fichaDelHtml('edvanta-7', doc(JSON.stringify(datos)))?.data.titulo).toBe('Curso');
    expect(fichaDelHtml('curso-de-otra-cosa', doc(JSON.stringify(datos)))).toBeNull();
  });

  it('ignora datos rotos o de otro tipo', () => {
    expect(fichaDelHtml('curso-de-manipulacion-de-alimentos', doc('{no es json'))).toBeNull();
    expect(fichaDelHtml('curso-de-manipulacion-de-alimentos', doc(JSON.stringify({ ...datos, tipo: 'perfil' })))).toBeNull();
    expect(fichaDelHtml('curso-de-manipulacion-de-alimentos', document.implementation.createHTMLDocument('x'))).toBeNull();
  });
});
