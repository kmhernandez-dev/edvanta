/**
 * ============================================================
 *  bajas.js — Dejar de recibir correos comerciales, con un clic
 *
 *  Ley 1581 de 2012 (art. 8, lit. e) y la política de datos del sitio:
 *  quien autorizó novedades puede revocarlo cuando quiera, y se respeta
 *  de inmediato.
 *
 *  Cada correo comercial lleva su propio enlace:
 *    /api/correos/baja?i=<id del envío>&t=<firma>
 *  El id es la fila de embudo_correos de ese envío: la dirección no
 *  lleva el correo de la persona, así no queda en registros ni en la
 *  analítica. La firma (HMAC-SHA256) impide dar de baja a otra persona
 *  cambiando el número. La clave es BAJAS_SECRET o, si no existe,
 *  JWT_SECRET, con un prefijo propio para que la firma no sirva para
 *  nada más.
 *
 *  La baja:
 *   · queda en correos_bajas: ninguna campaña vuelve a escribirle;
 *   · apaga acepta_novedades en sus solicitudes e inscripciones, así
 *     tampoco recibe el correo mensual de novedades.
 *  Los correos de sus cursos y pagos (inscripción, certificado) siguen
 *  llegando: no son comerciales, responden a algo que la persona hizo.
 * ============================================================
 */
import { createHmac, timingSafeEqual } from 'node:crypto';

const PREFIJO = 'edvanta-baja-v1:';
const LARGO_FIRMA = 32;

export function secretoDeBajas(env = process.env) {
  return env.BAJAS_SECRET || env.JWT_SECRET || null;
}

export function firmaDeBaja(id, secreto) {
  if (!secreto) throw new Error('Falta el secreto para firmar los enlaces de baja (BAJAS_SECRET o JWT_SECRET).');
  return createHmac('sha256', String(secreto)).update(`${PREFIJO}${id}`).digest('base64url').slice(0, LARGO_FIRMA);
}

export function verificarFirmaDeBaja(id, firma, secreto) {
  if (!secreto || !/^\d{1,15}$/.test(String(id ?? '')) || typeof firma !== 'string' || firma.length !== LARGO_FIRMA) return false;
  const esperada = Buffer.from(firmaDeBaja(String(id), secreto));
  const dada = Buffer.from(firma);
  return esperada.length === dada.length && timingSafeEqual(esperada, dada);
}

export function enlaceDeBaja(siteUrl, id, secreto) {
  const sitio = String(siteUrl || 'https://edvanta.co').replace(/\/+$/, '');
  return `${sitio}/api/correos/baja?i=${id}&t=${firmaDeBaja(id, secreto)}`;
}

/**
 * Registra la baja de quien recibió el envío `id` (fila de embudo_correos).
 * Devuelve { ok: false } si ese envío no existe. Un envío de prueba
 * (plantilla prueba-de-campana) muestra el camino sin registrar nada.
 */
export async function registrarBaja(db, id, { origen = 'enlace' } = {}) {
  const { rows } = await db.query('SELECT correo, plantilla FROM embudo_correos WHERE id = $1', [id]);
  if (!rows.length) return { ok: false };
  if (rows[0].plantilla === 'prueba-de-campana') return { ok: true, prueba: true };
  const correo = String(rows[0].correo).trim().toLowerCase();
  await db.query(
    `INSERT INTO correos_bajas (correo, origen) VALUES ($1, $2)
     ON CONFLICT (correo) DO UPDATE SET origen = EXCLUDED.origen, created_at = NOW()`,
    [correo, origen],
  );
  await db.query(
    'UPDATE solicitudes SET acepta_novedades = FALSE, updated_at = NOW() WHERE lower(correo) = $1 AND acepta_novedades',
    [correo],
  );
  await db.query(
    'UPDATE comunidad_inscripciones SET acepta_novedades = FALSE, updated_at = NOW() WHERE correo = $1 AND acepta_novedades',
    [correo],
  );
  return { ok: true };
}
