/**
 * ============================================================
 *  correos-novedades.js — /api/correos/novedades
 *
 *   GET   muestra el texto de la autorización con un botón. No registra
 *         nada: los filtros de seguridad del correo (Outlook, antivirus)
 *         abren los enlaces solos.
 *   POST  registra el permiso con su evidencia (lib/aula/permiso-novedades.js).
 *
 *  El enlace lleva el id del envío y su firma: sin el correo de la persona
 *  en la dirección.
 * ============================================================
 */
import { Router } from 'express';
import { esc } from '../lib/aula/correo-diseno.js';
import { clientIp } from '../lib/aula/security.js';
import { AUTORIZACION, registrarPermiso, verificarFirmaDeNovedades } from '../lib/aula/permiso-novedades.js';
import { pagina } from './correos-baja.js';

export function crearRutasDeNovedades({ db, secreto, siteUrl = 'https://edvanta.co' }) {
  const router = Router();
  const sitio = String(siteUrl).replace(/\/+$/, '');
  const leer = (req) => ({ id: String(req.query.i ?? ''), firma: String(req.query.t ?? '') });
  const invalido = (res) => res.status(400).type('html').send(pagina({
    sitio,
    titulo: 'Este enlace no es válido',
    texto: 'Puede estar incompleto. Copia el enlace completo del correo o escríbenos por WhatsApp al +57 300 633 2244.',
  }));

  router.get('/novedades', (req, res) => {
    res.set('Cache-Control', 'no-store');
    const { id, firma } = leer(req);
    if (!verificarFirmaDeNovedades(id, firma, secreto)) return invalido(res);
    return res.type('html').send(pagina({
      sitio,
      titulo: '¿Quieres seguir recibiendo novedades de Edvanta?',
      texto: `${esc(AUTORIZACION.texto)} <a href="${sitio}/tratamiento-de-datos">Leer la política</a>.`,
      formulario: `<form method="post" action="?i=${id}&amp;t=${firma}"><button type="submit">Sí, quiero seguir recibiéndolas</button></form>`,
    }));
  });

  router.post('/novedades', async (req, res) => {
    res.set('Cache-Control', 'no-store');
    const { id, firma } = leer(req);
    if (!verificarFirmaDeNovedades(id, firma, secreto)) return invalido(res);
    try {
      const r = await registrarPermiso(db, Number(id), { ip: clientIp(req), agente: req.get('user-agent') || null });
      if (!r.ok) return invalido(res);
      if (r.prueba) {
        return res.type('html').send(pagina({
          sitio,
          titulo: 'Prueba: así termina la confirmación',
          texto: 'Este enlace es de un correo de prueba, así que no se registró ningún permiso. A quien reciba el correo real, esta página le confirma que seguirá recibiendo rutas gratuitas y novedades.',
        }));
      }
      return res.type('html').send(pagina({
        sitio,
        titulo: 'Listo, seguirás recibiendo novedades',
        texto: `Gracias. Te enviaremos rutas gratuitas, novedades y ofertas de cursos para tu perfil. Si cambias de opinión, cada correo trae un enlace para dejar de recibirlos. Mientras tanto, puedes ver los cursos en <a href="${sitio}/cursos">edvanta.co/cursos</a>.`,
      }));
    } catch (e) {
      console.error(JSON.stringify({ level: 'error', msg: 'No se registró un permiso de novedades', error: e.message }));
      return res.status(500).type('html').send(pagina({
        sitio,
        titulo: 'No pudimos registrar tu respuesta',
        texto: 'Inténtalo de nuevo en un momento o escríbenos por WhatsApp al +57 300 633 2244.',
      }));
    }
  });

  return router;
}
