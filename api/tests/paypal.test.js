/**
 * Pago del curso con PayPal (USD), 29-nov-2026.
 *
 * Lo que no puede fallar:
 *  - el precio en dólares lo pone el servidor (15 en oferta, 50 de lista);
 *  - sin aceptar los términos no se crea la orden;
 *  - solo quien pagó puede capturar su orden desde el aula;
 *  - la captura COMPLETED aprueba el curso (una sola vez);
 *  - el webhook sin firma verificada no aprueba nada.
 */
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { seedUser, startTestApp } from './helpers.js';
import { crearClientePayPal, cuerpoDeOrden, precioUsd, resumenDeOrden } from '../lib/paypal.js';
import { crearWebhookPayPal } from '../routes/paypal-webhook.js';

describe('PayPal: cliente y orden', () => {
  it('precio fijo en dólares según la oferta o la lista en pesos', () => {
    expect(precioUsd(60000, {})).toBe(15);
    expect(precioUsd(65000, {})).toBe(15);
    expect(precioUsd(199000, {})).toBe(50);
    expect(precioUsd(60000, { PAYPAL_USD_OFERTA: '19' })).toBe(19);
  });

  it('la orden lleva la referencia, USD y las URL de vuelta', () => {
    const c = cuerpoDeOrden({ referencia: 'ref-1', items: [{ id: 'certificado-3', title: 'Curso X', quantity: 1, usd: 15 }], returnUrl: 'https://e.co/a?paypal=retorno', cancelUrl: 'https://e.co/a?paypal=cancelado' });
    expect(c.intent).toBe('CAPTURE');
    expect(c.purchase_units[0]).toMatchObject({ custom_id: 'ref-1', amount: { currency_code: 'USD', value: '15.00' } });
    expect(c.purchase_units[0].items[0]).toMatchObject({ sku: 'certificado-3', category: 'DIGITAL_GOODS', unit_amount: { value: '15.00' } });
    expect(c.payment_source.paypal.experience_context).toMatchObject({ return_url: 'https://e.co/a?paypal=retorno', shipping_preference: 'NO_SHIPPING' });
  });

  it('el cliente pide token, crea y captura (sin red)', async () => {
    const llamadas = [];
    const fetchFn = async (url, opts) => {
      llamadas.push([url, opts.method]);
      const responder = (j, status = 200) => ({ ok: status < 400, status, text: async () => JSON.stringify(j) });
      if (url.endsWith('/v1/oauth2/token')) return responder({ access_token: 'tok', expires_in: 3600 });
      if (url.endsWith('/v2/checkout/orders')) return responder({ id: 'ORD123456', status: 'PAYER_ACTION_REQUIRED', links: [{ rel: 'payer-action', href: 'https://sandbox.paypal.com/checkoutnow?token=ORD123456' }] });
      if (url.endsWith('/capture')) return responder({ id: 'ORD123456', status: 'COMPLETED', purchase_units: [{ payments: { captures: [{ id: 'CAP9', status: 'COMPLETED', custom_id: 'ref-1', amount: { value: '15.00' } }] } }] });
      return responder({}, 404);
    };
    const cli = crearClientePayPal({ env: { PAYPAL_CLIENT_ID: 'id', PAYPAL_CLIENT_SECRET: 's' }, fetchFn });
    expect(cli.ambiente).toBe('sandbox');
    expect(await cli.crearOrden({})).toEqual({ id: 'ORD123456', estado: 'PAYER_ACTION_REQUIRED', aprobarUrl: 'https://sandbox.paypal.com/checkoutnow?token=ORD123456' });
    expect(await cli.capturarOrden('ORD123456')).toEqual({ estado: 'COMPLETED', capturaId: 'CAP9', referencia: 'ref-1', monto: 15 });
    expect(llamadas[0][0]).toBe('https://api-m.sandbox.paypal.com/v1/oauth2/token');
    expect(llamadas.filter(([u]) => u.endsWith('/token'))).toHaveLength(1);
    expect(crearClientePayPal({ env: {} })).toBeNull();
    expect(crearClientePayPal({ env: { PAYPAL_CLIENT_ID: 'a', PAYPAL_CLIENT_SECRET: 'b', PAYPAL_ENV: 'live' }, fetchFn }).ambiente).toBe('live');
    expect(resumenDeOrden(null)).toEqual({ estado: null, capturaId: null, referencia: null, monto: null });
  });
});

describe('PayPal en el aula', () => {
  let t;
  let curso;
  const ordenes = [];
  const capturadas = new Set();
  const paypal = {
    ambiente: 'sandbox',
    async crearOrden(cuerpo) {
      ordenes.push(cuerpo);
      const id = `ORDEN${String(ordenes.length).padStart(6, '0')}`;
      return { id, estado: 'PAYER_ACTION_REQUIRED', aprobarUrl: `https://sandbox.paypal.test/checkoutnow?token=${id}` };
    },
    async capturarOrden(id) {
      const n = Number(id.replace('ORDEN', ''));
      capturadas.add(id);
      return { estado: 'COMPLETED', capturaId: `CAP${n}`, referencia: ordenes[n - 1].purchase_units[0].custom_id, monto: 15 };
    },
    async verificarAviso(headers) { return headers['paypal-transmission-sig'] === 'firma-buena'; },
  };

  const participante = async (email) => {
    const u = await seedUser(t.db, { email, firstName: 'Ana', lastName: 'Ruiz' });
    const c = t.client();
    await c.login(u.email, u.password);
    return { u, c };
  };

  beforeAll(async () => {
    t = await startTestApp({ paypal });
    const admin = await seedUser(t.db, { email: 'admin@edvanta.co', role: 'admin' });
    const a = t.client();
    await a.login(admin.email, admin.password);
    curso = (await a.post('/admin/courses', { title: 'Farmacología con PayPal', kind: 'edvanta', durationMinutes: 60 })).data;
    const m = (await a.post(`/admin/courses/${curso.id}/modules`, { title: 'Única' })).data;
    const l = (await a.post(`/admin/modules/${m.id}/lessons`, { title: 'Clase' })).data;
    await a.post(`/admin/lessons/${l.id}/blocks`, { type: 'texto', data: { html: '<p>Clase</p>' } });
    await a.post(`/admin/courses/${curso.id}/publish`, {});
    await t.db.query('UPDATE aula_courses SET certificate_price = 60000 WHERE id = $1', [curso.id]);
  }, 120_000);
  afterAll(async () => { await t.close(); });

  it('sin aceptar los términos no hay orden; con ellos, USD 15 y pago pendiente', async () => {
    const { u, c } = await participante('ana@correo.co');
    const sin = await c.post('/me/paypal/orden', { items: [{ id: `certificado-${curso.id}` }] });
    expect(sin.status).toBe(400);
    const r = await c.post('/me/paypal/orden', { items: [{ id: `certificado-${curso.id}`, price: 1 }], volverA: '/aula/x/certificado', aceptaTerminos: true });
    expect(r.status).toBe(201);
    expect(r.data).toMatchObject({ moneda: 'USD', total: 15 });
    expect(r.data.aprobarUrl).toMatch(/^https:\/\/sandbox\.paypal\.test\//);
    expect(ordenes.at(-1).payment_source.paypal.experience_context.return_url).toBe('https://aula.test/aula/x/certificado?paypal=retorno');
    const { rows } = await t.db.query("SELECT status, source, currency_id, amount FROM aula_certificate_payments WHERE user_id = $1", [u.id]);
    expect(rows).toEqual([expect.objectContaining({ status: 'pendiente', source: 'paypal', currency_id: 'USD' })]);
    expect(Number(rows[0].amount)).toBe(15);
  });

  it('solo la dueña captura; la captura aprueba el curso una vez', async () => {
    const { u, c } = await participante('luz@correo.co');
    const orden = (await c.post('/me/paypal/orden', { items: [{ id: `certificado-${curso.id}` }], aceptaTerminos: true })).data;
    const otra = await participante('otra@correo.co');
    expect((await otra.c.post('/me/paypal/capturar', { ordenId: orden.ordenId })).status).toBe(404);
    const cap = await c.post('/me/paypal/capturar', { ordenId: orden.ordenId });
    expect(cap.data).toEqual({ estado: 'COMPLETED', aprobados: 1 });
    const otraVez = await c.post('/me/paypal/capturar', { ordenId: orden.ordenId });
    expect(otraVez.data.aprobados).toBe(0);
    const { rows } = await t.db.query("SELECT status, provider_payment_id FROM aula_certificate_payments WHERE user_id = $1 AND status = 'aprobado'", [u.id]);
    expect(rows).toEqual([{ status: 'aprobado', provider_payment_id: expect.stringMatching(/^CAP\d+$/) }]);
    expect(t.mails.some((m) => m.to === 'luz@correo.co')).toBe(true);
  });

  it('el webhook sin firma verificada no aprueba; con firma, aprueba al que no volvió', async () => {
    const { u, c } = await participante('sinvolver@correo.co');
    const orden = (await c.post('/me/paypal/orden', { items: [{ id: `certificado-${curso.id}` }], aceptaTerminos: true })).data;
    const n = Number(orden.ordenId.replace('ORDEN', ''));
    const evento = { event_type: 'PAYMENT.CAPTURE.COMPLETED', resource: { id: `CAP${n}`, status: 'COMPLETED', custom_id: ordenes[n - 1].purchase_units[0].custom_id } };
    const respuesta = () => { const r = { code: null, status(c2) { r.code = c2; return r; }, send() { return r; } }; return r; };
    const ruta = crearWebhookPayPal({ paypal, db: t.db, log: { log() {}, error() {} } });
    const mala = respuesta();
    await ruta({ headers: { 'paypal-transmission-sig': 'falsa' }, body: evento }, mala);
    expect(mala.code).toBe(400);
    const buena = respuesta();
    await ruta({ headers: { 'paypal-transmission-sig': 'firma-buena' }, body: evento }, buena);
    expect(buena.code).toBe(200);
    const { rows } = await t.db.query("SELECT status FROM aula_certificate_payments WHERE user_id = $1", [u.id]);
    expect(rows.map((r) => r.status)).toEqual(['aprobado']);
  });
});
