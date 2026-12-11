/**
 * La API pública de lectura del catálogo (11-dic-2026).
 *
 * Son las rutas que las páginas públicas piden al cargar (ficha de curso,
 * clase abierta, catálogo, carreras, buscador). Es la misma lista cerrada
 * que nginx guarda en microcaché (nginx.conf, «API pública del catálogo»).
 *
 * Google renderiza las páginas con JavaScript y necesita poder pedirlas:
 * con «Disallow: /api/» el renderizador recibía la ficha bloqueada y la
 * página quedaba en «No encontramos este curso» (prueba en tiempo real de
 * Search Console, 11-dic-2026). Por eso public/robots.txt las permite, una
 * por una, y aquí sus respuestas JSON llevan X-Robots-Tag: noindex para que
 * nunca aparezcan como resultado. Las portadas son imágenes de la ficha
 * (og:image y Course.image): esas sí se pueden indexar.
 */
export const RUTAS_DE_LECTURA = [
  'courses', 'cursos-edvanta', 'ficha', 'careers', 'learning-paths', 'skills', 'opportunities',
  'companies', 'projects', 'groups', 'certifications', 'resources', 'search', 'clase-publica',
];

/**
 * Dos lecturas públicas del aula que la clase abierta y la ficha piden al
 * cargar: las valoraciones del curso y el precio del certificado. Sin sesión
 * no devuelven nada de la persona. La prueba en tiempo real de Search
 * Console las mostraba bloqueadas (11-dic-2026). El resto de /api/aula/
 * (cuenta, cursos de la persona, administración) sigue bloqueado.
 */
export const LECTURAS_DEL_AULA = ['opiniones/curso/', 'precio-certificado/'];

const PATRON = new RegExp(`^/api/(${RUTAS_DE_LECTURA.join('|')})(/|$)|^/api/aula/(${LECTURAS_DEL_AULA.join('|')})`);

export function esApiDeLectura(ruta = '') {
  return PATRON.test(ruta);
}

/** Middleware: JSON de lectura pública, legible por Google pero no indexable. */
export function noIndexarApiDeLectura(req, res, next) {
  if (esApiDeLectura(req.path) && !/\/portada$/.test(req.path)) res.set('X-Robots-Tag', 'noindex');
  next();
}
