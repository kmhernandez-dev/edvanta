/**
 * La campaña del Curso de Gestión de Calidad y la baja de un clic.
 *
 * Lo que importa:
 *  · solo recibe quien autorizó novedades, y nunca pacientes, quien se
 *    dio de baja, quien ya tiene el curso o lo tiene por su empresa;
 *  · cada persona cae en un segmento con su gancho y UN curso adicional;
 *  · el precio es el real (lib/precio-certificado.js) y no hay cupones;
 *  · la compra está a un clic (camino=certificado) con Mercado Pago;
 *  · se envía por tandas, nunca dos veces a la misma persona, y si Resend
 *    falla la persona vuelve a la fila;
 *  · el enlace de baja funciona sin poner el correo en la dirección, y un
 *    GET (los filtros de seguridad abren enlaces) no da de baja.
 */
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import express from 'express';
import { createTestDb, seedUser } from './helpers.js';
import {
  BOTON_DESCUENTO, CAMPANA, CURSOS_EXTRA, SEGMENTOS, cargarAudiencia, clasificarPersona, configDeCampana, correoDeCampana,
  correrCampana, inicioDelDiaEnBogota, primerNombre,
} from '../lib/aula/campana-gestion-calidad.js';
import { enlaceDeBaja, firmaDeBaja, verificarFirmaDeBaja } from '../lib/aula/bajas.js';
import { crearRutasDeBajas } from '../routes/correos-baja.js';

const SECRETO = 'secreto-de-prueba';
const SITIO = 'https://edvanta.test';
const AHORA = new Date('2026-12-07T15:00:00Z');

describe('clasificación, sin base de datos', () => {
  const base = { roles: [], areas: [], textos: '', institucion: false, soloPaciente: false, baja: false, aula: null };

  it.each([
    [{ areas: ['Calidad y BPM'] }, 'calidad'],
    [{ areas: ['Control de calidad'] }, 'control'],
    [{ areas: ['Calidad y BPM', 'Control de calidad'] }, 'control'],
    [{ textos: 'guia-claude-control-de-calidad-farmaceutica' }, 'control'],
    [{ areas: ['Asuntos regulatorios'] }, 'regulatorio'],
    [{ textos: 'Jefe de producción' }, 'produccion'],
    [{ roles: ['regente'], areas: ['Calidad y BPM'] }, 'servicio'],
    [{ roles: ['auxiliar'] }, 'servicio'],
    [{ roles: ['estudiante'], areas: ['Calidad y BPM'] }, 'estudiante'],
    [{ areas: ['Empleo y LinkedIn'] }, 'estudiante'],
    [{ areas: ['Farmacia clínica'] }, 'clinico'],
    [{ areas: ['Oncología'] }, 'clinico'],
    [{ areas: ['IA y automatización'] }, 'general'],
    [{}, 'general'],
    [{ institucion: true, areas: ['Calidad y BPM'] }, 'institucion'],
    [{ aula: { comproOtro: true } }, 'comprador'],
    [{ aula: { inscritoEl: new Date(), comproOtro: true } }, 'inscrito'],
  ])('%o → %s', (p, segmento) => {
    expect(clasificarPersona({ ...base, ...p })).toEqual({ segmento });
  });

  it.each([
    [{ baja: true }, 'se-dio-de-baja'],
    [{ soloPaciente: true }, 'paciente'],
    [{ aula: { equipo: true } }, 'equipo-edvanta'],
    [{ aula: { pagoEste: true } }, 'ya-tiene-el-curso'],
    [{ aula: { certificadoEste: true, inscritoEl: new Date() } }, 'ya-tiene-el-curso'],
    [{ aula: { institucional: true } }, 'lo-cubre-su-empresa'],
  ])('excluye %o por «%s»', (p, motivo) => {
    expect(clasificarPersona({ ...base, ...p })).toEqual({ excluir: motivo });
  });

  it('cada segmento tiene su texto y su curso adicional existe', () => {
    for (const [clave, s] of Object.entries(SEGMENTOS)) {
      expect(s.asunto('Ana, ')).toMatch(/^Ana, /);
      if (clave !== 'inscrito') {
        expect(s.pre).toBeTruthy();
        expect(s.gancho.length).toBeGreaterThan(0);
      }
      if (s.extra) expect(CURSOS_EXTRA[s.extra]?.slug).toMatch(/^curso-de-/);
    }
  });

  it('usa un primer nombre presentable', () => {
    expect(primerNombre('MARÍA JOSÉ PÉREZ')).toBe('María');
    expect(primerNombre('juan')).toBe('Juan');
    expect(primerNombre('McDonald')).toBe('McDonald');
    expect(primerNombre('')).toBe('');
    expect(primerNombre('ana@correo.co')).toBe('');
  });

  it('lee la configuración del servidor con límites sanos', () => {
    expect(configDeCampana({})).toEqual({ modo: null, porHora: 50, porDia: 80, tope: 500 });
    expect(configDeCampana({ CAMPANA_GESTION_CALIDAD: 'ENVIAR', CAMPANA_GESTION_CALIDAD_POR_HORA: '9999' }))
      .toMatchObject({ modo: 'enviar', porHora: 200 });
    expect(configDeCampana({ CAMPANA_GESTION_CALIDAD: 'sí' }).modo).toBeNull();
    expect(configDeCampana({ CAMPANA_GESTION_CALIDAD: 'simular' }).modo).toBe('simular');
  });

  it('cuenta el día en hora de Bogotá', () => {
    expect(inicioDelDiaEnBogota(new Date('2026-12-07T03:00:00Z')).toISOString()).toBe('2026-12-06T05:00:00.000Z');
    expect(inicioDelDiaEnBogota(new Date('2026-12-07T15:00:00Z')).toISOString()).toBe('2026-12-07T05:00:00.000Z');
  });
});

describe('el correo', () => {
  const curso = { id: 1, slug: CAMPANA.slugCurso, certificate_price: 60000 };
  const baja = enlaceDeBaja(SITIO, 42, SECRETO);
  const amp = (url) => url.replaceAll('&', '&amp;');

  it('lleva la compra en un clic, la prueba gratis, el precio real, el curso adicional y la baja', () => {
    const m = correoDeCampana({ correo: 'ana@x.co', nombre: 'ana', segmento: 'calidad' }, { siteUrl: SITIO, curso, bajaUrl: baja, ahora: AHORA });
    expect(m.subject).toBe('Ana, ISO 9001:2026 ya se publicó: pon tu sistema al día');
    expect(m.html).toContain(`${SITIO}/${CAMPANA.slugCurso}/inscripcion?camino=certificado&amp;utm_source=correo`);
    expect(m.html).toContain('utm_campaign=gestion-calidad-2026-12&amp;utm_content=calidad-boton');
    expect(m.html).toContain(`${SITIO}/${CAMPANA.slugCurso}/inscripcion?camino=gratis`);
    expect(m.html).toContain('Certifícate hoy con descuento: COP 60.000 en Colombia, en vez de COP 199.000.');
    expect(m.html).toContain('primeros 7 días desde la inscripción (desde otros países, COP 65.000)');
    expect(m.html).toContain('COP 199.000');
    expect(m.html).toContain('Mercado Pago');
    expect(m.html).toContain(`${SITIO}/curso-de-auditoria-de-calidad-farmaceutica`);
    expect(m.html).toContain(amp(baja));
    expect(m.html).toContain('Dejar de recibirlos');
    expect(m.html).not.toMatch(/EDVANTA20|cupón|últimos cupos/i);
    expect(m.headers).toEqual({ 'List-Unsubscribe': `<${baja}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' });
  });

  it('llama a certificarse hoy con descuento, sin inventar plazos', () => {
    const m = correoDeCampana({ correo: 'ana@x.co', nombre: 'Ana', segmento: 'control' }, { siteUrl: SITIO, curso, bajaUrl: baja, ahora: AHORA });
    expect(m.html).toContain(`>${BOTON_DESCUENTO}</a>`);
    expect(BOTON_DESCUENTO).toBe('Certificarme con descuento hoy');
    // El preencabezado (lo que se ve junto al asunto) abre con la oferta.
    expect(m.html).toMatch(/<div style="display:none;[^>]*>Certifícate hoy con descuento: COP 60\.000 en Colombia, en vez de COP 199\.000\./);
    expect(m.html).toContain('Certifícate hoy con descuento');
    expect(m.html).not.toMatch(/solo hoy|termina hoy|vence hoy|últimas horas|últimos cupos/i);
  });

  it('sin nombre, el asunto empieza con mayúscula y el saludo no queda vacío', () => {
    const m = correoDeCampana({ correo: 'x@x.co', nombre: '', segmento: 'inscrito', inscritoEl: '2026-10-01T12:00:00Z' }, { siteUrl: SITIO, curso, bajaUrl: baja, ahora: AHORA });
    expect(m.subject).toBe('Tu Curso de Gestión de Calidad te espera');
    expect(m.html).toContain('Hola, colega:');
  });

  it('a quien ya está inscrito le dice su precio real: el de lista si su plazo venció', () => {
    const m = correoDeCampana({ correo: 'x@x.co', nombre: 'Luis', segmento: 'inscrito', inscritoEl: '2026-10-01T12:00:00Z', avance: 40 }, { siteUrl: SITIO, curso, bajaUrl: baja, ahora: AHORA });
    expect(m.html).toContain('COP 199.000');
    expect(m.html).not.toContain('COP 60.000');
    // Sin descuento vigente, el correo no habla de descuento.
    expect(m.html).not.toMatch(/descuento/i);
    expect(m.html).toContain('>Obtener mi certificado con Mercado Pago</a>');
    expect(m.subject).toBe('Luis, tu Curso de Gestión de Calidad te espera');
    expect(m.html).toContain(`${SITIO}/aula/${CAMPANA.slugCurso}/certificado`);
    expect(m.html).toContain('40 %');
  });

  it('y el descuento con su fecha real si aún está dentro de sus 7 días', () => {
    const m = correoDeCampana({ correo: 'x@x.co', nombre: 'Luis', segmento: 'inscrito', inscritoEl: '2026-12-05T12:00:00Z' }, { siteUrl: SITIO, curso, bajaUrl: baja, ahora: AHORA });
    expect(m.subject).toBe('Luis, tu descuento en Gestión de Calidad vence el 12 de diciembre');
    expect(m.html).toContain('Tu descuento vence el 12 de diciembre: certifícate hoy por COP 60.000 en Colombia, en vez de COP 199.000.');
    expect(m.html).toContain(`>${BOTON_DESCUENTO}</a>`);
  });

  it('a una institución le ofrece la propuesta por WhatsApp', () => {
    const m = correoDeCampana({ correo: 'x@x.co', nombre: 'Clínica', segmento: 'institucion' }, { siteUrl: SITIO, curso, bajaUrl: baja, ahora: AHORA });
    expect(m.html).toContain('https://wa.me/573006332244?text=');
    expect(m.html).toContain(`${SITIO}/instituciones`);
  });

  it('cada segmento arma su correo con su curso adicional', () => {
    for (const [clave, s] of Object.entries(SEGMENTOS)) {
      const m = correoDeCampana({ correo: 'x@x.co', nombre: 'Ana', segmento: clave, inscritoEl: '2026-12-01T12:00:00Z' }, { siteUrl: SITIO, curso, bajaUrl: baja, ahora: AHORA });
      expect(m.subject.length).toBeLessThan(80);
      if (s.extra) expect(m.html).toContain(`${SITIO}/${CURSOS_EXTRA[s.extra].slug}`);
    }
  });
});

describe('la firma de baja', () => {
  it('verifica solo la firma de ese envío', () => {
    const t = firmaDeBaja(7, SECRETO);
    expect(verificarFirmaDeBaja('7', t, SECRETO)).toBe(true);
    expect(verificarFirmaDeBaja('8', t, SECRETO)).toBe(false);
    expect(verificarFirmaDeBaja('7', t, 'otro-secreto')).toBe(false);
    expect(verificarFirmaDeBaja('7', 'corta', SECRETO)).toBe(false);
    expect(verificarFirmaDeBaja('7 OR 1=1', t, SECRETO)).toBe(false);
    expect(verificarFirmaDeBaja('7', t, null)).toBe(false);
  });
});

describe('la campaña con la base de datos', () => {
  let db;
  let pglite;
  let curso;
  let servidor;
  let urlBaja;
  const enviados = [];
  const mailer = { send: async (m) => { enviados.push(m); return true; } };
  const fallaSiempre = { send: async () => false };
  const correr = (opciones) => correrCampana(db, mailer, { modo: 'enviar', siteUrl: SITIO, secreto: SECRETO, ahora: AHORA, pausaMs: 0, ...opciones });
  const solicitud = (correo, d = {}) => db.query(
    `INSERT INTO solicitudes (tipo, referencia, nombre, correo, rol, areas, acepta_tratamiento, acepta_novedades, publico, created_at)
     VALUES ($1, $2, $3, $4, $5, $6, TRUE, $7, $8, $9)`,
    [d.tipo || 'interes', d.referencia || 'unete-cursos', d.nombre || 'Persona', correo, d.rol || null, d.areas || [],
      d.novedades ?? true, d.publico || null, d.fecha || new Date('2026-11-20T12:00:00Z')],
  );

  beforeAll(async () => {
    ({ db, pglite } = await createTestDb());
    ({ rows: [curso] } = await db.query(
      "INSERT INTO aula_courses (kind, title, status, certificate_price) VALUES ('edvanta', $1, 'publicado', 60000) RETURNING id",
      [CAMPANA.tituloCurso],
    ));
    const { rows: [otro] } = await db.query(
      "INSERT INTO aula_courses (kind, title, status, certificate_price) VALUES ('edvanta', 'Curso de BPM de prueba', 'publicado', 60000) RETURNING id",
    );

    await solicitud('calidad@x.co', { areas: ['Calidad y BPM'], nombre: 'ana gómez' });
    await solicitud('control@x.co', { areas: ['Control de calidad'] });
    await solicitud('sinpermiso@x.co', { areas: ['Calidad y BPM'], novedades: false });
    await solicitud('paciente@x.co', { referencia: 'unete-pacientes', rol: 'paciente', publico: 'paciente' });
    await solicitud('pagado@x.co', { areas: ['Calidad y BPM'] });
    await solicitud('inscrito@x.co', { areas: ['Asuntos regulatorios'] });
    await solicitud('comprador@x.co', { areas: ['Farmacia clínica'] });
    await solicitud('empresa@x.co', { tipo: 'propuesta', referencia: 'unete-instituciones' });
    await solicitud('baja@x.co', { areas: ['Calidad y BPM'] });
    await solicitud('admin@x.co', { areas: ['Calidad y BPM'] });
    // Una segunda fila sin la casilla no revoca la autorización anterior.
    await solicitud('calidad@x.co', { areas: ['Control de calidad'], novedades: false, fecha: new Date('2026-11-25T12:00:00Z') });
    await db.query("INSERT INTO correos_bajas (correo, origen) VALUES ('baja@x.co', 'enlace')");

    const pagado = await seedUser(db, { email: 'pagado@x.co' });
    await db.query("INSERT INTO aula_certificate_payments (user_id, course_id, status) VALUES ($1, $2, 'aprobado')", [pagado.id, curso.id]);
    const inscrito = await seedUser(db, { email: 'inscrito@x.co' });
    await db.query('INSERT INTO aula_enrollments (course_id, user_id, assigned_at) VALUES ($1, $2, $3)', [curso.id, inscrito.id, new Date('2026-10-01T12:00:00Z')]);
    const comprador = await seedUser(db, { email: 'comprador@x.co' });
    await db.query("INSERT INTO aula_certificate_payments (user_id, course_id, status) VALUES ($1, $2, 'aprobado')", [comprador.id, otro.id]);
    await seedUser(db, { email: 'admin@x.co', role: 'admin' });

    const app = express();
    app.use('/api/correos', crearRutasDeBajas({ db, secreto: SECRETO, siteUrl: SITIO }));
    servidor = await new Promise((resolve) => { const s = app.listen(0, '127.0.0.1', () => resolve(s)); });
    urlBaja = (enlace) => enlace.replace(`${SITIO}/api/correos`, `http://127.0.0.1:${servidor.address().port}/api/correos`);
  });

  afterAll(async () => {
    await new Promise((resolve) => servidor?.close(resolve));
    await pglite?.close();
  });

  it('simular cuenta por segmento y por motivo, y no envía nada', async () => {
    const r = await correr({ modo: 'simular' });
    expect(enviados).toHaveLength(0);
    expect(r).toMatchObject({
      detenida: 'simulacion',
      elegibles: 5,
      pendientes: 5,
      // calidad@ marcó «Calidad y BPM» y, en otra solicitud, «Control de calidad»: control gana.
      // inscrito@ pidió asuntos regulatorios, pero ya está en el curso: segmento «inscrito».
      porSegmento: { inscrito: 1, comprador: 1, institucion: 1, control: 2 },
      excluidos: { paciente: 1, 'ya-tiene-el-curso': 1, 'se-dio-de-baja': 1, 'equipo-edvanta': 1 },
    });
    expect(r.porSegmento.regulatorio).toBeUndefined();
    expect(JSON.stringify(r)).not.toMatch(/@/);
  });

  it('fuera del horario de Bogotá (8:00 a 20:00) solo cuenta y no envía', async () => {
    const madrugada = await correr({ ahora: new Date('2026-12-07T06:30:00Z') }); // 1:30 en Bogotá
    expect(madrugada).toMatchObject({ detenida: 'fuera-de-horario', enviadosAhora: 0, pendientes: 5 });
    const noche = await correr({ ahora: new Date('2026-12-08T01:00:00Z') }); // 20:00 del 7 en Bogotá
    expect(noche.detenida).toBe('fuera-de-horario');
    expect(enviados).toHaveLength(0);
  });

  it('envía por tandas, primero a quien está más cerca de comprar', async () => {
    const r = await correr({ porHora: 2 });
    expect(r).toMatchObject({ enviadosAhora: 2, fallidos: 0, detenida: null });
    expect(enviados.map((m) => m.to)).toEqual(['inscrito@x.co', 'comprador@x.co']);
    expect(enviados[0].headers['List-Unsubscribe']).toMatch(/^<https:\/\/edvanta\.test\/api\/correos\/baja\?i=\d+&t=[\w-]{32}>$/);
    expect(enviados[0].html).not.toContain('inscrito@x.co');
    const { rows } = await db.query('SELECT correo, enviado, detalle FROM embudo_correos WHERE plantilla = $1 ORDER BY id', [CAMPANA.plantilla]);
    expect(rows).toEqual([
      { correo: 'inscrito@x.co', enviado: true, detalle: 'inscrito · auditoria' },
      { correo: 'comprador@x.co', enviado: true, detalle: 'comprador · riesgos' },
    ]);
  });

  it('respeta el cupo del día y el tope total', async () => {
    const r = await correr({ porHora: 10, porDia: 3 });
    expect(r).toMatchObject({ enviadosHoy: 2, enviadosAhora: 1 });
    expect(enviados[2].to).toBe('empresa@x.co');
    expect((await correr({ porHora: 10, porDia: 3 })).detenida).toBe('cupo-del-dia-agotado');
    expect((await correr({ porHora: 10, porDia: 50, tope: 3 })).detenida).toBe('tope-alcanzado');
  });

  it('si Resend falla, libera la reserva y se detiene; después la persona sí lo recibe', async () => {
    const r = await correrCampana(db, fallaSiempre, { modo: 'enviar', siteUrl: SITIO, secreto: SECRETO, ahora: AHORA, pausaMs: 0, porDia: 50 });
    expect(r).toMatchObject({ enviadosAhora: 0, fallidos: 1, detenida: 'fallo-de-envio' });
    const { rows } = await db.query("SELECT 1 FROM embudo_correos WHERE plantilla = $1 AND correo = 'calidad@x.co'", [CAMPANA.plantilla]);
    expect(rows).toHaveLength(0);

    const r2 = await correr({ porHora: 10, porDia: 50 });
    expect(r2).toMatchObject({ enviadosAhora: 2, pendientes: 0 });
    const destinatarios = enviados.map((m) => m.to);
    expect(new Set(destinatarios).size).toBe(destinatarios.length);
    expect(destinatarios).toHaveLength(5);
    expect((await correr({ porHora: 10, porDia: 50 })).detenida).toBe('sin-pendientes');
  });

  it('el GET de la baja solo pregunta; el POST da de baja y apaga las novedades', async () => {
    const enlace = enviados.find((m) => m.to === 'control@x.co').headers['List-Unsubscribe'].slice(1, -1);
    const pagina = await fetch(urlBaja(enlace));
    expect(pagina.status).toBe(200);
    expect(await pagina.text()).toContain('Sí, dejar de recibirlos');
    expect((await db.query("SELECT 1 FROM correos_bajas WHERE correo = 'control@x.co'")).rows).toHaveLength(0);

    // El «Cancelar suscripción» de Gmail: POST sin Origin, con el cuerpo de RFC 8058.
    const r = await fetch(urlBaja(enlace), {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: 'List-Unsubscribe=One-Click',
    });
    expect(r.status).toBe(200);
    expect((await db.query("SELECT origen FROM correos_bajas WHERE correo = 'control@x.co'")).rows).toEqual([{ origen: 'un-clic' }]);
    const { rows } = await db.query("SELECT bool_or(acepta_novedades) AS alguna FROM solicitudes WHERE correo = 'control@x.co'");
    expect(rows[0].alguna).toBe(false);
    const aud = await cargarAudiencia(db);
    expect(aud.personas.map((p) => p.correo)).not.toContain('control@x.co');
  });

  it('rechaza enlaces alterados', async () => {
    const enlace = enlaceDeBaja(SITIO, 999999, SECRETO).replace(/t=[\w-]+/, 't=AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA');
    expect((await fetch(urlBaja(enlace), { method: 'POST' })).status).toBe(400);
    const sinEnvio = enlaceDeBaja(SITIO, 999999, SECRETO);
    expect((await fetch(urlBaja(sinEnvio), { method: 'POST' })).status).toBe(400);
  });

  it('si vuelve a autorizar novedades después de la baja, vuelve a la audiencia', async () => {
    await solicitud('baja@x.co', { areas: ['Calidad y BPM'], fecha: new Date(Date.now() + 60_000) });
    const aud = await cargarAudiencia(db);
    expect(aud.personas.find((p) => p.correo === 'baja@x.co')?.segmento).toBe('calidad');
  });

  it('no corre si el curso no se puede comprar', async () => {
    await db.query('UPDATE aula_courses SET certificate_price = 0 WHERE id = $1', [curso.id]);
    expect((await correr({ modo: 'simular' })).detenida).toBe('curso-sin-precio');
    await db.query('UPDATE aula_courses SET certificate_price = 60000 WHERE id = $1', [curso.id]);
  });
});
