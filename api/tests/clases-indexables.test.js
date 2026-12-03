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
    expect(claseIndexable('/curso-de-psicofarmacologia/clase/una-clase-sin-impresiones')).toBe(false);
  });
});

describe('cursos revisados el 2-dic-2026', () => {
  it('los 14 cursos sin texto de plantilla se indexan completos', () => {
    expect(claseIndexable('/curso-de-buenas-practicas-de-manufactura-bpm/clase/x')).toBe(true);
    expect(claseIndexable('/curso-de-farmacoterapia-de-la-diabetes/clase/x')).toBe(true);
  });
  it('Asma y EPOC entra con sus 15 clases restauradas (migración 195)', () => {
    expect(claseIndexable('/curso-de-farmacoterapia-del-asma-y-la-epoc/clase/asma-de-dificil-control-vs-asma-grave-evaluacion-y-opciones')).toBe(true);
  });
});

describe('cursos reescritos a mano', () => {
  it('Manipulación de Alimentos se indexa completo (migración 196)', () => {
    expect(claseIndexable('/curso-de-manipulacion-de-alimentos/clase/estado-de-salud-del-manipulador')).toBe(true);
  });
  it('Asuntos Regulatorios Farmacéuticos en Colombia se indexa completo (migración 198)', () => {
    expect(claseIndexable('/curso-de-asuntos-regulatorios-farmaceuticos-en-colombia/clase/introduccion-al-curso-el-mapa-de-los-asuntos-regulatorios')).toBe(true);
  });
  it('Gestión Documental de Trámites ante el INVIMA se indexa completo (migración 197)', () => {
    expect(claseIndexable('/curso-de-gestion-documental-de-tramites-ante-el-invima/clase/tarifas-vigentes-del-invima-manual-tarifario-2026-y-uvb')).toBe(true);
  });
  it('Desviaciones y CAPA se indexa completo (migración 199)', () => {
    expect(claseIndexable('/curso-de-gestion-de-desviaciones-y-capa/clase/introduccion-al-curso-por-que-las-desviaciones-y-el-capa-son')).toBe(true);
    expect(claseIndexable('/curso-de-gestion-de-desviaciones-y-capa/clase/los-5-porques')).toBe(true);
  });
  it('Buenas Prácticas de Laboratorio se indexa completo (migración 201)', () => {
    expect(claseIndexable('/curso-de-buenas-practicas-de-laboratorio-bpl/clase/calificacion-de-equipos-dq-iq-oq-y-pq')).toBe(true);
    expect(claseIndexable('/curso-de-buenas-practicas-de-laboratorio-bpl/clase/clasificacion-de-no-conformidades-basada-en-riesgo')).toBe(true);
  });
});
