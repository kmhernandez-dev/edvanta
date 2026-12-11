/**
 * ============================================================
 *  correo-eventos.js — POST /api/correos/eventos
 *
 *  El webhook de Resend (eventos de correo). Configuración en Resend:
 *  Webhooks → Add endpoint → https://edvanta.co/api/correos/eventos,
 *  eventos email.* ; su «Signing secret» (whsec_…) va en Coolify como
 *  RESEND_WEBHOOK_SECRET. Sin esa variable responde 503 y no guarda nada.
 *
 *  Lee el cuerpo crudo: la firma se calcula sobre los bytes exactos, por
 *  eso server.js no pasa esta ruta por el parser JSON general.
 *
 *  Respuestas: 200 registrado o ignorado · 401 firma no válida ·
 *  400 JSON no válido · 503 sin secreto · 500 si la base falla (Resend
 *  reintenta). Nunca devuelve datos.
 * ============================================================
 */
import express from 'express';
import { huellaDe, registrarEvento, verificarFirmaSvix } from '../lib/aula/correo-eventos.js';

export function crearRutaDeEventos({ db, secreto, ahora = () => Date.now() }) {
  const router = express.Router();

  router.post('/', express.raw({ type: () => true, limit: '256kb' }), async (req, res) => {
    if (!secreto) return res.status(503).json({ error: 'Webhook sin configurar' });
    const cuerpo = Buffer.isBuffer(req.body) ? req.body : Buffer.alloc(0);
    const eventoId = req.get('svix-id');
    const firma = verificarFirmaSvix({
      secreto,
      id: eventoId,
      timestamp: req.get('svix-timestamp'),
      firma: req.get('svix-signature'),
      cuerpo,
      ahora: ahora(),
    });
    if (!firma.ok) {
      console.warn(JSON.stringify({ level: 'warn', msg: 'Evento de correo rechazado', motivo: firma.motivo }));
      return res.status(401).json({ error: 'Firma no válida' });
    }
    let aviso;
    try {
      aviso = JSON.parse(cuerpo.toString('utf8'));
    } catch {
      return res.status(400).json({ error: 'JSON no válido' });
    }
    try {
      await registrarEvento(db, aviso, { eventoId, huella: huellaDe(cuerpo) });
      return res.json({ ok: true });
    } catch (e) {
      console.error(JSON.stringify({ level: 'error', msg: 'No se registró un evento de correo', error: e.message }));
      return res.status(500).json({ error: 'No se registró' });
    }
  });

  return router;
}
