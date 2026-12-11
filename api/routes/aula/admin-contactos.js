/**
 * ============================================================
 *  admin-contactos.js — El CRM de contactos y correos (EDV-CRM-001)
 *
 *  GET  /api/aula/admin/contactos               lista con filtros (50 por página)
 *  GET  /api/aula/admin/contactos/resumen       totales, segmentos, campañas
 *  GET  /api/aula/admin/contactos.csv           la lista filtrada (queda en la bitácora)
 *  POST /api/aula/admin/contactos/sincronizar   sincronizar ahora
 *  POST /api/aula/admin/contactos/importar      cargar una lista CSV: vista previa o, con
 *                                               confirmar y origen, la carga (bitácora)
 *  GET  /api/aula/admin/contactos/importaciones las listas cargadas
 *  GET  /api/aula/admin/contactos/campana-ruta-gratuita         estado de la campaña
 *  POST /api/aula/admin/contactos/campana-ruta-gratuita/prueba  enviarme el correo de prueba
 *  GET  /api/aula/admin/contactos/:id           ficha: permisos, listas, envíos, eventos, cambios
 *  POST /api/aula/admin/contactos/:id           corregir público, profesión, etiquetas o notas (con motivo)
 *  POST /api/aula/admin/contactos/:id/suprimir  baja por solicitud (con motivo; opcional: borrar datos)
 *
 *  Solo administración (requireAdmin en routes/aula/index.js). Las rutas
 *  con nombre van antes de /contactos/:id.
 * ============================================================
 */
import express from 'express';
import { conflict, id as idField, oneOf, route } from '../../lib/aula/http.js';
import { clientIp } from '../../lib/aula/security.js';
import { audit } from '../../lib/aula/audit.js';
import { secretoDeBajas } from '../../lib/aula/bajas.js';
import {
  actualizarContacto, contactosCsv, detalleContacto, listarContactos, resumenCrm, sincronizarContactos, suprimirContacto,
} from '../../lib/aula/crm-contactos.js';
import { importarContactos, listarImportaciones } from '../../lib/aula/crm-importaciones.js';
import {
  CAMPANA_RUTA, RUTAS, cargarAudienciaRuta, configDeRuta, enviarPruebaDeRuta, estadoDeRuta,
} from '../../lib/aula/campana-ruta-gratuita.js';

const FILTROS = ['q', 'publico', 'profesion', 'marca', 'fuente', 'estado', 'interaccion', 'etiqueta', 'area'];
const filtrosDe = (query) => Object.fromEntries(FILTROS.map((k) => [k, query[k] ? String(query[k]) : null]));

export function adminContactosRouter({ mailer = null, siteUrl = 'https://edvanta.co' } = {}) {
  const router = express.Router();

  router.get('/contactos', route(async (req, res) => {
    res.json(await listarContactos(req.aula.db, { ...filtrosDe(req.query), pagina: req.query.pagina }));
  }));

  router.get('/contactos/resumen', route(async (req, res) => {
    const resumen = await resumenCrm(req.aula.db);
    res.json({ ...resumen, webhookConfigurado: Boolean(process.env.RESEND_WEBHOOK_SECRET) });
  }));

  router.get('/contactos.csv', route(async (req, res) => {
    const { csv } = await contactosCsv(req.aula.db, filtrosDe(req.query), { actor: req.aula.user, ip: clientIp(req) });
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="contactos-edvanta-${new Date().toISOString().slice(0, 10)}.csv"`);
    res.setHeader('Cache-Control', 'no-store');
    res.send(`﻿${csv}`);
  }));

  router.post('/contactos/sincronizar', route(async (req, res) => {
    const r = await sincronizarContactos(req.aula.db, { origen: 'manual', actor: req.aula.user });
    if (r.ocupado) throw conflict('Ya hay una sincronización en curso. Intenta de nuevo en un minuto.');
    res.json(r);
  }));

  // ── Listas importadas (crm-importaciones.js) ───────────────
  router.post('/contactos/importar', route(async (req, res) => {
    const r = await importarContactos(req.aula.db, req.body || {}, { actor: req.aula.user, ip: clientIp(req) });
    res.status(r.vistaPrevia ? 200 : 201).json(r);
  }));

  router.get('/contactos/importaciones', route(async (req, res) => {
    res.json({ importaciones: await listarImportaciones(req.aula.db) });
  }));

  // ── Campaña de la ruta gratuita (campana-ruta-gratuita.js) ──
  router.get('/contactos/campana-ruta-gratuita', route(async (req, res) => {
    const db = req.aula.db;
    const aud = await cargarAudienciaRuta(db);
    const estado = await estadoDeRuta(db);
    const { rows } = await db.query(
      'SELECT lower(correo) AS correo FROM embudo_correos WHERE plantilla = $1 AND clave = $2',
      [CAMPANA_RUTA.plantilla, CAMPANA_RUTA.id],
    );
    const ya = new Set(rows.map((r) => r.correo));
    const pendientes = aud.personas.filter((p) => !ya.has(p.correo));
    const porRuta = {};
    for (const p of pendientes) porRuta[p.ruta] = (porRuta[p.ruta] || 0) + 1;
    res.json({
      campana: CAMPANA_RUTA.id,
      config: configDeRuta(),
      curso: aud.curso ? { titulo: aud.curso.title, slug: aud.curso.slug } : null,
      motivo: aud.motivo || null,
      elegibles: aud.personas.length,
      pendientes: pendientes.length,
      porRuta,
      excluidos: aud.excluidos,
      estado,
      enlacesListos: Boolean(secretoDeBajas()),
      rutas: Object.fromEntries(Object.entries(RUTAS).map(([k, v]) => [k, v.nombre])),
    });
  }));

  router.post('/contactos/campana-ruta-gratuita/prueba', route(async (req, res) => {
    const ruta = oneOf(req.body?.ruta || 'calidad', 'ruta', 'La ruta', Object.keys(RUTAS));
    const pais = oneOf(req.body?.pais || 'Colombia', 'pais', 'El país', ['Colombia', 'otro']);
    const r = await enviarPruebaDeRuta(req.aula.db, mailer, {
      correo: req.aula.user.email, nombre: req.aula.user.firstName, ruta, pais, siteUrl, secreto: secretoDeBajas(),
    });
    await audit(req.aula.db, {
      actor: req.aula.user,
      action: 'crm.campana_prueba',
      entityType: 'campana',
      summary: `Correo de prueba de la campaña ${CAMPANA_RUTA.id} (${RUTAS[ruta].nombre}, ${pais === 'Colombia' ? 'Colombia' : 'otro país'}) enviado a su correo`,
      ip: clientIp(req),
    });
    res.json(r);
  }));

  // ── Una ficha ──────────────────────────────────────────────
  router.get('/contactos/:id', route(async (req, res) => {
    res.json(await detalleContacto(req.aula.db, idField(req.params.id)));
  }));

  router.post('/contactos/:id', route(async (req, res) => {
    const contacto = await actualizarContacto(req.aula.db, idField(req.params.id), req.body || {}, {
      actor: req.aula.user, ip: clientIp(req),
    });
    res.json({ contacto });
  }));

  router.post('/contactos/:id/suprimir', route(async (req, res) => {
    const contacto = await suprimirContacto(req.aula.db, idField(req.params.id), req.body || {}, {
      actor: req.aula.user, ip: clientIp(req),
    });
    res.json({ contacto });
  }));

  return router;
}
