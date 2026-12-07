/**
 * Corrección de dos clases del Curso de Gestión de Desviaciones y CAPA
 * (migración 199, ya aplicada):
 *  - «Flujo del reporte»: los plazos de ejemplo se presentan como práctica de
 *    algunas empresas, no como lo común;
 *  - «Cartas de advertencia FDA»: el muestreo ambiental citado fue en agosto
 *    de 2024, dentro del periodo de las quejas, no después.
 */
import u2 from '../desviaciones-capa/u2.mjs';
import u5 from '../desviaciones-capa/u5.mjs';

const CORREGIDAS = new Set([
  'Flujo del reporte: formato, roles y plazos',
  'Cartas de advertencia FDA y citaciones frecuentes sobre investigaciones y CAPA',
]);

export const CURSO = 'Curso de Gestión de Desviaciones y Acciones Correctivas y Preventivas — CAPA';
export const MIGRACION = '200_corregir_desviaciones_capa.sql';
export const CLASES = [...u2, ...u5].filter((c) => CORREGIDAS.has(c.titulo));
