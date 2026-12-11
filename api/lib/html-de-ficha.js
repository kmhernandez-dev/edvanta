/**
 * ============================================================
 *  html-de-ficha.js — La ficha de un curso, ya escrita en el HTML
 *
 *  La página de curso es de la aplicación (React), pero quien no
 *  ejecuta JavaScript —Bing, los rastreadores de IA, la primera pasada
 *  de Google— solo ve lo que trae el HTML. Antes traía el título y una
 *  línea; Search Console dejaba cientos de cursos en «Descubierta /
 *  Rastreada: actualmente sin indexar» porque no había nada que leer.
 *
 *  Aquí se escribe la misma ficha que pinta la aplicación, en HTML
 *  simple: resumen, datos clave, qué aprenderás, objetivo, descripción,
 *  público, requisitos, temario, certificado, preguntas frecuentes y
 *  cursos relacionados. La aplicación lo reemplaza al cargar
 *  (createRoot), así que no hay hidratación que pueda chocar.
 *
 *  Regla: lo mismo que dice la ficha, ni una palabra más. Lo que la
 *  ficha no sabe (null o lista vacía) no se escribe.
 * ============================================================
 */

import { descripcionDeCurso, resumenUtil } from './meta-seo.js';
import { palabraClaveDe } from './seo-cursos-propios.js';
import { busquedasDeCompra, buscanGratis } from './keywords-cursos.js';
import { OFERTA_CERTIFICADO } from './precio-certificado.js';

const esc = (t) => String(t ?? '')
  .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

const ENTIDADES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', '#39': "'" };

/**
 * La descripción del curso viene en HTML del editor. Aquí se pasa a
 * párrafos de texto: ninguna etiqueta del original llega a la página
 * (ni scripts, ni estilos, ni atributos), solo su texto escapado.
 */
export function parrafosDeHtml(html) {
  const texto = String(html ?? '')
    .replace(/<(script|style|iframe|noscript)[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|div|li|h[1-6]|blockquote|tr|section|article)>/gi, '\n')
    .replace(/<li[^>]*>/gi, '• ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&(#?[a-z0-9]+);/gi, (m, e) => {
      const clave = e.toLowerCase();
      if (ENTIDADES[clave] !== undefined) return ENTIDADES[clave];
      const n = /^#\d+$/.test(clave) ? Number(clave.slice(1)) : /^#x[0-9a-f]+$/.test(clave) ? Number.parseInt(clave.slice(2), 16) : NaN;
      return Number.isFinite(n) && n > 31 ? String.fromCodePoint(n) : ' ';
    });
  return texto
    .split('\n')
    .map((l) => l.replace(/[ \t ]+/g, ' ').trim())
    .filter(Boolean);
}

/** «12,5 horas» a partir de las horas del certificado; null si no hay. */
function textoDeHoras(horas) {
  const h = Number(horas);
  if (!Number.isFinite(h) || h <= 0) return null;
  return `${String(h).replace('.', ',')} ${h === 1 ? 'hora' : 'horas'}`;
}

function duracionEnMinutos(minutos) {
  const m = Number(minutos) || 0;
  if (!m) return null;
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  const resto = m % 60;
  return resto ? `${h} h ${resto} min` : `${h} h`;
}

const pesos = (valor) => `$${Number(valor).toLocaleString('es-CO', { maximumFractionDigits: 0 })} COP`;

/**
 * El precio del curso completo con la condición real de la oferta:
 * Colombia, otros países, plazo de 7 días y precio de lista. Sin esta
 * condición, «$60.000» se lee como precio permanente y la ficha no
 * coincide con el checkout.
 */
export function textoDePrecioDelCurso(ficha) {
  const co = Number(ficha?.certificado?.precio) || 0;
  if (co <= 0) return 'Acceso gratis al contenido.';
  const otros = Number(OFERTA_CERTIFICADO.resto) > 0 && Number(OFERTA_CERTIFICADO.resto) !== co
    ? `; ${pesos(OFERTA_CERTIFICADO.resto)} desde otros países`
    : '';
  const dias = Number(OFERTA_CERTIFICADO.diasDeLaOferta) || 0;
  const plazo = dias > 0 ? ` si compras al inscribirte o dentro de los ${dias} días siguientes` : '';
  const lista = Number(OFERTA_CERTIFICADO.precioDeLista) > co
    ? `; después, ${pesos(OFERTA_CERTIFICADO.precioDeLista)}`
    : '';
  return `${pesos(co)} en Colombia${otros}${plazo}${lista}`;
}

/** Las mismas preguntas frecuentes de la ficha (FichaDeCurso.jsx). */
export function preguntasDeCurso(ficha, emisor) {
  const propio = ficha.dondeSeEstudia === 'edvanta';
  const certificado = {
    available: `Sí. Al completar todas las clases obligatorias, emites desde tu aula el certificado de aprobación de ${emisor}: con tu nombre, el curso, sus horas y un código para verificarlo en edvanta.co/certificados.`,
    pending_confirmation: `No lo tenemos confirmado. Las condiciones las define ${ficha.proveedor.nombre}; consúltalas en su sitio antes de inscribirte.`,
    not_offered: 'Este curso no incluye certificado.',
  }[ficha.certificado?.estado];
  return [
    {
      q: '¿Dónde se estudia este curso?',
      a: propio
        ? 'Dentro de Edvanta, en tu aula virtual. Te inscribes con tu cuenta y avanzas a tu ritmo.'
        : `En ${ficha.proveedor.nombre}. Edvanta lo seleccionó para su catálogo y te lleva hasta allí; la inscripción y las clases ocurren en su plataforma.`,
    },
    ...(propio ? preguntasDeBusqueda(ficha) : []),
    ...(certificado ? [{ q: '¿Da certificado?', a: certificado }] : []),
    ...(ficha.url === '/curso-de-buenas-practicas-de-manufactura-bpm' ? [{
      q: '¿Este curso certifica las BPM de mi planta?',
      a: 'No. El curso entrega un certificado de aprobación de Edvanta. La certificación de BPM de un establecimiento o de una línea de producción la otorga el INVIMA después de su visita; este curso te prepara para entender y sostener ese cumplimiento, pero no sustituye esa certificación.',
    }] : []),
    ...(propio && Number(ficha.certificado?.precio) > 0 ? [{
      q: '¿Cuánto cuesta? ¿Puedo probarlo antes?',
      a: `El curso completo, con el certificado incluido, cuesta ${textoDePrecioDelCurso(ficha)} (pago único con Mercado Pago: tarjetas, PSE, Nequi y más). Al inscribirte puedes probar la primera unidad completa; el pago del curso completo se hace desde tu aula.`,
    }] : []),
    { q: '¿Qué necesito para empezar?', a: ficha.requisitos || 'No hay requisitos declarados para este curso.' },
    ...(ficha.guia?.preguntas || []).map(([q, a]) => ({ q, a })),
    ...(propio ? [{
      q: '¿Qué recursos incluye?',
      a: 'Videos seleccionados, documentos oficiales de las entidades que los publican y textos de apoyo escritos para el curso. Cada recurso indica su fuente.',
    }] : []),
  ];
}

/**
 * Preguntas con la búsqueda principal del curso (seo-cursos-propios.js):
 * «¿El curso de X es online?», «¿Cuánto dura…?», «¿Qué aprendo…?» y la
 * validez del certificado. Solo con datos de la ficha; sin precios.
 */
function preguntasDeBusqueda(ficha) {
  const clave = palabraClaveDe(ficha);
  const el = clave ? `el ${clave.charAt(0).toLowerCase()}${clave.slice(1)}` : 'este curso';
  const horas = textoDeHoras(ficha.certificado?.horas);
  const tamano = ficha.unidades && ficha.clases
    ? `${ficha.unidades} unidades y ${ficha.clases} clases`
    : ficha.clases ? `${ficha.clases} clases` : null;
  const p = [{
    q: `¿${el.charAt(0).toUpperCase()}${el.slice(1)} es online?`,
    a: 'Sí. Es un curso virtual: estudias en el aula de Edvanta a tu ritmo, sin horarios fijos, y retomas donde lo dejaste.',
  }];
  if (horas || tamano) {
    p.push({
      q: `¿Cuánto dura ${el}?`,
      a: `${tamano ? `Tiene ${tamano}` : 'Tiene'}${horas ? `${tamano ? ', con' : ''} una duración de ${horas}` : ''}. Como avanzas a tu ritmo, tú decides cuántas clases haces por semana.`,
    });
  }
  // «Curso de X gratis» es de las búsquedas de compra más frecuentes: se
  // responde con lo que es cierto hoy (primera unidad gratis si el curso cobra).
  if (buscanGratis(ficha.url)) {
    const cobra = Number(ficha.certificado?.precio) > 0;
    p.push({
      q: `¿Hay ${el.replace(/^el /, 'un ')} gratis?`,
      a: cobra
        ? 'Puedes empezar gratis: al inscribirte estudias la primera unidad completa sin pagar. El curso completo, con certificado, acompañamiento por WhatsApp y revisión de actividades, es de pago.'
        : 'Sí. El curso es gratis y el certificado no tiene costo.',
    });
  }
  if (ficha.queAprenderas?.length) {
    const xs = ficha.queAprenderas.slice(0, 3).map((t) => String(t).replace(/\.$/, '').trim());
    p.push({ q: `¿Qué aprendo en ${el}?`, a: `Entre otras cosas: ${xs.join('; ')}.` });
  }
  if (ficha.certificado?.estado === 'available') {
    p.push({
      q: '¿El certificado tiene validez?',
      a: 'Es un certificado de aprobación de Edvanta S.A.S., verificable con su código en edvanta.co/certificados. Los cursos de Edvanta son educación informal (Decreto 1075 de 2015): certifican lo que estudiaste, pero no otorgan títulos profesionales.',
    });
  }
  return p;
}

/** Las preguntas visibles de la ficha como FAQPage. */
export function faqDeCurso(ficha, emisor, canonical) {
  const preguntas = preguntasDeCurso(ficha, emisor);
  if (!preguntas.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${canonical}#preguntas`,
    mainEntity: preguntas.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })),
  };
}

/** Lo que incluye el curso, en el mismo orden que la ficha. */
function datosClave(ficha) {
  const propio = ficha.dondeSeEstudia === 'edvanta';
  const horas = textoDeHoras(ficha.certificado?.horas) || duracionEnMinutos(ficha.duracionMinutos) || ficha.duracionTexto;
  const precio = Number(ficha.certificado?.precio) || 0;
  return [
    propio ? 'Lo imparte: Edvanta' : `Se estudia en ${ficha.proveedor.nombre}. Edvanta lo seleccionó; no lo imparte.`,
    !propio && ficha.institucion ? `Institución: ${ficha.institucion}` : null,
    ficha.unidades && ficha.clases
      ? `${ficha.unidades} unidades · ${ficha.clases} clases`
      : ficha.clases ? `${ficha.clases} clases` : ficha.unidades ? `${ficha.unidades} unidades` : null,
    horas ? `Duración: ${horas}` : null,
    ficha.nivel ? `Nivel ${ficha.nivel.toLowerCase()}` : null,
    ficha.idioma ? `Idioma: ${ficha.idioma}` : null,
    ficha.modalidad ? `Modalidad virtual: ${ficha.modalidad.toLowerCase()}` : 'Modalidad virtual',
    ficha.categoria ? `Área: ${ficha.categoria}` : null,
    propio ? 'Evaluaciones por unidad, actividades de aplicación y foros de discusión.' : null,
    propio && precio > 0 ? 'Revisión docente de las actividades del curso completo.' : null,
    propio
      ? (precio > 0 ? `Primera unidad abierta. Curso completo con certificado: ${textoDePrecioDelCurso(ficha)}.` : 'Acceso gratis al contenido.')
      : null,
  ].filter(Boolean);
}

const lista = (items) => `<ul>${items.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`;
const seccion = (titulo, html) => (html ? `<section><h2>${esc(titulo)}</h2>${html}</section>` : '');

/** La escuela que agrupa el área del curso, para enlazar el hub. */
const ESCUELA_POR_AREA = {
  Calidad: ['Escuela de Calidad y Producción Farmacéutica', '/escuelas/calidad-y-produccion-farmaceutica'],
  'Asuntos Regulatorios': ['Escuela de Asuntos Regulatorios', '/escuelas/asuntos-regulatorios'],
  Farmacología: ['Escuela de Salud y Farmacia Clínica', '/escuelas/salud-y-farmacia-clinica'],
  'Habilidades Blandas': ['Escuela de Habilidades Blandas', '/escuelas/habilidades-blandas'],
};

/**
 * El <main> de la página de curso.
 *  ficha        la de fichaDeCursoPropio / fichaDeCursoCurado
 *  nombre       el título visible («Curso de …»)
 *  relacionados [{ slug, titulo }] de la misma área
 *  emisor       quién expide el certificado (EMISOR.nombre)
 *  articulos    [{ slug, titulo }] de estudio del curso (articulos-de-cursos.js)
 */
export function cuerpoDeCurso(ficha, { nombre, relacionados = [], emisor = 'Edvanta', articulos = [] } = {}) {
  const propio = ficha.dondeSeEstudia === 'edvanta';
  const temario = (ficha.temario || []).filter((u) => u && u.title);
  const descripcion = propio ? parrafosDeHtml(ficha.descripcionHtml) : [];
  const certificado = ficha.certificado || {};
  const partes = [
    `<nav aria-label="Ruta de navegación"><a href="/">Inicio</a> › <a href="/cursos">Cursos</a> › <span>${esc(nombre)}</span></nav>`,
    `<h1>${esc(nombre)}</h1>`,
    ficha.resumen ? `<p>${esc(ficha.resumen)}</p>` : '',
    seccion('Este curso incluye', lista(datosClave(ficha))),
    propio && Number(certificado.precio) > 0
      ? seccion('Precio y acceso', lista([
        'Primera unidad abierta: al inscribirte estudias la primera unidad completa sin pagar.',
        `Curso completo con certificado: ${textoDePrecioDelCurso(ficha)}, pago único con Mercado Pago. Incluye todas las clases, las evaluaciones, los foros, la revisión docente de actividades y el certificado de aprobación de ${emisor}, con código y QR verificables en edvanta.co/certificados.`,
      ]))
      : '',
    ficha.queAprenderas?.length ? seccion('Qué aprenderás', lista(ficha.queAprenderas)) : '',
    ficha.guia ? seccion('Para qué te sirve en el trabajo farmacéutico', `<p>${esc(ficha.guia.porQue)}</p>`) : '',
    ficha.guia ? seccion('Cómo lo aplicas', lista(ficha.guia.aplicaciones)) : '',
    ficha.guia ? seccion('Para quién es', lista(ficha.guia.paraQuien)) : '',
    ficha.guia ? seccion('Compleméntalo en Edvanta', `<ul>${ficha.guia.complementa.map(([t, u]) => `<li><a href="${esc(u)}">${esc(t)}</a></li>`).join('')}</ul>`) : '',
    ficha.objetivo ? seccion('Objetivo del curso', `<p>${esc(ficha.objetivo)}</p>`) : '',
    descripcion.length ? seccion('Descripción', descripcion.map((p) => `<p>${esc(p)}</p>`).join('')) : '',
    ficha.publico ? seccion('¿A quién está dirigido?', `<p>${esc(ficha.publico)}</p>`) : '',
    ficha.requisitos ? seccion('Qué necesitas antes', `<p>${esc(ficha.requisitos)}</p>`) : '',
    propio ? seccion('Quién lo prepara', `<p>${esc(ficha.autoria || 'Equipo académico de Edvanta')}</p>`) : '',
    propio && ESCUELA_POR_AREA[ficha.area]
      ? seccion('Escuela', `<p><a href="${esc(ESCUELA_POR_AREA[ficha.area][1])}">${esc(ESCUELA_POR_AREA[ficha.area][0])}</a></p>`)
      : '',
    // Las clases abiertas (con ruta) se enlazan: la ficha lleva a cada una.
    temario.length
      ? seccion('Temario', `<ol>${temario.map((u) => `<li><h3>${esc(u.title)}</h3>${
        (u.lessons || []).length
          ? `<ul>${u.lessons.filter((l) => l.title).map((l) => `<li>${l.ruta ? `<a href="${esc(l.ruta)}">${esc(l.title)}</a>` : esc(l.title)}</li>`).join('')}</ul>`
          : ''}</li>`).join('')}</ol>`)
      : '',
    certificado.nota
      ? seccion(certificado.estado === 'available' ? 'Certificado de aprobación' : `Certificado de ${ficha.proveedor.nombre}`,
        `<p>${esc(certificado.nota)}</p>${certificado.condiciones ? `<p>${esc(certificado.condiciones)}</p>` : ''}`)
      : '',
    seccion('Preguntas frecuentes', preguntasDeCurso(ficha, emisor).map((p) => `<h3>${esc(p.q)}</h3><p>${esc(p.a)}</p>`).join('')),
    articulos.length
      ? seccion('Artículos para estudiar este curso', `<ul>${articulos.map((a) => `<li><a href="/articulos/${esc(a.slug)}">${esc(a.titulo)}</a></li>`).join('')}</ul>`)
      : '',
    relacionados.length
      ? seccion('Cursos relacionados', `<ul>${relacionados.map((r) => `<li><a href="/${esc(r.slug)}">${esc(r.titulo)}</a></li>`).join('')}</ul>`)
      : '',
    propio && ficha.url?.startsWith('/curso-')
      ? `<p><a href="${esc(ficha.url)}/inscripcion">Inscribirme o probar la primera unidad</a></p>`
      : '',
    '<p><a href="/cursos">Ver todos los cursos</a></p>',
  ];
  return `<main class="mx-auto max-w-3xl px-4 py-10"><div class="ed-prose">${partes.filter(Boolean).join('')}</div></main>`;
}

/**
 * El modelo de acceso de un curado, según el catálogo (price_type), en
 * las categorías de oferta que reconoce Google para los cursos. Edutin y
 * la auditoría de Coursera se estudian sin costo con certificado de pago.
 */
const CATEGORIA_DE_OFERTA = {
  free: 'Free',
  free_audit: 'Partially Free',
  subscription: 'Subscription',
  paid: 'Paid',
};

/**
 * La descripción del curso para los datos estructurados, nunca vacía:
 * el resumen propio si dice algo, la guía editorial de Edvanta o, si no
 * hay nada más, la misma descripción de la página.
 */
function descripcionParaDatos(ficha, nombre) {
  const resumen = resumenUtil(ficha.resumen);
  if (resumen && !/(?:…|\.\.\.)\s*$/.test(resumen)) return resumen;
  if (ficha.dondeSeEstudia === 'edvanta') {
    const primerParrafo = parrafosDeHtml(ficha.descripcionHtml)[0];
    if (primerParrafo && !/(?:…|\.\.\.)\s*$/.test(primerParrafo)) return primerParrafo;
  }
  return ficha.guia?.porQue || descripcionDeCurso(ficha, nombre);
}

/**
 * Datos del curso para Google (schema.org/Course). Solo lo que consta:
 * en los propios, la primera unidad gratis, el curso completo de pago y la
 * instancia en línea; en los curados, el modelo de acceso del catálogo y la
 * modalidad.
 */
export function datosDeCurso(ficha, { nombre, canonical, imagen, horas }) {
  const propio = ficha.dondeSeEstudia === 'edvanta';
  const datos = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: nombre,
    description: descripcionParaDatos(ficha, nombre),
    url: canonical,
    inLanguage: ficha.idioma === 'Inglés' ? 'en' : ficha.idioma === 'Portugués' ? 'pt' : 'es',
    ...(imagen ? { image: imagen } : {}),
    provider: { '@type': 'Organization', name: ficha.proveedor.nombre, ...(propio ? { sameAs: 'https://edvanta.co' } : {}) },
    ...(propio ? {
      author: ficha.autoria
        ? { '@type': 'Person', name: ficha.autoria }
        : { '@type': 'Organization', name: 'Edvanta' },
    } : {}),
    ...(ficha.publicadoEl ? { datePublished: ficha.publicadoEl } : {}),
    ...(ficha.actualizadoEl ? { dateModified: ficha.actualizadoEl } : {}),
    ...(ficha.nivel ? { educationalLevel: ficha.nivel } : {}),
    ...(ficha.queAprenderas?.length ? { teaches: ficha.queAprenderas.slice(0, 12) } : {}),
    ...(propio && (palabraClaveDe(ficha) || busquedasDeCompra(ficha.url).length)
      ? { keywords: [...new Set([palabraClaveDe(ficha), ...busquedasDeCompra(ficha.url)].filter(Boolean).map((k) => k.toLowerCase()))].slice(0, 12).join(', ') }
      : {}),
    // Estrellas en Google: solo con valoraciones reales y publicadas de
    // Edvanta, que la ficha muestra en «Valoraciones de estudiantes».
    ...(ficha.valoraciones?.total > 0 && ficha.valoraciones.promedio >= 1 ? {
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: ficha.valoraciones.promedio,
        ratingCount: ficha.valoraciones.total,
        bestRating: 5,
        worstRating: 1,
      },
    } : {}),
  };
  if (propio) {
    const h = Number(horas);
    // La primera unidad es gratis; el curso completo se paga. «Partially
    // Free» describe esa mezcla y «isAccessibleForFree: false» evita
    // prometer el curso entero como gratuito.
    const precioCertificado = Number(ficha.certificado?.precio) || 0;
    datos.isAccessibleForFree = false;
    // El precio declarado es el que cobra Mercado Pago en Colombia, el
    // mismo que muestra la ficha (lib/precio-certificado.js).
    datos.offers = precioCertificado > 0
      ? {
        '@type': 'Offer',
        category: 'Partially Free',
        name: 'Curso completo con certificado',
        description: 'Primera unidad gratis; el curso completo, con certificado, se paga una vez.',
        price: precioCertificado,
        priceCurrency: 'COP',
        availability: 'https://schema.org/InStock',
        url: canonical,
      }
      : { '@type': 'Offer', category: 'Free', price: 0, priceCurrency: 'COP', url: canonical };
    datos.hasCourseInstance = {
      '@type': 'CourseInstance',
      courseMode: 'Online',
      ...(Number.isFinite(h) && h > 0 ? { courseWorkload: `PT${Math.round(h * 60)}M` } : {}),
    };
    if (ficha.temario?.length) {
      datos.syllabusSections = ficha.temario.filter((u) => u?.title).map((u) => ({ '@type': 'Syllabus', name: u.title }));
    }
  } else {
    const categoria = CATEGORIA_DE_OFERTA[ficha.precio?.tipo];
    if (categoria) datos.offers = { '@type': 'Offer', category: categoria, url: canonical };
    // Edutin, Coursera y Udemy son plataformas en línea.
    datos.hasCourseInstance = { '@type': 'CourseInstance', courseMode: 'Online' };
  }
  return datos;
}
