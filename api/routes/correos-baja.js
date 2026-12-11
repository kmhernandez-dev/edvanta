/**
 * ============================================================
 *  correos-baja.js — /api/correos/baja
 *
 *   GET   muestra la confirmación con un botón. No da de baja: los
 *         filtros de seguridad del correo (Outlook, antivirus) abren
 *         los enlaces solos, y una baja que nadie pidió también es un
 *         error.
 *   POST  da de baja. Lo usan el botón de la página y el «Cancelar
 *         suscripción» de Gmail o Apple Mail (List-Unsubscribe-Post,
 *         RFC 8058), que no pasa por la página.
 *
 *  El enlace lleva el id del envío y su firma (lib/aula/bajas.js): sin
 *  el correo de la persona en la dirección.
 * ============================================================
 */
import { Router } from 'express';
import { registrarBaja, verificarFirmaDeBaja } from '../lib/aula/bajas.js';

// También la usa routes/correos-novedades.js: las dos páginas se ven igual.
export const pagina = ({ sitio, titulo, texto, formulario = '' }) => `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow">
<title>${titulo} · Edvanta</title>
<style>
body{margin:0;background:#F2F4F7;font-family:Inter,'Segoe UI',Roboto,Arial,sans-serif;color:#3C4658}
main{max-width:520px;margin:48px auto;background:#fff;border:1px solid #E3E7EE;border-radius:10px;padding:32px}
h1{margin:0 0 12px;font-size:22px;line-height:30px;color:#14213D}
p{font-size:16px;line-height:26px;margin:0 0 18px}
button{background:#0F2557;color:#fff;border:0;border-radius:6px;padding:13px 24px;font-size:15px;font-weight:600;cursor:pointer}
a{color:#1F4FB0}
.pie{font-size:13px;line-height:20px;color:#6B7488;margin:24px 0 0}
</style></head>
<body><main>
<h1>${titulo}</h1>
<p>${texto}</p>
${formulario}
<p class="pie">Edvanta · Educación farmacéutica · <a href="${sitio}/tratamiento-de-datos">Tratamiento de datos</a></p>
</main></body></html>`;

export function crearRutasDeBajas({ db, secreto, siteUrl = 'https://edvanta.co' }) {
  const router = Router();
  const sitio = String(siteUrl).replace(/\/+$/, '');
  const leer = (req) => ({ id: String(req.query.i ?? ''), firma: String(req.query.t ?? '') });
  const invalido = (res) => res.status(400).type('html').send(pagina({
    sitio,
    titulo: 'Este enlace no es válido',
    texto: 'Puede estar incompleto. Copia el enlace completo del correo o escríbenos por WhatsApp al +57 300 633 2244 y te damos de baja.',
  }));

  router.get('/baja', (req, res) => {
    res.set('Cache-Control', 'no-store');
    const { id, firma } = leer(req);
    if (!verificarFirmaDeBaja(id, firma, secreto)) return invalido(res);
    return res.type('html').send(pagina({
      sitio,
      titulo: '¿Dejar de recibir nuestros correos?',
      texto: 'Dejarás de recibir novedades y ofertas de Edvanta. Los correos de tus cursos y tus pagos, como la inscripción o el certificado, siguen llegando.',
      formulario: `<form method="post" action="?i=${id}&amp;t=${firma}"><button type="submit">Sí, dejar de recibirlos</button></form>`,
    }));
  });

  router.post('/baja', async (req, res) => {
    res.set('Cache-Control', 'no-store');
    const { id, firma } = leer(req);
    if (!verificarFirmaDeBaja(id, firma, secreto)) return invalido(res);
    try {
      // Sin Origin: lo pidió el cliente de correo (un clic), no la página.
      const r = await registrarBaja(db, Number(id), { origen: req.get('origin') ? 'enlace' : 'un-clic' });
      if (!r.ok) return invalido(res);
      if (r.prueba) {
        return res.type('html').send(pagina({
          sitio,
          titulo: 'Prueba: así termina la baja',
          texto: 'Este enlace es de un correo de prueba, así que no se registró nada. A quien reciba el correo real, esta página le confirma que no le enviaremos más novedades ni ofertas.',
        }));
      }
      return res.type('html').send(pagina({
        sitio,
        titulo: 'Listo, ya no recibirás estos correos',
        texto: `Registramos tu solicitud y no te enviaremos más novedades ni ofertas. Si cambias de opinión, puedes volver a pedirlas en <a href="${sitio}">edvanta.co</a>.`,
      }));
    } catch (e) {
      console.error(JSON.stringify({ level: 'error', msg: 'No se registró una baja', error: e.message }));
      return res.status(500).type('html').send(pagina({
        sitio,
        titulo: 'No pudimos registrar tu baja',
        texto: 'Inténtalo de nuevo en un momento o escríbenos por WhatsApp al +57 300 633 2244 y te damos de baja.',
      }));
    }
  });

  return router;
}
