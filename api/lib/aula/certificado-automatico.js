/**
 * ============================================================
 *  certificado-automatico.js — El certificado se emite solo
 *
 *  Pedido de Karla (30-nov-2026): quien paga no debe pedir el
 *  certificado. Se emite en cuanto se cumplen las dos condiciones:
 *
 *    · el curso está completado, y
 *    · el certificado está pagado (o el curso no lo cobra).
 *
 *  Lo llaman el webhook de Mercado Pago y la captura de PayPal (al
 *  aprobar el pago) y recomputeEnrollment (al completar el curso). Y al
 *  arrancar, una pasada emite los pagados que ya estaban completos.
 *
 *  Sale sin número de documento (es opcional); el nombre es el de la
 *  cuenta. Al emitirse llega el correo «certificado-emitido» con el
 *  código y el enlace de verificación.
 * ============================================================
 */
import { many, one } from './db.js';
import { AulaError } from './http.js';
import { emitirCertificado } from './certificados.js';
import { enviarCorreoEmbudo } from './correos-embudo.js';
import { fromWithName, sendEmail } from '../resend.js';

const mailerPorDefecto = () => ({
  send: ({ to, subject, html }) => sendEmail({ to, subject, html, from: fromWithName('Edvanta') || undefined }),
});

const sitioDe = (siteUrl) => String(siteUrl || process.env.SITE_URL || 'https://edvanta.co').replace(/\/+$/, '');

/**
 * Emite el certificado si ya corresponde. Devuelve el certificado nuevo,
 * o null si falta algo (curso sin completar, sin pago, sin nombre) o si
 * ya estaba emitido o revocado. Nunca lanza por esas razones.
 */
export async function emitirSiCorresponde(db, userId, courseId, { now = new Date() } = {}) {
  const user = await one(db, 'SELECT id, email, first_name, last_name FROM aula_users WHERE id = $1 AND deleted_at IS NULL', [userId]);
  if (!user) return null;
  const previo = await one(
    db,
    `SELECT c.status FROM aula_certificates c JOIN aula_enrollments e ON e.id = c.enrollment_id
      WHERE e.user_id = $1 AND e.course_id = $2 AND e.withdrawn_at IS NULL LIMIT 1`,
    [userId, courseId],
  );
  if (previo?.status === 'emitido' || previo?.status === 'revocado') return null;
  try {
    const certificado = await emitirCertificado(db, user, courseId, { now });
    return certificado ? { certificado, user } : null;
  } catch (e) {
    if (e instanceof AulaError) return null;
    throw e;
  }
}

/** Emite si corresponde y, si se emitió, manda el correo con el código. */
export async function emitirYAvisar(db, userId, courseId, { mailer = null, siteUrl = null, now = new Date() } = {}) {
  const r = await emitirSiCorresponde(db, userId, courseId, { now });
  if (!r) return null;
  const sitio = sitioDe(siteUrl);
  const curso = await one(
    db,
    `SELECT c.id, c.title,
            (SELECT ps.slug FROM public_slugs ps WHERE ps.entity = 'aula' AND ps.entity_id = c.id AND ps.is_current LIMIT 1) AS slug
       FROM aula_courses c WHERE c.id = $1`,
    [courseId],
  );
  await enviarCorreoEmbudo(db, mailer || mailerPorDefecto(), {
    correo: r.user.email,
    plantilla: 'certificado-emitido',
    clave: String(courseId),
    datos: {
      nombre: r.user.first_name,
      curso: curso?.title || r.certificado.curso,
      codigo: r.certificado.codigo,
      verificarUrl: `${sitio}/certificados/${r.certificado.codigo}`,
      cursoUrl: `${sitio}/aula/${curso?.slug || `curso/${courseId}`}`,
      siteUrl: sitio,
    },
  });
  return r.certificado;
}

/**
 * Pasada al arrancar: certificados pagados de cursos ya completados que
 * nadie emitió (antes había que pedirlos a mano). Solo los pagados: no
 * emite en masa los cursos gratis o asignados por una institución.
 */
export async function emitirPagadosPendientes(db, { mailer = null, siteUrl = null, now = new Date(), log = () => {} } = {}) {
  const filas = await many(
    db,
    `SELECT DISTINCT p.user_id, p.course_id
       FROM aula_certificate_payments p
       JOIN aula_enrollments_v e ON e.user_id = p.user_id AND e.course_id = p.course_id AND e.withdrawn_at IS NULL
      WHERE p.status = 'aprobado' AND e.effective_status = 'completado'
        AND NOT EXISTS (SELECT 1 FROM aula_certificates c WHERE c.enrollment_id = e.id AND c.status IN ('emitido', 'revocado'))`,
  );
  let emitidos = 0;
  for (const f of filas) {
    try {
      if (await emitirYAvisar(db, Number(f.user_id), Number(f.course_id), { mailer, siteUrl, now })) emitidos += 1;
    } catch (e) {
      log({ msg: 'No se pudo emitir un certificado pagado', userId: f.user_id, courseId: f.course_id, error: e.message });
    }
  }
  return { revisados: filas.length, emitidos };
}
