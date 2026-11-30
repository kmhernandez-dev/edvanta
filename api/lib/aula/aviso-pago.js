/**
 * Correo «tu certificado ya está pagado» (una vez por curso), para los
 * pagos aprobados con PayPal. Es lo mismo que hace el webhook de Mercado
 * Pago (routes/mp-webhook.js), que por ahora conserva su copia.
 */
import { fromWithName, sendEmail } from '../resend.js';
import { enviarCorreoEmbudo } from './correos-embudo.js';
import { emitirYAvisar } from './certificado-automatico.js';

export async function avisarCertificadosPagados(aulaDb, aprobados, { mailer = null, siteUrl = process.env.SITE_URL || 'https://edvanta.co' } = {}) {
  const sitio = String(siteUrl).replace(/\/+$/, '');
  const correo = mailer || { send: ({ to, subject, html }) => sendEmail({ to, subject, html, from: fromWithName('Edvanta') || undefined }) };
  for (const a of aprobados || []) {
    // Si el curso ya está completo, el certificado se emite ahora y el
    // correo es el del certificado emitido (certificado-automatico.js).
    try {
      if (await emitirYAvisar(aulaDb, a.userId, a.courseId, { mailer: correo, siteUrl: sitio })) continue;
    } catch (e) {
      console.error(JSON.stringify({ level: 'error', msg: 'No se pudo emitir el certificado al pagar', userId: a.userId, courseId: a.courseId, error: e.message }));
    }
    const { rows } = await aulaDb.query(
      `SELECT u.email, u.first_name, c.id AS course_id, c.title,
              (SELECT ps.slug FROM public_slugs ps WHERE ps.entity = 'aula' AND ps.entity_id = c.id AND ps.is_current LIMIT 1) AS slug
         FROM aula_users u, aula_courses c WHERE u.id = $1 AND c.id = $2`,
      [a.userId, a.courseId],
    );
    const f = rows[0];
    if (!f) continue;
    await enviarCorreoEmbudo(aulaDb, correo, {
      correo: f.email,
      plantilla: 'certificado-pagado',
      clave: String(f.course_id),
      datos: { nombre: f.first_name, curso: f.title, cursoUrl: `${sitio}/aula/${f.slug || `curso/${f.course_id}`}`, siteUrl: sitio },
    });
  }
}
