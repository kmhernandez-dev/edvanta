import { describe, expect, it } from 'vitest';
import { articulos } from '../data/articulos.js';
import { CARPETAS_DE_LOTE_MASIVO, esLoteMasivo, puedeIndexarse, robotsDeArticulo } from '../lib/seo/indexabilidad.js';

describe('Lotes masivos del 26-nov fuera de Google (plan de recuperación)', () => {
  it('los 2.500 artículos de las cinco carpetas quedan noindex,follow', () => {
    const lote = articulos.filter(esLoteMasivo);
    expect(lote).toHaveLength(2500);
    for (const c of CARPETAS_DE_LOTE_MASIVO) {
      expect(lote.filter((a) => a.mdPath.includes(`/articulos_edvanta/${c}/`))).toHaveLength(500);
    }
    for (const a of lote) {
      expect(puedeIndexarse(a)).toBe(false);
      expect(robotsDeArticulo(a)).toBe('noindex,follow');
    }
  });

  it('no toca los artículos fuera de esas carpetas', () => {
    const fuera = articulos.find((a) => a.slug === 'como-consultar-registro-sanitario-invima');
    expect(esLoteMasivo(fuera)).toBe(false);
    expect(puedeIndexarse(fuera)).toBe(true);
  });
});
