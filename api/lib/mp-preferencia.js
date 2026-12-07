/**
 * ============================================================
 *  mp-preferencia.js — Lo que la documentación de Checkout Pro
 *  (Preferences API, Colombia) pide en cada preferencia y en el webhook
 *
 *  Revisado el 29-nov-2026 con la documentación vigente, al pasar a
 *  credenciales de producción:
 *  - Calidad de la integración (mínimo 73 puntos): son obligatorios
 *    external_reference y las notificaciones webhook; se recomienda
 *    mandar los datos del comprador (payer) y de cada ítem (id, title,
 *    description, category_id, quantity, unit_price).
 *  - Categorías de ítem (GET /item_categories): «learnings» para cursos
 *    y capacitaciones; «virtual_goods» para e-books, PDF y archivos.
 *  - IVA en Colombia: si la preferencia no trae `taxes`, Mercado Pago da
 *    por hecho un IVA del 19 % incluido. Quien no es responsable de IVA
 *    manda IVA 0. Es decisión tributaria de Karla: MP_IVA_CERO=si.
 *  - Webhooks: Mercado Pago firma cada aviso (cabecera x-signature,
 *    HMAC-SHA256 con la clave secreta de «Webhooks > Configurar
 *    notificaciones» de la aplicación) y espera respuesta en 22 s.
 * ============================================================
 */
import { WebhookSignatureValidator } from 'mercadopago';

/** Lo que verá el comprador en el extracto de su tarjeta. */
export const DESCRIPTOR = 'EDVANTA';

export const CATEGORIA_CURSO = 'learnings';
export const CATEGORIA_DIGITAL = 'virtual_goods';

const corto = (t, max) => String(t ?? '').replace(/\s+/g, ' ').trim().slice(0, max);

/** Un ítem con los campos que mide la calidad de la integración. */
export function itemMP({ id, title, description, categoria, quantity = 1, unit_price, currency_id = 'COP' }) {
  return {
    id: String(id),
    title: corto(title, 250),
    description: corto(description || title, 250),
    category_id: categoria,
    quantity,
    unit_price,
    currency_id,
  };
}

/** Datos del comprador (si los hay): aceleran el pago y bajan los rechazos. */
export function pagadorMP({ email, nombre, apellido } = {}) {
  const correo = String(email || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) return undefined;
  return {
    email: correo,
    ...(nombre ? { name: corto(nombre, 100) } : {}),
    ...(apellido ? { surname: corto(apellido, 100) } : {}),
  };
}

/**
 * El IVA que viaja en la preferencia. Sin MP_IVA_CERO no se manda nada
 * (Mercado Pago asume el 19 % incluido); con MP_IVA_CERO=si va IVA 0.
 */
export function impuestosMP(env = process.env) {
  return /^(si|sí|1|true)$/i.test(String(env.MP_IVA_CERO || '').trim()) ? [{ type: 'IVA', value: 0 }] : undefined;
}

/**
 * ¿La firma del aviso es de Mercado Pago? Sin clave configurada
 * (MP_WEBHOOK_SECRET) o sin cabecera x-signature (avisos IPN, que no se
 * firman) devuelve null: el webhook igual vuelve a pedir el pago a la API
 * con el Access Token, así que un aviso falso no aprueba nada.
 */
export function firmaDelAviso({ headers = {}, dataId, secret = process.env.MP_WEBHOOK_SECRET } = {}) {
  const xSignature = headers['x-signature'];
  if (!secret || !xSignature) return null;
  try {
    WebhookSignatureValidator.validate({
      xSignature,
      xRequestId: headers['x-request-id'],
      dataId: dataId == null ? null : String(dataId),
      secret,
    });
    return { valida: true };
  } catch (e) {
    return { valida: false, motivo: e?.reason || e?.message || 'firma inválida' };
  }
}
