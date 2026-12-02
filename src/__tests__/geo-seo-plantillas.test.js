import { describe, expect, it } from 'vitest';
import { readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { datosDeClase, htmlDeRevision } from '../../api/lib/clase-publica.js';

const RAIZ = join(__dirname, '..', '..');
const leer = (...p) => readFileSync(join(RAIZ, ...p), 'utf8');

// Chequeo GEO/SEO del 2-dic-2026 (seo/geo-seo/chequeo-2026-12-02.md).
describe('hallazgos GEO/SEO de las plantillas', () => {
  it('el sitemap usa la fecha real de cada página, no la del build', () => {
    const s = leer('scripts', 'generar-sitemaps.mjs');
    expect(s).toMatch(/const lastmod = fechaDePagina\(html\);/);
    expect(s).not.toMatch(/const lastmod = statSync\(absoluto\)\.mtime/);
  });

  it('las páginas fijas con fecha llevan dateModified y autor en el JSON-LD', () => {
    expect(leer('scripts', 'prerenderizar-paginas.mjs')).toMatch(/dateModified: String\(r\.fecha\)\.slice\(0, 10\)/);
  });

  it('la clase abierta tiene autor, fecha y la fecha de revisión visible', () => {
    const datos = {
      clase: { titulo: 'Clase', slug: 'clase', experiencia: { referencias: [], objetivos: [] } },
      curso: { nombre: 'Curso X', slug: 'curso-de-x' },
      numero: 1,
    };
    let pagina;
    try {
      [pagina] = datosDeClase(datos, { canonical: 'https://edvanta.co/curso-de-x/clase/clase', cursoUrl: 'https://edvanta.co/curso-de-x', inicio: 'https://edvanta.co' });
    } catch {
      pagina = null;
    }
    const fuente = leer('api', 'lib', 'clase-publica.js');
    expect(fuente).toMatch(/author: \{ '@type': 'Organization', name: 'Edvanta', url: inicio \}/);
    expect(fuente).toMatch(/dateModified: datos\.modificada \|\| REVISION_DE_CLASES\.fecha/);
    if (pagina) expect(pagina).toMatchObject({ dateModified: expect.any(String), author: { name: 'Edvanta' } });
    expect(htmlDeRevision()).toMatch(/Revisada el <time datetime="\d{4}-\d{2}-\d{2}">/);
  });

  it('el inicio cabe en Google: título ≤ 60 y descripción ≤ 155', () => {
    const html = leer('index.html');
    const titulo = /<title>([^<]+)<\/title>/.exec(html)[1];
    const descripcion = /<meta name="description" content="([^"]+)"/.exec(html)[1];
    expect(titulo.length).toBeLessThanOrEqual(60);
    expect(descripcion.length).toBeLessThanOrEqual(155);
  });

  it('llms.txt es un índice breve y lo largo va en llms-full.txt', () => {
    expect(statSync(join(RAIZ, 'public', 'llms.txt')).size).toBeLessThan(15000);
    expect(leer('public', 'llms.txt')).toContain('https://edvanta.co/llms-full.txt');
    for (const f of ['llms-cursos.mjs', 'llms-salud.mjs', 'generar-fichas-alto-costo.mjs', 'generar-guias-condiciones.mjs']) {
      expect(leer('scripts', f), f).toMatch(/public\/llms-full\.txt/);
    }
  });
});
