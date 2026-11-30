import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { articulos } from '../data/articulos';
import { SEO_ARTICULOS } from '../data/articulosSEO';
import { limpiarMarkdown } from '../lib/articulos/markdown';
import { setJsonLd } from '../utils/seo';

const RAIZ = path.resolve(__dirname, '../..');
const slugs = new Set(articulos.map((a) => a.slug));

describe('SEO de los artículos', () => {
  it('cada artículo tiene metadatos SEO, imagen existente y texto alternativo', () => {
    // 404 hasta el 11-nov-2026 + el blog «Mejores cursos» (31 al 12-nov-2026) + 9 de presión alta
    // + 11 del lote de colesterol, digestivo, dolor y gota y 12 de riñón, arritmias, salud mental y piel (17-nov-2026)
    // + 100 fichas de medicamentos de alto costo (articulosAltoCosto.js, 21-nov-2026)
    // + 13 guías de condición (articulosCondiciones.js, 22-nov-2026)
    // + 10 de comunidad, webinars e instituciones (articulosComunidadWebinars.js, 25-nov-2026).
    // + 500 de cursos recomendados (blogCursos500.js, 26-nov-2026).
    // + 1000 de vademécum, cursos y comunidades (vademecumArticulos1000.js, 26-nov-2026).
    // + 1000 de estudiantes y materias (estudiantesArticulos1000.js, 26-nov-2026).
    // − 10 piezas de Farmacología General reemplazadas por su guía (+1): guiasMaterias.js.
    expect(articulos).toHaveLength(3131);
    expect(Object.keys(SEO_ARTICULOS)).toHaveLength(390);
    for (const a of articulos) {
      const seo = SEO_ARTICULOS[a.slug] || {
        seoTitle: a.seoTitle || a.title,
        seoDescription: a.seoDescription || a.description,
        imageAlt: a.imageAlt,
        image: a.image,
      };
      expect(seo, a.slug).toBeTruthy();
      expect(seo.seoTitle.length, `${a.slug} título`).toBeGreaterThan(15);
      expect(seo.seoTitle.length, `${a.slug} título`).toBeLessThanOrEqual(65);
      expect(seo.seoDescription.length, `${a.slug} descripción`).toBeGreaterThan(60);
      expect(seo.seoDescription.length, `${a.slug} descripción`).toBeLessThanOrEqual(161);
      expect(seo.imageAlt.length, `${a.slug} alt`).toBeGreaterThan(10);
      const imagePath = seo.image.split('?')[0].replace(/^\//, '');
      expect(existsSync(path.join(RAIZ, 'public', imagePath)), `${a.slug} imagen ${seo.image}`).toBe(true);
      expect(existsSync(path.join(RAIZ, 'public', a.mdPath.replace(/^\//, ''))), `${a.slug} markdown`).toBe(true);
    }
  });

  it('los enlaces internos de los artículos apuntan a artículos publicados', () => {
    const rotos = [];
    for (const a of articulos) {
      const md = limpiarMarkdown(readFileSync(path.join(RAIZ, 'public', a.mdPath.replace(/^\//, '')), 'utf8'));
      for (const m of md.matchAll(/\]\((\/articulos\/[^)#?]+)/g)) {
        const destino = m[1].replace(/^\/articulos\//, '').replace(/\/$/, '');
        if (destino && !slugs.has(destino)) rotos.push(`${a.slug} -> ${m[1]}`);
      }
    }
    expect(rotos).toEqual([]);
    // Lee los ~3.200 .md: con la suite completa en paralelo pasa de los 20 s.
  }, 60000);

  it('sustituye el JSON-LD prerenderizado al montar React para no duplicarlo', () => {
    const viejo = document.createElement('script');
    viejo.type = 'application/ld+json';
    viejo.setAttribute('data-prerender', '');
    viejo.textContent = '{"@type":"Article"}';
    document.head.appendChild(viejo);

    const limpiar = setJsonLd('prueba', { '@type': 'Article', headline: 'Prueba' });
    expect(document.head.querySelector('script[data-prerender]')).toBeNull();
    expect(document.head.querySelector('script[data-jsonld="prueba"]').textContent).toContain('Prueba');
    limpiar();
  });
});
