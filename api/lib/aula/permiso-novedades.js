/**
 * ============================================================
 *  permiso-novedades.js — «Quiero seguir recibiendo novedades»
 *
 *  El correo de la ruta gratuita (campana-ruta-gratuita.js) lleva un botón
 *  que abre /api/correos/novedades?i=<id del envío>&t=<firma>. La página
 *  muestra el texto de la autorización y un botón; solo ese botón (POST)
 *  registra el permiso: los filtros de seguridad del correo abren los
 *  enlaces solos, y un permiso que nadie dio no es un permiso.
 *
 *  Lo que queda, como prueba de la autorización (Ley 1581 de 2012, art. 9;
 *  Decreto 1377 de 2013, art. 8):
 *   · una fila en crm_consentimientos: correo, marca edvanta, «otorga»,
 *     fuente «confirmacion», el id del envío que la ofreció y la hora;
 *   · su evidencia: el texto aceptado y su versión, la IP y el navegador.
 *  En la siguiente sincronización la ficha queda apta para correo
 *  comercial de Edvanta (si no tiene una supresión que lo impida).
 *
 *  El enlace solo sirve a quien recibió ese correo: la firma (HMAC-SHA256,
 *  con la clave de las bajas y un prefijo propio) impide pedirlo por otra
 *  persona cambiando el número, y una firma de baja no sirve aquí.
 *  Los envíos de prueba (plantilla prueba-de-campana) muestran el camino
 *  completo sin registrar nada.
 * ============================================================
 */
import { createHmac, timingSafeEqual } from 'node:crypto';

const PREFIJO = 'edvanta-novedades-v1:';
const LARGO_FIRMA = 32;

export const PLANTILLA_DE_PRUEBA = 'prueba-de-campana';

/** El texto que la persona acepta. Si cambia, cambia la versión. */
export const AUTORIZACION = Object.freeze({
  version: 'novedades-edvanta-2026-12-v1',
  texto: 'Autorizo a Karla Hernández, responsable de Edvanta, a enviarme por correo electrónico rutas de formación gratuitas, novedades y ofertas de cursos para profesionales de la farmacia y la salud. Puedo dejar de recibirlos cuando quiera con el enlace que va en cada correo. Mis datos se tratan según la política de tratamiento de datos de edvanta.co.',
});

export function firmaDeNovedades(id, secreto) {
  if (!secreto) throw new Error('Falta el secreto para firmar los enlaces de novedades (BAJAS_SECRET o JWT_SECRET).');
  return createHmac('sha256', String(secreto)).update(`${PREFIJO}${id}`).digest('base64url').slice(0, LARGO_FIRMA);
}

export function verificarFirmaDeNovedades(id, firma, secreto) {
  if (!secreto || !/^\d{1,15}$/.test(String(id ?? '')) || typeof firma !== 'string' || firma.length !== LARGO_FIRMA) return false;
  const esperada = Buffer.from(firmaDeNovedades(String(id), secreto));
  const dada = Buffer.from(firma);
  return esperada.length === dada.length && timingSafeEqual(esperada, dada);
}

export function enlaceDeNovedades(siteUrl, id, secreto) {
  const sitio = String(siteUrl || 'https://edvanta.co').replace(/\/+$/, '');
  return `${sitio}/api/correos/novedades?i=${id}&t=${firmaDeNovedades(id, secreto)}`;
}

/**
 * Registra el permiso de quien recibió el envío `id` (fila de embudo_correos).
 * @returns {{ ok: boolean, nuevo?: boolean, prueba?: boolean }}
 */
export async function registrarPermiso(db, id, { ip = null, agente = null, ahora = new Date() } = {}) {
  const { rows } = await db.query('SELECT id, correo, plantilla, clave FROM embudo_correos WHERE id = $1', [id]);
  if (!rows.length) return { ok: false };
  const envio = rows[0];
  if (envio.plantilla === PLANTILLA_DE_PRUEBA) return { ok: true, prueba: true };
  const correo = String(envio.correo).trim().toLowerCase();
  const evidencia = {
    texto: AUTORIZACION.texto,
    version: AUTORIZACION.version,
    ip: ip ? String(ip).slice(0, 64) : null,
    agente: agente ? String(agente).slice(0, 300) : null,
    envio: { plantilla: envio.plantilla, campana: envio.clave },
  };
  const { rows: nuevos } = await db.query(
    `INSERT INTO crm_consentimientos (correo, marca, accion, fuente, fuente_id, ocurrido_el, detalle, evidencia)
     VALUES ($1, 'edvanta', 'otorga', 'confirmacion', $2, $3, $4, $5)
     ON CONFLICT (fuente, fuente_id, marca, accion) DO NOTHING
     RETURNING id`,
    [correo, String(envio.id), ahora, 'Pulsó «Quiero seguir recibiendo novedades» en un correo de Edvanta', JSON.stringify(evidencia)],
  );
  return { ok: true, nuevo: nuevos.length > 0 };
}
