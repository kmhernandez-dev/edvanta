/**
 * Pago de certificados (y de productos del catálogo) desde una cuenta
 * del aula.
 *
 * El navegador solo manda ids. El precio de un certificado sale de
 * aula_courses.certificate_price y el de un producto, del catálogo del
 * servidor. Cada certificado queda como un pago pendiente de la persona;
 * el webhook de Mercado Pago lo aprueba y la administración puede
 * aprobarlo a mano (pago por otro medio). Quien completa el curso emite
 * su certificado solo si está pagado o si el curso no tiene costo.
 */
import { randomUUID } from 'node:crypto';
import { audit } from './audit.js';
import { many, one } from './db.js';
import { AulaError, badRequest, notFound, normalizeEmail } from './http.js';
import { getServerProduct } from '../catalog.js';
import { precioDelCertificado } from '../precio-certificado.js';
import {
  CATEGORIA_CURSO, CATEGORIA_DIGITAL, DESCRIPTOR, impuestosMP, itemMP, pagadorMP,
} from '../mp-preferencia.js';
import { cuerpoDeOrden, payPalActivo, precioUsd } from '../paypal.js';

export const PREFIJO_CERTIFICADO = 'certificado-';
const ID_CERTIFICADO = /^certificado-(\d{1,12})$/;

export const pesos = (n) => `$${Number(n).toLocaleString('es-CO')} COP`;

/**
 * Estado del pago del certificado de una persona en un curso.
 *  sin_costo   → el curso no cobra el certificado.
 *  institucion → la matrícula vino de una asignación institucional.
 *  pagado      → hay un pago aprobado.
 *  pendiente   → se inició un pago que Mercado Pago aún no confirma.
 *  sin_pagar   → nada de lo anterior.
 */
export async function pagoDelCertificado(db, userId, curso, matricula = null, ctx = {}) {
  // El precio que paga esta persona (país, plazo de la oferta): precio-certificado.js.
  const oferta = precioDelCertificado(curso, { pais: ctx.pais || null, inscritoEl: matricula?.assigned_at || null, ahora: ctx.ahora || new Date() });
  const precio = oferta.precio;
  if (precio <= 0) return { requerido: false, precio: 0, estado: 'sin_costo' };
  // El precio de lista y el plazo solo viajan cuando hay una oferta real.
  const extra = {
    ...(!oferta.lista ? {} : { lista: oferta.lista, descuentoPct: oferta.descuentoPct, conDescuento: oferta.conDescuento, venceEl: oferta.venceEl }),
    // PayPal cobra en dólares (lib/paypal.js); el botón sale solo si está configurado.
    ...(payPalActivo() ? { paypal: { activo: true, usd: precioUsd(precio) } } : {}),
  };
  if (matricula?.assignment_id) return { requerido: false, precio, ...extra, estado: 'institucion' };
  const fila = await one(
    db,
    `SELECT status FROM aula_certificate_payments
      WHERE user_id = $1 AND course_id = $2 AND status IN ('aprobado', 'pendiente')
      ORDER BY (status = 'aprobado') DESC, created_at DESC
      LIMIT 1`,
    [userId, curso.id],
  );
  if (fila?.status === 'aprobado') return { requerido: true, precio, ...extra, estado: 'pagado' };
  return { requerido: true, precio, ...extra, estado: fila ? 'pendiente' : 'sin_pagar' };
}

/** Convierte lo que manda el carrito en ítems con precio del servidor. */
export async function resolverCarrito(db, user, rawItems, ctx = {}) {
  const lista = Array.isArray(rawItems) ? rawItems : [];
  if (!lista.length) throw badRequest('El carrito está vacío.', { field: 'items' });
  if (lista.length > 30) throw badRequest('El carrito admite como máximo 30 productos.', { field: 'items' });
  const items = [];
  const certificados = [];
  const productos = [];
  const vistos = new Set();
  for (const raw of lista) {
    const id = String(raw?.id ?? '').trim();
    const m = ID_CERTIFICADO.exec(id);
    if (m) {
      if (vistos.has(id)) continue;
      vistos.add(id);
      const curso = await one(
        db,
        `SELECT id, title, certificate_price FROM aula_courses
          WHERE id = $1 AND kind = 'edvanta' AND status = 'publicado' AND deleted_at IS NULL`,
        [Number(m[1])],
      );
      if (!curso || !(Number(curso.certificate_price) > 0)) {
        throw badRequest('Uno de los certificados del carrito ya no está disponible.', { field: 'items' });
      }
      const emitido = await one(
        db,
        `SELECT 1 FROM aula_certificates c JOIN aula_enrollments e ON e.id = c.enrollment_id
          WHERE e.user_id = $1 AND c.course_id = $2 AND c.status = 'emitido'`,
        [user.id, curso.id],
      );
      if (emitido) throw new AulaError(409, 'certificado_emitido', `Ya tienes el certificado de «${curso.title}». Quítalo del carrito.`);
      const matricula = await one(
        db,
        `SELECT assigned_at, assignment_id FROM aula_enrollments
          WHERE user_id = $1 AND course_id = $2 AND withdrawn_at IS NULL
          ORDER BY assigned_at DESC LIMIT 1`,
        [user.id, curso.id],
      );
      const pago = await pagoDelCertificado(db, user.id, curso, matricula ? { assigned_at: matricula.assigned_at } : null, ctx);
      if (pago.estado === 'pagado') throw new AulaError(409, 'certificado_pagado', `Ya pagaste el certificado de «${curso.title}». Quítalo del carrito.`);
      items.push(itemMP({
        id,
        // Desde el 20-nov-2026 este pago abre el curso completo y su
        // certificado (acceso-pago.js).
        title: `Curso completo con certificado · ${curso.title}`,
        description: `Acceso al curso completo «${curso.title}» en el aula de Edvanta y certificado de aprobación.`,
        categoria: CATEGORIA_CURSO,
        quantity: 1,
        unit_price: pago.precio,
        currency_id: 'COP',
      }));
      certificados.push({ courseId: Number(curso.id), precio: pago.precio });
      continue;
    }
    const producto = getServerProduct(id);
    if (!producto) throw badRequest(`Producto no disponible: ${id || '(sin id)'}`, { field: 'items' });
    const qty = Math.min(10, Math.max(1, parseInt(raw?.qty, 10) || 1));
    items.push(itemMP({
      id: producto.id, title: producto.name, description: producto.description, categoria: CATEGORIA_DIGITAL,
      quantity: qty, unit_price: producto.price, currency_id: producto.currency_id,
    }));
    for (let i = 0; i < qty; i += 1) productos.push(producto.id);
  }
  return { items, certificados, productos };
}

// Solo rutas internas del sitio: «/aula/x/certificado», nunca «//otro.com».
const rutaSegura = (r) => (typeof r === 'string' && /^\/(?![/\\])[\w\-/.%~]*$/.test(r) ? r : '/');

/**
 * Versión de los términos que acepta quien compra un curso. Cambia la
 * fecha cuando cambien los términos o la política de retracto
 * (src/data/legal.js).
 */
export const VERSION_TERMINOS = '2026-11-24';

/** Lo que acepta, de forma expresa, quien compra un curso (Ley 1480, arts. 47 y 50). */
export const TEXTO_ACEPTACION = 'Acepto los términos y condiciones y pido que el acceso al curso empiece de inmediato. Entiendo que, por eso, no aplica el derecho de retracto (Ley 1480 de 2011, art. 47, num. 1).';

/**
 * Crea la preferencia de pago y deja los certificados como pendientes.
 * `crearPreferencia` es null cuando Mercado Pago no está configurado.
 *
 * Comprar un curso exige `aceptaTerminos`: la aceptación expresa de los
 * términos y del inicio inmediato del acceso (sin ella aplicaría el
 * retracto de 5 días hábiles). Queda en la nota del pago y en la
 * bitácora, que no admite cambios: así es verificable.
 */
export async function iniciarPago(db, user, rawItems, { crearPreferencia, siteUrl, apiUrl, volverA, pais = null, aceptaTerminos = false, ip = null } = {}) {
  if (!crearPreferencia) {
    throw new AulaError(503, 'pagos_inactivos', 'El pago en línea aún no está activo. Escríbenos por WhatsApp y te ayudamos a completar la compra.');
  }
  const { items, certificados, productos } = await resolverCarrito(db, user, rawItems, { pais });
  if (certificados.length && aceptaTerminos !== true) {
    throw badRequest('Para comprar el curso, acepta los términos y que el acceso empiece de inmediato.', { field: 'aceptaTerminos' });
  }
  const externalReference = randomUUID();
  const volver = rutaSegura(volverA);
  const url = (estado) => `${siteUrl}${volver}${volver.includes('?') ? '&' : '?'}pago=${estado}`;
  const preferencia = await crearPreferencia({
    items,
    back_urls: { success: url('exitoso'), failure: url('fallido'), pending: url('pendiente') },
    auto_return: 'approved',
    external_reference: externalReference,
    statement_descriptor: DESCRIPTOR,
    // Datos del comprador e IVA: calidad de la integración (mp-preferencia.js).
    ...(pagadorMP({ email: user.email, nombre: user.first_name, apellido: user.last_name }) ? { payer: pagadorMP({ email: user.email, nombre: user.first_name, apellido: user.last_name }) } : {}),
    ...(impuestosMP() ? { taxes: impuestosMP() } : {}),
    metadata: {
      product_ids: productos,
      certificados: certificados.map((c) => c.courseId),
      aula_user_id: Number(user.id),
      external_reference: externalReference,
    },
    notification_url: `${apiUrl}/api/mp-webhook`,
  });
  const total = items.reduce((s, i) => s + i.unit_price * i.quantity, 0);

  const aceptacion = `Términos ${VERSION_TERMINOS} aceptados el ${new Date().toISOString()}: ${TEXTO_ACEPTACION}`;
  await db.tx(async (tx) => {
    for (const c of certificados) {
      const fila = await one(
        tx,
        `INSERT INTO aula_certificate_payments (user_id, course_id, status, source, amount, external_reference, note)
         VALUES ($1, $2, 'pendiente', 'mercadopago', $3, $4, $5)
         RETURNING id`,
        [user.id, c.courseId, c.precio, externalReference, aceptacion.slice(0, 500)],
      );
      await audit(tx, {
        actor: user, action: 'pago.aceptacion', entityType: 'certificado', entityId: fila?.id ?? null, courseId: c.courseId,
        summary: `Compra del curso (${pesos(c.precio)}): ${TEXTO_ACEPTACION}`.slice(0, 500),
        after: { version: VERSION_TERMINOS, referencia: externalReference }, ip,
      });
    }
  });
  // La orden es el mismo registro que usa la tienda; si falla, el pago
  // sigue siendo trazable por su referencia en aula_certificate_payments.
  try {
    await db.query(
      `INSERT INTO orders (preference_id, external_reference, status, status_detail, items,
                           transaction_amount, currency_id, email, date_created, logged_at)
       VALUES ($1, $2, 'pending_checkout', 'preference_created', $3::jsonb, $4, 'COP', $5, NOW(), NOW())
       ON CONFLICT (external_reference) DO NOTHING`,
      [preferencia?.id || null, externalReference, JSON.stringify(items), total, user.email || null],
    );
  } catch (e) {
    console.error('[aula/checkout] No se guardó la orden:', e.message);
  }
  return { initPoint: preferencia?.init_point || null, preferenceId: preferencia?.id || null, externalReference, total, items };
}

/**
 * Pago del curso con PayPal, en dólares (lib/paypal.js). Mismas reglas
 * que Mercado Pago: precio del servidor y aceptación expresa de los
 * términos. Por ahora solo cursos con certificado (las guías se venden
 * en pesos con Mercado Pago o en Hotmart).
 */
export async function iniciarPagoPayPal(db, user, rawItems, { paypal, siteUrl, volverA, pais = null, aceptaTerminos = false, ip = null, env = process.env } = {}) {
  if (!paypal) {
    throw new AulaError(503, 'paypal_inactivo', 'El pago con PayPal aún no está activo. Usa Mercado Pago o escríbenos por WhatsApp.');
  }
  const { items, certificados, productos } = await resolverCarrito(db, user, rawItems, { pais });
  if (productos.length || !certificados.length) {
    throw badRequest('Con PayPal, por ahora, solo se pagan cursos con certificado.', { field: 'items' });
  }
  if (aceptaTerminos !== true) {
    throw badRequest('Para comprar el curso, acepta los términos y que el acceso empiece de inmediato.', { field: 'aceptaTerminos' });
  }
  const referencia = randomUUID();
  const volver = rutaSegura(volverA);
  const url = (estado) => `${siteUrl}${volver}${volver.includes('?') ? '&' : '?'}paypal=${estado}`;
  const itemsUsd = items.map((i) => ({ ...i, usd: precioUsd(i.unit_price, env) }));
  const orden = await paypal.crearOrden(
    cuerpoDeOrden({ referencia, items: itemsUsd, returnUrl: url('retorno'), cancelUrl: url('cancelado') }),
    { idempotencia: referencia },
  );
  if (!orden?.id || !orden?.aprobarUrl) throw new AulaError(502, 'paypal_error', 'PayPal no respondió. Intenta de nuevo en unos minutos.');

  const aceptacion = `Términos ${VERSION_TERMINOS} aceptados el ${new Date().toISOString()}: ${TEXTO_ACEPTACION}`;
  await db.tx(async (tx) => {
    for (const c of certificados) {
      const usdDelCurso = itemsUsd.find((i) => i.id === `${PREFIJO_CERTIFICADO}${c.courseId}`)?.usd ?? null;
      const fila = await one(
        tx,
        `INSERT INTO aula_certificate_payments (user_id, course_id, status, source, amount, currency_id, external_reference, provider_payment_id, note)
         VALUES ($1, $2, 'pendiente', 'paypal', $3, 'USD', $4, $5, $6)
         RETURNING id`,
        [user.id, c.courseId, usdDelCurso, referencia, `orden:${orden.id}`, aceptacion.slice(0, 500)],
      );
      await audit(tx, {
        actor: user, action: 'pago.aceptacion', entityType: 'certificado', entityId: fila?.id ?? null, courseId: c.courseId,
        summary: `Compra del curso con PayPal (USD ${usdDelCurso}): ${TEXTO_ACEPTACION}`.slice(0, 500),
        after: { version: VERSION_TERMINOS, referencia, proveedor: 'paypal' }, ip,
      });
    }
  });
  const total = itemsUsd.reduce((s, i) => s + i.usd * i.quantity, 0);
  return { aprobarUrl: orden.aprobarUrl, ordenId: orden.id, referencia, total, moneda: 'USD' };
}

/**
 * Al volver de PayPal (o por el webhook): captura la orden y, si quedó
 * COMPLETED, aprueba el curso. Solo la persona dueña del pago puede
 * capturar desde el aula (`userId`); el webhook no lo pasa.
 */
export async function confirmarPagoPayPal(db, { paypal, ordenId, userId = null, resumen = null } = {}) {
  if (!paypal && !resumen) throw new AulaError(503, 'paypal_inactivo', 'El pago con PayPal aún no está activo.');
  const id = String(ordenId || '').trim();
  if (!resumen && !/^[A-Z0-9]{8,40}$/i.test(id)) throw badRequest('Orden de PayPal no válida.', { field: 'ordenId' });
  if (userId != null) {
    const propia = await one(db, "SELECT 1 FROM aula_certificate_payments WHERE user_id = $1 AND source = 'paypal' AND provider_payment_id = $2 LIMIT 1", [userId, `orden:${id}`]);
    const yaAprobada = !propia && await one(db, "SELECT 1 FROM aula_certificate_payments WHERE user_id = $1 AND source = 'paypal' AND note LIKE $2 LIMIT 1", [userId, `%${id}%`]);
    if (!propia && !yaAprobada) throw notFound('No encontramos ese pago de PayPal en tu cuenta.');
  }
  const r = resumen || await paypal.capturarOrden(id);
  if (r.estado !== 'COMPLETED' || !r.referencia) return { estado: r.estado || 'desconocido', aprobados: [] };
  const aprobados = await aprobarPagosDeCertificados(db, {
    externalReference: r.referencia, fuente: 'paypal', proveedorPagoId: r.capturaId,
  });
  await db.query(
    "UPDATE aula_certificate_payments SET note = LEFT(COALESCE(note, '') || $2, 500) WHERE external_reference = $1 AND source = 'paypal' AND COALESCE(note, '') NOT LIKE '%orden PayPal%'",
    [r.referencia, ` · orden PayPal ${id || ''} · captura ${r.capturaId || ''}`],
  );
  return { estado: 'COMPLETED', aprobados };
}

/**
 * Aprueba los certificados de un pago confirmado por Mercado Pago. Si no
 * encuentra pendientes por la referencia (por ejemplo, porque falló el
 * guardado al iniciar), usa los datos que viajaron en el pago. Un segundo
 * pago del mismo certificado queda anulado para revisar su devolución.
 */
export async function aprobarPagosDeCertificados(db, {
  externalReference = null, paymentId = null, metadata = null, now = new Date(), fuente = 'mercadopago', proveedorPagoId = null,
  monto = null,
} = {}) {
  return db.tx(async (tx) => {
    let filas = externalReference
      ? await many(
        tx,
        `SELECT id, user_id, course_id FROM aula_certificate_payments
          WHERE external_reference = $1 AND status = 'pendiente' FOR UPDATE`,
        [externalReference],
      )
      : [];
    if (!filas.length) {
      const userId = Number(metadata?.aula_user_id);
      const cursos = (Array.isArray(metadata?.certificados) ? metadata.certificados : []).map(Number).filter((n) => Number.isInteger(n) && n > 0);
      if (!userId || !cursos.length) return [];
      filas = cursos.map((courseId) => ({ id: null, user_id: userId, course_id: courseId }));
    }
    // Lo que de verdad cobró Mercado Pago. Con un certificado, ese es su
    // valor; con varios, cada fila conserva su precio y, si no lo tiene
    // (aprobado por los metadatos), se reparte el total.
    const pagado = Number(monto) > 0 ? Number(monto) : null;
    const unaFila = filas.length === 1;
    const montoDeFila = pagado == null ? null : (unaFila ? pagado : Math.round(pagado / filas.length));
    const aprobados = [];
    for (const f of filas) {
      const previo = await one(
        tx,
        "SELECT id FROM aula_certificate_payments WHERE user_id = $1 AND course_id = $2 AND status = 'aprobado'",
        [f.user_id, f.course_id],
      );
      if (f.id) {
        await tx.query(
          `UPDATE aula_certificate_payments
              SET status = $2, payment_id = $3, approved_at = CASE WHEN $2 = 'aprobado' THEN $4::timestamptz ELSE approved_at END,
                  note = $5, updated_at = $4, provider_payment_id = COALESCE($6, provider_payment_id),
                  amount = CASE WHEN $7::numeric IS NULL THEN amount WHEN $8::boolean THEN $7::numeric ELSE COALESCE(amount, $7::numeric) END
            WHERE id = $1`,
          [f.id, previo ? 'anulado' : 'aprobado', paymentId, now, previo ? 'Pago duplicado: ya había un pago aprobado. Revisar devolución.' : null, proveedorPagoId,
            montoDeFila, unaFila],
        );
      } else if (!previo) {
        await tx.query(
          `INSERT INTO aula_certificate_payments (user_id, course_id, status, source, external_reference, payment_id, approved_at, provider_payment_id, amount)
           VALUES ($1, $2, 'aprobado', $6, $3, $4, $5, $7, $8)`,
          [f.user_id, f.course_id, externalReference, paymentId, now, fuente, proveedorPagoId, montoDeFila],
        );
      }
      if (!previo) aprobados.push({ userId: Number(f.user_id), courseId: Number(f.course_id) });
    }
    return aprobados;
  });
}

/** La administración registra un pago hecho por otro medio. */
export async function concederPagoDeCertificado(db, actor, { courseId, email, nota } = {}, { now = new Date() } = {}) {
  const correo = normalizeEmail(email);
  if (!correo) throw badRequest('Escribe el correo de la persona.', { field: 'email' });
  const texto = String(nota ?? '').trim();
  if (texto.length < 5) throw badRequest('Anota cómo se pagó (por ejemplo, «transferencia del 6 de noviembre»).', { field: 'nota' });
  return db.tx(async (tx) => {
    const curso = await one(tx, 'SELECT id, title, certificate_price FROM aula_courses WHERE id = $1 AND deleted_at IS NULL', [courseId]);
    if (!curso) throw notFound('No encontramos ese curso.');
    const persona = await one(tx, 'SELECT id, first_name, last_name FROM aula_users WHERE email = $1 AND deleted_at IS NULL', [correo]);
    if (!persona) throw notFound('No hay una cuenta del aula con ese correo.');
    const previo = await one(tx, "SELECT id FROM aula_certificate_payments WHERE user_id = $1 AND course_id = $2 AND status = 'aprobado'", [persona.id, curso.id]);
    if (previo) throw new AulaError(409, 'certificado_pagado', 'Esa persona ya tiene el certificado de este curso pagado.');
    const fila = await one(
      tx,
      `INSERT INTO aula_certificate_payments (user_id, course_id, status, source, amount, note, granted_by, approved_at)
       VALUES ($1, $2, 'aprobado', 'admin', $3, $4, $5, $6)
       RETURNING id`,
      [persona.id, curso.id, Number(curso.certificate_price) || null, texto.slice(0, 500), actor?.id || null, now],
    );
    await audit(tx, {
      actor, action: 'certificado.pago_manual', entityType: 'certificado', entityId: fila.id, courseId: curso.id,
      summary: `Pago del certificado de «${curso.title}» registrado a mano para ${correo}: ${texto.slice(0, 120)}`,
    });
    return { id: Number(fila.id), cursoId: Number(curso.id), usuarioId: Number(persona.id), estado: 'aprobado' };
  });
}

/** Pagos de certificados de un curso, para la administración. */
export async function pagosDeCertificadosDelCurso(db, courseId) {
  const filas = await many(
    db,
    `SELECT p.id, p.status, p.source, p.amount, p.payment_id, p.note, p.created_at, p.approved_at,
            u.email, u.first_name, u.last_name
       FROM aula_certificate_payments p JOIN aula_users u ON u.id = p.user_id
      WHERE p.course_id = $1
      ORDER BY p.created_at DESC
      LIMIT 500`,
    [courseId],
  );
  return filas.map((f) => ({
    id: Number(f.id), estado: f.status, origen: f.source, monto: f.amount == null ? null : Number(f.amount),
    pagoMercadoPago: f.payment_id == null ? null : Number(f.payment_id), nota: f.note,
    creadoEl: f.created_at, aprobadoEl: f.approved_at, correo: f.email,
    nombre: `${f.first_name || ''} ${f.last_name || ''}`.trim(),
  }));
}

/**
 * ¿La revisión docente de actividades está incluida para esta persona?
 * Decisión de la propietaria (18-nov-2026): en los cursos con certificado
 * de pago, quien estudia gratis queda con los quices automáticos; la
 * revisión de actividades es parte del camino con certificado. Sin costo,
 * matrícula institucional, certificado pagado o ya emitido: incluida.
 */
export async function revisionIncluida(db, userId, courseId) {
  const fila = await one(
    db,
    `SELECT c.certificate_price, e.assignment_id,
            EXISTS (SELECT 1 FROM aula_certificate_payments p
                     WHERE p.user_id = e.user_id AND p.course_id = c.id AND p.status = 'aprobado') AS pagado,
            EXISTS (SELECT 1 FROM aula_certificates x
                     WHERE x.enrollment_id = e.id AND x.status = 'emitido') AS emitido
       FROM aula_courses c
       LEFT JOIN aula_enrollments e ON e.course_id = c.id AND e.user_id = $1 AND e.withdrawn_at IS NULL
      WHERE c.id = $2
      LIMIT 1`,
    [userId, courseId],
  );
  if (!fila) return true;
  if (!(Number(fila.certificate_price) > 0)) return true;
  return Boolean(fila.assignment_id || fila.pagado || fila.emitido);
}

/** Corta el envío de actividades a quien estudia gratis un curso con certificado de pago. */
export async function exigirRevisionIncluida(db, userId, courseId) {
  if (await revisionIncluida(db, userId, courseId)) return;
  throw new AulaError(
    402,
    'actividad_con_certificado',
    'La revisión docente de actividades es parte del camino con certificado. Pásate al certificado para enviar tus actividades y recibir retroalimentación.',
  );
}
