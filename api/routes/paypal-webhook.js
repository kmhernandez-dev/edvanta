/**
 * POST /api/paypal-webhook
 *
 * Respaldo del pago con PayPal (lib/paypal.js): si la persona pagó y no
 * volvió a la página, PAYMENT.CAPTURE.COMPLETED aprueba su curso igual.
 * La firma se verifica con PayPal (PAYPAL_WEBHOOK_ID); un aviso que no
 * se puede verificar no aprueba nada. Siempre responde rápido.
 */
import { pool } from '../db.js';
import { fromPgPool } from '../lib/aula/db.js';
import { confirmarPagoPayPal } from '../lib/aula/checkout.js';
import { avisarCertificadosPagados } from '../lib/aula/aviso-pago.js';
import { crearClientePayPal } from '../lib/paypal.js';

export function crearWebhookPayPal({ paypal = undefined, db = null, log = console } = {}) {
  return async function paypalWebhookRoute(req, res) {
    try {
      const cliente = paypal !== undefined ? paypal : crearClientePayPal();
      const evento = req.body || {};
      if (!cliente) return res.status(200).send('ok');
      const valido = await cliente.verificarAviso(req.headers || {}, evento).catch((e) => {
        log.error(JSON.stringify({ level: 'error', msg: 'No se pudo verificar el aviso de PayPal', error: e.message }));
        return false;
      });
      if (!valido) return res.status(400).send('aviso no verificado');
      if (evento.event_type !== 'PAYMENT.CAPTURE.COMPLETED') return res.status(200).send('ok');

      const captura = evento.resource || {};
      const resumen = { estado: captura.status, capturaId: captura.id || null, referencia: captura.custom_id || null };
      const ordenId = captura?.supplementary_data?.related_ids?.order_id || '';
      const aulaDb = db || fromPgPool(pool);
      const r = await confirmarPagoPayPal(aulaDb, { ordenId, resumen });
      if (r.aprobados.length) {
        log.log(`[paypal-webhook] ${r.aprobados.length} curso(s) pagado(s) con la captura ${resumen.capturaId}`);
        try { await avisarCertificadosPagados(aulaDb, r.aprobados); } catch (e) { log.error('[paypal-webhook] correo:', e.message); }
      }
      return res.status(200).send('ok');
    } catch (e) {
      log.error('[paypal-webhook] Error inesperado:', e);
      return res.status(200).send('ok');
    }
  };
}
