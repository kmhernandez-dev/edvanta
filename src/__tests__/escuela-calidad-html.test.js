import { describe, expect, it } from 'vitest';
import { contenidoEscuela } from '../../scripts/lib/contenido-paginas-fijas.mjs';
import { CURSOS_CALIDAD } from '../data/edvanta/cursosCalidad.js';
import { escuelaPorSlug } from '../data/edvanta/escuelas.js';

describe('HTML de la Escuela de Calidad y Producción', () => {
  const escuela = escuelaPorSlug('calidad-y-produccion-farmaceutica');
  const html = contenidoEscuela(escuela, { cursosPropios: CURSOS_CALIDAD });

  it('enlaza las fichas propias publicadas antes de ejecutar JavaScript', () => {
    for (const curso of CURSOS_CALIDAD) {
      expect(html, curso.to).toContain(`href="${curso.to}"`);
    }
    expect(html).toContain('Cursos de la escuela');
  });

  it('incluye el resumen de la escuela y no la deja como página delgada', () => {
    expect(html).toContain(escuela.resumen);
    expect(html.length).toBeGreaterThan(1500);
  });
});
