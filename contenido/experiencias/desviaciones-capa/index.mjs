/**
 * Curso de Gestión de Desviaciones y Acciones Correctivas y Preventivas — CAPA
 * Experiencias de clase escritas a mano. Ver scripts/generar-migracion-experiencias.mjs.
 *
 * 2-dic-2026: reemplazan las experiencias generadas por plantilla de la
 * migración 165. El contenido parte de la siembra curada (042) y de la
 * lectura directa de las fuentes vigentes: Resolución 1160 de 2016 (manual de
 * BPM y guía de inspección), Decreto 677 de 1995, Resolución INVIMA
 * 2024015321 de 2024, ICH Q9(R1) e ICH Q10, EudraLex vol. 4 capítulos 1 y 8,
 * OMS TRS 986 anexo 2, PIC/S PI 040-1 y PI 054-1, guía OOS de la FDA (2022),
 * guía OOS de la MHRA, 21 CFR 211.192 y 21 CFR 820 (QMSR), HSE HSG48 y dos
 * cartas de advertencia de la FDA (Excelvision Fareva y Amneal, 2025).
 */
import u1 from './u1.mjs';
import u2 from './u2.mjs';
import u3 from './u3.mjs';
import u4 from './u4.mjs';
import u5 from './u5.mjs';

export const CURSO = 'Curso de Gestión de Desviaciones y Acciones Correctivas y Preventivas — CAPA';
export const MIGRACION = '199_experiencias_desviaciones_capa.sql';
export const CLASES = [...u1, ...u2, ...u3, ...u4, ...u5];
