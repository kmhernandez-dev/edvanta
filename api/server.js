/**
 * ============================================================
 *  server.js — Express app para Biblioteca Profesional KH
 *
 *  Rutas:
 *    GET  /health                    healthcheck simple (liveness)
 *    GET  /api/health                healthcheck con info de servicio
 *    GET  /api/health/db             healthcheck que valida DB
 *    POST /api/create-preference     Mercado Pago: crear preferencia
 *    POST /api/mp-webhook            Mercado Pago: webhook
 *    POST /api/lead-capture          Captación de leads
 *    GET  /api/list-orders           Admin: listar/buscar órdenes
 *
 *  Características:
 *    - CORS restringido a orígenes autorizados
 *    - Migraciones automáticas al arrancar (best-effort)
 *    - Logs estructurados en JSON para fácil parseo en Coolify
 *    - Nunca expone stack traces al cliente en producción
 * ============================================================
 */
import 'dotenv/config';
import express from 'express';
import cors from 'cors';

import cluster from 'node:cluster';
import { procesosDeLaApi } from './lib/procesos.js';
import { runMigrations } from './lib/migrate.js';
import { pool, POOL_MAX } from './db.js';
import { CANDADOS, conCandado } from './lib/candado.js';
import { createPreferenceRoute } from './routes/create-preference.js';
import { mpWebhookRoute } from './routes/mp-webhook.js';
import { crearWebhookPayPal } from './routes/paypal-webhook.js';
import { leadCaptureRoute } from './routes/lead-capture.js';
import { leadEventsRoute } from './routes/lead-events.js';
import { listOrdersRoute } from './routes/list-orders.js';
import { listCoursesRoute, getCourseBySlugRoute, getFilterOptionsRoute, listOwnCoursesRoute, ownCourseDetailRoute, ownCourseCoverRoute, fichaDeCursoRoute } from './routes/courses.js';
import { listCareersRoute, getCareerFiltersRoute, getCareerBySlugRoute } from './routes/careers.js';
import { listLearningPathsRoute, getLearningPathBySlugRoute } from './routes/learning-paths.js';
import { listSkillsRoute, getSkillBySlugRoute } from './routes/skills.js';
import { globalSearchRoute, listCertificationsRoute, listCompaniesRoute, listGroupsRoute, listOpportunitiesRoute, listProjectsRoute, listResourcesRoute } from './routes/ecosystem.js';
import { trackClickRoute } from './routes/course-clicks.js';
import { importCourses } from './lib/import-courses.js';
import { buildEdvantaCatalog, syncEdvantaLearningGraph } from './lib/edvanta-catalog.js';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import academiaAuthRoutes from './routes/academia-auth.js';
import academiaRoutes from './routes/academia.js';
import adminAcademiaRoutes from './routes/admin-academia.js';
import adminEdvantaRoutes from './routes/admin-edvanta.js';
import adminDesignRoutes from './routes/admin-design.js';
import adminTrackingRoutes from './routes/admin-tracking.js';
import retosRoutes from './routes/retos.js';
import adminRetosRoutes from './routes/admin-retos.js';
import communityRoutes from './routes/community.js';
import cvRoutes from './routes/cv.js';
import cvIaRoutes from './routes/cv-ia.js';
import { crearRutasPublicas, plantillaDelSitio } from './routes/paginas-publicas.js';
import { asegurarSlugsDeClases, asegurarSlugsDeCursos } from './lib/slugs-publicos.js';
import articleCommentsRoutes from './routes/article-comments.js';
import fstClicksRoutes from './routes/fst-clicks.js';
import vida360Routes from './routes/vida360.js';
import fstAppRoutes from './routes/fst-app.js';
import { crearRutasAltoCosto } from './routes/contigo-alto-costo.js';
import { createAulaRouter, startAula } from './routes/aula/index.js';
import { fromPgPool } from './lib/aula/db.js';
import { createDiskStorage } from './lib/aula/storage.js';
import { parseAdminEmails, parseAdminHashes } from './lib/aula/accounts.js';
import { enviarCorreo, sendEmail, fromWithName } from './lib/resend.js';
import { sincronizarContactos } from './lib/aula/crm-contactos.js';
import { crearRutaDeEventos } from './routes/correo-eventos.js';
import { correrEmbudoProgramado } from './lib/aula/embudo-programado.js';
import { configDeCampana, correrCampana } from './lib/aula/campana-gestion-calidad.js';
import { secretoDeBajas } from './lib/aula/bajas.js';
import { crearRutasDeBajas } from './routes/correos-baja.js';
import { crearRutasDeNovedades } from './routes/correos-novedades.js';
import { configDeRuta, correrRuta } from './lib/aula/campana-ruta-gratuita.js';
import { crearWebhookHotmart } from './routes/hotmart-webhook.js';
import { noIndexarApiDeLectura } from './lib/api-de-lectura.js';

const PORT = parseInt(process.env.PORT || '3000', 10);
const NODE_ENV = process.env.NODE_ENV || 'development';
const IS_PROD = NODE_ENV === 'production';

const ALLOWED_ORIGINS = (process.env.CORS_ORIGINS || 'https://edvanta.co,https://www.edvanta.co')
  .split(',')
  .map(s => s.trim())
  .filter(Boolean);

const VERSION = '1.0.0';
const STARTED_AT = new Date().toISOString();

// Procesos de la API (núcleos que usa). 1 = como siempre. Con más, el
// proceso principal reparte las conexiones entre N copias de la API:
// el inicio de sesión (bcrypt) y armar páginas usan CPU, y un solo
// proceso de Node usa un solo núcleo. «auto» = un proceso por núcleo.
// Las tareas únicas (migraciones, correos programados, limpieza) llevan
// candado en PostgreSQL (lib/candado.js): corren en uno solo.
const PROCESOS = procesosDeLaApi();
// Número de este proceso (1..N) cuando hay varios; null con uno solo.
const PROCESO = cluster.isWorker ? Number(process.env.API_PROCESO) || cluster.worker.id : null;

const app = express();
app.disable('x-powered-by');

// ── Middlewares ──────────────────────────────────────────────
// El aula trae su propio parser (contenidos más largos y subidas por partes).
// Los eventos de Resend necesitan el cuerpo crudo para verificar la firma.
const jsonSmall = express.json({ limit: '128kb' });
const conParserPropio = (p) => p.startsWith('/api/aula/') || p.startsWith('/api/correos/eventos');
app.use((req, res, next) => (conParserPropio(req.path) ? next() : jsonSmall(req, res, next)));

app.use(cors({
  origin(origin, callback) {
    // Permitir requests sin Origin (server-to-server, curl, MP webhooks)
    if (!origin) return callback(null, true);
    if (ALLOWED_ORIGINS.includes(origin)) return callback(null, true);
    console.warn(JSON.stringify({ level: 'warn', msg: 'CORS bloqueado', origin }));
    return callback(new Error(`Origen no permitido: ${origin}`));
  },
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
}));

// Registro de peticiones. Con 100.000 visitas al día, una línea por
// petición son millones de líneas: los registros del contenedor rotan
// (10 MB × 3) y lo importante se perdía en minutos entre los GET normales.
// Siempre se registra lo que sirve para diagnosticar (errores, lentas,
// escrituras) con su estado y su duración; del resto, una muestra.
//   LOG_PETICIONES=todas     → como antes, todas
//   LOG_MUESTRA=0.02         → fracción de los GET normales (2 % por defecto)
// Sin la consulta (?…): puede traer correos u otros datos personales.
const LOG_TODAS = process.env.LOG_PETICIONES === 'todas';
const LOG_MUESTRA = Math.min(1, Math.max(0, Number(process.env.LOG_MUESTRA ?? 0.02) || 0));
app.use((req, res, next) => {
  const t0 = process.hrtime.bigint();
  res.on('finish', () => {
    const ms = Number(process.hrtime.bigint() - t0) / 1e6;
    const importante = res.statusCode >= 400 || ms >= 1000 || req.method !== 'GET';
    if (!LOG_TODAS && !importante && Math.random() >= LOG_MUESTRA) return;
    console.log(JSON.stringify({
      at: new Date().toISOString(),
      method: req.method,
      path: (req.originalUrl || req.url || '').split('?')[0],
      status: res.statusCode,
      ms: Math.round(ms),
      ip: req.ip,
      ...(PROCESO ? { proceso: PROCESO } : {}),
    }));
  });
  next();
});

// La API de lectura del catálogo la puede pedir Google al renderizar
// (robots.txt la permite), pero su JSON no se indexa.
app.use(noIndexarApiDeLectura);

// ── Health ───────────────────────────────────────────────────
// Liveness: ¿el proceso está vivo? No consulta dependencias externas.
// Usado por Docker / Coolify para decidir si reiniciar el contenedor.
app.get('/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'edvanta-api',
    version: VERSION,
    uptime_sec: Math.floor(process.uptime()),
  });
});

// Health con info del servicio
app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'edvanta-api',
    version: VERSION,
    started_at: STARTED_AT,
    uptime_sec: Math.floor(process.uptime()),
    env: NODE_ENV,
    // Capacidad: cuántos procesos atienden y cuántas conexiones a la base
    // tiene cada uno (y cuántas están en uso en este proceso ahora).
    capacidad: {
      procesos: PROCESOS,
      proceso: PROCESO,
      conexiones_por_proceso: POOL_MAX,
      conexiones_en_uso: pool.totalCount - pool.idleCount,
      peticiones_en_espera: pool.waitingCount,
    },
    database: process.env.DATABASE_URL ? 'configured' : 'missing',
    mercado_pago: process.env.MP_ACCESS_TOKEN ? 'configured' : 'missing',
    // Solo el modo, nunca la clave: TEST-… es de prueba, APP_USR-… cobra de verdad.
    mercado_pago_modo: !process.env.MP_ACCESS_TOKEN ? 'missing'
      : process.env.MP_ACCESS_TOKEN.startsWith('TEST-') ? 'prueba'
        : process.env.MP_ACCESS_TOKEN.startsWith('APP_USR-') ? 'produccion' : 'desconocido',
    mercado_pago_webhook_firma: process.env.MP_WEBHOOK_SECRET ? 'configured' : 'missing',
    mercado_pago_iva_cero: /^(si|sí|1|true)$/i.test(String(process.env.MP_IVA_CERO || '').trim()) ? 'si' : 'no',
    // PayPal (lib/paypal.js): solo si está y en qué ambiente, nunca las claves.
    paypal: process.env.PAYPAL_CLIENT_ID && process.env.PAYPAL_CLIENT_SECRET ? 'configured' : 'missing',
    paypal_modo: String(process.env.PAYPAL_ENV || '').trim().toLowerCase() === 'live' ? 'live' : 'sandbox',
    paypal_webhook: process.env.PAYPAL_WEBHOOK_ID ? 'configured' : 'missing',
    resend: process.env.RESEND_API_KEY ? 'configured' : 'missing',
    // Ventas de guías: sin el hottok, Hotmart no puede avisar las compras.
    hotmart_webhook: process.env.HOTMART_HOTTOK ? 'configured' : 'missing',
    // Solo dice si está puesta, nunca su valor. Sin esto, cuando el token
    // falta en el servidor los paneles responden «token no válido» a
    // cualquier intento y no hay forma de distinguirlo de teclearlo mal.
    admin_token: process.env.ADMIN_TOKEN ? 'configured' : 'missing',
    jwt_secret: process.env.JWT_SECRET ? 'configured' : 'missing',
    // Sin FROM_EMAIL no sale ningún correo, aunque RESEND_API_KEY esté
    // puesta: el remitente es obligatorio y el envío falla en silencio.
    from_email: process.env.FROM_EMAIL ? 'configured' : 'missing',
    // El enlace de invitación se arma con SITE_URL. Si falta, cae en el
    // valor por defecto y el enlace puede apuntar a otro sitio.
    site_url: process.env.SITE_URL || '(por defecto: https://edvanta.co)',
  });
});

// Readiness: ¿la API puede servir tráfico real? Valida DB.
app.get('/api/health/db', async (_req, res) => {
  const t0 = Date.now();
  try {
    const r = await pool.query('SELECT 1 AS ok, NOW() AS now, current_database() AS db, version() AS v');
    return res.json({
      ok: true,
      latency_ms: Date.now() - t0,
      db: r.rows[0].db,
      server_version: r.rows[0].v.split(' ').slice(0, 2).join(' '),
      server_time: r.rows[0].now,
    });
  } catch (e) {
    console.error(JSON.stringify({ level: 'error', msg: 'DB health check failed', error: e.message, code: e.code }));
    return res.status(503).json({
      ok: false,
      latency_ms: Date.now() - t0,
      error: 'database_unreachable',
      detail: IS_PROD ? undefined : e.message,
    });
  }
});

// ── Rutas de negocio ─────────────────────────────────────────
app.post('/api/create-preference', createPreferenceRoute);
app.post('/api/mp-webhook',         mpWebhookRoute);
// PayPal (lib/paypal.js): respaldo del pago del curso en USD.
app.post('/api/paypal-webhook',     crearWebhookPayPal());
app.post('/api/lead-capture',       leadCaptureRoute);
app.post('/api/lead-events',        leadEventsRoute);
app.get('/api/list-orders',         listOrdersRoute);

// Catálogo multi-plataforma de cursos
app.get('/api/courses',              listCoursesRoute);
app.get('/api/courses/filters/options', getFilterOptionsRoute);
app.get('/api/cursos-edvanta',            listOwnCoursesRoute);
app.get('/api/cursos-edvanta/:id',        ownCourseDetailRoute);
// Una sola ficha para los 224 cursos: propios por «edvanta-<id>», curados por slug.
app.get('/api/ficha/:ref',                fichaDeCursoRoute);
app.get('/api/courses/:slug',        getCourseBySlugRoute);
app.post('/api/course-clicks',       trackClickRoute);

// Explorador profesional: carreras, habilidades y rutas verificadas
app.get('/api/careers',                 listCareersRoute);
app.get('/api/careers/filters/options', getCareerFiltersRoute);
app.get('/api/careers/:slug',           getCareerBySlugRoute);

// Rutas profesionales conectadas a carreras, competencias y cursos
app.get('/api/learning-paths',           listLearningPathsRoute);
app.get('/api/learning-paths/:slug',     getLearningPathBySlugRoute);

// Competencias reutilizables entre carreras, cursos y rutas
app.get('/api/skills',                   listSkillsRoute);
app.get('/api/skills/:slug',             getSkillBySlugRoute);

// Ecosistema profesional. Solo se publican registros verificados.
app.get('/api/opportunities',             listOpportunitiesRoute);
app.get('/api/companies',                 listCompaniesRoute);
app.get('/api/projects',                  listProjectsRoute);
app.get('/api/groups',                    listGroupsRoute);
app.get('/api/certifications',            listCertificationsRoute);
app.get('/api/resources',                 listResourcesRoute);
app.get('/api/search',                    globalSearchRoute);

// Admin: importar cursos desde el JSON incluido en el repo
app.post('/api/admin/import-courses', async (req, res) => {
  try {
    const token = req.headers['x-admin-token'];
    if (!token || token !== process.env.ADMIN_TOKEN) {
      return res.status(401).json({ error: 'No autorizado' });
    }

    const __dirname = path.dirname(fileURLToPath(import.meta.url));
    const filePath = path.join(__dirname, 'data', 'coursera-udemy-courses.json');
    const raw = JSON.parse(readFileSync(filePath, 'utf8'));

    const externalReport = await importCourses(raw, { dryRun: false, updateExisting: true });
    const edvantaCatalog = await buildEdvantaCatalog();
    const edvantaReport = await importCourses(edvantaCatalog, {
      dryRun: false,
      updateExisting: true,
      preserveExistingLinks: true,
    });
    const graphReport = await syncEdvantaLearningGraph(edvantaCatalog);

    res.json({
      ok: true,
      report: {
        external: externalReport,
        edvanta: edvantaReport,
        graph: graphReport,
      },
    });
  } catch (e) {
    console.error(JSON.stringify({ level: 'error', msg: 'Error importando cursos', error: e.message }));
    res.status(500).json({ error: 'Error al importar cursos' });
  }
});

// Admin: generar descripciones SEO para cursos sin short_description
app.post('/api/admin/generate-seo', async (req, res) => {
  try {
    const token = req.headers['x-admin-token'];
    if (!token || token !== process.env.ADMIN_TOKEN) {
      return res.status(401).json({ error: 'No autorizado' });
    }

    const PROVIDER_LABELS = { edutin: 'Edutin Academy', coursera: 'Coursera', udemy: 'Udemy' };
    const LEVEL_LABELS = { beginner: 'nivel principiante', intermediate: 'nivel intermedio', advanced: 'nivel avanzado', mixed: 'nivel mixto' };
    const MODALITY_LABELS = { self_paced: 'a tu propio ritmo', instructor_led: 'guiado por instructor', specialization: 'especialización', professional_certificate: 'certificado profesional', guided_project: 'proyecto guiado', course: 'curso' };
    const PRICE_LABELS = { free: 'acceso gratuito', free_audit: 'auditoría gratuita', paid: 'de pago', subscription: 'por suscripción', financial_aid: 'ayuda financiera disponible' };

    function buildDesc(c) {
      const provider = PROVIDER_LABELS[c.provider] || c.provider;
      const modality = MODALITY_LABELS[c.modality] || 'curso';
      const parts = [`${c.title} es un ${modality}`];
      if (c.institution) parts.push(`ofrecido por ${c.institution}`);
      parts.push(`disponible en ${provider}`);
      if (c.category) { parts.push(`en la categoría de ${c.category}`); if (c.subcategory) parts.push(`(${c.subcategory})`); }
      if (c.level && c.level !== 'unknown') parts.push(`de ${LEVEL_LABELS[c.level] || c.level}`);
      if (c.language && c.language !== 'unknown') parts.push(`impartido en ${c.language === 'Spanish' ? 'español' : c.language === 'English' ? 'inglés' : c.language}`);
      if (c.price_type && c.price_type !== 'unknown') parts.push(`con ${PRICE_LABELS[c.price_type] || c.price_type}`);
      if (c.certificate_available) parts.push(c.certificate_included ? 'e incluye certificado' : 'con certificado disponible (puede tener costo adicional)');
      parts.push('Accede a este curso mediante el enlace de afiliado de Edvanta y desarrolla habilidades profesionales con respaldo de plataformas educativas reconocidas.');
      return parts.join(', ');
    }

    const { rows: courses } = await pool.query(
      `SELECT id, title, provider, category, subcategory, language, level, modality, price_type,
              certificate_available, certificate_included, institution, short_description
       FROM courses WHERE active = true`
    );

    const toUpdate = courses.filter(c => !c.short_description);
    let updated = 0;
    for (const c of toUpdate) {
      await pool.query('UPDATE courses SET short_description = $1 WHERE id = $2', [buildDesc(c), c.id]);
      updated++;
    }

    res.json({ ok: true, total: courses.length, updated });
  } catch (e) {
    console.error(JSON.stringify({ level: 'error', msg: 'Error generando SEO', error: e.message }));
    res.status(500).json({ error: 'Error al generar descripciones SEO' });
  }
});

// Academia FST
app.use('/api/academia/auth',  academiaAuthRoutes);
app.use('/api/academia/retos', retosRoutes);
app.use('/api/academia',       academiaRoutes);
app.use('/api/admin/academia', adminAcademiaRoutes);
app.use('/api/admin/academia', adminRetosRoutes);
app.use('/api/admin/edvanta',  adminEdvantaRoutes);
app.use('/api/admin/design',   adminDesignRoutes);

// Panel de seguimiento unificado
app.use('/api/admin/tracking', adminTrackingRoutes);

// Portal del paciente FST Vida 360
app.use('/api/vida360', vida360Routes);

// App Feliz Sin Tiroides (NutriFST IA)
app.use('/api/fst-app', fstAppRoutes);

// Comentarios en artículos
app.use('/api/article-comments', articleCommentsRoutes);

// Clics de Feliz Sin Tiroides (análisis de comportamiento)
app.use('/api/fst-clicks', fstClicksRoutes);

// Banco comunitario de empleo y directorio de talento
app.use('/api/community', communityRoutes);

// Hoja de vida profesional guardada por usuario de Academia
app.use('/api/cv', cvRoutes);

// Programa Contigo Alto Costo: registro con autorizaciones granulares.
// Cerrado hasta la revisión legal: se abre con CONTIGO_ALTO_COSTO_ACTIVO=true.
app.use('/api/contigo/alto-costo', crearRutasAltoCosto({
  db: pool,
  activo: process.env.CONTIGO_ALTO_COSTO_ACTIVO === 'true',
  sitio: (process.env.SITE_URL || 'https://edvanta.co').replace(/\/+$/, ''),
  adminToken: process.env.ADMIN_TOKEN,
  enviarCorreo: ({ to, subject, html }) => sendEmail({ to, subject, html, from: fromWithName('Edvanta Contigo') }),
}));

// Lectura y revisión de hojas de vida con IA (clave solo en el servidor)
app.use('/api/cv-ia', cvIaRoutes);

// Direcciones públicas de los cursos (/curso-de-…): nginx manda aquí las
// nuevas (página con metadatos) y las viejas (301). También el sitemap de
// cursos y la tabla de direcciones antiguas → nuevas.
const SITIO_PUBLICO = (process.env.SITE_URL || 'https://edvanta.co').replace(/\/+$/, '');
app.use('/api', crearRutasPublicas({
  db: pool,
  sitio: SITIO_PUBLICO,
  obtenerPlantilla: plantillaDelSitio({ url: process.env.SPA_SHELL_URL || `${SITIO_PUBLICO}/index.html` }),
}));

// Aula virtual empresarial (cuentas propias, sesiones por cookie)
const aulaDb = fromPgPool(pool);
const aulaStorage = createDiskStorage(process.env.AULA_STORAGE_DIR || './.data/aula');
const aulaAdminHashes = parseAdminHashes(process.env.AULA_ADMIN_EMAIL_HASHES);
const aulaMailer = {
  // Devuelve el id de Resend (o true) si salió y false si no: el embudo y
  // las campañas guardan el id para unir cada envío con sus eventos (CRM).
  send: async ({ to, subject, html, headers, tags }) => {
    const r = await enviarCorreo({ to, subject, html, headers, tags, from: fromWithName('Edvanta') || undefined });
    return r.ok ? (r.id || true) : false;
  },
};
app.use('/api/aula', createAulaRouter({
  db: aulaDb,
  storage: aulaStorage,
  siteUrl: process.env.SITE_URL || 'https://edvanta.co',
  secureCookies: IS_PROD,
  adminEmailHashes: aulaAdminHashes,
  // A dónde llega el aviso de cada solicitud de la web (opcional).
  notifyEmail: process.env.NOTIFY_EMAIL || null,
  mailer: aulaMailer,
}));

// Ventas de guías: Hotmart avisa compras, reembolsos y carritos
// abandonados (HOTMART_HOTTOK en Coolify; ver routes/hotmart-webhook.js).
app.use('/api/hotmart/webhook', crearWebhookHotmart({ db: aulaDb }));

// Eventos de cada correo que avisa Resend (entregado, abierto, clic, rebote,
// queja): alimentan el CRM y suprimen rebotes y quejas. Sin
// RESEND_WEBHOOK_SECRET responde 503 (routes/correo-eventos.js).
app.use('/api/correos/eventos', crearRutaDeEventos({ db: aulaDb, secreto: process.env.RESEND_WEBHOOK_SECRET || null }));

// Baja de los correos comerciales con un clic (Ley 1581): el enlace de
// cada correo de campaña y el List-Unsubscribe de Gmail y Apple Mail.
app.use('/api/correos', crearRutasDeBajas({ db: aulaDb, secreto: secretoDeBajas(), siteUrl: SITIO_PUBLICO }));

// «Quiero seguir recibiendo novedades»: el permiso que confirma quien vino
// de una lista importada, con su evidencia (lib/aula/permiso-novedades.js).
app.use('/api/correos', crearRutasDeNovedades({ db: aulaDb, secreto: secretoDeBajas(), siteUrl: SITIO_PUBLICO }));

// La portada de un curso publicado es pública. Va aquí abajo porque
// necesita el almacenamiento del aula, que se crea unas líneas antes.
app.get('/api/cursos-edvanta/:id/portada', ownCourseCoverRoute({ storage: aulaStorage }));

// ── 404 + manejo de errores (no expone stack traces) ─────────
app.use((_req, res) => res.status(404).json({ error: 'Not found' }));

app.use((err, _req, res, _next) => {
  console.error(JSON.stringify({
    level: 'error',
    msg: err.message,
    code: err.code,
    stack: IS_PROD ? undefined : err.stack,
  }));
  // Mensaje genérico al cliente. CORS bloqueado aquí cae como 500.
  if (/Origen no permitido/i.test(err.message)) {
    return res.status(403).json({ error: 'Origin not allowed' });
  }
  res.status(500).json({
    error: IS_PROD ? 'Error interno' : err.message,
  });
});

// ── Arranque ─────────────────────────────────────────────────
async function start() {
  console.log(JSON.stringify({
    level: 'info',
    msg: 'API arrancando',
    node: process.version,
    env: NODE_ENV,
    port: PORT,
    pid: process.pid,
    started_at: STARTED_AT,
  }));
  console.log(JSON.stringify({
    level: 'info',
    msg: 'Configuración',
    cors_origins: ALLOWED_ORIGINS,
    has_database_url: !!process.env.DATABASE_URL,
    has_mp_token: !!process.env.MP_ACCESS_TOKEN,
    has_resend_key: !!process.env.RESEND_API_KEY,
    site_url: process.env.SITE_URL || '(not set)',
    api_url: process.env.API_URL || '(not set)',
  }));

  if (process.env.DATABASE_URL) {
    try {
      console.log(JSON.stringify({ level: 'info', msg: 'Probando conexión a base de datos...' }));
      await pool.query('SELECT 1');
      console.log(JSON.stringify({ level: 'info', msg: 'Conexión a base de datos OK' }));
      // Un proceso a la vez: con varios procesos o réplicas, el primero hace
      // las migraciones y el arranque del aula; los demás esperan y, al
      // entrar, encuentran todo hecho (cada paso es idempotente).
      await conCandado(pool, CANDADOS.ARRANQUE, async (conexion) => {
        await runMigrations(conexion);
        // Cada curso público con su dirección descriptiva. Los que ya la tienen
        // no se tocan: una dirección publicada no cambia.
        try {
          const nuevos = await asegurarSlugsDeCursos(pool);
          // Y cada clase del aula con su nombre (/aula/curso-de-…/clase/<clase>).
          const clases = await asegurarSlugsDeClases(pool);
          console.log(JSON.stringify({ level: 'info', msg: 'Direcciones públicas de cursos', nuevas: nuevos.length, clases }));
        } catch (e) {
          console.error(JSON.stringify({ level: 'error', msg: 'No se pudieron asignar las direcciones de cursos', error: e.message }));
        }
        try {
          await startAula({
            db: aulaDb,
            storage: aulaStorage,
            adminEmails: parseAdminEmails(process.env.AULA_ADMIN_EMAILS),
            adminHashes: aulaAdminHashes,
            log: (entry) => console.log(JSON.stringify({ level: 'info', ns: 'aula', ...entry })),
            // La limpieza de subidas abandonadas, en un solo proceso por hora.
            envolverLimpieza: (limpiar) => conCandado(pool, CANDADOS.LIMPIEZA_SUBIDAS, limpiar).then((r) => (r.corrio ? r.resultado : 0)),
          });
        } catch (e) {
          console.error(JSON.stringify({
            level: 'error', ns: 'aula', msg: 'El aula no pudo arrancar', error: e.message, code: e.code,
            hint: 'Revisa que AULA_STORAGE_DIR exista y sea escribible, y que la migración 029 se haya aplicado.',
          }));
        }
        // Certificados pagados de cursos completos que nadie emitió: se emiten ya.
        try {
          const { emitirPagadosPendientes } = await import('./lib/aula/certificado-automatico.js');
          const r = await emitirPagadosPendientes(aulaDb, { log: (x) => console.error(JSON.stringify({ level: 'error', ns: 'aula', ...x })) });
          console.log(JSON.stringify({ level: 'info', ns: 'aula', msg: 'Certificados pagados pendientes', ...r }));
        } catch (e) {
          console.error(JSON.stringify({ level: 'error', ns: 'aula', msg: 'No se revisaron los certificados pagados pendientes', error: e.message }));
        }
      }, { esperar: true });
    } catch (e) {
      // NO matamos el proceso: el healthcheck reporta unhealthy pero
      // el contenedor sigue vivo y Coolify puede observar.
      console.error(JSON.stringify({
        level: 'error',
        msg: 'Base de datos no disponible al arrancar',
        error: e.message,
        code: e.code,
        hint: 'Verifica que DATABASE_URL sea correcto y la DB accesible.',
      }));
    }
  } else {
    console.warn(JSON.stringify({
      level: 'warn',
      msg: 'DATABASE_URL no configurada. Las rutas que consulten DB fallarán.',
    }));
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(JSON.stringify({
      level: 'info',
      msg: `API escuchando en 0.0.0.0:${PORT}`,
      routes: ['/health', '/api/health', '/api/health/db', '/api/create-preference', '/api/mp-webhook', '/api/lead-capture', '/api/list-orders'],
    }));
  });

  // Correos programados del embudo (bienvenida, recordatorio, novedades).
  // Se apagan con EMBUDO_PROGRAMADO=apagado sin tocar el código.
  if (process.env.DATABASE_URL && process.env.EMBUDO_PROGRAMADO !== 'apagado') {
    const vuelta = async () => {
      try {
        // Un solo proceso manda los correos de esta hora; si otro ya los está
        // mandando, este no hace nada (sin candado saldrían repetidos).
        const { corrio, resultado: r } = await conCandado(pool, CANDADOS.EMBUDO,
          () => correrEmbudoProgramado(aulaDb, aulaMailer, { siteUrl: process.env.SITE_URL || 'https://edvanta.co' }));
        if (corrio && Object.values(r).some(Boolean)) console.log(JSON.stringify({ level: 'info', msg: 'Embudo programado', ...r }));
      } catch (e) {
        console.error(JSON.stringify({ level: 'error', msg: 'Falló el embudo programado', error: e.message }));
      }
    };
    setTimeout(vuelta, 3 * 60 * 1000);
    setInterval(vuelta, 60 * 60 * 1000);
  }

  // Campaña del Curso de Gestión de Calidad (lib/aula/campana-gestion-calidad.js).
  // CAMPANA_GESTION_CALIDAD=simular solo cuenta; =enviar envía por tandas;
  // sin valor no hace nada. El log lleva solo números, nunca correos.
  const campana = configDeCampana();
  if (process.env.DATABASE_URL && campana.modo) {
    const vueltaCampana = async () => {
      try {
        const { corrio, resultado } = await conCandado(pool, CANDADOS.CAMPANA, () => correrCampana(aulaDb, aulaMailer, {
          ...campana,
          siteUrl: SITIO_PUBLICO,
          secreto: secretoDeBajas(),
        }));
        if (corrio) console.log(JSON.stringify({ level: 'info', msg: 'Campaña Gestión de Calidad', ...resultado }));
      } catch (e) {
        console.error(JSON.stringify({ level: 'error', msg: 'Falló la campaña Gestión de Calidad', error: e.message }));
      }
    };
    setTimeout(vueltaCampana, 5 * 60 * 1000);
    setInterval(vueltaCampana, 60 * 60 * 1000);
  }

  // Ruta gratuita a las listas importadas (lib/aula/campana-ruta-gratuita.js):
  // un solo correo por persona, con la pregunta de si quiere seguir.
  // CAMPANA_RUTA_GRATUITA=simular solo cuenta; =enviar envía por tandas;
  // sin valor no hace nada. El log lleva solo números, nunca correos.
  const ruta = configDeRuta();
  if (process.env.DATABASE_URL && ruta.modo) {
    const vueltaRuta = async () => {
      try {
        const { corrio, resultado } = await conCandado(pool, CANDADOS.CAMPANA_RUTA, () => correrRuta(aulaDb, aulaMailer, {
          ...ruta,
          siteUrl: SITIO_PUBLICO,
          secreto: secretoDeBajas(),
        }));
        if (corrio) console.log(JSON.stringify({ level: 'info', msg: 'Campaña ruta gratuita', ...resultado }));
      } catch (e) {
        console.error(JSON.stringify({ level: 'error', msg: 'Falló la campaña ruta gratuita', error: e.message }));
      }
    };
    setTimeout(vueltaRuta, 7 * 60 * 1000);
    setInterval(vueltaRuta, 60 * 60 * 1000);
  }

  // CRM de contactos (lib/aula/crm-contactos.js): cada hora consolida las
  // fichas, los permisos y las bajas de todas las fuentes. Un proceso a la
  // vez (candado dentro de la transacción). Se apaga con
  // CRM_SINCRONIZACION=apagado. El log lleva solo números.
  if (process.env.DATABASE_URL && process.env.CRM_SINCRONIZACION !== 'apagado') {
    const vueltaCrm = async () => {
      try {
        const r = await sincronizarContactos(aulaDb, { origen: 'programada' });
        if (!r.ocupado && !r.reciente) console.log(JSON.stringify({ level: 'info', msg: 'CRM sincronizado', ...r }));
      } catch (e) {
        console.error(JSON.stringify({ level: 'error', msg: 'Falló la sincronización del CRM', error: e.message }));
      }
    };
    setTimeout(vueltaCrm, 2 * 60 * 1000);
    setInterval(vueltaCrm, 60 * 60 * 1000);
  }
}

// Capturar errores no manejados a nivel proceso (no matar la API).
process.on('unhandledRejection', (reason) => {
  console.error(JSON.stringify({ level: 'error', msg: 'Unhandled rejection', reason: String(reason) }));
});
process.on('uncaughtException', (err) => {
  console.error(JSON.stringify({ level: 'error', msg: 'Uncaught exception', error: err.message, stack: err.stack }));
});

if (PROCESOS > 1 && cluster.isPrimary) {
  // Proceso principal: no atiende peticiones, solo mantiene vivas N copias.
  // Todas escuchan el mismo puerto y Node reparte las conexiones.
  console.log(JSON.stringify({ level: 'info', msg: 'API en varios procesos', procesos: PROCESOS, conexiones_por_proceso: POOL_MAX }));
  const numeroDe = new Map();
  const lanzar = (numero) => {
    const w = cluster.fork({ API_PROCESO: String(numero) });
    numeroDe.set(w.id, numero);
  };
  for (let i = 1; i <= PROCESOS; i += 1) lanzar(i);
  cluster.on('exit', (worker, code, signal) => {
    const numero = numeroDe.get(worker.id);
    numeroDe.delete(worker.id);
    console.error(JSON.stringify({ level: 'error', msg: 'Un proceso de la API terminó; se relanza', proceso: numero, code, signal }));
    setTimeout(() => lanzar(numero), 1000);
  });
} else {
  start();
}
