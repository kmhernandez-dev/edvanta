/**
 * ============================================================
 *  correo-eventos.js — Lo que pasa con cada correo después de salir
 *  (EDV-CRM-001, docs/crm/CRM-CONTACTOS-Y-CORREOS.md)
 *
 *  Resend avisa por webhook cada vez que un correo se envía, se entrega,
 *  se demora, se abre, recibe un clic, rebota, recibe una queja (spam),
 *  falla o se suprime. Cada aviso queda en crm_correo_eventos, una tabla
 *  que solo admite inserciones, con la huella SHA-256 del cuerpo recibido.
 *
 *  FIRMA. Resend firma con Svix: encabezados svix-id, svix-timestamp y
 *  svix-signature («v1,<base64>», puede traer varias separadas por
 *  espacios). Se firma «id.timestamp.cuerpo» con HMAC-SHA256 y la clave
 *  whsec_… (RESEND_WEBHOOK_SECRET). Se rechaza un aviso de más de 5
 *  minutos (evita repeticiones) y uno repetido (mismo svix-id) se ignora.
 *
 *  EFECTOS. Un rebote permanente, un correo suprimido por Resend o una
 *  queja dejan el correo en correos_bajas (ninguna campaña vuelve a
 *  escribirle), apagan su casilla de novedades como la baja de un clic y
 *  marcan la ficha del CRM como suprimida al instante.
 *
 *  MÍNIMO NECESARIO. Del clic se guarda la página sin la consulta (?…):
 *  un enlace de acceso puede llevar un token. Del rebote, su tipo y un
 *  mensaje corto. No se guarda el cuerpo del correo.
 * ============================================================
 */
import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import { normalizarCorreo } from './crm-contactos.js';

export const TIPOS_DE_EVENTO = Object.freeze({
  'email.sent': 'enviado',
  'email.delivered': 'entregado',
  'email.delivery_delayed': 'demorado',
  'email.opened': 'abierto',
  'email.clicked': 'clic',
  'email.bounced': 'rebote',
  'email.complained': 'queja',
  'email.failed': 'fallido',
  'email.suppressed': 'suprimido',
});

export const TOLERANCIA_SEGUNDOS = 5 * 60;

/**
 * Verifica la firma Svix de un aviso de Resend.
 * @param cuerpo Buffer o texto EXACTO recibido (sin volver a serializar)
 * @returns {{ ok: boolean, motivo?: string }}
 */
export function verificarFirmaSvix({ secreto, id, timestamp, firma, cuerpo, ahora = Date.now() }) {
  if (!secreto) return { ok: false, motivo: 'sin-secreto' };
  if (!id || !timestamp || !firma || cuerpo === undefined || cuerpo === null) return { ok: false, motivo: 'faltan-encabezados' };
  if (!/^\d{1,12}$/.test(String(timestamp))) return { ok: false, motivo: 'fecha-invalida' };
  if (Math.abs(ahora / 1000 - Number(timestamp)) > TOLERANCIA_SEGUNDOS) return { ok: false, motivo: 'fuera-de-tiempo' };
  let clave;
  try {
    clave = Buffer.from(String(secreto).replace(/^whsec_/, ''), 'base64');
  } catch {
    return { ok: false, motivo: 'secreto-invalido' };
  }
  if (!clave.length) return { ok: false, motivo: 'secreto-invalido' };
  const hmac = createHmac('sha256', clave);
  hmac.update(`${id}.${timestamp}.`);
  hmac.update(Buffer.isBuffer(cuerpo) ? cuerpo : Buffer.from(String(cuerpo), 'utf8'));
  const esperada = hmac.digest();
  const coincide = String(firma).split(' ').some((parte) => {
    const [version, valor] = parte.split(',');
    if (version !== 'v1' || !valor) return false;
    const dada = Buffer.from(valor, 'base64');
    return dada.length === esperada.length && timingSafeEqual(dada, esperada);
  });
  return coincide ? { ok: true } : { ok: false, motivo: 'firma-no-coincide' };
}

/** Firma un cuerpo como lo hace Svix (para pruebas y diagnóstico). */
export function firmarSvix({ secreto, id, timestamp, cuerpo }) {
  const clave = Buffer.from(String(secreto).replace(/^whsec_/, ''), 'base64');
  const hmac = createHmac('sha256', clave);
  hmac.update(`${id}.${timestamp}.`);
  hmac.update(Buffer.isBuffer(cuerpo) ? cuerpo : Buffer.from(String(cuerpo), 'utf8'));
  return `v1,${hmac.digest('base64')}`;
}

export const huellaDe = (cuerpo) => createHash('sha256').update(cuerpo).digest('hex');

const corto = (t, max) => {
  const s = String(t ?? '').replace(/\s+/g, ' ').trim();
  return s ? s.slice(0, max) : null;
};

/** La página del enlace, sin consulta ni fragmento (pueden llevar tokens). */
export function enlaceSeguro(link) {
  if (!link) return null;
  try {
    const u = new URL(String(link));
    if (!['http:', 'https:'].includes(u.protocol)) return null;
    return `${u.origin}${u.pathname}`.slice(0, 500);
  } catch {
    return null;
  }
}

function campanaDe(tags) {
  if (!tags) return null;
  if (Array.isArray(tags)) {
    const t = tags.find((x) => ['campana', 'campaign'].includes(x?.name));
    return corto(t?.value, 120);
  }
  return corto(tags.campana ?? tags.campaign, 120);
}

function detalleDe(tipo, data) {
  if (tipo === 'rebote') {
    return { tipo: corto(data.bounce?.type, 40), subtipo: corto(data.bounce?.subType, 60), mensaje: corto(data.bounce?.message, 300) };
  }
  if (tipo === 'fallido') return { motivo: corto(data.failed?.reason ?? data.failed?.message, 300) };
  if (tipo === 'suprimido') return { tipo: corto(data.suppressed?.type, 40), mensaje: corto(data.suppressed?.message, 300) };
  return {};
}

/** Qué supresión produce un evento, si alguna. */
export function supresionDeEvento(tipo, data = {}) {
  if (tipo === 'queja') return 'queja';
  if (tipo === 'rebote') return String(data.bounce?.type || '').toLowerCase() === 'permanent' ? 'rebote' : null;
  if (tipo === 'suprimido') return /complain/i.test(String(data.suppressed?.type || '')) ? 'queja' : 'rebote';
  return null;
}

/**
 * Registra un aviso de Resend ya verificado.
 * @returns {{ ignorado?: boolean, repetido?: boolean, registrados?: number, suprimidos?: number }}
 */
export async function registrarEvento(db, aviso, { eventoId, huella }) {
  const tipo = TIPOS_DE_EVENTO[aviso?.type];
  if (!tipo) return { ignorado: true };
  const data = aviso.data || {};
  const destinatarios = [...new Set((Array.isArray(data.to) ? data.to : [data.to]).map(normalizarCorreo).filter(Boolean))];
  if (!destinatarios.length) return { ignorado: true };
  const fecha = new Date(aviso.created_at || data.created_at || Date.now());
  const ocurrido = Number.isNaN(fecha.getTime()) ? new Date() : fecha;
  const supresion = supresionDeEvento(tipo, data);

  return db.tx(async (t) => {
    let registrados = 0;
    let suprimidos = 0;
    for (const correo of destinatarios) {
      const { rows } = await t.query(
        `INSERT INTO crm_correo_eventos (evento_id, tipo, resend_id, correo, asunto, enlace, campana, detalle, huella, ocurrido_el)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
         ON CONFLICT (evento_id, correo) DO NOTHING
         RETURNING id`,
        [
          String(eventoId).slice(0, 200), tipo, corto(data.email_id, 200), correo, corto(data.subject, 300),
          tipo === 'clic' ? enlaceSeguro(data.click?.link) : null, campanaDe(data.tags),
          JSON.stringify(detalleDe(tipo, data)), huella, ocurrido,
        ],
      );
      if (!rows.length) continue; // aviso repetido: sus efectos ya se aplicaron
      registrados += 1;
      if (!supresion) continue;
      // Un rebote o una queja pesan más que una baja: la reemplazan.
      await t.query(
        `INSERT INTO correos_bajas (correo, origen) VALUES ($1, $2)
         ON CONFLICT (correo) DO UPDATE SET origen = EXCLUDED.origen, created_at = NOW()
          WHERE correos_bajas.origen NOT IN ('rebote', 'queja')`,
        [correo, supresion],
      );
      await t.query(
        'UPDATE solicitudes SET acepta_novedades = FALSE, updated_at = NOW() WHERE lower(correo) = $1 AND acepta_novedades',
        [correo],
      );
      await t.query(
        'UPDATE comunidad_inscripciones SET acepta_novedades = FALSE, updated_at = NOW() WHERE correo = $1 AND acepta_novedades',
        [correo],
      );
      const { rows: [baja] } = await t.query('SELECT origen, created_at FROM correos_bajas WHERE correo = $1', [correo]);
      const motivo = ['rebote', 'queja'].includes(baja.origen) ? baja.origen : supresion;
      await t.query(
        `UPDATE crm_contactos SET suprimido = $2::text, suprimido_el = $3, updated_at = NOW()
          WHERE correo = $1 AND suprimido IS DISTINCT FROM $2::text`,
        [correo, motivo, baja.created_at],
      );
      suprimidos += 1;
    }
    return registrados ? { registrados, suprimidos } : { repetido: true };
  });
}
