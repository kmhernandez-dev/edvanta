/**
 * ============================================================
 *  campana-ruta-gratuita.js — El único correo a una lista importada:
 *  la ruta gratuita que pidieron y la pregunta de si quieren seguir
 *
 *  POR QUÉ ASÍ. Las personas de una lista importada (crm-importaciones.js)
 *  se registraron para recibir rutas profesionales gratuitas, pero no hay
 *  prueba de qué autorizaron. Este correo:
 *   1. entrega lo que pidieron: la primera unidad del Curso de Gestión de
 *      Calidad Farmacéutica, abierta y sin costo;
 *   2. ofrece el certificado con el precio real (lib/precio-certificado.js):
 *      sin cupones ni plazos inventados;
 *   3. pregunta si quieren seguir recibiendo novedades. Solo quien pulsa
 *      «Quiero seguir recibiendo novedades» queda con permiso, en el libro
 *      y con evidencia (permiso-novedades.js). A quien no lo pulsa no se le
 *      vuelve a escribir para venderle.
 *  Un solo correo por persona: la reserva en embudo_correos lo garantiza.
 *  El pie dice la verdad de cada persona: cuándo y dónde se registró.
 *
 *  QUIÉN NO LO RECIBE: quien se dio de baja, rebotó o se quejó (correos_bajas
 *  o su ficha del CRM), el equipo de Edvanta, quien ya tiene permiso de
 *  novedades (recibe las campañas normales), quien ya recibió la campaña de
 *  Gestión de Calidad, quien ya está en el curso, quien vive en Europa y
 *  quien no tiene un perfil de calidad o de salud (la ruta no le serviría).
 *
 *  ENVÍO. Variable CAMPANA_RUTA_GRATUITA en el servidor:
 *   · simular  cuenta destinatarios y lo deja en el log (solo números);
 *   · enviar   envía por tandas: POR_HORA cada hora y POR_DIA por día de
 *              Bogotá, de 8 a 20, hasta el TOPE;
 *   · sin valor o cualquier otro: no hace nada.
 *  FRENO: con 2 quejas por spam, o si rebota el 5 % de al menos 20 envíos
 *  (avisos de Resend), la campaña se detiene sola.
 *  PRUEBA: administración puede enviarse el correo a sí misma; sus enlaces
 *  muestran el camino completo sin registrar bajas ni permisos.
 * ============================================================
 */
import { OFERTA_CERTIFICADO, precioDelCertificado } from '../precio-certificado.js';
import {
  boton, cartaCorreo, cita, conUtm, destacado, divisor, enlace, esc, etiqueta, lista, nota, parrafo, recuadro, saludo, subtitulo,
} from './correo-diseno.js';
import { enlaceDeBaja } from './bajas.js';
import { enlaceDeNovedades, PLANTILLA_DE_PRUEBA } from './permiso-novedades.js';
import {
  BOTON_DESCUENTO, CAMPANA as CAMPANA_CALIDAD, CURSOS_EXTRA, cursoDeLaCampana, HORARIO_DE_ENVIO, horaEnBogota,
  inicioDelDiaEnBogota, primerNombre,
} from './campana-gestion-calidad.js';
import { EUROPA, lugarDe } from './crm-importaciones.js';
import { badRequest } from './http.js';

export const CAMPANA_RUTA = Object.freeze({
  id: 'ruta-gratuita-2026-12',
  plantilla: 'campana-ruta-gratuita',
  tope: 300,
  porHora: 15,
  porDia: 50,
});

export const BOTON_PERMISO = 'Quiero seguir recibiendo novedades';
export const FRENO = Object.freeze({ quejas: 2, rebotes: 0.05, minimo: 20 });

const WA_NUMERO = '573006332244';
const wa = (mensaje) => `https://wa.me/${WA_NUMERO}?text=${encodeURIComponent(mensaje)}`;
const pesos = (n) => `COP ${Number(n).toLocaleString('es-CO')}`;
const sinTildes = (t) => String(t ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const CURSO = destacado('Curso de Gestión de Calidad Farmacéutica');
const mesYAnio = (fecha) => new Date(fecha).toLocaleDateString('es-CO', { month: 'long', year: 'numeric', timeZone: 'America/Bogota' });

/**
 * Las dos rutas. La segunda frase cambia según el país: los referentes
 * internacionales sirven en cualquier parte; la normativa del curso es la
 * colombiana y se dice así.
 */
export const RUTAS = {
  calidad: {
    nombre: 'Calidad, ISO y auditoría',
    extra: 'auditoria',
    asunto: (n) => `${n}tu ruta gratuita en gestión de calidad ya está abierta`,
    pre: 'La primera unidad del Curso de Gestión de Calidad Farmacéutica, abierta y sin costo.',
    gancho: (colombia) => [
      'En septiembre se publicó ISO 9001:2026 y la edición de 2015 quedó retirada. Si trabajas con sistemas de gestión, auditorías o aseguramiento, conviene entender qué cambia antes de la transición.',
      colombia
        ? `La ruta empieza en el ${CURSO}: integra ISO 9001:2026, ICH Q10 y la normativa colombiana del INVIMA y MinSalud, con enfoque por procesos, indicadores y revisión por la dirección.`
        : `La ruta empieza en el ${CURSO}: integra ISO 9001:2026 e ICH Q10, referentes que se aplican en cualquier país, con enfoque por procesos, indicadores y revisión por la dirección. La normativa que se estudia es la colombiana (INVIMA y MinSalud).`,
    ],
  },
  salud: {
    nombre: 'Salud y farmacia clínica',
    extra: 'farmacoterapiaDiabetes',
    asunto: (n) => `${n}tu ruta gratuita: calidad en el servicio farmacéutico`,
    pre: 'La primera unidad del Curso de Gestión de Calidad Farmacéutica, abierta y sin costo.',
    gancho: (colombia) => [
      'En la farmacia y en la atención clínica, la seguridad de cada dispensación depende de un sistema: procesos definidos, registros completos e indicadores que se pueden mostrar.',
      colombia
        ? `La ruta empieza en el ${CURSO}: te da esa base con ISO 9001:2026, ICH Q10 y la normativa colombiana, incluida la Resolución 1403 de 2007 del servicio farmacéutico.`
        : `La ruta empieza en el ${CURSO}: te da esa base con ISO 9001:2026 e ICH Q10, que se aplican en cualquier país. La normativa que se estudia es la colombiana.`,
    ],
  },
};

const QUE_INCLUYE = [
  `${destacado('Gratis:')} la primera unidad completa y, en las demás clases, el video y el inicio. Creas tu cuenta en un minuto.`,
  `${destacado('Con el certificado:')} las 5 unidades y 35 clases, casos y quices, revisión docente de tus actividades y un certificado verificable con código y QR.`,
  `${destacado('A tu ritmo,')} desde el celular o el computador.`,
];

/** La ruta de una persona importada según su segmento, perfil e intereses. null: ninguna le sirve. */
export function rutaDe({ segmento, perfil, intereses } = {}) {
  const calidad = /calidad|\biso\b|auditor|\bbpm\b|aseguramiento|validaci/;
  const salud = /salud|farmac|clinic|hospital|enfermer|medic|regente|regencia|drogueri/;
  const seg = sinTildes(segmento);
  const texto = sinTildes([perfil, intereses].filter(Boolean).join(' '));
  if (calidad.test(seg)) return 'calidad';
  if (salud.test(seg)) return 'salud';
  if (calidad.test(texto)) return 'calidad';
  if (salud.test(texto)) return 'salud';
  return null;
}

/**
 * Por qué le llega el correo, con la fecha de su registro. Tiene que ser
 * verdad: la fuente de la lista dice qué formulario llenó.
 */
export function motivoDeRuta({ fuente, registradoEl } = {}) {
  const cuando = registradoEl ? ` en ${mesYAnio(registradoEl)}` : '';
  const f = sinTildes(fuente);
  if (/profesionales de (la )?salud|farmacia/.test(f) && !/ruta/.test(f)) {
    return `Recibes este correo porque${cuando} te registraste en nuestro formulario para profesionales de la salud y la farmacia.`;
  }
  return `Recibes este correo porque${cuando} te registraste para recibir rutas profesionales gratuitas.`;
}

/** El precio del certificado para esta persona: el de su país, o los dos si no se sabe. */
export function precioDeRuta(curso, colombia, ahora = new Date()) {
  const co = precioDelCertificado(curso, { pais: 'CO', ahora });
  const otros = precioDelCertificado(curso, { pais: 'ZZ', ahora });
  if (!co.precio) return null;
  const suyo = colombia === false ? otros : co;
  const donde = colombia === false ? 'desde tu país' : 'en Colombia';
  const tambien = colombia === null && otros.precio !== co.precio ? ` (desde otros países, ${pesos(otros.precio)})` : '';
  const pago = colombia === true
    ? 'Es un pago único con Mercado Pago: tarjeta, PSE, Nequi o Efecty.'
    : 'Es un pago único y en línea. Si tu medio de pago no funciona, escríbenos por WhatsApp y lo resolvemos contigo.';
  if (suyo.conDescuento) {
    const dias = OFERTA_CERTIFICADO.diasDeLaOferta;
    return {
      conDescuento: true,
      oferta: `Certifícate con descuento: ${pesos(suyo.precio)} ${donde}${tambien}, en vez de ${pesos(suyo.lista)}.`,
      corto: `${pesos(suyo.precio)} ${donde}, en vez de ${pesos(suyo.lista)}, en tus primeros ${dias} días.`,
      largo: `Ese precio rige durante tus primeros ${dias} días desde la inscripción. Después, el curso completo con certificado cuesta ${pesos(suyo.lista)}. ${pago}`,
    };
  }
  return {
    conDescuento: false,
    corto: `${pesos(suyo.precio)} ${donde}, en un solo pago.`,
    largo: `El curso completo con certificado cuesta ${pesos(suyo.precio)} ${donde}${tambien}. ${pago}`,
  };
}

/**
 * El correo de una persona: asunto, HTML y encabezados de baja.
 * @param persona { correo, nombre, ruta, colombia (true|false|null), fuente, registradoEl }
 */
export function correoDeRuta(persona, {
  siteUrl = 'https://edvanta.co', curso, bajaUrl, permisoUrl, ahora = new Date(), prueba = false,
} = {}) {
  const sitio = String(siteUrl).replace(/\/+$/, '');
  const clave = RUTAS[persona.ruta] ? persona.ruta : 'calidad';
  const r = RUTAS[clave];
  const colombia = persona.colombia === true || persona.colombia === false ? persona.colombia : null;
  const nombre = primerNombre(persona.nombre);
  const quien = nombre || 'colega';
  const slug = curso?.slug || CAMPANA_CALIDAD.slugCurso;
  const u = (url, que) => conUtm(url, CAMPANA_RUTA.id, `${clave}-${que}`);
  const gratis = `${sitio}/${slug}/inscripcion?camino=gratis`;
  const comprar = `${sitio}/${slug}/inscripcion?camino=certificado`;
  const precio = precioDeRuta(curso, colombia, ahora);
  const descuento = precio?.conDescuento === true;
  const extra = CURSOS_EXTRA[r.extra];
  const cuando = persona.registradoEl ? `En ${mesYAnio(persona.registradoEl)} te` : 'Te';
  const unidad = `la ${destacado('primera unidad del Curso de Gestión de Calidad Farmacéutica')}, abierta y sin costo`;
  const registro = /profesionales de (la )?salud|farmacia/.test(sinTildes(persona.fuente)) && !/ruta/.test(sinTildes(persona.fuente))
    ? `${cuando} registraste en nuestro formulario para profesionales de la salud y la farmacia. Por eso te escribimos con una ruta gratuita para tu perfil: ${unidad}.`
    : `${cuando} registraste para recibir rutas profesionales gratuitas. Esta es la tuya: ${unidad}.`;

  const cuerpo = [
    saludo(quien),
    parrafo(registro),
    ...r.gancho(colombia).map((t) => parrafo(t)),
    lista(QUE_INCLUYE),
    boton('Empezar la primera unidad gratis', u(gratis, 'gratis')),
    divisor(),
    etiqueta('Si quieres el certificado'),
    descuento ? cita(precio.oferta) : '',
    precio ? parrafo(precio.largo) : '',
    boton(descuento ? BOTON_DESCUENTO : 'Inscribirme con certificado', u(comprar, 'certificado'), { variante: 'contorno' }),
    divisor(),
    recuadro([
      etiqueta('¿Seguimos en contacto?'),
      subtitulo('Es el único correo que te enviamos sin preguntarte'),
      parrafo('Si quieres seguir recibiendo rutas gratuitas, novedades y ofertas de cursos para tu perfil, confírmalo con un clic. Si no lo confirmas, no te volveremos a escribir para ofrecerte cursos.', 'margin:0 0 8px;'),
      permisoUrl ? boton(BOTON_PERMISO, permisoUrl) : '',
    ].join('')),
    extra ? recuadro([
      etiqueta('Para seguir después'),
      subtitulo(esc(extra.titulo)),
      parrafo(esc(extra.razon), 'margin:0;'),
      enlace('Ver el curso', u(`${sitio}/${extra.slug}`, 'extra')),
    ].join('')) : '',
    nota(colombia === false
      ? '¿Dudas sobre el curso o el pago desde tu país? Escríbenos por WhatsApp.'
      : 'Pago seguro con Mercado Pago. Es un pago único, sin suscripción.'),
  ].join('');

  const base = r.asunto(nombre ? `${nombre}, ` : '');
  const asunto = `${prueba ? '[Prueba] ' : ''}${base.charAt(0).toLocaleUpperCase('es')}${base.slice(1)}`;
  const html = cartaCorreo({
    siteUrl: sitio,
    asunto,
    pre: descuento ? `${r.pre} ${precio.corto}` : r.pre,
    encabezado: ['Tu ruta gratuita · Edvanta', 'Curso de Gestión de Calidad Farmacéutica'],
    cuerpo,
    campana: CAMPANA_RUTA.id,
    contenido: clave,
    marketing: true,
    bajaUrl,
    motivo: motivoDeRuta(persona),
    despedida: 'Un saludo,',
    opciones: {
      certificado: descuento
        ? { titulo: 'Certifícate con descuento', texto: precio.corto, accion: 'Certificarme hoy', url: comprar }
        : { titulo: 'Estudia con certificado', texto: precio?.corto || 'Certificado verificable con código y QR.', accion: 'Inscribirme', url: comprar },
      whatsapp: {
        titulo: '¿Dudas o prefieres pagar por WhatsApp?',
        texto: 'Te ayudamos con la inscripción y el pago, en horario hábil.',
        url: wa(`Hola, soy ${quien}. Recibí la ruta gratuita de Gestión de Calidad Farmacéutica y tengo una pregunta.`),
      },
    },
  });
  const headers = bajaUrl ? {
    'List-Unsubscribe': `<${bajaUrl}>`,
    'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click',
  } : undefined;
  return { subject: asunto, html, headers };
}

/* ── La audiencia ───────────────────────────────────────────── */

async function cursoListo(db) {
  const curso = await cursoDeLaCampana(db);
  if (!curso) return { curso: null, motivo: 'no-existe-el-curso' };
  if (curso.status !== 'publicado') return { curso: null, motivo: 'curso-no-publicado' };
  if (!(Number(curso.certificate_price) > 0)) return { curso: null, motivo: 'curso-sin-precio' };
  curso.slug = curso.slug || CAMPANA_CALIDAD.slugCurso;
  return { curso };
}

/**
 * Las personas importadas que pueden recibir la ruta, en orden de envío, y
 * cuántas quedaron fuera por cada motivo. Lee las tablas de origen, no solo
 * la ficha del CRM: funciona aunque la sincronización no haya corrido.
 */
export async function cargarAudienciaRuta(db) {
  const { curso, motivo } = await cursoListo(db);
  if (!curso) return { curso: null, motivo, personas: [], excluidos: {} };

  const { rows: filas } = await db.query(`
    SELECT DISTINCT ON (correo) id, correo, nombre, pais, ciudad, perfil, intereses, segmento, fuente, registrado_el
      FROM crm_contactos_importados
     WHERE datos_borrados_el IS NULL
     ORDER BY correo, registrado_el DESC NULLS LAST, id DESC`);
  const correos = filas.map((f) => f.correo);
  const conjunto = async (sql, params = [correos]) => new Set((await db.query(sql, params)).rows.map((r) => r.correo));

  const bajas = await conjunto('SELECT correo FROM correos_bajas WHERE correo = ANY($1::text[])');
  const { rows: fichas } = await db.query(
    'SELECT correo, equipo, suprimido, novedades FROM crm_contactos WHERE correo = ANY($1::text[])',
    [correos],
  );
  const ficha = new Map(fichas.map((f) => [f.correo, f]));
  const conPermiso = await conjunto(`
    SELECT lower(correo) AS correo FROM solicitudes WHERE acepta_novedades AND lower(correo) = ANY($1::text[])
    UNION
    SELECT correo FROM crm_consentimientos WHERE fuente = 'confirmacion' AND accion = 'otorga' AND correo = ANY($1::text[])`);
  const otraCampana = await conjunto(
    'SELECT DISTINCT lower(correo) AS correo FROM embudo_correos WHERE plantilla = $2 AND enviado AND lower(correo) = ANY($1::text[])',
    [correos, CAMPANA_CALIDAD.plantilla],
  );
  const { rows: usuarios } = await db.query(
    'SELECT id, lower(email) AS correo, role FROM aula_users WHERE deleted_at IS NULL AND lower(email) = ANY($1::text[])',
    [correos],
  );
  const equipo = new Set(usuarios.filter((u) => u.role === 'admin').map((u) => u.correo));
  const enElCurso = usuarios.length ? await conjunto(`
    SELECT lower(u.email) AS correo FROM aula_users u
     WHERE u.id = ANY($1::bigint[])
       AND (EXISTS (SELECT 1 FROM aula_enrollments e WHERE e.user_id = u.id AND e.course_id = $2 AND e.withdrawn_at IS NULL)
            OR EXISTS (SELECT 1 FROM aula_certificate_payments p WHERE p.user_id = u.id AND p.course_id = $2 AND p.status = 'aprobado'))`,
  [usuarios.map((u) => u.id), curso.id]) : new Set();

  const personas = [];
  const excluidos = {};
  const fuera = (m) => { excluidos[m] = (excluidos[m] || 0) + 1; };
  for (const f of filas) {
    const fi = ficha.get(f.correo);
    if (bajas.has(f.correo) || fi?.suprimido) { fuera('se-dio-de-baja'); continue; }
    if (equipo.has(f.correo) || fi?.equipo) { fuera('equipo-edvanta'); continue; }
    if (conPermiso.has(f.correo) || (fi?.novedades || []).includes('edvanta')) { fuera('ya-tiene-permiso'); continue; }
    if (otraCampana.has(f.correo)) { fuera('ya-recibio-otra-campana'); continue; }
    if (enElCurso.has(f.correo)) { fuera('ya-esta-en-el-curso'); continue; }
    const pais = f.pais || lugarDe(f.ciudad).pais;
    if (EUROPA.has(pais)) { fuera('europa'); continue; }
    const ruta = rutaDe(f);
    if (!ruta) { fuera('sin-ruta-para-su-perfil'); continue; }
    personas.push({
      correo: f.correo,
      nombre: f.nombre,
      ruta,
      pais: pais || null,
      colombia: pais ? pais === 'Colombia' : null,
      fuente: f.fuente,
      registradoEl: f.registrado_el,
    });
  }
  // Primero la ruta de calidad (la más cercana al curso) y quien se registró hace menos.
  const orden = { calidad: 0, salud: 1 };
  personas.sort((a, b) => (orden[a.ruta] - orden[b.ruta])
    || ((b.registradoEl ? new Date(b.registradoEl).getTime() : 0) - (a.registradoEl ? new Date(a.registradoEl).getTime() : 0)));
  return { curso, personas, excluidos };
}

/* ── El envío ───────────────────────────────────────────────── */

const enteroEntre = (v, porDefecto, min, max) => {
  const n = Number.parseInt(v, 10);
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : porDefecto;
};

export function modoDeRuta(valor) {
  const v = String(valor || '').trim().toLowerCase();
  return v === 'simular' || v === 'enviar' ? v : null;
}

/** Lo que se configura en el servidor, con límites sanos. */
export function configDeRuta(env = process.env) {
  return {
    modo: modoDeRuta(env.CAMPANA_RUTA_GRATUITA),
    porHora: enteroEntre(env.CAMPANA_RUTA_GRATUITA_POR_HORA, CAMPANA_RUTA.porHora, 1, 100),
    porDia: enteroEntre(env.CAMPANA_RUTA_GRATUITA_POR_DIA, CAMPANA_RUTA.porDia, 1, 500),
    tope: enteroEntre(env.CAMPANA_RUTA_GRATUITA_TOPE, CAMPANA_RUTA.tope, 1, 2000),
  };
}

/** Envíos, rebotes, quejas, bajas y confirmaciones de la campaña. */
export async function estadoDeRuta(db, { ahora = new Date() } = {}) {
  const { rows: [r] } = await db.query(`
    SELECT count(DISTINCT e.id) FILTER (WHERE e.enviado)::int AS enviados,
           count(DISTINCT e.id) FILTER (WHERE e.enviado AND e.created_at >= $3)::int AS hoy,
           count(DISTINCT e.id) FILTER (WHERE ev.tipo = 'rebote')::int AS rebotes,
           count(DISTINCT e.id) FILTER (WHERE ev.tipo = 'queja')::int AS quejas
      FROM embudo_correos e
      LEFT JOIN crm_correo_eventos ev ON e.resend_id IS NOT NULL AND ev.resend_id = e.resend_id AND ev.tipo IN ('rebote', 'queja')
     WHERE e.plantilla = $1 AND e.clave = $2`,
  [CAMPANA_RUTA.plantilla, CAMPANA_RUTA.id, inicioDelDiaEnBogota(ahora)]);
  const { rows: [k] } = await db.query(`
    SELECT count(DISTINCT c.correo)::int AS confirmaron
      FROM crm_consentimientos c JOIN embudo_correos e ON c.fuente_id = e.id::text
     WHERE c.fuente = 'confirmacion' AND c.accion = 'otorga' AND e.plantilla = $1 AND e.clave = $2`,
  [CAMPANA_RUTA.plantilla, CAMPANA_RUTA.id]);
  const { rows: [b] } = await db.query(`
    SELECT count(DISTINCT b.correo)::int AS bajas
      FROM correos_bajas b JOIN embudo_correos e ON e.correo = b.correo AND b.created_at >= e.created_at
     WHERE e.plantilla = $1 AND e.clave = $2 AND e.enviado AND b.origen NOT IN ('rebote', 'queja')`,
  [CAMPANA_RUTA.plantilla, CAMPANA_RUTA.id]);
  let freno = null;
  if (r.quejas >= FRENO.quejas) freno = 'freno-por-quejas';
  else if (r.enviados >= FRENO.minimo && r.rebotes / r.enviados >= FRENO.rebotes) freno = 'freno-por-rebotes';
  return { ...r, confirmaron: k.confirmaron, bajas: b.bajas, freno };
}

const espera = (ms) => new Promise((res) => setTimeout(res, ms));

async function enviarUno(db, mailer, persona, { curso, siteUrl, secreto, ahora }) {
  const { rows } = await db.query(
    `INSERT INTO embudo_correos (correo, plantilla, clave, detalle) VALUES (lower($1), $2, $3, $4)
     ON CONFLICT (correo, plantilla, clave) DO NOTHING RETURNING id`,
    [persona.correo, CAMPANA_RUTA.plantilla, CAMPANA_RUTA.id, [persona.ruta, persona.colombia === false ? 'fuera de Colombia' : null].filter(Boolean).join(' · ')],
  );
  if (!rows.length) return 'repetido';
  const id = rows[0].id;
  let ok = false;
  let resendId = null;
  try {
    const m = correoDeRuta(persona, {
      siteUrl, curso, ahora,
      bajaUrl: enlaceDeBaja(siteUrl, id, secreto),
      permisoUrl: enlaceDeNovedades(siteUrl, id, secreto),
    });
    const enviado = await mailer.send({ to: persona.correo, subject: m.subject, html: m.html, headers: m.headers });
    ok = Boolean(enviado);
    resendId = typeof enviado === 'string' ? enviado : null;
  } catch (e) {
    console.error(JSON.stringify({ level: 'error', msg: 'Ruta gratuita: no se armó o no salió un correo', ruta: persona.ruta, error: e.message }));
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

/** Una vuelta de la campaña. Devuelve solo números (para el log). */
export async function correrRuta(db, mailer, {
  modo, siteUrl = 'https://edvanta.co', secreto = null, ahora = new Date(),
  porHora = CAMPANA_RUTA.porHora, porDia = CAMPANA_RUTA.porDia, tope = CAMPANA_RUTA.tope, pausaMs = 700,
} = {}) {
  const resumen = {
    campana: CAMPANA_RUTA.id, modo: modo || 'apagada', elegibles: 0, pendientes: 0, porRuta: {}, excluidos: {},
    yaEnviados: 0, enviadosHoy: 0, enviadosAhora: 0, fallidos: 0, detenida: null,
  };
  if (!modo) return { ...resumen, detenida: 'apagada' };

  const aud = await cargarAudienciaRuta(db);
  if (!aud.curso) return { ...resumen, detenida: aud.motivo };
  const { rows: envios } = await db.query(
    'SELECT lower(correo) AS correo FROM embudo_correos WHERE plantilla = $1 AND clave = $2',
    [CAMPANA_RUTA.plantilla, CAMPANA_RUTA.id],
  );
  const ya = new Set(envios.map((r) => r.correo));
  const estado = await estadoDeRuta(db, { ahora });
  resumen.yaEnviados = estado.enviados;
  resumen.enviadosHoy = estado.hoy;
  resumen.excluidos = aud.excluidos;
  resumen.elegibles = aud.personas.length;
  for (const p of aud.personas) resumen.porRuta[p.ruta] = (resumen.porRuta[p.ruta] || 0) + 1;
  const pendientes = aud.personas.filter((p) => !ya.has(p.correo));
  resumen.pendientes = pendientes.length;

  if (modo === 'simular') return { ...resumen, detenida: 'simulacion' };
  if (!mailer) return { ...resumen, detenida: 'sin-servicio-de-correo' };
  if (!secreto) return { ...resumen, detenida: 'sin-secreto-para-los-enlaces' };
  if (estado.freno) return { ...resumen, detenida: estado.freno };
  if (resumen.yaEnviados >= tope) return { ...resumen, detenida: 'tope-alcanzado' };
  const cupo = Math.min(porHora, porDia - resumen.enviadosHoy, tope - resumen.yaEnviados);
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

/**
 * El correo de prueba para administración: el mismo correo, con «[Prueba]»
 * en el asunto. Sus enlaces de baja y de permiso funcionan pero no
 * registran nada (plantilla prueba-de-campana). No cuenta como envío.
 */
export async function enviarPruebaDeRuta(db, mailer, {
  correo, nombre = '', ruta = 'calidad', pais = 'Colombia', siteUrl = 'https://edvanta.co', secreto = null, ahora = new Date(),
} = {}) {
  if (!mailer) throw badRequest('El servidor no tiene servicio de correo configurado.');
  if (!secreto) throw badRequest('Falta el secreto para firmar los enlaces (BAJAS_SECRET o JWT_SECRET).');
  if (!RUTAS[ruta]) throw badRequest('La ruta debe ser calidad o salud.', { field: 'ruta' });
  const { curso, motivo } = await cursoListo(db);
  if (!curso) throw badRequest(`No se puede armar el correo: ${motivo.replaceAll('-', ' ')}.`);
  const { rows: [r] } = await db.query(
    `INSERT INTO embudo_correos (correo, plantilla, clave, detalle) VALUES (lower($1), $2, $3, $4) RETURNING id`,
    [correo, PLANTILLA_DE_PRUEBA, `${CAMPANA_RUTA.id}:${ahora.getTime()}`, `prueba · ${ruta} · ${pais === 'Colombia' ? 'Colombia' : 'otro país'}`],
  );
  const persona = {
    correo,
    nombre,
    ruta,
    colombia: pais === 'Colombia',
    fuente: 'Nuevo registro - Rutas profesionales gratuitas',
    registradoEl: new Date(ahora.getTime() - 180 * 24 * 3600_000),
  };
  const m = correoDeRuta(persona, {
    siteUrl, curso, ahora, prueba: true,
    bajaUrl: enlaceDeBaja(siteUrl, r.id, secreto),
    permisoUrl: enlaceDeNovedades(siteUrl, r.id, secreto),
  });
  const enviado = await mailer.send({ to: correo, subject: m.subject, html: m.html, headers: m.headers });
  if (!enviado) {
    await db.query('DELETE FROM embudo_correos WHERE id = $1', [r.id]);
    throw badRequest('El servicio de correo no aceptó la prueba. Revisa la configuración de Resend.');
  }
  await db.query('UPDATE embudo_correos SET enviado = TRUE, resend_id = $2 WHERE id = $1', [r.id, typeof enviado === 'string' ? enviado : null]);
  return { enviado: true, correo, asunto: m.subject };
}
