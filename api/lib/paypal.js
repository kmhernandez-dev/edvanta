/**
 * ============================================================
 *  paypal.js — Cobro de cursos con PayPal (Orders API v2), en dólares
 *
 *  29-nov-2026, decisión de Karla: PayPal al lado de Mercado Pago, con
 *  precios fijos en USD (PayPal no cobra en pesos colombianos).
 *
 *  Flujo por redirección (sin el SDK de JavaScript, así no cambia la CSP):
 *  1. El aula crea la orden (POST /v2/checkout/orders, intent CAPTURE)
 *     con el precio que pone el servidor y custom_id = la referencia del
 *     pago; PayPal devuelve el enlace «payer-action».
 *  2. La persona aprueba en PayPal y vuelve a return_url con ?token=<orden>.
 *  3. El aula captura (POST /v2/checkout/orders/{id}/capture). Con la
 *     captura COMPLETED se aprueba el certificado (y el curso completo).
 *  4. El webhook PAYMENT.CAPTURE.COMPLETED es el respaldo si la persona
 *     no vuelve; la firma se verifica con /v1/notifications/verify-webhook-signature.
 *
 *  Variables: PAYPAL_ENV (sandbox | live; por defecto sandbox),
 *  PAYPAL_CLIENT_ID, PAYPAL_CLIENT_SECRET, PAYPAL_WEBHOOK_ID, y los
 *  precios PAYPAL_USD_OFERTA (15) y PAYPAL_USD_LISTA (50).
 * ============================================================
 */

const BASES = { sandbox: 'https://api-m.sandbox.paypal.com', live: 'https://api-m.paypal.com' };

/** El ambiente: solo «live» cobra de verdad. */
export const ambientePayPal = (env = process.env) => (String(env.PAYPAL_ENV || '').trim().toLowerCase() === 'live' ? 'live' : 'sandbox');

/** ¿Está configurado PayPal? Sin id y secreto el botón no se ofrece. */
export const payPalActivo = (env = process.env) => Boolean(env.PAYPAL_CLIENT_ID && env.PAYPAL_CLIENT_SECRET);

/**
 * Precio fijo en dólares de un curso con certificado. El precio en pesos
 * dice si rige la oferta (60.000 o 65.000) o el de lista (199.000).
 */
export function precioUsd(precioCop, env = process.env) {
  const oferta = Number(env.PAYPAL_USD_OFERTA) > 0 ? Number(env.PAYPAL_USD_OFERTA) : 15;
  const lista = Number(env.PAYPAL_USD_LISTA) > 0 ? Number(env.PAYPAL_USD_LISTA) : 50;
  return Number(precioCop) >= 100000 ? lista : oferta;
}

const usd = (n) => Number(n).toFixed(2);

/** El cuerpo de la orden (función pura: la prueban sin red). */
export function cuerpoDeOrden({ referencia, items, returnUrl, cancelUrl }) {
  const total = items.reduce((s, i) => s + Number(i.usd) * i.quantity, 0);
  return {
    intent: 'CAPTURE',
    purchase_units: [{
      reference_id: referencia,
      custom_id: referencia,
      invoice_id: referencia,
      description: items.length === 1 ? String(items[0].title).slice(0, 127) : 'Cursos de Edvanta',
      soft_descriptor: 'EDVANTA',
      amount: { currency_code: 'USD', value: usd(total), breakdown: { item_total: { currency_code: 'USD', value: usd(total) } } },
      items: items.map((i) => ({
        name: String(i.title).slice(0, 127),
        sku: String(i.id).slice(0, 127),
        quantity: String(i.quantity),
        category: 'DIGITAL_GOODS',
        unit_amount: { currency_code: 'USD', value: usd(i.usd) },
      })),
    }],
    payment_source: {
      paypal: {
        experience_context: {
          brand_name: 'Edvanta',
          locale: 'es-XC',
          shipping_preference: 'NO_SHIPPING',
          user_action: 'PAY_NOW',
          return_url: returnUrl,
          cancel_url: cancelUrl,
        },
      },
    },
  };
}

/** Cliente de PayPal. `fetchFn` se reemplaza en las pruebas. */
export function crearClientePayPal({ env = process.env, fetchFn = globalThis.fetch } = {}) {
  if (!payPalActivo(env)) return null;
  const base = BASES[ambientePayPal(env)];
  let token = null;
  let vence = 0;

  async function pedir(ruta, { method = 'GET', body, headers = {} } = {}) {
    const r = await fetchFn(`${base}${ruta}`, {
      method,
      headers: { 'Content-Type': 'application/json', ...headers },
      body: body === undefined ? undefined : (typeof body === 'string' ? body : JSON.stringify(body)),
      signal: AbortSignal.timeout(15000),
    });
    const texto = await r.text();
    let json = null;
    try { json = texto ? JSON.parse(texto) : null; } catch { json = null; }
    if (!r.ok) {
      const e = new Error(`PayPal respondió ${r.status}${json?.name ? ` (${json.name})` : ''}`);
      e.status = r.status;
      e.detalle = json;
      throw e;
    }
    return json;
  }

  async function accessToken() {
    if (token && Date.now() < vence) return token;
    const basic = Buffer.from(`${env.PAYPAL_CLIENT_ID}:${env.PAYPAL_CLIENT_SECRET}`).toString('base64');
    const j = await pedir('/v1/oauth2/token', {
      method: 'POST',
      headers: { Authorization: `Basic ${basic}`, 'Content-Type': 'application/x-www-form-urlencoded' },
      body: 'grant_type=client_credentials',
    });
    token = j.access_token;
    vence = Date.now() + Math.max(60, Number(j.expires_in || 0) - 120) * 1000;
    return token;
  }

  const autorizado = async (ruta, opciones = {}) => pedir(ruta, {
    ...opciones,
    headers: { Authorization: `Bearer ${await accessToken()}`, ...(opciones.headers || {}) },
  });

  return {
    ambiente: ambientePayPal(env),
    /** Crea la orden; devuelve { id, aprobarUrl }. */
    async crearOrden(cuerpo, { idempotencia } = {}) {
      const j = await autorizado('/v2/checkout/orders', {
        method: 'POST', body: cuerpo, headers: idempotencia ? { 'PayPal-Request-Id': idempotencia } : {},
      });
      const aprobarUrl = (j?.links || []).find((l) => l.rel === 'payer-action' || l.rel === 'approve')?.href || null;
      return { id: j?.id || null, estado: j?.status || null, aprobarUrl };
    },
    /** Captura la orden aprobada; devuelve { estado, capturaId, referencia, monto }. */
    async capturarOrden(ordenId) {
      const id = encodeURIComponent(String(ordenId));
      let j;
      try {
        j = await autorizado(`/v2/checkout/orders/${id}/capture`, { method: 'POST', body: '{}', headers: { 'PayPal-Request-Id': `captura-${ordenId}` } });
      } catch (e) {
        // Ya capturada (otra pestaña o el webhook): se consulta la orden.
        if (e?.detalle?.details?.some?.((d) => d.issue === 'ORDER_ALREADY_CAPTURED')) j = await autorizado(`/v2/checkout/orders/${id}`);
        else throw e;
      }
      return resumenDeOrden(j);
    },
    /** ¿El aviso viene de PayPal? Usa PAYPAL_WEBHOOK_ID. */
    async verificarAviso(headers, evento) {
      if (!env.PAYPAL_WEBHOOK_ID) return false;
      const h = (n) => headers[n] || headers[n.toLowerCase()];
      const j = await autorizado('/v1/notifications/verify-webhook-signature', {
        method: 'POST',
        body: {
          auth_algo: h('paypal-auth-algo'),
          cert_url: h('paypal-cert-url'),
          transmission_id: h('paypal-transmission-id'),
          transmission_sig: h('paypal-transmission-sig'),
          transmission_time: h('paypal-transmission-time'),
          webhook_id: env.PAYPAL_WEBHOOK_ID,
          webhook_event: evento,
        },
      });
      return j?.verification_status === 'SUCCESS';
    },
  };
}

/** De una orden de PayPal: estado, id de la captura y referencia. */
export function resumenDeOrden(orden) {
  const pu = orden?.purchase_units?.[0] || {};
  const captura = pu?.payments?.captures?.[0] || null;
  return {
    estado: captura?.status || orden?.status || null,
    capturaId: captura?.id || null,
    referencia: captura?.custom_id || pu?.custom_id || pu?.reference_id || null,
    monto: captura?.amount?.value ? Number(captura.amount.value) : null,
  };
}
