/**
 * ============================================================
 *  lib/resend.js — Helper de envío de emails vía Resend API
 *
 *  Usa fetch directo contra https://api.resend.com/emails.
 *  Sin dependencias extra.
 *
 *  Variables esperadas:
 *    RESEND_API_KEY   — clave de tu cuenta Resend
 *    FROM_EMAIL       — ej. "Biblioteca KH <hola@edvanta.co>"
 *    NOTIFY_EMAIL     — correo donde Karla recibe los leads
 * ============================================================
 */

const RESEND_URL = 'https://api.resend.com/emails';

/**
 * Devuelve un remitente con el mismo correo verificado de FROM_EMAIL pero con
 * otro nombre visible. Ej: FROM_EMAIL="Biblioteca KH <contact@edvanta.co>" →
 * fromWithName('Feliz Sin Tiroides') = "Feliz Sin Tiroides <contact@edvanta.co>".
 */
export function fromWithName(displayName) {
  const raw = (process.env.FROM_EMAIL || '').trim();
  if (!raw) return '';
  const match = raw.match(/<([^>]+)>/);
  const address = match ? match[1].trim() : raw;
  return `${displayName} <${address}>`;
}

/** Etiquetas de Resend: nombre y valor solo con letras, números, _ y -. */
function etiquetasDeResend(tags) {
  if (!Array.isArray(tags)) return [];
  const limpia = (v) => String(v ?? '').replace(/[^A-Za-z0-9_-]/g, '_').slice(0, 256);
  return tags
    .filter((t) => t && t.name && t.value !== undefined && t.value !== null)
    .map((t) => ({ name: limpia(t.name), value: limpia(t.value) }))
    .slice(0, 10);
}

/**
 * Envía un email vía Resend y devuelve { ok, id }: el id es el que Resend
 * asigna al correo y el que traen sus webhooks (data.email_id); con él el
 * CRM une cada envío con lo que pasó después (entregado, abierto, rebote…).
 * Nunca lanza.
 */
export async function enviarCorreo({ to, subject, html, from, headers, tags }) {
  const apiKey = process.env.RESEND_API_KEY;
  const defaultFrom = process.env.FROM_EMAIL;
  const finalFrom = from || defaultFrom;

  if (!apiKey || !finalFrom) {
    console.warn('[resend] Falta RESEND_API_KEY o FROM_EMAIL, no se envió:', subject);
    return { ok: false, id: null };
  }

  const etiquetas = etiquetasDeResend(tags);
  try {
    const res = await fetch(RESEND_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: finalFrom,
        to: Array.isArray(to) ? to : [to],
        subject,
        html,
        // Encabezados opcionales, p. ej. List-Unsubscribe en los correos comerciales.
        ...(headers && Object.keys(headers).length ? { headers } : {}),
        ...(etiquetas.length ? { tags: etiquetas } : {}),
      }),
    });

    if (!res.ok) {
      const text = await res.text();
      console.error('[resend] Error:', res.status, text);
      return { ok: false, id: null };
    }
    let id = null;
    try {
      const data = await res.json();
      id = typeof data?.id === 'string' && data.id ? data.id.slice(0, 200) : null;
    } catch { /* respuesta sin cuerpo: el correo salió igual */ }
    return { ok: true, id };
  } catch (e) {
    console.error('[resend] Excepción:', e.message);
    return { ok: false, id: null };
  }
}

/**
 * Envía un email vía Resend. Devuelve true si OK, false si falló.
 * Nunca lanza: las funciones de routes deben poder continuar
 * aunque el correo no se envíe.
 */
export async function sendEmail(mensaje) {
  return (await enviarCorreo(mensaje)).ok;
}
