/**
 * ============================================================
 *  revision-de-clases.js — Quién verificó las clases de los cursos
 *
 *  17-nov-2026: Karla Hernández, química farmacéutica, pidió por escrito
 *  indicar en todas las clases que están verificadas por ella:
 *  «vas a decir que son verificadas por Karla Hernández química
 *  farmacéutica».
 *
 *  La página pública de cada clase lo muestra junto al título, con enlace
 *  a su perfil de autora, y lo declara en los datos estructurados
 *  (WebPage.reviewedBy y lastReviewed). El aula lo muestra en cada clase.
 *
 *  Sin dependencias del frontend: lo importan la API y la aplicación.
 * ============================================================
 */
export const REVISION_DE_CLASES = {
  nombre: 'Karla Hernández',
  nombreCompleto: 'Karla Melissa Hernández Salcedo',
  profesion: 'Química farmacéutica',
  perfil: '/autores/karla-hernandez',
  // El mismo @id de la Person en /autores/karla-hernandez (scripts/seo-rutas-fijas.mjs).
  personaId: 'https://edvanta.co/autores/karla-hernandez#person',
  linkedin: 'https://www.linkedin.com/in/karla-hernandez-720ab11a9',
  fecha: '2026-11-17',
};

/**
 * Cursos cuyo texto se escribió o se reescribió DESPUÉS de esa revisión
 * (2-dic-2026: lo notó la revisión de contenido). Karla no los ha leído, así
 * que sus clases no dicen «Verificada por Karla» ni llevan reviewedBy. Cuando
 * Karla revise un curso, se borra su línea de aquí y se anota su fecha real
 * en REVISION_POR_CURSO.
 */
export const REESCRITOS_SIN_REVISAR = new Map([
  ['curso-de-auditoria-de-calidad-farmaceutica', '2026-11-19'],
  ['curso-de-gestion-de-calidad-farmaceutica', '2026-11-19'],
  ['curso-de-manipulacion-de-alimentos', '2026-12-01'],
  ['curso-de-gestion-documental-de-tramites-ante-el-invima', '2026-12-02'],
  ['curso-de-asuntos-regulatorios-farmaceuticos-en-colombia', '2026-12-02'],
  ['curso-de-gestion-de-desviaciones-y-capa', '2026-12-02'],
  ['curso-de-buenas-practicas-de-laboratorio-bpl', '2026-12-03'],
]);

/** Revisiones de Karla posteriores: slug del curso → fecha (AAAA-MM-DD). */
export const REVISION_POR_CURSO = {};

/** Quién y cuándo revisó este curso, o null si su texto todavía no se revisó. */
export function revisionDeCurso(slug) {
  if (REVISION_POR_CURSO[slug]) return { ...REVISION_DE_CLASES, fecha: REVISION_POR_CURSO[slug] };
  return REESCRITOS_SIN_REVISAR.has(slug) ? null : REVISION_DE_CLASES;
}

/** Cuándo cambió por última vez el texto del curso (dateModified). */
export function fechaDelTexto(slug) {
  return REESCRITOS_SIN_REVISAR.get(slug) || REVISION_POR_CURSO[slug] || REVISION_DE_CLASES.fecha;
}

/** «17 de noviembre de 2026» */
export function fechaLarga(iso) {
  const meses = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const [a, m, d] = String(iso).split('-').map(Number);
  return `${d} de ${meses[m - 1]} de ${a}`;
}

/** La Person de la revisora para los datos estructurados. */
export function personaRevisora(sitio = 'https://edvanta.co') {
  const r = REVISION_DE_CLASES;
  return {
    '@type': 'Person',
    '@id': r.personaId,
    name: r.nombreCompleto,
    jobTitle: r.profesion,
    url: `${sitio}${r.perfil}`,
    sameAs: [r.linkedin],
  };
}
