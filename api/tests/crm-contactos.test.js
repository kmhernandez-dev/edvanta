/**
 * CRM de contactos y correos (EDV-CRM-001).
 *
 * Lo que importa:
 *  · una ficha por correo, sin duplicados, con público y profesión que
 *    se explican; lo corregido a mano manda y la sincronización no lo pisa;
 *  · permiso de correo comercial solo con casilla marcada, por marca, en un
 *    libro que no admite cambios ni borrados;
 *  · bajas, rebotes y quejas suprimen; una baja pierde efecto si la persona
 *    vuelve a autorizar, un rebote no;
 *  · sin datos de salud: ni la condición del grupo ni el recurso descargado;
 *  · los avisos de Resend solo entran con firma válida, una sola vez, y el
 *    enlace del clic llega sin su consulta (puede llevar un token).
 */
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import express from 'express';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { cleanMigrationSql } from '../lib/sql-text.js';
import { createTestDb, seedUser, startTestApp } from './helpers.js';
import {
  actualizarContacto, audienciaComercial, clasificarOcupacion, consolidar, contactosCsv, detalleContacto,
  estadisticasDeCampanas, estadoDePermisos, listarContactos, resumenCrm, senalDeComunidad, senalDeSolicitud,
  senalDeUsuario, sincronizarContactos, supresionVigente, suprimirContacto,
} from '../lib/aula/crm-contactos.js';
import {
  enlaceSeguro, firmarSvix, huellaDe, registrarEvento, supresionDeEvento, verificarFirmaSvix,
} from '../lib/aula/correo-eventos.js';
import { crearRutaDeEventos } from '../routes/correo-eventos.js';
import { enviarCorreoEmbudo } from '../lib/aula/correos-embudo.js';

const MIGRACIONES = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'migrations');
const SECRETO = `whsec_${Buffer.from('clave-de-prueba-del-webhook').toString('base64')}`;

describe('profesión escrita a mano → código', () => {
  it.each([
    ['Químico Farmacéutico', 'quimico_farmaceutico', false],
    ['Q.F.', 'quimico_farmaceutico', false],
    ['Química farmacéutica', 'quimico_farmaceutico', false],
    ['Regente de farmacia', 'regente', false],
    ['Tecnólogo en regencia de farmacia', 'regente', false],
    ['Auxiliar de farmacia', 'auxiliar_farmacia', false],
    ['Técnico en servicios farmacéuticos', 'auxiliar_farmacia', false],
    ['Auxiliar de enfermería', 'enfermeria', false],
    ['Estudiante de química farmacéutica', 'quimico_farmaceutico', true],
    ['Estudiante', 'sin_dato', true],
    ['Médica general', 'medico', false],
    ['Visitador médico', 'otro', false],
    ['Director de servicio farmacéutico', 'otro_salud', false],
    ['Bacterióloga', 'bacteriologia', false],
    ['Docente universitario', 'docente', false],
    ['Ingeniera industrial', 'otro', false],
    ['N/A', 'sin_dato', false],
    ['', 'sin_dato', false],
  ])('%s → %s', (texto, profesion, estudiante) => {
    expect(clasificarOcupacion(texto)).toEqual({ profesion, estudiante });
  });
});

describe('consolidación, sin base de datos', () => {
  const t = (d) => new Date(d);

  it('gana lo declarado; lo deducido no suma perfiles', () => {
    const [ficha] = consolidar([
      senalDeUsuario({ email: 'Ana@Prueba.co ', first_name: 'Ana', last_name: 'Ruiz', role: 'participant', created_at: t('2026-05-01') }),
      senalDeComunidad({ correo: 'ana@prueba.co', rol: 'cuidador', nombre: 'Ana R', created_at: t('2026-01-01') }),
    ]);
    expect(ficha).toMatchObject({
      correo: 'ana@prueba.co', publico: 'cuidador', perfiles: ['cuidador'], nombre: 'Ana Ruiz', cuenta_aula: true,
      marcas: ['edvanta', 'contigo'], fuentes: ['aula', 'comunidades'],
    });
    expect(ficha.publico_fuente).toBe('Grupo de apoyo · rol elegido');
  });

  it('una persona puede ser profesional y paciente a la vez', () => {
    const [ficha] = consolidar([
      senalDeSolicitud({ id: 1, correo: 'qf@prueba.co', rol: 'quimico', created_at: t('2026-01-01') }),
      senalDeComunidad({ correo: 'qf@prueba.co', rol: 'paciente', created_at: t('2026-03-01') }),
    ]);
    expect(ficha.publico).toBe('paciente');
    expect(ficha.perfiles).toEqual(['profesional', 'paciente']);
    expect(ficha.profesion).toBe('quimico_farmaceutico');
  });

  it('el libro: «revoca todas» apaga todo; un permiso nuevo enciende su marca', () => {
    const estado = estadoDePermisos([
      { id: 1, marca: 'edvanta', accion: 'otorga', ocurrido_el: t('2026-01-01') },
      { id: 2, marca: 'todas', accion: 'revoca', ocurrido_el: t('2026-02-01') },
      { id: 3, marca: 'contigo', accion: 'otorga', ocurrido_el: t('2026-03-01') },
    ]);
    expect(estado.marcas).toEqual(['contigo']);
    expect(estado.ultimaOtorga).toEqual(t('2026-03-01'));
  });

  it('una baja cede ante un permiso posterior; un rebote no', () => {
    const baja = { origen: 'enlace', created_at: t('2026-02-01') };
    expect(supresionVigente(baja, t('2026-01-01'))).toMatchObject({ motivo: 'baja' });
    expect(supresionVigente(baja, t('2026-03-01'))).toBeNull();
    expect(supresionVigente({ origen: 'rebote', created_at: t('2026-02-01') }, t('2026-03-01'))).toMatchObject({ motivo: 'rebote' });
  });
});

describe('firma de los avisos de Resend (Svix)', () => {
  const ahora = Date.UTC(2026, 11, 7, 15, 0, 0);
  const ts = String(Math.floor(ahora / 1000));
  const cuerpo = '{"type":"email.delivered","data":{"to":["a@b.co"]}}';
  const firma = firmarSvix({ secreto: SECRETO, id: 'msg_1', timestamp: ts, cuerpo });

  it('acepta la firma correcta, también entre varias', () => {
    expect(verificarFirmaSvix({ secreto: SECRETO, id: 'msg_1', timestamp: ts, firma, cuerpo, ahora }).ok).toBe(true);
    expect(verificarFirmaSvix({ secreto: SECRETO, id: 'msg_1', timestamp: ts, firma: `v1,AAAA ${firma}`, cuerpo, ahora }).ok).toBe(true);
  });

  it('rechaza cuerpo cambiado, otra clave, aviso viejo o sin encabezados', () => {
    expect(verificarFirmaSvix({ secreto: SECRETO, id: 'msg_1', timestamp: ts, firma, cuerpo: cuerpo.replace('a@b', 'x@b'), ahora }).ok).toBe(false);
    const otra = `whsec_${Buffer.from('otra').toString('base64')}`;
    expect(verificarFirmaSvix({ secreto: otra, id: 'msg_1', timestamp: ts, firma, cuerpo, ahora }).ok).toBe(false);
    expect(verificarFirmaSvix({ secreto: SECRETO, id: 'msg_1', timestamp: ts, firma, cuerpo, ahora: ahora + 6 * 60 * 1000 }))
      .toEqual({ ok: false, motivo: 'fuera-de-tiempo' });
    expect(verificarFirmaSvix({ secreto: SECRETO, id: null, timestamp: ts, firma, cuerpo, ahora }).ok).toBe(false);
    expect(verificarFirmaSvix({ secreto: null, id: 'msg_1', timestamp: ts, firma, cuerpo, ahora }).ok).toBe(false);
  });

  it('el clic se guarda sin consulta y solo rebotes permanentes suprimen', () => {
    expect(enlaceSeguro('https://edvanta.co/aula/acceso?token=secreto#x')).toBe('https://edvanta.co/aula/acceso');
    expect(enlaceSeguro('javascript:alert(1)')).toBeNull();
    expect(supresionDeEvento('rebote', { bounce: { type: 'Permanent' } })).toBe('rebote');
    expect(supresionDeEvento('rebote', { bounce: { type: 'Temporary' } })).toBeNull();
    expect(supresionDeEvento('queja')).toBe('queja');
    expect(supresionDeEvento('abierto')).toBeNull();
  });
});

describe('sincronización, permisos, correcciones y eventos (PostgreSQL)', () => {
  let pglite;
  let db;
  const fichaDe = async (correo) => (await db.query('SELECT * FROM crm_contactos WHERE correo = $1', [correo])).rows[0];
  const aviso = (type, data, created_at = new Date().toISOString()) => ({ type, created_at, data });
  const registrar = (id, a) => registrarEvento(db, a, { eventoId: id, huella: huellaDe(JSON.stringify(a)) });

  beforeAll(async () => {
    ({ pglite, db } = await createTestDb());
    // Fuentes que no son del aula: sus migraciones originales.
    for (const f of ['001_orders.sql', '006_leads.sql', '192_contigo_alto_costo.sql']) {
      await pglite.exec(cleanMigrationSql(await readFile(path.join(MIGRACIONES, f), 'utf8')));
    }
    const ana = await seedUser(db, { email: 'ana@prueba.co', firstName: 'Ana', lastName: 'Ruiz' });
    await db.query("UPDATE aula_users SET job_title = 'Regente de farmacia' WHERE id = $1", [ana.id]);
    await seedUser(db, { email: 'admin@edvanta.test', role: 'admin' });

    const solicitud = (correo, extra = {}) => db.query(
      `INSERT INTO solicitudes (tipo, referencia, nombre, correo, rol, profesion, areas, acepta_tratamiento, acepta_novedades, created_at)
       VALUES ('interes', 'curso-gestion-calidad', $1, $2, $3, $4, $5, TRUE, $6, $7)`,
      [extra.nombre || 'Persona', correo, extra.rol || null, extra.profesion || null, extra.areas || [], extra.novedades ?? true,
        extra.el || '2026-01-01T00:00:00Z'],
    );
    await solicitud('  ANA@Prueba.co ', { nombre: 'Ana', rol: 'regente', areas: ['Calidad y BPM'] });
    await solicitud('luis@prueba.co', { nombre: '=SUM(1+1)', rol: 'estudiante', profesion: 'Estudiante de química farmacéutica', novedades: false });
    await solicitud('admin@edvanta.test', { rol: 'quimico' });
    await solicitud('baja@prueba.co', { rol: 'quimico' });
    await solicitud('vuelve@prueba.co', { rol: 'auxiliar' });
    await solicitud('vuelve@prueba.co', { rol: 'auxiliar', el: '2026-05-01T00:00:00Z' });
    await solicitud('rebote@prueba.co', { rol: 'quimico' });
    await db.query(`INSERT INTO correos_bajas (correo, origen, created_at) VALUES
      ('baja@prueba.co', 'enlace', '2026-06-01T00:00:00Z'),
      ('vuelve@prueba.co', 'un-clic', '2026-03-01T00:00:00Z'),
      ('rebote@prueba.co', 'rebote', '2026-04-01T00:00:00Z')`);

    await db.query(
      `INSERT INTO comunidad_inscripciones (comunidad, nombre, correo, rol, dificultades, intereses,
         acepta_tratamiento, acepta_datos_sensibles, acepta_novedades)
       VALUES ('hipotiroidismo', 'María', 'maria@prueba.co', 'cuidador', ARRAY['cansancio'], ARRAY['alimentacion'], TRUE, TRUE, TRUE)`,
    );
    await db.query(
      "INSERT INTO leads (email, name, country, interest, consent, consent_at) VALUES ('fst@prueba.co', 'Fer', 'Colombia', 'levotiroxina', TRUE, NOW())",
    );
    const { rows: [pedro] } = await db.query(
      `INSERT INTO contigo_alto_costo (nombre, email, rol, autoriza_datos_personales, autoriza_comunicaciones, version_consentimiento)
       VALUES ('Pedro', 'pedro@prueba.co', 'paciente', TRUE, TRUE, 'v1') RETURNING id`,
    );
    await db.query(
      "INSERT INTO contigo_alto_costo_autorizaciones (registro_id, accion, finalidad, version) VALUES ($1, 'otorga', 'comunicaciones', 'v1')",
      [pedro.id],
    );
    await db.query("INSERT INTO orders (payment_id, status, email, date_approved) VALUES (1, 'approved', 'compra@prueba.co', NOW())");
    await db.query(
      `INSERT INTO ventas_guias (transaccion, evento, estado, producto, comprador_correo, comprador_nombre, aprobada_el)
       VALUES ('HP-1', 'PURCHASE_APPROVED', 'aprobada', 'Guía', 'Ana@prueba.co', 'Ana', NOW())`,
    );
    await db.query(
      `INSERT INTO embudo_correos (correo, plantilla, clave, enviado, resend_id)
       VALUES ('ana@prueba.co', 'campana-gestion-calidad', 'gestion-calidad-2026-12', TRUE, 're_1')`,
    );
  });

  afterAll(async () => { await pglite?.close(); });

  it('arma una ficha por persona, con permiso y supresión correctos', async () => {
    const r = await sincronizarContactos(db, { origen: 'manual' });
    expect(r).toMatchObject({ contactos: 10, nuevos: 10 });
    expect(r.permisos_nuevos).toBeGreaterThan(0);

    const ana = await fichaDe('ana@prueba.co');
    expect(ana.codigo).toMatch(/^EDV-C-\d{6}$/);
    expect(ana).toMatchObject({
      publico_efectivo: 'profesional', profesion_efectiva: 'regente', novedades: ['edvanta'], apto: true,
      fuentes: ['solicitudes', 'aula', 'ventas_guias'], compras: 1, areas: ['Calidad y BPM'], cuenta_aula: true, nombre: 'Ana Ruiz',
    });
    expect(await fichaDe('luis@prueba.co')).toMatchObject({ publico: 'estudiante', profesion: 'quimico_farmaceutico', apto: false, novedades: [] });
    expect(await fichaDe('admin@edvanta.test')).toMatchObject({ equipo: true, apto: false, novedades: ['edvanta'] });
    expect(await fichaDe('baja@prueba.co')).toMatchObject({ suprimido: 'baja', apto: false, novedades: [] });
    expect(await fichaDe('vuelve@prueba.co')).toMatchObject({ suprimido: null, apto: true, novedades: ['edvanta'] });
    expect(await fichaDe('rebote@prueba.co')).toMatchObject({ suprimido: 'rebote', apto: false, novedades: ['edvanta'] });
    expect(await fichaDe('pedro@prueba.co')).toMatchObject({ publico: 'paciente', marcas: ['contigo'], novedades: ['contigo'], apto: true });
    expect(await fichaDe('compra@prueba.co')).toMatchObject({ fuentes: ['orders'], compras: 1, apto: false });

    const maria = await fichaDe('maria@prueba.co');
    expect(maria).toMatchObject({ publico: 'cuidador', marcas: ['contigo'], novedades: ['contigo'] });
    const fst = await fichaDe('fst@prueba.co');
    expect(fst).toMatchObject({ publico: 'sin_clasificar', marcas: ['feliz-sin-tiroides'], novedades: ['feliz-sin-tiroides'] });
    // Sin datos de salud en el CRM.
    expect(JSON.stringify([maria, fst])).not.toMatch(/hipotiroidismo|cansancio|alimentacion|levotiroxina/);

    // Los rebotes no son voluntad de la persona: no van al libro.
    const { rows } = await db.query("SELECT count(*)::int AS n FROM crm_consentimientos WHERE correo = 'rebote@prueba.co' AND accion = 'revoca'");
    expect(rows[0].n).toBe(0);
  });

  it('es idempotente: la segunda vuelta no cambia ni duplica nada', async () => {
    const r = await sincronizarContactos(db, { origen: 'manual' });
    expect(r).toMatchObject({ contactos: 10, nuevos: 0, actualizados: 0, permisos_nuevos: 0 });
    // Una vuelta programada justo después se salta.
    expect(await sincronizarContactos(db, { origen: 'programada' })).toEqual({ reciente: true });
  });

  it('el libro, los eventos y las sincronizaciones no admiten cambios ni borrados', async () => {
    for (const sql of [
      "UPDATE crm_consentimientos SET detalle = 'x'",
      'DELETE FROM crm_consentimientos',
      'TRUNCATE crm_consentimientos',
      'DELETE FROM crm_sincronizaciones',
    ]) {
      await expect(db.query(sql)).rejects.toThrow(/no admite modificaciones/);
    }
  });

  it('una corrección exige motivo, queda en la bitácora y la sincronización la respeta', async () => {
    const luis = await fichaDe('luis@prueba.co');
    await expect(actualizarContacto(db, luis.id, { publicoManual: 'profesional' })).rejects.toMatchObject({ status: 400 });
    await expect(actualizarContacto(db, luis.id, { etiquetas: ['<script>'], motivo: 'Prueba de etiqueta' })).rejects.toMatchObject({ status: 400 });

    const actor = { id: 1, email: 'admin@edvanta.test' };
    const c = await actualizarContacto(db, luis.id, {
      publicoManual: 'profesional', etiquetas: ['Feria 2026'], motivo: 'Confirmó por WhatsApp que ya se graduó',
    }, { actor });
    expect(c).toMatchObject({ publico: 'profesional', publicoCalculado: 'estudiante', etiquetas: ['feria 2026'] });

    await sincronizarContactos(db, { origen: 'manual' });
    expect(await fichaDe('luis@prueba.co')).toMatchObject({ publico_efectivo: 'profesional', publico_manual: 'profesional' });
    const { rows: [log] } = await db.query("SELECT * FROM aula_audit_log WHERE action = 'crm.contacto_corregir'");
    expect(log).toMatchObject({ entity_type: 'crm_contacto', reason: 'Confirmó por WhatsApp que ya se graduó' });
    expect(log.before_data).toMatchObject({ publico_manual: null });
    expect(log.after_data).toMatchObject({ publico_manual: 'profesional' });
  });

  it('baja por solicitud con borrado: queda solo el correo, también tras sincronizar', async () => {
    const maria = await fichaDe('maria@prueba.co');
    const c = await suprimirContacto(db, maria.id, { motivo: 'Pidió por WhatsApp no recibir más correos', borrarDatos: true },
      { actor: { id: 1, email: 'admin@edvanta.test' } });
    expect(c).toMatchObject({ suprimido: 'solicitud', nombre: null, apto: false });

    const { rows: [baja] } = await db.query("SELECT origen FROM correos_bajas WHERE correo = 'maria@prueba.co'");
    expect(baja.origen).toBe('solicitud');
    const { rows: [com] } = await db.query("SELECT acepta_novedades FROM comunidad_inscripciones WHERE correo = 'maria@prueba.co'");
    expect(com.acepta_novedades).toBe(false);

    await sincronizarContactos(db, { origen: 'manual' });
    expect(await fichaDe('maria@prueba.co')).toMatchObject({
      nombre: null, suprimido: 'solicitud', publico: 'sin_clasificar', fuentes: [], novedades: [],
    });
    const { rows: [log] } = await db.query("SELECT * FROM aula_audit_log WHERE action = 'crm.contacto_suprimir'");
    expect(JSON.stringify(log)).not.toMatch(/María/);
    const { rows: [libro] } = await db.query(
      "SELECT * FROM crm_consentimientos WHERE correo = 'maria@prueba.co' AND fuente = 'administracion'",
    );
    expect(libro).toMatchObject({ accion: 'revoca', marca: 'todas', registrado_por: 'admin:1' });
  });

  it('registra los avisos de Resend una sola vez; rebotes y quejas suprimen', async () => {
    const entregado = aviso('email.delivered', { email_id: 're_1', to: ['ana@prueba.co'], subject: 'Tu descuento' });
    expect(await registrar('msg_a', entregado)).toEqual({ registrados: 1, suprimidos: 0 });
    expect(await registrar('msg_a', entregado)).toEqual({ repetido: true });
    await registrar('msg_b', aviso('email.opened', { email_id: 're_1', to: ['ana@prueba.co'] }));
    await registrar('msg_c', aviso('email.clicked', {
      email_id: 're_1', to: ['ana@prueba.co'], click: { link: 'https://edvanta.co/curso?token=abc#x' },
    }));
    const { rows: [clic] } = await db.query("SELECT enlace FROM crm_correo_eventos WHERE tipo = 'clic'");
    expect(clic.enlace).toBe('https://edvanta.co/curso');

    await registrar('msg_d', aviso('email.bounced', { email_id: 're_2', to: ['vuelve@prueba.co'], bounce: { type: 'Permanent' } }));
    expect(await fichaDe('vuelve@prueba.co')).toMatchObject({ suprimido: 'rebote', apto: false });
    const { rows: [sol] } = await db.query("SELECT bool_or(acepta_novedades) AS alguna FROM solicitudes WHERE correo = 'vuelve@prueba.co'");
    expect(sol.alguna).toBe(false);

    await registrar('msg_e', aviso('email.complained', { email_id: 're_3', to: ['fst@prueba.co'] }));
    expect(await fichaDe('fst@prueba.co')).toMatchObject({ suprimido: 'queja', apto: false });
    expect(await registrar('msg_f', aviso('contact.created', { email: 'x@y.co' }))).toEqual({ ignorado: true });

    // Tras sincronizar, el rebote sigue aunque la persona hubiera vuelto a autorizar.
    await sincronizarContactos(db, { origen: 'manual' });
    expect(await fichaDe('vuelve@prueba.co')).toMatchObject({ suprimido: 'rebote' });
    const ana = await fichaDe('ana@prueba.co');
    expect(ana.ultima_apertura_el).toBeTruthy();
    expect(ana.ultimo_clic_el).toBeTruthy();
    expect(ana.ultimo_envio_el).toBeTruthy();
  });

  it('estadísticas por campaña con el id de Resend', async () => {
    const filas = await estadisticasDeCampanas(db);
    expect(filas.find((f) => f.plantilla === 'campana-gestion-calidad')).toMatchObject({
      clave: 'gestion-calidad-2026-12', enviados: 1, rastreables: 1, entregados: 1, abiertos: 1, clics: 1, rebotes: 0,
    });
  });

  it('filtra, arma la audiencia y exporta sin fórmulas de Excel', async () => {
    const aptos = await listarContactos(db, { marca: 'edvanta', estado: 'aptos' });
    expect(aptos.contactos.map((c) => c.correo)).toEqual(['ana@prueba.co']);
    expect((await listarContactos(db, { profesion: 'regente' })).total).toBe(1);
    expect((await listarContactos(db, { publico: 'profesional' })).contactos.map((c) => c.correo)).toContain('luis@prueba.co');
    expect((await listarContactos(db, { q: 'ANA@' })).total).toBe(1);
    expect((await listarContactos(db, { interaccion: '30' })).total).toBe(1);
    await expect(listarContactos(db, { publico: 'marciano' })).rejects.toMatchObject({ status: 400 });

    expect((await audienciaComercial(db, { marca: 'edvanta' })).map((p) => p.correo)).toEqual(['ana@prueba.co']);
    expect(await audienciaComercial(db, { marca: 'edvanta', profesiones: ['medico'] })).toEqual([]);
    expect((await audienciaComercial(db, { marca: 'contigo', publicos: ['paciente'] })).map((p) => p.correo)).toEqual(['pedro@prueba.co']);

    const { csv, filas } = await contactosCsv(db, {}, { actor: { id: 1, email: 'admin@edvanta.test' } });
    expect(filas).toBe(10);
    expect(csv.split('\n')[0]).toMatch(/^codigo,correo,nombre,/);
    expect(csv).toContain("'=SUM(1+1)");
    const { rows: [log] } = await db.query("SELECT summary FROM aula_audit_log WHERE action = 'crm.exportar'");
    expect(log.summary).toMatch(/Exportó 10 contactos/);

    const resumen = await resumenCrm(db);
    expect(resumen.totales).toMatchObject({ total: 10, aptos: 2 });
    expect(resumen.porMarca.contigo).toMatchObject({ con_permiso: 1, aptos: 1 });

    const ana = await fichaDe('ana@prueba.co');
    const detalle = await detalleContacto(db, ana.id);
    expect(detalle.permisos[0]).toMatchObject({ marca: 'edvanta', accion: 'otorga', fuente: 'solicitudes' });
    expect(detalle.eventos.map((e) => e.tipo)).toEqual(expect.arrayContaining(['entregado', 'abierto', 'clic']));
    expect(detalle.envios[0]).toMatchObject({ plantilla: 'campana-gestion-calidad', rastreable: true });
  });

  it('el embudo guarda el id de Resend de cada envío', async () => {
    const mailer = { send: async () => 're_embudo_1' };
    const ok = await enviarCorreoEmbudo(db, mailer, {
      correo: 'nuevo@prueba.co', plantilla: 'registro-profesional', datos: { nombre: 'Nuevo', area: 'Calidad', siteUrl: 'https://edvanta.test' },
    });
    expect(ok).toBe(true);
    const { rows: [e] } = await db.query("SELECT enviado, resend_id FROM embudo_correos WHERE correo = 'nuevo@prueba.co'");
    expect(e).toMatchObject({ enviado: true, resend_id: 're_embudo_1' });
  });
});

describe('POST /api/correos/eventos', () => {
  let pglite;
  let db;
  let server;
  let base;
  const ahora = Date.UTC(2026, 11, 7, 15, 0, 0);
  const ts = String(Math.floor(ahora / 1000));

  const enviar = (cuerpo, { id = 'msg_http_1', firma } = {}) => fetch(base, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'svix-id': id,
      'svix-timestamp': ts,
      'svix-signature': firma ?? firmarSvix({ secreto: SECRETO, id, timestamp: ts, cuerpo }),
    },
    body: cuerpo,
  });

  beforeAll(async () => {
    ({ pglite, db } = await createTestDb());
    const app = express();
    // Como en server.js: un parser JSON general antes no debe romper la firma.
    app.use((req, res, next) => (req.path.startsWith('/api/correos/eventos') ? next() : express.json()(req, res, next)));
    app.use('/api/correos/eventos', crearRutaDeEventos({ db, secreto: SECRETO, ahora: () => ahora }));
    app.use('/sin-secreto', crearRutaDeEventos({ db, secreto: null }));
    server = await new Promise((resolve) => { const s = app.listen(0, '127.0.0.1', () => resolve(s)); });
    base = `http://127.0.0.1:${server.address().port}/api/correos/eventos`;
  });

  afterAll(async () => {
    await new Promise((resolve) => server.close(resolve));
    await pglite.close();
  });

  it('con firma válida registra; sin firma, con JSON roto o sin secreto, no', async () => {
    const cuerpo = JSON.stringify({ type: 'email.delivered', created_at: '2026-12-07T15:00:00Z', data: { email_id: 're_9', to: ['ana@prueba.co'] } });
    expect((await enviar(cuerpo)).status).toBe(200);
    const { rows } = await db.query('SELECT tipo, huella FROM crm_correo_eventos');
    expect(rows).toEqual([{ tipo: 'entregado', huella: huellaDe(Buffer.from(cuerpo)) }]);

    expect((await enviar(cuerpo, { id: 'msg_http_2', firma: 'v1,AAAA' })).status).toBe(401);
    expect((await enviar('{roto', { id: 'msg_http_3' })).status).toBe(400);
    const sinSecreto = await fetch(base.replace('/api/correos/eventos', '/sin-secreto'), { method: 'POST', body: cuerpo });
    expect(sinSecreto.status).toBe(503);
  });
});

describe('panel de administración (HTTP)', () => {
  let t;
  beforeAll(async () => { t = await startTestApp(); });
  afterAll(async () => { await t.close(); });

  it('solo administración; sincroniza, resume, lista y exporta', async () => {
    const admin = await seedUser(t.db, { email: 'admin@edvanta.co', role: 'admin' });
    const persona = await seedUser(t.db, { email: 'persona@prueba.co' });
    const ajena = t.client();
    await ajena.login(persona.email, persona.password);
    expect((await ajena.get('/admin/contactos/resumen')).status).toBe(403);

    const c = t.client();
    await c.login(admin.email, admin.password);
    const sinc = await c.post('/admin/contactos/sincronizar', {});
    expect(sinc.status).toBe(200);
    expect(sinc.data).toMatchObject({ contactos: 2, nuevos: 2 });

    const resumen = await c.get('/admin/contactos/resumen');
    expect(resumen.status).toBe(200);
    expect(resumen.data.totales.total).toBe(2);
    expect(resumen.data.etiquetas.publicos.paciente).toBe('Paciente');

    const lista = await c.get('/admin/contactos?estado=equipo');
    expect(lista.data.contactos.map((x) => x.correo)).toEqual(['admin@edvanta.co']);
    expect((await c.get('/admin/contactos?publico=marciano')).status).toBe(400);

    const id = lista.data.contactos[0].id;
    expect((await c.get(`/admin/contactos/${id}`)).data.contacto.codigo).toMatch(/^EDV-C-/);
    const corregido = await c.post(`/admin/contactos/${id}`, { profesionManual: 'quimico_farmaceutico', motivo: 'Dato confirmado en reunión' });
    expect(corregido.data.contacto.profesion).toBe('quimico_farmaceutico');

    const csv = await c.raw('GET', '/admin/contactos.csv');
    expect(csv.status).toBe(200);
    expect(csv.headers.get('content-type')).toMatch(/text\/csv/);
  });
});
