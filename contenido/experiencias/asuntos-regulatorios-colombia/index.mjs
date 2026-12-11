/**
 * Curso de Asuntos Regulatorios Farmacéuticos en Colombia
 * Experiencias de clase escritas a mano. Ver scripts/generar-migracion-experiencias.mjs.
 *
 * 2-dic-2026: reemplazan las experiencias generadas por plantilla de la
 * migración 166. El contenido parte de la siembra curada (043) y de la
 * lectura directa de las fuentes oficiales vigentes: Ley 9 de 1979, Ley 1751
 * de 2015 (art. 23), Ley 212 de 1995, Ley 1438 de 2011 (arts. 87 y 132),
 * Decretos 677 de 1995, 2078 de 2012, 334 de 2022, 1474 de 2023, 1782 de
 * 2014, 1156 de 2018, 3554 de 2004, 3249 de 2006, 4725 de 2005 y 481 de 2004,
 * Decisión Andina 833 de 2018, Resolución 1896 de 2023, Circulares 16 de 2023
 * y 18 de 2024 de la CNPMDM, Resolución INVIMA 2024015321 de 2024, y las
 * páginas oficiales del INVIMA, la ICH, PIC/S y la OPS.
 */
import u1 from './u1.mjs';
import u2 from './u2.mjs';
import u3 from './u3.mjs';
import u4 from './u4.mjs';
import u5 from './u5.mjs';

export const CURSO = 'Curso de Asuntos Regulatorios Farmacéuticos en Colombia';
export const MIGRACION = '198_experiencias_asuntos_regulatorios_colombia.sql';
export const CLASES = [...u1, ...u2, ...u3, ...u4, ...u5];
