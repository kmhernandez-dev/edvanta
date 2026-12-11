/**
 * Curso de Buenas Prácticas de Laboratorio — BPL
 * Experiencias de clase escritas a mano. Ver scripts/generar-migracion-experiencias.mjs.
 *
 * 3-dic-2026: reemplazan las experiencias generadas por plantilla. El contenido
 * parte de la lectura directa de las fuentes vigentes: Resolución 3619 de 2013
 * (manual de BPL y guía de evaluación), Decreto 335 de 2022, guía y lineamientos
 * del INVIMA para clasificar hallazgos, OMS TRS 957 anexo 1 y TRS 943 anexo 3,
 * principios de BPL de la OCDE, índice de ISO/IEC 17025:2017, documentos de ONAC,
 * Decreto 1595 de 2015, PIC/S PI 041-1, manual de bioseguridad de la OMS (4.ª ed.),
 * Decreto 1496 de 2018 y Resolución 773 de 2021 (SGA), Decreto 4741 de 2005,
 * Decreto 351 de 2014 y Resolución 591 de 2024 (residuos).
 */
import u1 from './u1.mjs';
import u2 from './u2.mjs';
import u3 from './u3.mjs';
import u4 from './u4.mjs';
import u5 from './u5.mjs';

export const CURSO = 'Curso de Buenas Prácticas de Laboratorio — BPL';
export const MIGRACION = '201_experiencias_bpl.sql';
export const CLASES = [...u1, ...u2, ...u3, ...u4, ...u5];
