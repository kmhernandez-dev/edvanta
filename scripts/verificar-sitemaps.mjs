/**
 * verificar-sitemaps.mjs — Comprueba que los sitemaps solo anuncien lo que
 * queremos en Google (11-dic-2026).
 *
 *   node scripts/verificar-sitemaps.mjs            → revisa dist/ (después del build)
 *   node scripts/verificar-sitemaps.mjs --live     → revisa https://edvanta.co
 *        [--muestra=40]   URL por sitemap que se piden (0 = solo los XML)
 *        [--todas]        todas las URL (lento; 1 petición a la vez)
 *        [--salida=ruta]  guarda el informe JSON
 *
 * Errores (salida con código 1):
 *   - XML que no es urlset/sitemapindex del namespace 0.9, o sin <loc>;
 *   - sitemap vacío publicado o anunciado en el índice;
 *   - hijo del índice que no responde 200;
 *   - <loc> relativa, de otro host, con parámetros, fragmento o repetida;
 *   - lastmod con formato no válido;
 *   - URL anunciada que redirige, no da 200, lleva noindex (meta o
 *     X-Robots-Tag) o declara otra canonical.
 * Avisos: lastmod igual en casi todas las URL de un sitemap.
 *
 * En --live pide una URL a la vez con pausa de 400 ms: no carga la web.
 */
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITIO = 'https://edvanta.co';
const NS = 'http://www.sitemaps.org/schemas/sitemap/0.9';
const SITEMAPS_DE_LA_API = new Set(['sitemap-cursos.xml', 'sitemap-profesional.xml']);
const UA = 'Mozilla/5.0 (compatible; edvanta-verificar-sitemaps/1.0; +https://edvanta.co)';

const args = Object.fromEntries(process.argv.slice(2).map((a) => {
  const [k, v] = a.replace(/^--/, '').split('=');
  return [k, v ?? true];
}));
const live = Boolean(args.live);
const muestra = args.todas ? Infinity : Number(args.muestra ?? 40);

const errores = [];
const avisos = [];
const error = (tipo, detalle) => errores.push({ tipo, ...detalle });
const aviso = (tipo, detalle) => avisos.push({ tipo, ...detalle });
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

/** Lee los <loc> y <lastmod> de un sitemap o índice, sin dependencias. */
export function leerXml(texto) {
  const raizXml = /<(urlset|sitemapindex)\b([^>]*)>/.exec(texto);
  const tipo = raizXml?.[1] || null;
  const ns = /xmlns="([^"]+)"/.exec(raizXml?.[2] || '')?.[1] || null;
  const etiqueta = tipo === 'sitemapindex' ? 'sitemap' : 'url';
  const entradas = [...texto.matchAll(new RegExp(`<${etiqueta}>([\\s\\S]*?)</${etiqueta}>`, 'g'))].map((m) => ({
    loc: /<loc>([^<]*)<\/loc>/.exec(m[1])?.[1]?.trim().replaceAll('&amp;', '&') || '',
    lastmod: /<lastmod>([^<]*)<\/lastmod>/.exec(m[1])?.[1]?.trim() || null,
  }));
  return {
    declaracion: texto.startsWith('<?xml version="1.0" encoding="UTF-8"?>'),
    tipo, ns, entradas,
    cerrado: tipo ? texto.trimEnd().endsWith(`</${tipo}>`) : false,
  };
}

/** Lo que dice una página de sí misma: robots y canonical. */
export function cabeceraDeHtml(html) {
  const robots = [...html.matchAll(/<meta name="(?:robots|googlebot)" content="([^"]*)"/gi)].map((m) => m[1]).join(', ');
  const canonicals = [...html.matchAll(/<link rel="canonical" href="([^"]*)"/gi)].map((m) => m[1].trim());
  const h1 = /<h1[^>]*>([\s\S]*?)<\/h1>/i.exec(html)?.[1]?.replace(/<[^>]+>/g, '').trim() || null;
  return { robots, canonicals, h1 };
}

function revisarXml(nombre, xml, esperado) {
  if (!xml.declaracion) error('xml_sin_declaracion_utf8', { sitemap: nombre });
  if (xml.tipo !== esperado) error('xml_tipo', { sitemap: nombre, esperado, encontrado: xml.tipo });
  if (xml.ns !== NS) error('xml_namespace', { sitemap: nombre, ns: xml.ns });
  if (!xml.cerrado) error('xml_sin_cerrar', { sitemap: nombre });
  if (!xml.entradas.length) error('sitemap_vacio', { sitemap: nombre });
  for (const e of xml.entradas) {
    if (!e.loc) { error('loc_vacia', { sitemap: nombre }); continue; }
    let u;
    try { u = new URL(e.loc); } catch { error('loc_no_absoluta', { sitemap: nombre, loc: e.loc }); continue; }
    if (u.origin !== SITIO) error('loc_otro_host', { sitemap: nombre, loc: e.loc });
    if (u.search || u.hash) error('loc_con_parametros', { sitemap: nombre, loc: e.loc });
    if (e.lastmod && !/^\d{4}-\d{2}-\d{2}(T[\d:.]+(Z|[+-]\d{2}:\d{2}))?$/.test(e.lastmod)) {
      error('lastmod_formato', { sitemap: nombre, loc: e.loc, lastmod: e.lastmod });
    }
  }
  const fechas = xml.entradas.map((e) => e.lastmod?.slice(0, 10)).filter(Boolean);
  if (fechas.length >= 20) {
    const cuenta = new Map();
    for (const f of fechas) cuenta.set(f, (cuenta.get(f) || 0) + 1);
    const [fecha, n] = [...cuenta.entries()].sort((a, b) => b[1] - a[1])[0];
    if (n / fechas.length > 0.9) aviso('lastmod_repetido', { sitemap: nombre, fecha, pct: Math.round((n / fechas.length) * 100) });
  }
}

async function pedir(url) {
  for (let intento = 0; intento < 3; intento += 1) {
    try {
      const r = await fetch(url, { redirect: 'manual', headers: { 'User-Agent': UA } });
      const cuerpo = r.status === 200 ? await r.text() : '';
      return { estado: r.status, destino: r.headers.get('location'), xRobots: r.headers.get('x-robots-tag') || '', tipo: r.headers.get('content-type') || '', cuerpo };
    } catch (e) {
      if (intento === 2) return { estado: 0, error: e.message, cuerpo: '' };
      await esperar(1500);
    }
  }
  return { estado: 0, cuerpo: '' };
}

function htmlDeDist(dist, ruta) {
  const limpio = ruta.replace(/^\/+|\/+$/g, '');
  for (const c of [`${limpio}.html`, path.join(limpio, 'index.html')]) {
    const f = path.join(dist, c);
    if (limpio && existsSync(f)) return readFileSync(f, 'utf8');
  }
  return null;
}

function revisarPagina(loc, { estado, destino, xRobots, html }, informe) {
  const fila = { loc, estado, destino: destino || null, xRobots: xRobots || null };
  if (estado !== 200) {
    error(estado >= 300 && estado < 400 ? 'url_redirige' : 'url_no_200', { loc, estado, destino });
    informe.push(fila);
    return;
  }
  const { robots, canonicals, h1 } = cabeceraDeHtml(html || '');
  Object.assign(fila, { robots, canonical: canonicals[0] || null, h1 });
  if (/noindex/i.test(`${robots} ${xRobots}`)) error('url_noindex', { loc, robots, xRobots });
  if (canonicals.length > 1 && new Set(canonicals).size > 1) error('canonical_contradictoria', { loc, canonicals });
  if (canonicals[0] && canonicals[0].replace(/\/+$/, '') !== loc.replace(/\/+$/, '')) {
    error('canonical_distinta', { loc, canonical: canonicals[0] });
  }
  if (!h1) aviso('sin_h1_en_html', { loc });
  informe.push(fila);
}

async function principal() {
  const paginas = [];
  const vistos = new Map();
  const resumen = [];

  if (!live) {
    const dist = path.join(raiz, 'dist');
    if (!existsSync(dist)) { console.error('No existe dist: corre antes npm run build.'); process.exit(1); }
    const indice = leerXml(readFileSync(path.join(dist, 'sitemap-index.xml'), 'utf8'));
    revisarXml('sitemap-index.xml', indice, 'sitemapindex');
    const alterno = readFileSync(path.join(dist, 'sitemap.xml'), 'utf8');
    if (alterno !== readFileSync(path.join(dist, 'sitemap-index.xml'), 'utf8')) aviso('indices_distintos', {});
    const enIndice = new Set(indice.entradas.map((e) => e.loc.slice(SITIO.length + 1)));
    // Un sitemap en dist que el índice no anuncia es un envío huérfano.
    for (const f of readdirSync(dist).filter((n) => /^sitemap-.+\.xml$/.test(n) && n !== 'sitemap-index.xml')) {
      if (!enIndice.has(f)) error('sitemap_huerfano_en_dist', { sitemap: f });
    }
    for (const nombre of enIndice) {
      if (SITEMAPS_DE_LA_API.has(nombre)) { resumen.push({ sitemap: nombre, urls: 'API (usa --live)' }); continue; }
      const f = path.join(dist, nombre);
      if (!existsSync(f)) { error('hijo_inexistente', { sitemap: nombre }); continue; }
      const xml = leerXml(readFileSync(f, 'utf8'));
      revisarXml(nombre, xml, 'urlset');
      resumen.push({ sitemap: nombre, urls: xml.entradas.length });
      for (const e of xml.entradas) {
        if (vistos.has(e.loc)) error('loc_duplicada', { loc: e.loc, en: [vistos.get(e.loc), nombre] });
        vistos.set(e.loc, nombre);
        const html = htmlDeDist(dist, e.loc.slice(SITIO.length));
        if (html === null) { aviso('sin_html_en_dist', { loc: e.loc }); continue; }
        revisarPagina(e.loc, { estado: 200, html, xRobots: '' }, paginas);
      }
    }
  } else {
    const robots = await pedir(`${SITIO}/robots.txt`);
    const declarados = [...robots.cuerpo.matchAll(/^Sitemap:\s*(\S+)/gim)].map((m) => m[1]);
    const urlIndice = declarados[0] || `${SITIO}/sitemap-index.xml`;
    const r = await pedir(urlIndice);
    if (r.estado !== 200) { error('indice_no_200', { url: urlIndice, estado: r.estado }); }
    const indice = leerXml(r.cuerpo);
    revisarXml(urlIndice, indice, 'sitemapindex');
    const otro = await pedir(`${SITIO}/sitemap.xml`);
    if (otro.cuerpo !== r.cuerpo) aviso('indices_distintos', { a: urlIndice, b: `${SITIO}/sitemap.xml` });
    for (const { loc } of indice.entradas) {
      await esperar(400);
      const hijo = await pedir(loc);
      if (hijo.estado !== 200) { error('hijo_no_200', { sitemap: loc, estado: hijo.estado }); continue; }
      const xml = leerXml(hijo.cuerpo);
      revisarXml(loc, xml, 'urlset');
      resumen.push({ sitemap: loc, urls: xml.entradas.length });
      for (const e of xml.entradas) {
        if (vistos.has(e.loc)) error('loc_duplicada', { loc: e.loc, en: [vistos.get(e.loc), loc] });
        vistos.set(e.loc, loc);
      }
      // Muestra repartida a lo largo del sitemap, no solo las primeras.
      const n = Math.min(muestra, xml.entradas.length);
      const paso = n ? xml.entradas.length / n : 1;
      for (let i = 0; i < n; i += 1) {
        const { loc: url } = xml.entradas[Math.floor(i * paso)];
        await esperar(400);
        const p = await pedir(url);
        revisarPagina(url, { ...p, html: p.cuerpo }, paginas);
      }
    }
  }

  const informe = {
    fecha: new Date().toISOString(),
    modo: live ? 'live' : 'dist',
    muestraPorSitemap: live ? (Number.isFinite(muestra) ? muestra : 'todas') : 'todas',
    sitemaps: resumen,
    urlsUnicas: vistos.size,
    paginasRevisadas: paginas.length,
    errores,
    avisos,
    paginas,
  };
  if (args.salida) writeFileSync(path.resolve(raiz, String(args.salida)), `${JSON.stringify(informe, null, 2)}\n`);

  const porTipo = (lista) => Object.entries(lista.reduce((m, x) => ({ ...m, [x.tipo]: (m[x.tipo] || 0) + 1 }), {}));
  console.log(`Sitemaps (${informe.modo}): ${resumen.map((s) => `${s.sitemap.replace(`${SITIO}/`, '')} ${s.urls}`).join(' · ')}`);
  console.log(`URL únicas: ${vistos.size} · páginas revisadas: ${paginas.length}`);
  console.log(`Errores: ${errores.length}${errores.length ? ` (${porTipo(errores).map(([t, n]) => `${t} ${n}`).join(', ')})` : ''}`);
  for (const e of errores.slice(0, 15)) console.log(`  ✗ ${JSON.stringify(e)}`);
  console.log(`Avisos: ${avisos.length}${avisos.length ? ` (${porTipo(avisos).map(([t, n]) => `${t} ${n}`).join(', ')})` : ''}`);
  process.exit(errores.length ? 1 : 0);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) principal();
