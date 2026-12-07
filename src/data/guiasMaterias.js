/**
 * Guías de materias escritas a mano (plan de recuperación tras el core
 * update de noviembre, seo/plan-recuperacion-core-update.md).
 *
 * Cada guía reemplaza las 10 piezas de plantilla de su materia
 * (materias-qf/, del 26-nov): esas direcciones redirigen con 301 a la
 * guía (direcciones.js + nginx.conf) y salen del listado de artículos.
 * Revisadas por Karla antes de publicarse.
 */
import { LINKEDIN_URL } from '../config/links.js';

const KARLA = {
  autor: 'Karla Hernández · Química Farmacéutica',
  revisor: 'Karla Hernández, Química Farmacéutica',
  revisorUrl: LINKEDIN_URL,
};

const PIEZAS = ['que-es', 'como-estudiar', 'temario', 'glosario', 'errores', 'examen', 'plan-30-dias', 'preguntas-frecuentes', 'recursos', 'salidas'];

export const GUIAS_MATERIAS = [
  {
    slug: 'farmacologia-general-guia-de-estudio',
    marca: 'edvanta',
    category: 'Materias de Química Farmacéutica',
    title: 'Farmacología general: guía de estudio con ejercicios y preguntas de parcial',
    seoTitle: 'Farmacología general: guía de estudio y ejercicios',
    description: 'Farmacocinética, farmacodinamia, interacciones y reacciones adversas explicadas, con ejemplos resueltos, preguntas tipo parcial y un plan de cuatro semanas.',
    seoDescription: 'Guía de farmacología general: vida media, volumen de distribución, aclaramiento, receptores y potencia, con ejercicios resueltos y preguntas de parcial.',
    readingTime: '12 min',
    date: '2026-11-30',
    updated: '2026-11-30',
    ...KARLA,
    reviewedAt: '2026-11-30',
    publico: 'estudiantes',
    image: '/img/escuelas/salud.webp',
    imageAlt: 'Guía de estudio de farmacología general para estudiantes de Química Farmacéutica',
    mdPath: '/articulos/articulos_edvanta/guias-materias/farmacologia-general-guia-de-estudio.md',
    contenidoPropio: true,
    tipo: 'guia-de-materia',
    materia: { slug: 'farmacologia-general', nombre: 'Farmacología General', area: 'Ciencias farmacéuticas' },
  },
].map((g) => ({ ...g, reemplaza: PIEZAS.map((p) => `materia-${g.materia.slug}-${p}`) }));

/** slug viejo de plantilla → slug de la guía que lo reemplaza. */
export const SLUGS_REEMPLAZADOS = new Map(GUIAS_MATERIAS.flatMap((g) => g.reemplaza.map((s) => [s, g.slug])));
