/**
 * Google debe poder pedir la API de lectura del catálogo al renderizar
 * (11-dic-2026: con «Disallow: /api/» la ficha salía como «No encontramos
 * este curso» en la prueba en tiempo real de Search Console), pero el resto
 * de la API sigue cerrada y el JSON no se indexa.
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { esApiDeLectura, noIndexarApiDeLectura, RUTAS_DE_LECTURA } from '../lib/api-de-lectura.js';

const raiz = path.resolve(import.meta.dirname, '..', '..');
const robots = readFileSync(path.join(raiz, 'public', 'robots.txt'), 'utf8');
const nginx = readFileSync(path.join(raiz, 'nginx.conf'), 'utf8');

/** La regla más larga gana; a igual largo, Allow. Solo el grupo «*». */
function permitido(ruta) {
  let mejor = null;
  for (const linea of robots.split(/\r?\n/)) {
    const m = /^(Allow|Disallow):\s*(\S+)/i.exec(linea.trim());
    if (!m) continue;
    const re = new RegExp(`^${m[2].split('*').map((s) => s.replace(/[.+?^${}()|[\]\\]/g, '\\$&')).join('.*')}`);
    if (!re.test(ruta)) continue;
    if (!mejor || m[2].length > mejor.patron.length || (m[2].length === mejor.patron.length && /allow/i.test(m[1]))) mejor = { tipo: m[1].toLowerCase(), patron: m[2] };
  }
  return !mejor || mejor.tipo === 'allow';
}

describe('API de lectura del catálogo', () => {
  it('robots.txt deja a Google leer lo que las páginas piden al cargar', () => {
    for (const r of ['/api/ficha/curso-de-manipulacion-de-alimentos', '/api/clase-publica/curso-x/clase-y', '/api/courses?category=Calidad',
      '/api/cursos-edvanta/7', '/api/cursos-edvanta/7/portada', '/api/careers/medical-affairs', '/api/search?q=invima',
      '/api/aula/opiniones/curso/edvanta-67', '/api/aula/opiniones/curso/edvanta-67/comentarios?pagina=1', '/api/aula/precio-certificado/67']) {
      expect(permitido(r), r).toBe(true);
    }
  });

  it('el resto de la API y las áreas privadas siguen bloqueadas', () => {
    for (const r of ['/api/aula/me', '/api/aula/me/courses', '/api/aula/admin/courses', '/api/aula/opiniones/mias','/api/admin/edvanta', '/api/academia/auth/login', '/api/create-preference', '/api/list-orders',
      '/api/course-clicks', '/api/cv-ia', '/api/fst-app/x', '/aula', '/cuenta?next=/x', '/fst-app']) {
      expect(permitido(r), r).toBe(false);
    }
  });

  it('robots.txt, nginx y la lista dicen lo mismo', () => {
    for (const r of RUTAS_DE_LECTURA) expect(robots).toMatch(new RegExp(`^Allow: /api/${r}`, 'm'));
    const lista = /location ~ \^\/api\/\(([^)]+)\)\(\/\|\$\)/.exec(nginx)?.[1].split('|');
    expect(lista?.sort()).toEqual([...RUTAS_DE_LECTURA].sort());
  });

  it('su JSON lleva noindex, salvo las portadas (imagen de la ficha)', () => {
    const cabecera = (ruta) => {
      const h = {};
      noIndexarApiDeLectura({ path: ruta }, { set: (k, v) => { h[k] = v; } }, () => {});
      return h['X-Robots-Tag'];
    };
    expect(cabecera('/api/ficha/curso-x')).toBe('noindex');
    expect(cabecera('/api/courses')).toBe('noindex');
    expect(cabecera('/api/aula/opiniones/curso/edvanta-67')).toBe('noindex');
    expect(cabecera('/api/aula/precio-certificado/67')).toBe('noindex');
    expect(cabecera('/api/aula/me/courses')).toBeUndefined();
    expect(cabecera('/api/cursos-edvanta/7/portada')).toBeUndefined();
    expect(cabecera('/api/paginas/slug/curso-x')).toBeUndefined();
    expect(cabecera('/api/sitemap-cursos.xml')).toBeUndefined();
    expect(esApiDeLectura('/api/course-clicks')).toBe(false);
  });
});
