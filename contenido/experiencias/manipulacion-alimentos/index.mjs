/**
 * Curso de Manipulación de Alimentos
 * Experiencias de clase escritas a mano (estándar de las líneas de calidad y
 * farmacoterapia). Ver scripts/generar-migracion-experiencias.mjs.
 *
 * 2-dic-2026: reemplazan las experiencias generadas por plantilla de la
 * migración 173 (scripts/lib/experiencias-automaticas.mjs), que repetían el
 * mismo texto en todas las clases. El contenido parte de la base verificada
 * del curso (scripts/datos/manipulacion-alimentos.mjs, 18-nov) y de la
 * lectura directa de la Resolución 2674 de 2013 (arts. 11-14, 16, 20, 26,
 * 28, 33, 35 y 36) y del manual de la OMS sobre las cinco claves.
 */
import u1 from './u1.mjs';
import u2 from './u2.mjs';
import u3 from './u3.mjs';
import u4 from './u4.mjs';
import u5 from './u5.mjs';

export const CURSO = 'Curso de Manipulación de Alimentos';
export const MIGRACION = '196_experiencias_manipulacion_alimentos.sql';
export const CLASES = [...u1, ...u2, ...u3, ...u4, ...u5];
