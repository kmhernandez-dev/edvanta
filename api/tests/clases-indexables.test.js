import { describe, expect, it } from 'vitest';
import { claseIndexable, CLASES_CON_IMPRESIONES } from '../lib/clases-indexables.js';

describe('clases que se indexan (fase 1 del plan de recuperación)', () => {
  it('las escritas a mano se indexan todas', () => {
    expect(claseIndexable('/curso-de-gestion-de-calidad-farmaceutica/clase/cualquiera')).toBe(true);
    expect(claseIndexable('/curso-de-auditoria-de-calidad-farmaceutica/clase/otra')).toBe(true);
  });
  it('las de plantilla solo si Google ya las mostraba', () => {
    const conImpresiones = [...CLASES_CON_IMPRESIONES][0];
    expect(claseIndexable(conImpresiones)).toBe(true);
    expect(claseIndexable('/curso-de-autocuidado-de-la-tiroides/clase/una-clase-sin-impresiones')).toBe(false);
  });
});
