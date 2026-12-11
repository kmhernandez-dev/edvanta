/**
 * inventario-indexacion.mjs — Inventario reconciliado por URL (11-dic-2026).
 *
 *   node scripts/inventario-indexacion.mjs --csv=<Inventario_Sitemaps.csv> [--pausa=300] [--limite=N]
 *
 * Une tres fuentes:
 *   1. el CSV de las URL de los sitemaps (url, sitemap, lastmod_declarado…);
 *   2. las muestras de Search Console del informe del 6-dic (MUESTRAS_GSC);
 *   3. lo que responde hoy https://edvanta.co, URL por URL: estado, cadena de
 *      redirecciones, robots.txt aplicable, meta robots, X-Robots-Tag,
 *      canonical y H1 del HTML inicial (sin ejecutar JavaScript).
 *
 * Una petición a la vez, con pausa, y caché en seo/geo-seo/inventario-cache.json:
 * si se corta, al repetir sigue donde iba. Lo que no se mide aquí (canonical
 * elegida por Google, contenido renderizado, enlaces entrantes) queda como
 * «no verificado». La decisión es una propuesta por regla, no un hecho.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITIO = 'https://edvanta.co';
const UA = 'Mozilla/5.0 (compatible; edvanta-inventario-seo/1.0; +https://edvanta.co)';
const NV = 'no verificado';

const args = Object.fromEntries(process.argv.slice(2).map((a) => {
  const [k, ...v] = a.replace(/^--/, '').split('=');
  return [k, v.length ? v.join('=') : true];
}));
const pausa = Number(args.pausa ?? 300);
const limite = args.limite ? Number(args.limite) : Infinity;
const hoy = new Date().toISOString().slice(0, 10);
const salidaDir = path.join(raiz, 'seo', 'geo-seo');
const rutaCache = path.join(salidaDir, 'inventario-cache.json');

// Muestras del informe de indexación de Search Console (datos al 6-dic-2026,
// revisados el 11-dic). La lista de ejemplos de Google no es exhaustiva.
const MUESTRAS_GSC = [
  ['/articulos/acetaminofen-para-que-sirve', 'Descubierta: actualmente sin indexar'],
  ['/articulos/abemaciclib-para-que-sirve', 'Descubierta: actualmente sin indexar'],
  ['/articulos/aplicar-aseguramiento-de-la-calidad-farmaceutica-en-el-trabajo', 'Descubierta: actualmente sin indexar'],
  ['/articulos/cursos-gratis-desarrollo-de-medicamentos', 'Rastreada: actualmente sin indexar'],
  ['/salud/cabergolina', 'Rastreada: actualmente sin indexar'],
  ['/articulos/categoria/auditoria', 'Excluida por noindex'],
  ['/nutrifst', 'Excluida por noindex (informe antiguo)'],
  ['/curso-de-terapias-dirigidas-en-oncologia/clase/imatinib-y-los-itk-de-bcr-abl-en-la-leucemia-mieloide', 'Excluida por noindex'],
  ['/curso-de-regulacion-de-medicamentos-biosimilares/clase/pk-pd-comparativos-y-ensayo-comparativo-de-eficacia', 'Excluida por noindex'],
  ['/curso-de-manipulacion-de-alimentos-en-edutin', 'Duplicada: Google eligió otra canonical (/curso-de-manipulacion-de-alimentos)'],
  ['/recursos?tipo=research', 'Alternativa con canonical adecuada'],
  ['/cursos?career=medical-affairs', 'Alternativa con canonical adecuada'],
  ['/cursos/power-bi', 'Con redirección'],
  ['/fst-app', 'Bloqueada por robots.txt'],
  ['/vida-360', 'Bloqueada por robots.txt'],
  ['/cuenta?next=%2Faula', 'Bloqueada por robots.txt'],
  ['/api/cursos-edvanta/7/portada', 'Bloqueada por robots.txt'],
  ['/guias/dieta-antiinflamatoria', 'Error 5xx (último rastreo 10-nov)'],
  ['/enfermedades/hipertiroidismo', 'No encontrada 404 (último rastreo 11-nov)'],
  ['/articulos/trimetoprim-sulfametoxazol-para-que-sirve', 'Indexada; aviso de caída de impresiones del 74 % (2–8 dic)'],
  ['/articulos/como-consultar-registro-sanitario-invima', 'Core Web Vitals: LCP móvil del grupo 2,9 s'],
];
const FECHA_GSC = '2026-12-06';

const MOTIVOS_DE_LISTA = {
  'descubierta.txt': 'Descubierta: actualmente sin indexar',
  'rastreada.txt': 'Rastreada: actualmente sin indexar',
  'noindex-urls.txt': 'Excluida por noindex',
  'alternativa.txt': 'Alternativa con canonical adecuada',
  'redireccion.txt': 'Página con redirección',
  'duplicada.txt': 'Duplicada: Google eligió otra canonical',
  'robots.txt': 'Bloqueada por robots.txt',
  '5xx.txt': 'Error 5xx',
  '404.txt': 'No encontrada 404',
};

// ── CSV ──────────────────────────────────────────────────────
function leerCsv(texto) {
  const filas = [];
  let fila = [];
  let campo = '';
  let comillas = false;
  const t = texto.replace(/^﻿/, '');
  for (let i = 0; i < t.length; i += 1) {
    const c = t[i];
    if (comillas) {
      if (c === '"' && t[i + 1] === '"') { campo += '"'; i += 1; } else if (c === '"') comillas = false; else campo += c;
    } else if (c === '"') comillas = true;
    else if (c === ',') { fila.push(campo); campo = ''; } else if (c === '\n' || c === '\r') {
      if (c === '\r' && t[i + 1] === '\n') i += 1;
      fila.push(campo); filas.push(fila); fila = []; campo = '';
    } else campo += c;
  }
  if (campo || fila.length) { fila.push(campo); filas.push(fila); }
  const [cab, ...resto] = filas.filter((f) => f.some(Boolean));
  return resto.map((f) => Object.fromEntries(cab.map((k, i) => [k.trim(), f[i] ?? ''])));
}
const celda = (v) => {
  const s = String(v ?? '');
  return /[",\n;]/.test(s) ? `"${s.replaceAll('"', '""')}"` : s;
};

// ── robots.txt (grupo User-agent: *; la regla más larga gana) ─
function reglasDeRobots(texto) {
  const reglas = [];
  let enGrupo = false;
  let leyendoAgentes = false;
  for (const linea of texto.split(/\r?\n/)) {
    const l = linea.replace(/#.*/, '').trim();
    const m = /^([A-Za-z-]+)\s*:\s*(.*)$/.exec(l);
    if (!m) continue;
    const [, k, v] = m;
    if (/^user-agent$/i.test(k)) {
      if (!leyendoAgentes) enGrupo = false;
      leyendoAgentes = true;
      if (v.trim() === '*') enGrupo = true;
      continue;
    }
    leyendoAgentes = false;
    if (enGrupo && /^(allow|disallow)$/i.test(k) && v.trim()) reglas.push({ tipo: k.toLowerCase(), patron: v.trim() });
  }
  return reglas;
}
function robotsAplicable(reglas, rutaConConsulta) {
  let mejor = null;
  for (const r of reglas) {
    const ancla = r.patron.endsWith('$');
    const cuerpo = ancla ? r.patron.slice(0, -1) : r.patron;
    const re = new RegExp(`^${cuerpo.split('*').map((s) => s.replace(/[.+?^${}()|[\]\\]/g, '\\$&')).join('.*')}${ancla ? '$' : ''}`);
    if (!re.test(rutaConConsulta)) continue;
    if (!mejor || r.patron.length > mejor.patron.length || (r.patron.length === mejor.patron.length && r.tipo === 'allow')) mejor = r;
  }
  return mejor ? `${mejor.tipo === 'allow' ? 'Allow' : 'Disallow'}: ${mejor.patron}` : 'sin regla (permitido)';
}

// ── Plantilla por ruta ───────────────────────────────────────
function plantillaDe(ruta) {
  if (/^\/curso-[^/]+\/clase\//.test(ruta)) return 'clase abierta';
  if (/^\/curso-[^/]+-en-[a-z0-9-]+$/.test(ruta)) return 'ficha de curso curado (afiliado)';
  if (/^\/curso-/.test(ruta)) return 'ficha de curso';
  if (/^\/articulos\/categoria\//.test(ruta)) return 'categoría de artículos';
  if (/^\/articulos\//.test(ruta)) return 'artículo';
  const base = ruta.split(/[/?]/)[1] || '';
  const mapa = {
    salud: 'ficha de salud', medicamentos: 'ficha de medicamento', vademecum: 'monografía vademécum', enfermedades: 'enfermedad',
    examenes: 'examen', 'casos-clinicos': 'caso clínico', herramientas: 'herramienta', br: 'Edvanta Brasil', guia: 'guía', guias: 'guía (antigua)',
    carreras: 'carrera', escuelas: 'escuela', rutas: 'ruta', competencias: 'competencia', cursos: 'catálogo de cursos', api: 'API', recursos: 'recursos',
  };
  return mapa[base] || (ruta === '/' ? 'inicio' : 'página fija');
}

// ── Petición con cadena de redirecciones ─────────────────────
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));
async function una(url) {
  for (let intento = 0; intento < 3; intento += 1) {
    try {
      const r = await fetch(url, { redirect: 'manual', headers: { 'User-Agent': UA } });
      const html = r.status === 200 && /html/.test(r.headers.get('content-type') || '') ? await r.text() : '';
      if (!html) await r.body?.cancel?.();
      return { estado: r.status, location: r.headers.get('location'), xRobots: r.headers.get('x-robots-tag') || '', tipo: r.headers.get('content-type') || '', html };
    } catch (e) {
      if (intento === 2) return { estado: 0, error: e.message, html: '' };
      await esperar(2000);
    }
  }
  return { estado: 0, html: '' };
}
async function inspeccionar(url) {
  const cadena = [];
  let actual = url;
  let r;
  for (let salto = 0; salto < 6; salto += 1) {
    r = await una(actual);
    cadena.push(`${r.estado} ${actual.replace(SITIO, '')}`);
    if (r.estado >= 300 && r.estado < 400 && r.location) {
      actual = new URL(r.location, actual).href;
      await esperar(pausa);
      continue;
    }
    break;
  }
  const html = r.html || '';
  const robotsMeta = [...html.matchAll(/<meta name="(?:robots|googlebot)" content="([^"]*)"/gi)].map((m) => m[1]).join(' | ');
  const canonical = [...html.matchAll(/<link rel="canonical" href="([^"]*)"/gi)].map((m) => m[1]).join(' | ');
  const h1 = /<h1[^>]*>([\s\S]*?)<\/h1>/i.exec(html)?.[1]?.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim() || '';
  const raizHtml = /<div id="root">([\s\S]*?)<\/div>\s*(?:<script|<\/body>)/i.exec(html)?.[1] || html;
  const palabras = raizHtml.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  const cargando = /Cargando el curso|Cargando…/.test(raizHtml);
  return {
    httpOrigen: cadena[0]?.split(' ')[0] || '',
    cadena: cadena.join(' → '),
    final: actual,
    httpFinal: r.estado,
    xRobots: r.xRobots || '',
    robotsMeta,
    canonical,
    h1,
    palabras,
    cargando,
    error: r.error || '',
  };
}

// ── Decisión propuesta por regla ─────────────────────────────
function decidir(fila, r) {
  const ruta = fila.ruta;
  const noindex = /noindex/i.test(`${r.robotsMeta} ${r.xRobots}`);
  const bloqueada = fila.robotsTxt.startsWith('Disallow');
  const canonPropia = r.canonical && r.canonical.split(' | ')[0].replace(/\/+$/, '') === r.final.replace(/\/+$/, '').split('?')[0];
  if (fila.enSitemap) {
    if (r.httpFinal !== 200) return ['corregir sitemap: retirar URL que no da 200', 'alta', 'error'];
    if (r.cadena.includes('→')) return ['corregir sitemap: poner la URL final', 'alta', 'error'];
    if (noindex) return ['corregir sitemap: URL noindex anunciada', 'alta', 'error'];
    if (!canonPropia) return ['revisar canonical frente al sitemap', 'alta', 'error'];
    if (!r.h1) return ['indexar; revisar HTML inicial sin H1', 'media', 'aviso'];
    return ['indexar (mantener)', fila.motivoGsc ? 'media' : 'baja', 'ok'];
  }
  if (bloqueada) return [ruta.startsWith('/api/') ? 'mantener bloqueo salvo recursos públicos (portadas)' : 'mantener bloqueo: área privada o de aplicación', 'baja', 'ok'];
  if (r.cadena.includes('→') && r.httpFinal === 200) return ['redirigir (mantener 301; fuera del sitemap)', 'baja', 'ok'];
  if (noindex) return ['noindex intencional (confirmar política de la plantilla)', 'baja', 'ok'];
  if (r.httpFinal === 200 && canonPropia) return ['candidata a sitemap: confirmar intención', 'media', 'revisar'];
  if (r.httpFinal === 200 && !canonPropia) return ['alternativa: canonical a otra URL (exclusión correcta si es variante)', 'baja', 'ok'];
  return ['revisar', 'media', 'revisar'];
}

// ── Principal ────────────────────────────────────────────────
async function principal() {
  if (!args.csv || !existsSync(String(args.csv))) {
    console.error('Uso: node scripts/inventario-indexacion.mjs --csv=<ruta del CSV de sitemaps>');
    process.exit(1);
  }
  mkdirSync(salidaDir, { recursive: true });
  const cache = existsSync(rutaCache) ? JSON.parse(readFileSync(rutaCache, 'utf8')) : {};

  const pedidoRobots = await una(`${SITIO}/robots.txt`);
  if (pedidoRobots.estado !== 200) { console.error(`robots.txt no respondió (${pedidoRobots.estado} ${pedidoRobots.error || ''})`); process.exit(1); }
  const robotsTxt = await (await fetch(`${SITIO}/robots.txt`, { headers: { 'User-Agent': UA } })).text();
  const reglas = reglasDeRobots(robotsTxt);

  const porUrl = new Map();
  for (const f of leerCsv(readFileSync(String(args.csv), 'utf8'))) {
    if (!f.url) continue;
    porUrl.set(f.url, { url: f.url, fuente: `sitemap (${f.sitemap.replace(`${SITIO}/`, '')})`, enSitemap: f.sitemap.replace(`${SITIO}/`, ''), lastmod: f.lastmod_declarado, motivoGsc: '' });
  }
  for (const [ruta, motivo] of MUESTRAS_GSC) {
    const url = `${SITIO}${ruta}`;
    const previa = porUrl.get(url);
    if (previa) { previa.motivoGsc = motivo; previa.fuente += ' + muestra GSC'; } else porUrl.set(url, { url, fuente: 'muestra GSC', enSitemap: '', lastmod: '', motivoGsc: motivo });
  }
  // --listas=<carpeta>: los ejemplos de cada motivo copiados del informe de
  // Search Console, un archivo por motivo (una ruta por línea).
  if (args.listas) {
    for (const [archivo, motivo] of Object.entries(MOTIVOS_DE_LISTA)) {
      const f = path.join(String(args.listas), archivo);
      if (!existsSync(f)) continue;
      for (const linea of readFileSync(f, 'utf8').split(/\r?\n/)) {
        // Search Console pega íconos (caracteres de uso privado) al final de
        // cada URL copiada de su tabla: se quitan, y una tilde que quede se
        // codifica como la pediría un navegador.
        const ruta = linea.replace(/[-\s]/g, '').replace(/[^\x21-\x7e]+/g, (t) => encodeURIComponent(t));
        if (!ruta.startsWith('/')) continue;
        const url = `${SITIO}${ruta}`;
        const previa = porUrl.get(url);
        if (previa) {
          if (!previa.motivoGsc.includes(motivo)) previa.motivoGsc = previa.motivoGsc ? `${previa.motivoGsc}; ${motivo}` : motivo;
          if (!previa.fuente.includes('GSC')) previa.fuente += ' + ejemplo GSC';
        } else porUrl.set(url, { url, fuente: 'ejemplo GSC', enSitemap: '', lastmod: '', motivoGsc: motivo });
      }
    }
  }

  const lista = [...porUrl.values()].slice(0, limite);
  let hechas = 0;
  for (const fila of lista) {
    fila.ruta = fila.url.slice(SITIO.length) || '/';
    fila.robotsTxt = robotsAplicable(reglas, fila.ruta);
    if (!cache[fila.url]) {
      cache[fila.url] = { ...(await inspeccionar(fila.url)), fecha: hoy };
      hechas += 1;
      if (hechas % 50 === 0) {
        writeFileSync(rutaCache, JSON.stringify(cache));
        console.log(`  ${hechas} URL pedidas…`);
      }
      await esperar(pausa);
    }
  }
  writeFileSync(rutaCache, JSON.stringify(cache));

  const columnas = ['URL', 'fuente de descubrimiento', 'plantilla', 'estado deseado', 'motivo GSC', 'fecha del dato GSC', 'HTTP origen', 'cadena', 'URL final', 'HTTP final',
    'robots.txt aplicable', 'meta robots/googlebot', 'X-Robots-Tag', 'canonical declarada', 'canonical elegida por Google', 'en sitemap', 'lastmod declarado',
    'H1 (HTML inicial)', 'palabras en HTML inicial', 'contenido renderizado', 'enlaces internos entrantes', 'decisión', 'prioridad', 'evidencia', 'estado de verificación'];
  const filas = [columnas.map(celda).join(',')];
  const conteo = {};
  for (const fila of lista) {
    const r = cache[fila.url];
    const [decision, prioridad, estado] = decidir(fila, r);
    conteo[estado] = (conteo[estado] || 0) + 1;
    const deseado = decision.startsWith('indexar') || decision.startsWith('corregir sitemap') || decision.startsWith('revisar canonical') ? 'indexar'
      : decision.startsWith('noindex') ? 'noindex' : decision.startsWith('redirigir') ? 'redirigir' : decision.startsWith('mantener bloqueo') ? 'bloqueada (no indexar)' : 'por decidir';
    filas.push([
      fila.url, fila.fuente, plantillaDe(fila.ruta), deseado, fila.motivoGsc || NV, fila.motivoGsc ? FECHA_GSC : '',
      r.httpOrigen, r.cadena, r.final, r.httpFinal, fila.robotsTxt, r.robotsMeta || '(sin meta)', r.xRobots || '(ninguna)', r.canonical || '(sin canonical)',
      fila.ruta === '/curso-de-manipulacion-de-alimentos-en-edutin' ? `${SITIO}/curso-de-manipulacion-de-alimentos (inspección GSC, rastreo 19-nov)` : NV,
      fila.enSitemap ? `sí (${fila.enSitemap})` : 'no', fila.lastmod || '', r.h1 || '(sin H1)', r.palabras, r.cargando ? 'HTML inicial con «Cargando»' : NV, NV,
      decision, prioridad, `petición HTTP sin JS (${UA.split(';')[1].trim()}) el ${r.fecha}${r.error ? `; error: ${r.error}` : ''}`,
      estado === 'ok' ? 'verificado HTTP/HTML' : estado === 'error' ? 'verificado: defecto' : 'verificado HTTP; decisión pendiente',
    ].map(celda).join(','));
  }
  const destino = path.join(salidaDir, `inventario-indexacion-${hoy}.csv`);
  writeFileSync(destino, `﻿${filas.join('\n')}\n`);
  console.log(`Inventario: ${lista.length} URL (${hechas} pedidas ahora, ${lista.length - hechas} de caché) → ${path.relative(raiz, destino)}`);
  console.log(`Estados: ${Object.entries(conteo).map(([k, v]) => `${k} ${v}`).join(' · ')}`);
}

principal();
