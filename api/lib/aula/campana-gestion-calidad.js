/**
 * ============================================================
 *  campana-gestion-calidad.js — Campaña de diciembre de 2026:
 *  Curso de Gestión de Calidad Farmacéutica
 *
 *  QUIÉN LA RECIBE. La política de datos del sitio dice que el
 *  contenido comercial va solo a quien lo autorizó (Ley 1581 de 2012).
 *  Por eso entra únicamente quien marcó «Quiero recibir novedades» en un
 *  formulario (solicitudes.acepta_novedades). Nunca la reciben:
 *   · pacientes (sus formularios eran para su salud, no para cursos);
 *   · quien se dio de baja después de autorizar (correos_bajas);
 *   · quien ya pagó o ya tiene el certificado de este curso;
 *   · quien lo estudia por su empresa (lo cubre la institución);
 *   · el equipo de Edvanta (administradores del aula).
 *
 *  CLASIFICACIÓN. Cada persona cae en UN segmento según lo que contó
 *  (rol, áreas, cargo) y lo que hizo en el aula (inscrita en el curso,
 *  compró antes). El segmento decide el asunto, el primer párrafo, que
 *  habla de su necesidad, y UN curso adicional recomendado: una sola
 *  recomendación, no un catálogo. Las reglas se leen en
 *  `clasificarPersona` y se prueban sin base de datos.
 *
 *  PRECIO. Sale de lib/precio-certificado.js, el mismo de la ficha, el
 *  aula y Mercado Pago. Sin cupones ni urgencias inventadas: el único
 *  plazo es el real, los 7 días desde la inscripción.
 *
 *  COMPRA EN UN CLIC. /<curso>/inscripcion?camino=certificado crea la
 *  cuenta si hace falta, pide la aceptación de los términos y abre
 *  Mercado Pago (tarjeta, PSE, Nequi o Efecty). Cuando el pago se
 *  aprueba, el curso completo se abre solo.
 *
 *  ENVÍO. Variable CAMPANA_GESTION_CALIDAD en el servidor:
 *   · simular  cuenta destinatarios por segmento y lo deja en el log,
 *              solo números: ni correos ni nombres. No envía nada.
 *   · enviar   envía por tandas: POR_HORA cada hora y POR_DIA por día
 *              de Bogotá, hasta el TOPE. Primero los más cercanos a
 *              comprar.
 *   · sin valor o cualquier otro: no hace nada.
 *  Cada envío se reserva en embudo_correos: nunca dos veces a la misma
 *  persona. Si Resend rechaza uno, se libera la reserva y la tanda se
 *  detiene, porque suele ser el límite de envío y seguir solo quemaría
 *  la lista.
 * ============================================================
 */
import { publicoDe } from './clasificacion.js';
import { OFERTA_CERTIFICADO, precioDelCertificado } from '../precio-certificado.js';
import {
  boton, cartaCorreo, cita, conUtm, destacado, divisor, enlace, esc, etiqueta, lista, nota, parrafo, recuadro, saludo, subtitulo,
} from './correo-diseno.js';
import { enlaceDeBaja } from './bajas.js';

export const CAMPANA = Object.freeze({
  id: 'gestion-calidad-2026-12',
  plantilla: 'campana-gestion-calidad',
  tituloCurso: 'Curso de Gestión de Calidad Farmacéutica',
  slugCurso: 'curso-de-gestion-de-calidad-farmaceutica',
  tope: 500,
  porHora: 50,
  porDia: 80,
});

const WA_NUMERO = '573006332244';
const wa = (mensaje) => `https://wa.me/${WA_NUMERO}?text=${encodeURIComponent(mensaje)}`;
const pesos = (n) => `COP ${Number(n).toLocaleString('es-CO')}`;
const fechaLarga = (iso) => new Date(iso).toLocaleDateString('es-CO', { day: 'numeric', month: 'long', timeZone: 'America/Bogota' });
const CORREO_VALIDO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** El curso adicional de cada segmento: fichas propias publicadas de Edvanta. */
export const CURSOS_EXTRA = {
  auditoria: {
    titulo: 'Curso de Auditoría de Calidad Farmacéutica',
    slug: 'curso-de-auditoria-de-calidad-farmaceutica',
    razon: 'El paso siguiente a montar el sistema: planear y ejecutar auditorías internas, redactar hallazgos y preparar las visitas del INVIMA.',
  },
  validacionMetodos: {
    titulo: 'Curso de Validación de Métodos Analíticos',
    slug: 'curso-de-validacion-de-metodos-analiticos',
    razon: 'Parámetros de desempeño, diseño experimental y estadística aplicada para demostrar que tu método sirve para lo que dice.',
  },
  capa: {
    titulo: 'Curso de Gestión de Desviaciones y CAPA',
    slug: 'curso-de-gestion-de-desviaciones-y-capa',
    razon: 'Detección, investigación de causa raíz y acciones correctivas y preventivas que de verdad cierran los hallazgos.',
  },
  regulatorio: {
    titulo: 'Curso de Asuntos Regulatorios Farmacéuticos en Colombia',
    slug: 'curso-de-asuntos-regulatorios-farmaceuticos-en-colombia',
    razon: 'El mapa de la regulación sanitaria colombiana, para quien tramita registros o quiere trabajar en asuntos regulatorios.',
  },
  documentacion: {
    titulo: 'Curso de Buenas Prácticas de Documentación Farmacéutica',
    slug: 'curso-de-buenas-practicas-de-documentacion-farmaceutica',
    razon: 'Procedimientos bien escritos y registros bien diligenciados: la evidencia que se revisa en cada visita.',
  },
  farmacoterapiaDiabetes: {
    titulo: 'Curso de Farmacoterapia de la Diabetes',
    slug: 'curso-de-farmacoterapia-de-la-diabetes',
    razon: 'Para tu práctica clínica: un curso de la misma aula, con casos y certificado verificable.',
  },
  bpm: {
    titulo: 'Curso de Buenas Prácticas de Manufactura — BPM',
    slug: 'curso-de-buenas-practicas-de-manufactura-bpm',
    razon: 'La base de cualquier planta farmacéutica: personal, instalaciones, producción y certificación del INVIMA.',
  },
  riesgos: {
    titulo: 'Curso de Gestión de Riesgos en la Calidad Farmacéutica',
    slug: 'curso-de-gestion-de-riesgos-en-la-calidad-farmaceutica',
    razon: 'ICH Q9(R1) y sus herramientas, aplicadas al ciclo de vida del producto.',
  },
  aseguramiento: {
    titulo: 'Curso de Aseguramiento de la Calidad Farmacéutica',
    slug: 'curso-de-aseguramiento-de-la-calidad-farmaceutica',
    razon: 'Liberación de lotes, control de cambios, quejas y validación: el trabajo diario de un área de aseguramiento.',
  },
};

const CURSO = (texto = 'Curso de Gestión de Calidad Farmacéutica') => destacado(texto);

/**
 * Los segmentos, del más cercano a comprar al más lejano. `prioridad`
 * ordena los envíos: si la campaña se detiene antes del tope, ya
 * recibieron el correo quienes más probabilidad tienen de comprar.
 */
export const SEGMENTOS = {
  inscrito: {
    nombre: 'Ya inscrito en el curso', prioridad: 100, extra: 'auditoria',
    asunto: (n) => `${n}tu Curso de Gestión de Calidad te espera`,
  },
  comprador: {
    nombre: 'Ya compró otro curso', prioridad: 90, extra: 'riesgos',
    asunto: (n) => `${n}suma otro certificado: Gestión de Calidad Farmacéutica`,
    pre: 'Ya conoces cómo funciona el aula. Este curso está actualizado a ISO 9001:2026.',
    gancho: [
      'Ya conoces cómo funcionan los cursos y los certificados de Edvanta. Te proponemos el siguiente para tu perfil profesional.',
      `El ${CURSO()}, actualizado a ISO 9001:2026, te enseña a diseñar, medir y mejorar un sistema de calidad en una organización farmacéutica colombiana.`,
    ],
  },
  institucion: {
    nombre: 'Institución', prioridad: 80, extra: null,
    asunto: (n) => `${n}ISO 9001:2026 para todo tu equipo`,
    pre: 'Formación en gestión de calidad farmacéutica para tu equipo, con certificado para cada colaborador.',
    encabezado: ['Formación para instituciones', 'Gestión de Calidad Farmacéutica para tu equipo'],
    gancho: [
      'Con la publicación de ISO 9001:2026, los equipos de calidad tienen que ponerse al día con la nueva edición.',
      `Podemos formar a tu equipo con el ${CURSO()}: ICH Q10, ISO 9001:2026 y normativa colombiana, en el aula virtual y con certificado verificable para cada colaborador.`,
    ],
  },
  calidad: {
    nombre: 'Calidad y BPM', prioridad: 70, extra: 'auditoria',
    asunto: (n) => `${n}ISO 9001:2026 ya se publicó: pon tu sistema al día`,
    pre: 'Gestión de calidad farmacéutica en 35 clases, actualizada a ISO 9001:2026, con certificado verificable.',
    gancho: [
      'En septiembre se publicó ISO 9001:2026 y la edición de 2015 quedó retirada. Si trabajas en aseguramiento o sostienes un sistema de gestión, conviene entender qué cambia antes de que tu organización haga la transición.',
      `Por eso actualizamos el ${CURSO()}: integra ICH Q10, ISO 9001:2026 y la normativa colombiana del INVIMA y MinSalud, con enfoque por procesos, indicadores y revisión por la dirección.`,
    ],
  },
  control: {
    nombre: 'Control de calidad y laboratorio', prioridad: 70, extra: 'validacionMetodos',
    asunto: (n) => `${n}un resultado vale lo que vale el sistema que lo respalda`,
    pre: 'El control de calidad dentro de un sistema de gestión: curso actualizado a ISO 9001:2026, con certificado.',
    gancho: [
      'En el laboratorio sabes que un resultado confiable depende de mucho más que el método: personas, equipos, documentos y decisiones trazables. Todo eso es un sistema de gestión de calidad.',
      `El ${CURSO()} te muestra cómo se diseña, se mide y se mejora ese sistema en una organización farmacéutica colombiana, con ICH Q10 e ISO 9001:2026.`,
    ],
  },
  produccion: {
    nombre: 'Producción e industria', prioridad: 70, extra: 'capa',
    asunto: (n) => `${n}que cada desviación tenga respuesta en el sistema`,
    pre: 'Gestión de calidad para producción: ICH Q10 e ISO 9001:2026, con certificado verificable.',
    gancho: [
      'En producción, cada desviación es una pregunta que el sistema de calidad tiene que poder responder: qué pasó, por qué pasó y cómo evitar que se repita.',
      `El ${CURSO()} te enseña a organizar ese sistema con ICH Q10, ISO 9001:2026 y la normativa colombiana, con enfoque por procesos, indicadores y gestión del cambio.`,
    ],
  },
  regulatorio: {
    nombre: 'Asuntos regulatorios', prioridad: 60, extra: 'regulatorio',
    asunto: (n) => `${n}calidad y regulatorio hablan el mismo idioma`,
    pre: 'El sistema de calidad que respalda cada trámite ante el INVIMA, en 35 clases y con certificado.',
    gancho: [
      'Detrás de cada trámite ante el INVIMA hay un sistema de calidad que respalda lo que se declara. Cuando entiendes cómo funciona, te coordinas mejor con calidad y producción.',
      `El ${CURSO()} integra ICH Q10, ISO 9001:2026 y el marco colombiano, incluidos el Decreto 677 de 1995 y la Resolución 1160 de 2016.`,
    ],
  },
  servicio: {
    nombre: 'Regentes y servicio farmacéutico', prioridad: 60, extra: 'documentacion',
    asunto: (n) => `${n}la calidad también se juega en el servicio farmacéutico`,
    pre: 'Procesos, registros e indicadores para el servicio farmacéutico, con certificado verificable.',
    gancho: [
      'En una droguería o en un servicio farmacéutico, la calidad se nota en los procesos claros, los registros completos y los indicadores que puedes mostrar en una visita.',
      `El ${CURSO()} integra la Resolución 1403 de 2007 y te enseña a organizar la gestión de calidad con enfoque por procesos, indicadores y mejora continua. Está pensado también para regentes y directores técnicos.`,
    ],
  },
  estudiante: {
    nombre: 'Estudiantes y carrera', prioridad: 50, extra: 'bpm',
    asunto: (n) => `${n}calidad: una puerta de entrada a la industria farmacéutica`,
    pre: 'Llega a tus prácticas o a tu primera entrevista sabiendo cómo funciona un sistema de calidad.',
    gancho: [
      'Muchas carreras en la industria farmacéutica empiezan en aseguramiento o en control de calidad. Llegar a tus prácticas o a tu primera entrevista entendiendo cómo funciona un sistema de gestión de calidad te diferencia.',
      `El ${CURSO()} te lo enseña con ICH Q10, ISO 9001:2026 y la normativa colombiana, y te deja un certificado verificable para tu hoja de vida y tu perfil de LinkedIn.`,
    ],
  },
  clinico: {
    nombre: 'Farmacia clínica y farmacología', prioridad: 40, extra: 'farmacoterapiaDiabetes',
    asunto: (n) => `${n}la calidad del servicio farmacéutico empieza en un sistema`,
    pre: 'Gestión de calidad para químicos farmacéuticos: ISO 9001:2026 y normativa colombiana, con certificado.',
    gancho: [
      'Aunque tu foco sea la farmacia clínica, la calidad del servicio que prestas depende de un sistema: procesos definidos, indicadores y mejora continua.',
      `El ${CURSO()} te da esa base con ICH Q10, ISO 9001:2026 y la normativa colombiana, incluida la Resolución 1403 de 2007 del servicio farmacéutico.`,
    ],
  },
  general: {
    nombre: 'Otros profesionales', prioridad: 30, extra: 'aseguramiento',
    asunto: (n) => `${n}ISO 9001:2026 ya se publicó: qué cambia en calidad farmacéutica`,
    pre: 'Gestión de calidad farmacéutica en 35 clases, con certificado verificable y pago con Mercado Pago.',
    gancho: [
      'En septiembre se publicó ISO 9001:2026, la nueva edición de la norma de sistemas de gestión de la calidad. En farmacia, esa norma convive con ICH Q10 y con la regulación del INVIMA y MinSalud.',
      `El ${CURSO()} reúne las tres en un mismo recorrido: fundamentos, enfoque por procesos, indicadores, revisión por la dirección y mejora continua.`,
    ],
  },
};

const sinGuiones = (t) => String(t || '').replace(/[-_]+/g, ' ');

/**
 * El segmento de una persona, o el motivo por el que no recibe la campaña.
 *
 * @param p {
 *   roles: string[], areas: string[], textos: string (cargo, profesión y referencias),
 *   institucion: boolean, soloPaciente: boolean, baja: boolean,
 *   aula: { equipo, pagoEste, certificadoEste, institucional, inscritoEl, comproOtro } | null
 * }
 */
export function clasificarPersona(p) {
  const aula = p.aula || {};
  if (p.baja) return { excluir: 'se-dio-de-baja' };
  if (p.soloPaciente) return { excluir: 'paciente' };
  if (aula.equipo) return { excluir: 'equipo-edvanta' };
  if (aula.pagoEste || aula.certificadoEste) return { excluir: 'ya-tiene-el-curso' };
  if (aula.institucional) return { excluir: 'lo-cubre-su-empresa' };
  if (aula.inscritoEl) return { segmento: 'inscrito' };
  if (aula.comproOtro) return { segmento: 'comprador' };
  if (p.institucion) return { segmento: 'institucion' };

  const roles = new Set(p.roles || []);
  const areas = (p.areas || []).join(' | ');
  const textos = sinGuiones(p.textos);
  const todo = `${areas} | ${textos}`;
  if (roles.has('estudiante') || /empleo|linkedin|carrera/i.test(areas)) return { segmento: 'estudiante' };
  if (roles.has('regente') || roles.has('auxiliar')) return { segmento: 'servicio' };
  if (/control de calidad|laboratorio|anal[ií]tic/i.test(todo)) return { segmento: 'control' };
  if (/regulator|invima|registro sanitario|dossier/i.test(todo)) return { segmento: 'regulatorio' };
  if (/producci[oó]n|manufactur|planta/i.test(textos)) return { segmento: 'produccion' };
  if (/calidad|bpm|aseguramiento|auditor|validaci|iso\b|capa\b/i.test(todo)) return { segmento: 'calidad' };
  if (/farmacia cl[ií]nica|farmacolog|farmacovigilancia|oncolog|atenci[oó]n farmac/i.test(todo)) return { segmento: 'clinico' };
  return { segmento: 'general' };
}

/** Primer nombre presentable: «MARÍA JOSÉ» → «María». */
export function primerNombre(nombre) {
  const t = String(nombre || '').trim().split(/\s+/)[0] || '';
  if (!t || t.length > 40 || /[@<>]/.test(t)) return '';
  const uniforme = t === t.toLocaleUpperCase('es') || t === t.toLocaleLowerCase('es');
  return uniforme ? t.charAt(0).toLocaleUpperCase('es') + t.slice(1).toLocaleLowerCase('es') : t;
}

/* ── El correo ──────────────────────────────────────────────── */

const QUE_TE_LLEVAS = [
  `${destacado('5 unidades y 35 clases:')} fundamentos, marco normativo colombiano (INVIMA y MinSalud), ICH Q10 e ISO 9001:2026, enfoque por procesos con indicadores y revisión por la dirección, y mejora continua.`,
  `${destacado('Casos y quices')} que te dicen qué repasar, y foros para contrastar tu respuesta con otros profesionales.`,
  `${destacado('Certificado verificable')} con código y QR, revisión docente de tus actividades y acompañamiento por WhatsApp.`,
  `${destacado('A tu ritmo,')} desde el celular o el computador.`,
];

const PASOS = '1. Creas tu cuenta en un minuto; si ya tienes una, entras directo.<br>2. Aceptas los términos del curso.<br>3. Pagas con Mercado Pago: tarjeta, PSE, Nequi o Efecty. Cuando el pago se aprueba, el curso completo se abre solo.';

/*
 * Urgencia, pero cierta (Ley 1480): el descuento existe de verdad durante
 * los primeros días desde la inscripción, así que se invita a tomarlo HOY.
 * Nunca se dice «solo hoy» ni «termina hoy»: para quien se inscribe hoy,
 * el precio rige 7 días. Quien ya está inscrito ve SU fecha de vencimiento.
 * Si no hay descuento (plazo vencido u oferta apagada), no se habla de él.
 */
export const BOTON_DESCUENTO = 'Certificarme con descuento hoy';

/** El precio para quien se inscribe hoy, con su condición real. */
export function precioParaNuevos(curso, ahora = new Date()) {
  const co = precioDelCertificado(curso, { pais: 'CO', ahora });
  const otros = precioDelCertificado(curso, { pais: 'ZZ', ahora });
  if (!co.precio) return null;
  if (co.conDescuento) {
    const dias = OFERTA_CERTIFICADO.diasDeLaOferta;
    const oferta = `Certifícate hoy con descuento: ${pesos(co.precio)} en Colombia, en vez de ${pesos(co.lista)}.`;
    return {
      conDescuento: true,
      oferta,
      pre: oferta,
      corto: `${pesos(co.precio)} en Colombia, en vez de ${pesos(co.lista)}, si compras en tus primeros ${dias} días.`,
      largo: `Ese precio solo rige durante tus primeros ${dias} días desde la inscripción${otros.precio !== co.precio ? ` (desde otros países, ${pesos(otros.precio)})` : ''}. Después, el curso completo con certificado cuesta ${pesos(co.lista)}. Es un pago único con Mercado Pago: tarjeta, PSE, Nequi o Efecty.`,
    };
  }
  return {
    conDescuento: false,
    corto: `${pesos(co.precio)} en Colombia, en un solo pago.`,
    largo: `${destacado('El precio:')} ${pesos(co.precio)} en Colombia, en un solo pago con Mercado Pago: tarjeta, PSE, Nequi o Efecty.`,
  };
}

/** El precio de quien ya está inscrito: el de SU inscripción. */
export function precioDelInscrito(curso, inscritoEl, ahora = new Date()) {
  const o = precioDelCertificado(curso, { pais: 'CO', inscritoEl, ahora });
  if (!o.precio) return null;
  if (o.conDescuento) {
    const vence = fechaLarga(o.venceEl);
    const oferta = `Tu descuento vence el ${vence}: certifícate hoy por ${pesos(o.precio)} en Colombia, en vez de ${pesos(o.lista)}.`;
    return {
      conDescuento: true,
      vence,
      oferta,
      pre: oferta,
      corto: `${pesos(o.precio)} en Colombia hasta el ${vence}.`,
      largo: `Después de esa fecha, el curso completo con certificado cuesta ${pesos(o.lista)}. Es un pago único con Mercado Pago: tarjeta, PSE, Nequi o Efecty.`,
    };
  }
  return {
    conDescuento: false,
    corto: `${pesos(o.precio)} en Colombia, en un solo pago.`,
    largo: `El curso completo con certificado cuesta ${destacado(pesos(o.precio))} en Colombia, en un solo pago con Mercado Pago: tarjeta, PSE, Nequi o Efecty.`,
    pre: 'Termina el curso y llévate tu certificado verificable.',
  };
}

/**
 * El correo de una persona: asunto, HTML y encabezados de baja.
 *
 * @param persona { correo, nombre, segmento, inscritoEl?, avance? }
 * @param curso   { slug, certificate_price } (de la base)
 */
export function correoDeCampana(persona, { siteUrl = 'https://edvanta.co', curso, bajaUrl, ahora = new Date() } = {}) {
  const sitio = String(siteUrl).replace(/\/+$/, '');
  const seg = SEGMENTOS[persona.segmento] ? persona.segmento : 'general';
  const s = SEGMENTOS[seg];
  const nombre = primerNombre(persona.nombre);
  const prefijo = nombre ? `${nombre}, ` : '';
  const slug = curso?.slug || CAMPANA.slugCurso;
  const u = (url, boton) => conUtm(url, CAMPANA.id, `${seg}-${boton}`);
  const comprar = `${sitio}/${slug}/inscripcion?camino=certificado`;
  const gratis = `${sitio}/${slug}/inscripcion?camino=gratis`;
  const extra = s.extra ? CURSOS_EXTRA[s.extra] : null;
  const recuadroExtra = extra ? recuadro([
    etiqueta('Para seguir después'),
    subtitulo(esc(extra.titulo)),
    parrafo(esc(extra.razon), 'margin:0;'),
    enlace('Ver el curso', u(`${sitio}/${extra.slug}`, 'extra')),
  ].join('')) : '';
  const quien = nombre || 'colega';
  const whatsapp = {
    titulo: '¿Prefieres pagar por WhatsApp?',
    texto: 'Te enviamos el enlace de pago de Mercado Pago y resolvemos tus dudas, en horario hábil.',
    url: wa(`Hola, soy ${quien}. Quiero el Curso de Gestión de Calidad Farmacéutica y prefiero pagar por WhatsApp.`),
  };

  let pre;
  let encabezado = s.encabezado || ['Escuela de Calidad y Producción · Edvanta', 'Curso de Gestión de Calidad Farmacéutica'];
  let cuerpo;
  let certificado;
  let asuntoPropio = null;

  if (seg === 'inscrito') {
    const precio = precioDelInscrito(curso, persona.inscritoEl, ahora);
    const aula = `${sitio}/aula/${slug}`;
    const avance = Number(persona.avance) > 0 ? Math.round(Number(persona.avance)) : 0;
    const descuento = precio?.conDescuento === true;
    pre = precio?.pre || 'Termina el curso y llévate tu certificado verificable.';
    if (descuento) asuntoPropio = `${prefijo}tu descuento en Gestión de Calidad vence el ${precio.vence}`;
    encabezado = ['Tu curso', 'Curso de Gestión de Calidad Farmacéutica'];
    cuerpo = [
      saludo(quien),
      parrafo(`Te inscribiste en el ${CURSO()}${avance ? ` y llevas ${destacado(`${avance} %`)}` : ''}. Lo actualizamos a ISO 9001:2026, publicada en septiembre: es buen momento para terminarlo.`),
      parrafo('Con el curso completo estudias todas las clases y te llevas el certificado verificable, con revisión docente de tus actividades y acompañamiento por WhatsApp.'),
      descuento ? cita(precio.oferta) : '',
      precio ? parrafo(precio.largo) : '',
      boton(descuento ? BOTON_DESCUENTO : 'Obtener mi certificado con Mercado Pago', u(`${aula}/certificado`, 'boton')),
      enlace('Seguir estudiando donde quedé', u(aula, 'aula'), { centro: true }),
      divisor(),
      recuadroExtra,
    ].join('');
    certificado = { titulo: 'Tu certificado', texto: precio?.corto || 'Certificado verificable con código y QR.', accion: descuento ? 'Certificarme hoy' : 'Obtener mi certificado', url: `${aula}/certificado` };
    whatsapp.url = wa(`Hola, soy ${quien}. Estoy en el Curso de Gestión de Calidad Farmacéutica y tengo una pregunta sobre el certificado.`);
  } else if (seg === 'institucion') {
    pre = s.pre;
    cuerpo = [
      saludo(quien),
      ...s.gancho.map((t) => parrafo(t)),
      lista(QUE_TE_LLEVAS.slice(0, 3)),
      parrafo('Cuéntanos cuántas personas son y qué perfiles tienen, y te enviamos una propuesta a la medida de tu operación.'),
      boton('Pedir una propuesta por WhatsApp', wa(`Hola, soy ${quien}. Quiero una propuesta del Curso de Gestión de Calidad Farmacéutica para mi equipo.`), { variante: 'whatsapp' }),
      enlace('Conocer la oferta para instituciones', u(`${sitio}/instituciones`, 'instituciones'), { centro: true }),
      divisor(),
      parrafo(`¿El curso es para ti? También puedes inscribirte y pagar con Mercado Pago: ${precioParaNuevos(curso, ahora)?.corto || ''} <a href="${esc(u(comprar, 'boton'))}" style="color:#1F4FB0;">Inscribirme</a>.`),
    ].join('');
    certificado = { titulo: 'Certifica a tu equipo', texto: 'Cada colaborador recibe su certificado de aprobación, verificable con código y QR.', accion: 'Ver la oferta', url: `${sitio}/instituciones` };
    whatsapp.titulo = 'Adelanta la conversación';
    whatsapp.texto = 'Cuéntanos por WhatsApp las áreas y el número de personas.';
    whatsapp.url = wa(`Hola, soy ${quien}. Quiero una propuesta del Curso de Gestión de Calidad Farmacéutica para mi equipo.`);
  } else {
    const precio = precioParaNuevos(curso, ahora);
    const descuento = precio?.conDescuento === true;
    // La urgencia va primero en el preencabezado: es lo que se lee junto al asunto.
    pre = descuento ? `${precio.pre} ${s.pre}` : s.pre;
    cuerpo = [
      saludo(quien),
      ...s.gancho.map((t) => parrafo(t)),
      lista(QUE_TE_LLEVAS),
      descuento ? cita(precio.oferta) : '',
      precio ? parrafo(precio.largo) : '',
      boton(descuento ? BOTON_DESCUENTO : 'Inscribirme y pagar con Mercado Pago', u(comprar, 'boton')),
      enlace('Prefiero probar la primera unidad gratis', u(gratis, 'gratis'), { centro: true }),
      divisor(),
      recuadro([etiqueta('Así de fácil es comprar'), parrafo(PASOS, 'margin:0;')].join('')),
      recuadroExtra,
      nota('Pago seguro con Mercado Pago. Es un pago único, sin suscripción.'),
    ].join('');
    certificado = descuento
      ? { titulo: 'Certifícate hoy con descuento', texto: precio.corto, accion: 'Certificarme hoy', url: comprar }
      : { titulo: 'Estudia con certificado', texto: precio?.corto || 'Certificado verificable con código y QR.', accion: 'Inscribirme', url: comprar };
  }

  const base = asuntoPropio || s.asunto(prefijo);
  const asunto = base.charAt(0).toLocaleUpperCase('es') + base.slice(1);
  const html = cartaCorreo({
    siteUrl: sitio,
    asunto,
    pre,
    encabezado,
    cuerpo,
    campana: CAMPANA.id,
    contenido: seg,
    marketing: true,
    bajaUrl,
    opciones: { certificado, whatsapp },
  });
  const headers = bajaUrl ? {
    'List-Unsubscribe': `<${bajaUrl}>`,
    'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click',
  } : undefined;
  return { subject: asunto, html, headers };
}

/* ── La audiencia ───────────────────────────────────────────── */

export async function cursoDeLaCampana(db) {
  const { rows } = await db.query(
    `SELECT c.id, c.title, c.status, c.certificate_price,
            (SELECT ps.slug FROM public_slugs ps
              WHERE ps.entity = 'aula' AND ps.entity_id = c.id AND ps.is_current LIMIT 1) AS slug
       FROM aula_courses c
      WHERE c.kind = 'edvanta' AND c.title = $1 AND c.deleted_at IS NULL
      ORDER BY c.id LIMIT 1`,
    [CAMPANA.tituloCurso],
  );
  return rows[0] || null;
}

const esPaciente = (f) => publicoDe({ tipo: f.tipo, referencia: f.referencia, rol: f.rol }) === 'paciente'
  || f.publico === 'paciente';
const esInstitucion = (f) => f.tipo === 'propuesta' || f.publico === 'institucion';

/**
 * Las personas que pueden recibir la campaña, ya clasificadas y en orden
 * de envío, y cuántas quedaron fuera por cada motivo.
 */
export async function cargarAudiencia(db) {
  const curso = await cursoDeLaCampana(db);
  if (!curso) return { curso: null, motivo: 'no-existe-el-curso', personas: [], excluidos: {} };
  if (curso.status !== 'publicado') return { curso: null, motivo: 'curso-no-publicado', personas: [], excluidos: {} };
  if (!(Number(curso.certificate_price) > 0)) return { curso: null, motivo: 'curso-sin-precio', personas: [], excluidos: {} };
  curso.slug = curso.slug || CAMPANA.slugCurso;

  // 1 · Todas las solicitudes de quien autorizó novedades al menos una vez.
  const { rows: filas } = await db.query(
    `SELECT lower(s.correo) AS correo, s.nombre, s.tipo, s.publico, s.rol, s.profesion, s.cargo,
            s.areas, s.referencia, s.acepta_novedades, s.puntaje, s.created_at
       FROM solicitudes s
      WHERE lower(s.correo) IN (SELECT lower(correo) FROM solicitudes WHERE acepta_novedades)
      ORDER BY s.created_at DESC, s.id DESC
      LIMIT 50000`,
  );
  const porCorreo = new Map();
  for (const f of filas) {
    if (!CORREO_VALIDO.test(f.correo)) continue;
    let p = porCorreo.get(f.correo);
    if (!p) {
      p = {
        correo: f.correo, nombre: '', roles: [], areas: [], textos: [], institucion: false,
        filas: 0, filasDePaciente: 0, puntaje: 0, consentimientoEl: null,
      };
      porCorreo.set(f.correo, p);
    }
    p.filas += 1;
    if (!p.nombre && f.nombre) p.nombre = f.nombre;
    if (f.rol && !p.roles.includes(f.rol)) p.roles.push(f.rol);
    for (const a of f.areas || []) if (!p.areas.includes(a)) p.areas.push(a);
    for (const t of [f.cargo, f.profesion, f.referencia]) if (t) p.textos.push(t);
    if (esInstitucion(f)) p.institucion = true;
    if (esPaciente(f)) p.filasDePaciente += 1;
    p.puntaje = Math.max(p.puntaje, Number(f.puntaje) || 0);
    if (f.acepta_novedades && (!p.consentimientoEl || new Date(f.created_at) > p.consentimientoEl)) {
      p.consentimientoEl = new Date(f.created_at);
    }
  }
  const correos = [...porCorreo.keys()];

  // 2 · Bajas: valen si son posteriores a la última autorización.
  const { rows: bajas } = await db.query(
    'SELECT correo, created_at FROM correos_bajas WHERE correo = ANY($1::text[])',
    [correos],
  );
  const bajaDe = new Map(bajas.map((b) => [b.correo, new Date(b.created_at)]));

  // 3 · Lo que hizo en el aula.
  const aula = new Map();
  if (correos.length) {
    const { rows: usuarios } = await db.query(
      `SELECT id, lower(email) AS correo, role FROM aula_users
        WHERE deleted_at IS NULL AND lower(email) = ANY($1::text[])`,
      [correos],
    );
    const ids = usuarios.map((u) => u.id);
    const deUsuario = new Map(usuarios.map((u) => [String(u.id), u.correo]));
    for (const u of usuarios) {
      aula.set(u.correo, { equipo: u.role === 'admin', pagoEste: false, certificadoEste: false, institucional: false, inscritoEl: null, avance: 0, comproOtro: false });
    }
    if (ids.length) {
      const { rows: pagos } = await db.query(
        `SELECT DISTINCT user_id, course_id FROM aula_certificate_payments
          WHERE status = 'aprobado' AND user_id = ANY($1::bigint[])`,
        [ids],
      );
      for (const pg of pagos) {
        const a = aula.get(deUsuario.get(String(pg.user_id)));
        if (!a) continue;
        if (String(pg.course_id) === String(curso.id)) a.pagoEste = true;
        else a.comproOtro = true;
      }
      const { rows: certificados } = await db.query(
        `SELECT DISTINCT e.user_id FROM aula_certificates x
           JOIN aula_enrollments e ON e.id = x.enrollment_id
          WHERE x.status = 'emitido' AND e.course_id = $1 AND e.user_id = ANY($2::bigint[])`,
        [curso.id, ids],
      );
      for (const c of certificados) {
        const a = aula.get(deUsuario.get(String(c.user_id)));
        if (a) a.certificadoEste = true;
      }
      const { rows: matriculas } = await db.query(
        `SELECT user_id, assigned_at, assignment_id, progress_pct FROM aula_enrollments
          WHERE course_id = $1 AND withdrawn_at IS NULL AND user_id = ANY($2::bigint[])`,
        [curso.id, ids],
      );
      for (const m of matriculas) {
        const a = aula.get(deUsuario.get(String(m.user_id)));
        if (!a) continue;
        if (m.assignment_id) a.institucional = true;
        else { a.inscritoEl = m.assigned_at; a.avance = Number(m.progress_pct) || 0; }
      }
    }
  }

  // 4 · Clasificación.
  const personas = [];
  const excluidos = {};
  for (const p of porCorreo.values()) {
    const baja = bajaDe.get(p.correo);
    const datosAula = aula.get(p.correo) || null;
    const r = clasificarPersona({
      roles: p.roles,
      areas: p.areas,
      textos: p.textos.join(' | '),
      institucion: p.institucion,
      soloPaciente: p.filasDePaciente === p.filas,
      baja: Boolean(baja && p.consentimientoEl && baja >= p.consentimientoEl),
      aula: datosAula,
    });
    if (r.excluir) { excluidos[r.excluir] = (excluidos[r.excluir] || 0) + 1; continue; }
    personas.push({
      correo: p.correo,
      nombre: p.nombre,
      segmento: r.segmento,
      puntaje: p.puntaje,
      consentimientoEl: p.consentimientoEl,
      inscritoEl: datosAula?.inscritoEl || null,
      avance: datosAula?.avance || 0,
    });
  }
  personas.sort((a, b) => (SEGMENTOS[b.segmento].prioridad - SEGMENTOS[a.segmento].prioridad)
    || (b.puntaje - a.puntaje)
    || ((b.consentimientoEl?.getTime() || 0) - (a.consentimientoEl?.getTime() || 0)));
  return { curso, personas, excluidos };
}

/* ── El envío ───────────────────────────────────────────────── */

export function modoDeCampana(valor) {
  const v = String(valor || '').trim().toLowerCase();
  return v === 'simular' || v === 'enviar' ? v : null;
}

const enteroEntre = (v, porDefecto, min, max) => {
  const n = Number.parseInt(v, 10);
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : porDefecto;
};

/** Lo que se configura en el servidor, con límites sanos. */
export function configDeCampana(env = process.env) {
  return {
    modo: modoDeCampana(env.CAMPANA_GESTION_CALIDAD),
    porHora: enteroEntre(env.CAMPANA_GESTION_CALIDAD_POR_HORA, CAMPANA.porHora, 1, 200),
    porDia: enteroEntre(env.CAMPANA_GESTION_CALIDAD_POR_DIA, CAMPANA.porDia, 1, 1000),
    tope: enteroEntre(env.CAMPANA_GESTION_CALIDAD_TOPE, CAMPANA.tope, 1, 1000),
  };
}

/**
 * Horario de envío, en hora de Bogotá: un correo que llega de madrugada
 * queda enterrado bajo los de la mañana. Fuera de él la vuelta solo cuenta.
 */
export const HORARIO_DE_ENVIO = Object.freeze({ desde: 8, hasta: 20 });

/** Hora del día en Bogotá (0–23). */
export function horaEnBogota(ahora = new Date()) {
  return new Date(ahora.getTime() - 5 * 3600_000).getUTCHours();
}

/** Medianoche de hoy en Bogotá (UTC−5, sin horario de verano). */
export function inicioDelDiaEnBogota(ahora = new Date()) {
  const local = new Date(ahora.getTime() - 5 * 3600_000);
  local.setUTCHours(0, 0, 0, 0);
  return new Date(local.getTime() + 5 * 3600_000);
}

const espera = (ms) => new Promise((r) => setTimeout(r, ms));

async function enviarUno(db, mailer, persona, { curso, siteUrl, secreto, ahora }) {
  const s = SEGMENTOS[persona.segmento];
  const { rows } = await db.query(
    `INSERT INTO embudo_correos (correo, plantilla, clave, detalle) VALUES (lower($1), $2, $3, $4)
     ON CONFLICT (correo, plantilla, clave) DO NOTHING RETURNING id`,
    [persona.correo, CAMPANA.plantilla, CAMPANA.id, [persona.segmento, s?.extra].filter(Boolean).join(' · ')],
  );
  if (!rows.length) return 'repetido';
  const id = rows[0].id;
  let ok = false;
  let resendId = null;
  try {
    const m = correoDeCampana(persona, { siteUrl, curso, bajaUrl: enlaceDeBaja(siteUrl, id, secreto), ahora });
    // El id de Resend une este envío con sus eventos en el CRM.
    const enviado = await mailer.send({ to: persona.correo, subject: m.subject, html: m.html, headers: m.headers });
    ok = Boolean(enviado);
    resendId = typeof enviado === 'string' ? enviado : null;
  } catch (e) {
    console.error(JSON.stringify({ level: 'error', msg: 'Campaña: no se armó o no salió un correo', segmento: persona.segmento, error: e.message }));
    ok = false;
  }
  if (ok) {
    await db.query('UPDATE embudo_correos SET enviado = TRUE, resend_id = $2 WHERE id = $1', [id, resendId]);
    return 'enviado';
  }
  // Se libera la reserva: la persona vuelve a la fila para la próxima tanda.
  await db.query('DELETE FROM embudo_correos WHERE id = $1', [id]);
  return 'fallo';
}

/**
 * Una vuelta de la campaña. Devuelve solo números (para el log).
 */
export async function correrCampana(db, mailer, {
  modo, siteUrl = 'https://edvanta.co', secreto = null, ahora = new Date(),
  porHora = CAMPANA.porHora, porDia = CAMPANA.porDia, tope = CAMPANA.tope, pausaMs = 700,
} = {}) {
  const resumen = {
    campana: CAMPANA.id, modo: modo || 'apagada', elegibles: 0, pendientes: 0, porSegmento: {}, excluidos: {},
    yaEnviados: 0, enviadosHoy: 0, enviadosAhora: 0, fallidos: 0, detenida: null,
  };
  if (!modo) return { ...resumen, detenida: 'apagada' };

  const aud = await cargarAudiencia(db);
  if (!aud.curso) return { ...resumen, detenida: aud.motivo };

  const { rows: envios } = await db.query(
    'SELECT correo, enviado, created_at FROM embudo_correos WHERE plantilla = $1 AND clave = $2',
    [CAMPANA.plantilla, CAMPANA.id],
  );
  const ya = new Set(envios.map((r) => r.correo));
  const hoy = inicioDelDiaEnBogota(ahora);
  resumen.yaEnviados = envios.filter((r) => r.enviado).length;
  resumen.enviadosHoy = envios.filter((r) => r.enviado && new Date(r.created_at) >= hoy).length;
  resumen.excluidos = aud.excluidos;
  resumen.elegibles = aud.personas.length;
  for (const p of aud.personas) resumen.porSegmento[p.segmento] = (resumen.porSegmento[p.segmento] || 0) + 1;
  const pendientes = aud.personas.filter((p) => !ya.has(p.correo));
  resumen.pendientes = pendientes.length;

  if (modo === 'simular') return { ...resumen, detenida: 'simulacion' };
  if (!mailer) return { ...resumen, detenida: 'sin-servicio-de-correo' };
  if (!secreto) return { ...resumen, detenida: 'sin-secreto-para-la-baja' };

  const cupo = Math.min(porHora, porDia - resumen.enviadosHoy, tope - resumen.yaEnviados);
  if (resumen.yaEnviados >= tope) return { ...resumen, detenida: 'tope-alcanzado' };
  if (cupo <= 0) return { ...resumen, detenida: 'cupo-del-dia-agotado' };
  if (!pendientes.length) return { ...resumen, detenida: 'sin-pendientes' };
  const hora = horaEnBogota(ahora);
  if (hora < HORARIO_DE_ENVIO.desde || hora >= HORARIO_DE_ENVIO.hasta) return { ...resumen, detenida: 'fuera-de-horario' };

  for (const persona of pendientes.slice(0, cupo)) {
    const r = await enviarUno(db, mailer, persona, { curso: aud.curso, siteUrl, secreto, ahora });
    if (r === 'enviado') resumen.enviadosAhora += 1;
    if (r === 'fallo') {
      resumen.fallidos += 1;
      resumen.detenida = 'fallo-de-envio';
      break;
    }
    if (pausaMs) await espera(pausaMs);
  }
  resumen.pendientes -= resumen.enviadosAhora;
  return resumen;
}
