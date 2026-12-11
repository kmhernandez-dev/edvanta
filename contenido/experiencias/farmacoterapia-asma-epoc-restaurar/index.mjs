/**
 * Curso de Farmacoterapia del Asma y la EPOC: restauración de 15 clases.
 *
 * 2-dic-2026: la revisión de las clases abiertas encontró que estas 15
 * clases mostraban en el sitio la experiencia de las 15 clases del Curso de
 * Manipulación de Alimentos (gancho «Estado de salud del manipulador»,
 * «Lavado de manos: cuándo y cómo», etc.) en lugar de su texto escrito
 * (migraciones 137-141). Esta migración vuelve a escribir la experiencia
 * correcta de cada una, sin tocar las demás, y deja aprobada una versión
 * nueva del curso. El texto sale de las mismas carpetas, sin cambios.
 */
import * as p1 from '../farmacoterapia-asma-epoc-1/index.mjs';
import * as p2 from '../farmacoterapia-asma-epoc-2/index.mjs';
import * as p3 from '../farmacoterapia-asma-epoc-3/index.mjs';
import * as p4 from '../farmacoterapia-asma-epoc-4/index.mjs';
import * as p5 from '../farmacoterapia-asma-epoc-5/index.mjs';

const AFECTADAS = new Set([
  'Asma de difícil control vs asma grave: evaluación y opciones del paso 5',
  'Asma en niños de 6 a 11 años: pasos de tratamiento, crisis y dispositivos',
  'Biológicos en asma grave: anti-IgE, anti-IL-5, anti-IL-4Rα y anti-TSLP',
  'Caso: asma no controlada en el paso 4 con MART',
  'Caso: paciente con EPOC al egreso de una hospitalización por exacerbación',
  'Clasificación ABE y tratamiento inicial de la EPOC según GOLD 2026',
  'Enseñanza y verificación de la técnica inhalatoria: pMDI con cámara y polvo seco',
  'Exacerbaciones de la EPOC: broncodilatadores, corticoide sistémico y antibióticos',
  'Exacerbaciones del asma: manejo inicial, corticoide oral y alta segura',
  'Introducción a la unidad: objetivos del manejo de la EPOC y cambios de GOLD 2026',
  'Introducción a la unidad: técnica, adherencia, prevención y seguimiento',
  'MART con budesonida-formoterol: dosificación, límites y educación',
  'Roflumilast, azitromicina y biológicos (dupilumab y mepolizumab) en EPOC',
  'Seguimiento en EPOC: triple terapia, eosinófilos y retiro del corticoide inhalado',
  'Tipos de dispositivos de inhalación y criterios de selección',
]);

export const CURSO = p1.CURSO;
export const MIGRACION = '195_restaurar_experiencias_asma_epoc.sql';
export const CLASES = [p1, p2, p3, p4, p5].flatMap((p) => p.CLASES).filter((c) => AFECTADAS.has(c.titulo));
if (CLASES.length !== AFECTADAS.size) throw new Error(`Se esperaban ${AFECTADAS.size} clases y hay ${CLASES.length}`);
