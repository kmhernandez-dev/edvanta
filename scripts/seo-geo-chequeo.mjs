#!/usr/bin/env node
/**
 * ============================================================
 *  seo-geo-chequeo.mjs — Línea base técnica de SEO y GEO de edvanta.co
 *
 *  Primer paso del workflow /edvanta-geo-seo (.claude/skills/edvanta-geo-seo).
 *  Solo usa Node: se puede correr siempre, con o sin claude-seo instalado.
 *
 *  1. Rastreadores: lee robots.txt (Content-Signal y Disallow por bot) y pide
 *     un artículo con el User-Agent de cada buscador y bot de IA. Los de
 *     BÚSQUEDA (Googlebot, Bingbot, OAI-SearchBot, Claude-SearchBot,
 *     PerplexityBot…) deben entrar: si no, la IA no puede citar a Edvanta.
 *     Los de ENTRENAMIENTO (GPTBot, ClaudeBot, CCBot…) son decisión de Karla.
 *  2. Archivos: llms.txt y cada sitemap (direcciones y fechas lastmod).
 *  3. Una página por plantilla: estado, canonical, robots, título,
 *     descripción, H1, palabras sin JavaScript, enlaces, JSON-LD (@type,
 *     @context, autor, fechas), hreflang, og:image, respuesta directa,
 *     preguntas frecuentes, tablas, fecha visible y fuentes oficiales.
 *
 *  Escribe seo/geo-seo/chequeo-AAAA-MM-DD.md y .json.
 *
 *  Uso:
 *    node scripts/seo-geo-chequeo.mjs
 *    node scripts/seo-geo-chequeo.mjs --urls=/articulos/x,/curso-de-y   (solo esas páginas)
 *    node scripts/seo-geo-chequeo.mjs --base=http://localhost:4173       (otro servidor)
 * ============================================================
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { JSDOM, VirtualConsole } from 'jsdom';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ARGS = Object.fromEntries(process.argv.slice(2).map((a) => {
  const m = a.match(/^--([^=]+)(?:=(.*))?$/);
  return m ? [m[1], m[2] ?? true] : [a, true];
}));
const BASE = String(typeof ARGS.base === 'string' ? ARGS.base : 'https://edvanta.co').replace(/\/$/, '');
const HOY = new Date().toISOString().slice(0, 10);
const SALIDA = path.join(RAIZ, 'seo', 'geo-seo');
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36 edvanta-geo-chequeo/1.0';
const URL_BOTS = `${BASE}/articulos/como-consultar-registro-sanitario-invima`;
const AUTORIDAD = /(^|\.)(gov\.co|gov|edu\.co|int|europa\.eu|paho\.org|aemps\.es|aemps\.gob\.es|cochranelibrary\.com|nice\.org\.uk|scielo\.org|scielo\.org\.co)$/;
const espera = (ms) => new Promise((r) => setTimeout(r, ms));
const miles = (n) => Math.round(n).toLocaleString('es-CO');

const BOTS = [
  // nombre (token de robots.txt), User-Agent, para qué, tipo
  ['Googlebot', 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)', 'Google y AI Overviews', 'busqueda'],
  ['Bingbot', 'Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)', 'Bing, Copilot y la búsqueda de ChatGPT', 'busqueda'],
  ['OAI-SearchBot', 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; OAI-SearchBot/1.0; +https://openai.com/searchbot', 'búsqueda de ChatGPT', 'busqueda'],
  ['ChatGPT-User', 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; ChatGPT-User/1.0; +https://openai.com/bot', 'ChatGPT abre una página que pidió alguien', 'busqueda'],
  ['Claude-SearchBot', 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; Claude-SearchBot/1.0; +https://www.anthropic.com', 'búsqueda de Claude', 'busqueda'],
  ['Claude-User', 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; Claude-User/1.0; +https://www.anthropic.com', 'Claude abre una página que pidió alguien', 'busqueda'],
  ['PerplexityBot', 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; PerplexityBot/1.0; +https://perplexity.ai/perplexitybot)', 'índice de búsqueda de Perplexity', 'busqueda'],
  ['Perplexity-User', 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; Perplexity-User/1.0; +https://perplexity.ai/perplexity-user)', 'Perplexity abre una página que pidió alguien', 'busqueda'],
  ['Applebot', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15 (Applebot/0.1; +http://www.apple.com/go/applebot)', 'Siri, Spotlight y Apple Intelligence', 'busqueda'],
  ['DuckAssistBot', 'DuckAssistBot/1.2; (+http://duckduckgo.com/duckassistbot.html)', 'respuestas de DuckDuckGo', 'busqueda'],
  ['GPTBot', 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; GPTBot/1.2; +https://openai.com/gptbot', 'entrenamiento de OpenAI', 'entrenamiento'],
  ['ClaudeBot', 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; ClaudeBot/1.0; +claudebot@anthropic.com', 'entrenamiento de Anthropic', 'entrenamiento'],
  ['CCBot', 'CCBot/2.0 (https://commoncrawl.org/faq/)', 'Common Crawl (entrenamiento)', 'entrenamiento'],
  ['Bytespider', 'Mozilla/5.0 (Linux; Android 5.0) AppleWebKit/537.36 (KHTML, like Gecko) Mobile Safari/537.36 (compatible; Bytespider; spider-feedback@bytedance.com)', 'entrenamiento de ByteDance', 'entrenamiento'],
  ['meta-externalagent', 'meta-externalagent/1.1 (+https://developers.facebook.com/docs/sharing/webmasters/crawler)', 'entrenamiento de Meta', 'entrenamiento'],
  ['Google-Extended', null, 'Gemini y Vertex (solo token de robots.txt)', 'entrenamiento'],
  ['Applebot-Extended', null, 'entrenamiento de Apple (solo token de robots.txt)', 'entrenamiento'],
];

const MUESTRA = [
  ['Inicio', '/'],
  ['Artículo de salud', '/articulos/cefalexina-para-que-sirve'],
  ['Artículo regulatorio', '/articulos/como-consultar-registro-sanitario-invima'],
  // Desde el 11-dic-2026 las tandas generadas no tienen sitemap (están en
  // noindex por el plan de recuperación): se vigila una URL fija del lote.
  ['Artículo de lote masivo (noindex)', '/articulos/aplicar-aseguramiento-de-la-calidad-farmaceutica-en-el-trabajo'],
  ['Monografía del vademécum', '/vademecum/orlistat'],
  ['Ficha de curso propio', '/curso-de-registro-sanitario-de-medicamentos-ante-el-invima'],
  ['Clase abierta', 'sitemap:sitemap-cursos.xml:/clase/'],
  ['Catálogo de cursos', '/cursos'],
  ['Hub de carreras', '/carreras'],
  ['Contigo (pacientes)', '/contigo'],
  ['Edvanta Brasil', '/br'],
];

async function pedir(url, ua = UA) {
  const t0 = Date.now();
  try {
    const r = await fetch(url, {
      redirect: 'follow',
      headers: { 'user-agent': ua, accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8' },
      signal: AbortSignal.timeout(30000),
    });
    return { estado: r.status, url: r.url, headers: Object.fromEntries(r.headers), cuerpo: await r.text(), ms: Date.now() - t0 };
  } catch (e) {
    return { estado: 0, url, error: e.cause?.code || e.message, headers: {}, cuerpo: '', ms: Date.now() - t0 };
  }
}

function gruposRobots(txt) {
  const grupos = [];
  let actual = null;
  let ultimaFueAgente = false;
  for (const linea of txt.split(/\r?\n/)) {
    const l = linea.replace(/#.*/, '').trim();
    if (!l || !l.includes(':')) continue;
    const i = l.indexOf(':');
    const clave = l.slice(0, i).trim().toLowerCase();
    const valor = l.slice(i + 1).trim();
    if (clave === 'user-agent') {
      if (!actual || !ultimaFueAgente) { actual = { agentes: [], reglas: [] }; grupos.push(actual); }
      actual.agentes.push(valor.toLowerCase());
      ultimaFueAgente = true;
    } else {
      if (actual) actual.reglas.push([clave, valor]);
      ultimaFueAgente = false;
    }
  }
  return grupos;
}
function reglaPara(grupos, bot) {
  const b = bot.toLowerCase();
  const g = grupos.find((x) => x.agentes.includes(b)) || grupos.find((x) => x.agentes.includes('*'));
  if (!g) return 'sin regla';
  return g.reglas.some(([k, v]) => k === 'disallow' && v === '/') ? 'Disallow: /' : 'permitido';
}

function analizarPagina(html, urlFinal) {
  const dom = new JSDOM(html, { url: urlFinal, virtualConsole: new VirtualConsole() });
  const d = dom.window.document;
  const meta = (sel) => d.querySelector(sel)?.getAttribute('content')?.trim() || '';
  const tipos = new Set();
  let sinContexto = 0;
  let invalidos = 0;
  let autor = false;
  let fechaMod = false;
  let revisor = false;
  const recorrer = (n) => {
    if (Array.isArray(n)) { n.forEach(recorrer); return; }
    if (!n || typeof n !== 'object') return;
    if (n['@type']) [].concat(n['@type']).forEach((t) => tipos.add(t));
    if (n.author) autor = true;
    if (n.dateModified) fechaMod = true;
    if (n.reviewedBy) revisor = true;
    for (const v of Object.values(n)) if (v && typeof v === 'object') recorrer(v);
  };
  const bloques = [...d.querySelectorAll('script[type="application/ld+json"]')];
  for (const s of bloques) {
    try {
      const j = JSON.parse(s.textContent);
      for (const r of Array.isArray(j) ? j : [j]) if (r && typeof r === 'object' && !r['@context']) sinContexto++;
      recorrer(j);
    } catch {
      invalidos++;
    }
  }
  const titulo = d.querySelector('title')?.textContent?.trim() || '';
  const res = {
    titulo,
    descripcion: meta('meta[name="description"]'),
    robots: meta('meta[name="robots"]'),
    canonical: d.querySelector('link[rel="canonical"]')?.href || '',
    hreflang: [...d.querySelectorAll('link[rel="alternate"][hreflang]')].map((l) => l.getAttribute('hreflang')),
    ogImage: meta('meta[property="og:image"]'),
    lang: d.documentElement.getAttribute('lang') || '',
    h1: [...d.querySelectorAll('h1')].map((h) => h.textContent.replace(/\s+/g, ' ').trim()),
    jsonLd: bloques.length,
    tipos: [...tipos],
    sinContexto,
    invalidos,
    autor,
    fechaMod,
    revisor,
  };
  d.querySelectorAll('script,style,noscript,template,svg').forEach((n) => n.remove());
  const texto = (d.body?.textContent || '').replace(/\s+/g, ' ').trim();
  res.palabras = texto ? texto.split(' ').filter((x) => /[\p{L}\p{N}]/u.test(x)).length : 0;
  const host = new URL(urlFinal).host;
  res.internos = 0;
  res.externos = 0;
  res.autoridad = 0;
  for (const a of d.querySelectorAll('a[href]')) {
    let u;
    try { u = new URL(a.getAttribute('href'), urlFinal); } catch { continue; }
    if (!/^https?:$/.test(u.protocol)) continue;
    if (u.host === host) res.internos++;
    else { res.externos++; if (AUTORIDAD.test(u.hostname)) res.autoridad++; }
  }
  const zona = d.querySelector('article') || d.querySelector('main') || d.body;
  const primerP = [...(zona?.querySelectorAll('p') || [])].map((p) => p.textContent.replace(/\s+/g, ' ').trim())
    .find((t) => t.split(' ').length >= 15) || '';
  res.primerParrafo = primerP ? primerP.split(' ').length : 0;
  const encabezados = [...d.querySelectorAll('h2,h3')].map((h) => h.textContent.trim());
  res.faq = encabezados.some((h) => /preguntas frecuentes/i.test(h)) || tipos.has('FAQPage');
  res.preguntas = encabezados.filter((h) => h.endsWith('?')).length;
  res.tablas = d.querySelectorAll('table').length;
  res.fechaVisible = /(actualizad[oa]|revisad[oa]|publicad[oa]|última actualización)[^.]{0,60}\b20\d{2}\b/i.test(texto);
  return res;
}

const sinBarra = (s) => String(s).replace(/[?#].*$/, '').replace(/\/$/, '');
function hallazgosDePagina(plantilla, r, p) {
  const h = [];
  const add = (nivel, texto) => h.push({ nivel, donde: `${plantilla} (${r.url.replace(BASE, '') || '/'})`, texto });
  if (r.estado !== 200) { add('mal', `responde ${r.estado || r.error}`); return h; }
  if (!p.titulo) add('mal', 'sin <title>');
  else if (p.titulo.length > 65) add('ojo', `título de ${p.titulo.length} caracteres (máx. 60)`);
  if (!p.descripcion) add('mal', 'sin meta description');
  else if (p.descripcion.length > 160) add('ojo', `descripción de ${p.descripcion.length} caracteres (máx. 155)`);
  const xRobots = r.headers['x-robots-tag'] || '';
  if (/noindex/i.test(`${p.robots} ${xRobots}`)) add('ojo', `robots «${p.robots || xRobots}» (¿es intencional?)`);
  if (!p.canonical) add('ojo', 'sin canonical');
  else if (sinBarra(p.canonical) !== sinBarra(r.url)) add('ojo', `canonical apunta a ${p.canonical}`);
  if (p.h1.length !== 1) add('ojo', `${p.h1.length} etiquetas H1`);
  if (p.palabras < 300) add('ojo', `solo ${p.palabras} palabras sin JavaScript`);
  if (!p.jsonLd) add('ojo', 'sin JSON-LD');
  if (p.sinContexto) add('mal', `${p.sinContexto} bloque(s) JSON-LD sin @context: Google los ignora`);
  if (p.invalidos) add('mal', `${p.invalidos} bloque(s) JSON-LD con JSON inválido`);
  if (/art[ií]culo|monograf|clase/i.test(plantilla)) {
    if (!p.autor) add('ojo', 'JSON-LD sin author (E-E-A-T)');
    if (!p.fechaMod) add('ojo', 'JSON-LD sin dateModified');
    if (!p.fechaVisible) add('ojo', 'sin fecha visible de actualización o revisión');
    if (p.primerParrafo && (p.primerParrafo < 20 || p.primerParrafo > 90)) add('ojo', `primer párrafo de ${p.primerParrafo} palabras (la respuesta citable va en 25-80)`);
    if (!p.autoridad) add('ojo', 'sin enlaces a fuentes oficiales o académicas');
  }
  if (!p.ogImage) add('ojo', 'sin og:image');
  if (!p.lang) add('ojo', 'sin atributo lang');
  return h;
}

function tabla(cabeceras, filas) {
  const esc = (v) => String(v ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
  return [`| ${cabeceras.join(' | ')} |`, `|${cabeceras.map(() => '---').join('|')}|`, ...filas.map((f) => `| ${f.map(esc).join(' | ')} |`)].join('\n');
}

// ── 1. robots.txt y bots ──────────────────────────────────────
console.log(`Chequeo GEO/SEO de ${BASE} (${HOY})`);
const robots = await pedir(`${BASE}/robots.txt`);
const grupos = gruposRobots(robots.cuerpo);
const senales = [...robots.cuerpo.matchAll(/^Content-Signal:\s*(.+)$/gim)].map((m) => m[1].trim());
const sitemapsRobots = [...robots.cuerpo.matchAll(/^Sitemap:\s*(\S+)/gim)].map((m) => m[1].trim());
const bots = [];
for (const [nombre, ua, uso, tipo] of BOTS) {
  const regla = reglaPara(grupos, nombre);
  let estado = '—';
  if (ua) { estado = (await pedir(URL_BOTS, ua)).estado || 'error'; await espera(150); }
  const bloqueado = regla === 'Disallow: /' || [401, 403, 429].includes(estado);
  bots.push({ nombre, uso, tipo, regla, estado, bloqueado });
}
console.log(`  bots: ${bots.filter((b) => b.tipo === 'busqueda' && b.bloqueado).length} de búsqueda bloqueados`);

// ── 2. llms.txt y sitemaps ────────────────────────────────────
const llms = await pedir(`${BASE}/llms.txt`);
const llmsInfo = { estado: llms.estado, kb: Math.round(llms.cuerpo.length / 1024), enlaces: (llms.cuerpo.match(/\]\(https?:\/\//g) || []).length, titulo: (llms.cuerpo.match(/^#\s+(.+)$/m) || [])[1] || '' };
const indice = await pedir(sitemapsRobots[0] || `${BASE}/sitemap.xml`);
const hijos = [...indice.cuerpo.matchAll(/<sitemap>[\s\S]*?<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
const sitemaps = [];
const urlsDe = {};
for (const url of (hijos.length ? hijos : [indice.url])) {
  const r = await pedir(url);
  const locs = [...r.cuerpo.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
  const fechas = [...r.cuerpo.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map((m) => m[1].slice(0, 10));
  const conteo = {};
  for (const f of fechas) conteo[f] = (conteo[f] || 0) + 1;
  const [fechaComun, nComun] = Object.entries(conteo).sort((x, y) => y[1] - x[1])[0] || ['—', 0];
  urlsDe[url.replace(BASE, '').replace(/^\//, '')] = locs;
  sitemaps.push({ url: url.replace(BASE, ''), estado: r.estado, urls: locs.length, fechaComun, pctFechaComun: fechas.length ? Math.round((nComun / fechas.length) * 100) : 0 });
  await espera(100);
}
const totalUrls = sitemaps.reduce((s, x) => s + x.urls, 0);
console.log(`  sitemaps: ${sitemaps.length} con ${miles(totalUrls)} direcciones · llms.txt ${llmsInfo.estado} (${llmsInfo.kb} KB)`);

// ── 3. Una página por plantilla ───────────────────────────────
let muestra = MUESTRA;
if (typeof ARGS.urls === 'string') muestra = ARGS.urls.split(',').map((u) => ['Página pedida', u.trim()]);
const paginas = [];
const hallazgos = [];
for (const [plantilla, ruta] of muestra) {
  let url = ruta;
  if (ruta.startsWith('sitemap:')) {
    const [, archivo, filtro] = ruta.split(':');
    url = (urlsDe[archivo] || []).find((u) => !filtro || u.includes(filtro));
    if (!url) { hallazgos.push({ nivel: 'ojo', donde: plantilla, texto: `no encontré una URL en ${archivo}` }); continue; }
  }
  if (url.startsWith('/')) url = `${BASE}${url}`;
  const r = await pedir(url);
  const p = r.estado === 200 ? analizarPagina(r.cuerpo, r.url) : null;
  paginas.push({ plantilla, url: r.url || url, estado: r.estado, ms: r.ms, cache: r.headers['cf-cache-status'] || '', ...(p || {}) });
  hallazgos.push(...hallazgosDePagina(plantilla, { ...r, url: r.url || url }, p || {}));
  await espera(150);
}

// Hallazgos globales
for (const b of bots) {
  if (b.tipo === 'busqueda' && b.bloqueado) hallazgos.unshift({ nivel: 'mal', donde: 'Rastreadores', texto: `${b.nombre} (${b.uso}) recibe ${b.regla === 'Disallow: /' ? 'Disallow: / en robots.txt' : `HTTP ${b.estado}`}: no puede leer ni citar a Edvanta` });
}
if (llmsInfo.estado !== 200) hallazgos.push({ nivel: 'ojo', donde: 'llms.txt', texto: `responde ${llmsInfo.estado}` });
else if (llmsInfo.kb > 50) hallazgos.push({ nivel: 'ojo', donde: 'llms.txt', texto: `pesa ${llmsInfo.kb} KB: la guía de llms.txt pide un índice breve; lo largo va en llms-full.txt` });
for (const s of sitemaps) {
  if (s.estado !== 200) hallazgos.push({ nivel: 'mal', donde: s.url, texto: `sitemap responde ${s.estado}` });
  else if (s.urls > 20 && s.pctFechaComun >= 90) hallazgos.push({ nivel: 'ojo', donde: s.url, texto: `${s.pctFechaComun} % de lastmod con la misma fecha (${s.fechaComun}): Google deja de confiar en lastmod si no refleja cambios reales` });
}

// ── 4. Informe ────────────────────────────────────────────────
mkdirSync(SALIDA, { recursive: true });
const malos = hallazgos.filter((h) => h.nivel === 'mal');
const ojos = hallazgos.filter((h) => h.nivel === 'ojo');
const md = [];
md.push(`# Chequeo GEO/SEO de ${BASE.replace(/^https?:\/\//, '')} — ${HOY}`, '');
md.push(`Generado con \`node scripts/seo-geo-chequeo.mjs\` (workflow \`/edvanta-geo-seo\`). ${malos.length} ✗ (bloquean) · ${ojos.length} ⚠ (revisar).`, '');
md.push('## Hallazgos', '');
for (const h of [...malos, ...ojos]) md.push(`- ${h.nivel === 'mal' ? '✗' : '⚠'} **${h.donde}:** ${h.texto}`);
if (!hallazgos.length) md.push('- Sin hallazgos.');
md.push('', '## Rastreadores', '');
md.push(`robots.txt: HTTP ${robots.estado}. Content-Signal: ${senales.length ? senales.map((s) => `\`${s}\``).join(', ') : 'ninguno'}. Sitemaps declarados: ${sitemapsRobots.length}.`, '');
md.push(tabla(['Bot', 'Para qué', 'Tipo', 'robots.txt', 'HTTP con su User-Agent', 'Resultado'],
  bots.map((b) => [b.nombre, b.uso, b.tipo === 'busqueda' ? 'búsqueda / citas' : 'entrenamiento', b.regla, b.estado,
    b.tipo === 'busqueda' ? (b.bloqueado ? '✗ bloqueado' : '✓ entra') : (b.bloqueado ? '· bloqueado (decisión de Karla)' : '· entra (decisión de Karla)')])));
md.push('', `La prueba HTTP pide \`${URL_BOTS.replace(BASE, '')}\` con el User-Agent de cada bot. Un 403 con su User-Agent suele venir de Cloudflare (AI Crawl Control o reglas de bots).`, '');
md.push('## Archivos', '');
md.push(`- **llms.txt:** HTTP ${llmsInfo.estado}, ${llmsInfo.kb} KB, ${llmsInfo.enlaces} enlaces. Título: ${llmsInfo.titulo || '—'}. No influye en Google; orienta a los asistentes que lo leen.`);
md.push(`- **Sitemaps:** ${sitemaps.length} con ${miles(totalUrls)} direcciones.`, '');
md.push(tabla(['Sitemap', 'HTTP', 'Direcciones', 'lastmod más repetido', '% con esa fecha'], sitemaps.map((s) => [s.url, s.estado, miles(s.urls), s.fechaComun, `${s.pctFechaComun} %`])));
md.push('', '## Una página por plantilla', '');
md.push(tabla(['Plantilla', 'URL', 'HTTP', 'Palabras sin JS', 'H1', 'Título', 'Desc.', 'Canonical', 'robots', 'JSON-LD', 'Autor', 'dateModified', 'FAQ', 'Preguntas H2/H3', 'Tablas', 'Fuentes oficiales'],
  paginas.map((p) => [p.plantilla, p.url.replace(BASE, '') || '/', p.estado, miles(p.palabras || 0), p.h1?.length ?? '—', p.titulo?.length ?? '—', p.descripcion?.length ?? '—',
    p.canonical ? (sinBarra(p.canonical) === sinBarra(p.url) ? 'propio' : 'otro') : 'falta', p.robots || '—', (p.tipos || []).join(', ') || '—',
    p.autor ? 'sí' : 'no', p.fechaMod ? 'sí' : 'no', p.faq ? 'sí' : 'no', p.preguntas ?? '—', p.tablas ?? '—', p.autoridad ?? '—'])));
md.push('', '## Siguiente paso con claude-seo', '');
md.push('Para cada URL de la tabla: `/seo geo <url>` (citabilidad y preparación para IA) y `/seo schema <url>` (validación del JSON-LD). Para el sitio: `/seo technical https://edvanta.co` y `/seo agentic audit https://edvanta.co`. Los informes van a `seo/geo-seo/<fecha>/`.');
const base = path.join(SALIDA, `chequeo-${HOY}`);
writeFileSync(`${base}.md`, `${md.join('\n')}\n`);
writeFileSync(`${base}.json`, `${JSON.stringify({ fecha: HOY, base: BASE, robots: { estado: robots.estado, senales, sitemaps: sitemapsRobots }, bots, llms: llmsInfo, sitemaps, paginas, hallazgos }, null, 1)}\n`);
console.log(`  páginas revisadas: ${paginas.length}`);
console.log(`  ${malos.length} ✗ · ${ojos.length} ⚠ → ${path.relative(RAIZ, `${base}.md`).split(path.sep).join('/')}`);
for (const h of malos) console.log(`  ✗ ${h.donde}: ${h.texto}`);
