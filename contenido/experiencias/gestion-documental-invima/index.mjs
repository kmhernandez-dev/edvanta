/**
 * Curso de Gestión Documental de Trámites ante el INVIMA
 * Experiencias de clase escritas a mano. Ver scripts/generar-migracion-experiencias.mjs.
 *
 * 2-dic-2026: reemplazan las experiencias generadas por plantilla de la
 * migración 167. El contenido parte de la siembra curada (043) y de la
 * lectura directa de las fuentes oficiales vigentes: guía e instructivo de
 * la Oficina Virtual (radicación automática de julio de 2026), manual
 * tarifario 2026 en UVB, Circular 1000-004-2026, CPACA (arts. 56, 67-69, 76),
 * Decretos 334 de 2022, 1474 de 2023 (vigencia indefinida), 1156 de 2018 y
 * 335 de 2022, Resolución 1959 de 2020, Decreto Ley 019 de 2012 (art. 25),
 * Ley 1755 de 2015, Ley 594 de 2000, Circular 420 de 2006 (CUM), instructivo
 * IUM (Res. 3311 de 2018) y los conjuntos del CUM en datos.gov.co.
 */
import u1 from './u1.mjs';
import u2 from './u2.mjs';
import u3 from './u3.mjs';
import u4 from './u4.mjs';
import u5 from './u5.mjs';

export const CURSO = 'Curso de Gestión Documental de Trámites ante el INVIMA';
export const MIGRACION = '197_experiencias_gestion_documental_invima.sql';
export const CLASES = [...u1, ...u2, ...u3, ...u4, ...u5];
