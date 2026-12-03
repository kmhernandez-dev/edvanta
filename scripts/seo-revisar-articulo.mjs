#!/usr/bin/env node
/**
 * ============================================================
 *  seo-revisar-articulo.mjs — Control de calidad SEO/GEO de un artículo
 *  antes de pasarlo a la revisión de Karla (workflow /edvanta-articulos).
 *
 *  Revisa el .md de public/articulos/articulos_edvanta/<carpeta>/<slug>.md:
 *   - longitud (mínimo y meta) y legibilidad (frases y párrafos largos);
 *   - respuesta directa al inicio (lo que citan Google y las IA);
 *   - cobertura de las keywords de su grupo en seo/articulos/backlog.json;
 *   - estructura: H2, preguntas como encabezado, «En resumen», preguntas
 *     frecuentes (alimentan FAQPage), «Cuándo consultar» si es de salud;
 *   - fuentes de referencia y enlaces internos (y al menos uno a un curso);
 *   - título y descripción de articulosSEO.js (límites de articulos-seo.test);
 *   - similitud con todos los demás artículos (tejas de 5 palabras, < 0,30);
 *   - comentarios HTML (react-markdown los muestra) y frases de relleno.
 *
 *  ✗ bloquea la publicación · ⚠ revisar · ✓ bien. Sale con código 1 si hay ✗.
 *
 *  Uso:
 *    node scripts/seo-revisar-articulo.mjs <slug> [<slug> ...]
 *    node scripts/seo-revisar-articulo.mjs <slug> --grupo=3      (keywords del grupo #3 del backlog)
 *    node scripts/seo-revisar-articulo.mjs <slug> --min-palabras=800 --meta-palabras=1200
 *    node scripts/seo-revisar-articulo.mjs <slug> --sin-similitud (más rápido)
 * ============================================================
 */
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const argv = process.argv.slice(2);
const ARGS = Object.fromEntries(argv.filter((a) => a.startsWith('--')).map((a) => {
  const m = a.match(/^--([^=]+)(?:=(.*))?$/);
  return [m[1], m[2] ?? true];
}));
const SLUGS = argv.filter((a) => !a.startsWith('--')).map((s) => s.replace(/^\/?articulos\//, '').replace(/\.md$/, ''));
if (!SLUGS.length) {
  console.error('Uso: node scripts/seo-revisar-articulo.mjs <slug> [<slug> ...] [--grupo=N] [--min-palabras=1000] [--meta-palabras=1500] [--sin-similitud]');
  process.exit(2);
}
const MIN_PALABRAS = Number(ARGS['min-palabras'] || 1000);
const META_PALABRAS = Number(ARGS['meta-palabras'] || 1500);
const SIMILITUD_MAX = 0.3;
const DIR_ART = path.join(RAIZ, 'public', 'articulos', 'articulos_edvanta');
const CLINICAS = new Set(['salud', 'feliz-sin-tiroides', 'atencion-farmaceutica', 'vademecum']);
const AUTORIDAD = /(^|\.)(gov\.co|gov|edu\.co|int|europa\.eu|paho\.org|aemps\.es|aemps\.gob\.es|cochranelibrary\.com|nice\.org\.uk|scielo\.org|scielo\.org\.co|sena\.edu\.co|iso\.org|ich\.org|usp\.org|edqm\.eu)$/;
const RELLENO = [
  'en el mundo actual', 'en la actualidad', 'es importante destacar', 'es importante mencionar', 'es importante resaltar',
  'cabe destacar', 'cabe mencionar', 'cabe resaltar', 'sin lugar a dudas', 'en este artículo', 'a lo largo de este artículo',
  'juega un papel crucial', 'juega un papel fundamental', 'desempeña un papel crucial', 'en conclusión', 'sumérgete',
  'adentrémonos', 'descubre todo lo que', 'no es de extrañar', 'en resumidas cuentas', 'un sinfín de', 'de vital importancia',
  'en el vertiginoso', 'el panorama actual', 'navegar por el mundo', 'en el ámbito de', 'cada vez más importante',
];

const sinTildes = (s) => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const VACIAS = new Set('a al como con de del el en es la las lo los o para por que se su sus un una y'.split(' '));
const palabras = (s) => sinTildes(s).replace(/[^a-z0-9]+/g, ' ').trim().split(/\s+/).filter((t) => t && !VACIAS.has(t));
const normal = (s) => ` ${sinTildes(s).replace(/[^a-z0-9]+/g, ' ').trim()} `;
const raizKw = (t) => (t.length >= 7 ? t.slice(0, -2) : t);
const cubre = (textoNormal, kw) => palabras(kw).every((t) => textoNormal.includes(` ${raizKw(t)}`));
const contar = (t) => t.split(/\s+/).filter((x) => /[\p{L}\p{N}]/u.test(x)).length;
const miles = (n) => Math.round(n).toLocaleString('es-CO');

function limpiar(md) {
  return md
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_`|]/g, ' ');
}
function tejas(texto, n = 5) {
  const t = sinTildes(texto).replace(/[^a-z0-9]+/g, ' ').trim().split(/\s+/);
  const s = new Set();
  for (let i = 0; i + n <= t.length; i++) s.add(t.slice(i, i + n).join(' '));
  return s;
}
function buscarArticulo(slug) {
  for (const carpeta of readdirSync(DIR_ART)) {
    const ruta = path.join(DIR_ART, carpeta, `${slug}.md`);
    if (existsSync(ruta)) return { carpeta, ruta };
  }
  return null;
}
const existeArticulo = (slug) => Boolean(buscarArticulo(slug));

async function entradaSeo(slug) {
  const archivo = path.join(RAIZ, 'src', 'data', 'articulosSEO.js');
  try {
    const mod = await import(pathToFileURL(archivo).href);
    const tabla = mod.SEO_ARTICULOS || mod.default || {};
    if (tabla[slug]) return tabla[slug];
  } catch { /* se intenta leyendo el texto */ }
  const m = readFileSync(archivo, 'utf8').match(new RegExp(`["']${slug}["']\\s*:\\s*(\\{[^\\n]*\\})`));
  if (m) {
    try { return JSON.parse(m[1]); } catch { /* entrada en otro formato */ }
  }
  return null;
}

function keywordsDelBacklog(slug) {
  const archivo = path.join(RAIZ, 'seo', 'articulos', 'backlog.json');
  if (!existsSync(archivo)) return { grupo: null, keywords: [] };
  const { grupos } = JSON.parse(readFileSync(archivo, 'utf8'));
  // --grupo=43,7 junta varios grupos cuando una página absorbe las keywords de otra.
  const pedidos = ARGS.grupo ? String(ARGS.grupo).split(',').map((r) => r.trim()) : [];
  let elegidos = pedidos.map((r) => grupos.find((g) => String(g.rank) === r)).filter(Boolean);
  if (!elegidos.length) elegidos = grupos.filter((g) => g.destino === `/articulos/${slug}` || g.slugPropuesto === slug).slice(0, 1);
  const keywords = elegidos.flatMap((g) => g.keywords).sort((x, y) => y.volumen - x.volumen);
  return { grupo: elegidos.length ? { rank: elegidos.map((g) => g.rank).join(', #') } : null, keywords };
}

function analizar(md) {
  const encabezados = [];
  let tablas = 0;
  let listas = 0;
  let enTabla = false;
  for (const l of md.split(/\r?\n/)) {
    const h = l.match(/^(#{1,6})\s+(.*)$/);
    if (h) encabezados.push({ nivel: h[1].length, texto: h[2].trim() });
    if (/^\s*\|.*\|\s*$/.test(l)) { if (!enTabla) tablas++; enTabla = true; } else enTabla = false;
    if (/^\s*([-*+]|\d+\.)\s+/.test(l)) listas++;
  }
  const bloques = md.split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean);
  const parrafos = bloques.filter((b) => !/^(#|>|\||[-*+]\s|\d+\.\s|!\[)/.test(b));
  const enlaces = [...md.matchAll(/\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)].map((m) => m[1]);
  return { encabezados, tablas, listas, parrafos, texto: limpiar(md), enlaces };
}

// Similitud: se recorre el corpus una sola vez para todos los artículos pedidos.
function similitudes(objetivos) {
  const res = new Map(objetivos.map((o) => [o.slug, []]));
  const conjuntos = objetivos.map((o) => ({ slug: o.slug, A: tejas(o.a.texto) }));
  for (const carpeta of readdirSync(DIR_ART)) {
    const dir = path.join(DIR_ART, carpeta);
    if (!statSync(dir).isDirectory()) continue;
    for (const f of readdirSync(dir)) {
      if (!f.endsWith('.md')) continue;
      const otro = f.slice(0, -3);
      const B = tejas(limpiar(readFileSync(path.join(dir, f), 'utf8')));
      if (!B.size) continue;
      for (const { slug, A } of conjuntos) {
        if (otro === slug || !A.size) continue;
        let inter = 0;
        const [chico, grande] = A.size < B.size ? [A, B] : [B, A];
        for (const x of chico) if (grande.has(x)) inter++;
        if (inter) res.get(slug).push({ slug: `${carpeta}/${otro}`, j: inter / (A.size + B.size - inter) });
      }
    }
  }
  for (const lista of res.values()) lista.sort((x, y) => y.j - x.j).splice(3);
  return res;
}

// ── Revisión ──────────────────────────────────────────────────
const objetivos = [];
let fallas = 0;
for (const slug of SLUGS) {
  const art = buscarArticulo(slug);
  if (!art) {
    console.log(`\n✗ ${slug}: no existe public/articulos/articulos_edvanta/*/${slug}.md`);
    fallas++;
    continue;
  }
  const md = readFileSync(art.ruta, 'utf8');
  objetivos.push({ slug, art, md, a: analizar(md) });
}
const sims = ARGS['sin-similitud'] ? null : similitudes(objetivos);
const SIMBOLO = { ok: '✓', mal: '✗', ojo: '⚠', info: '·' };

for (const o of objetivos) {
  const { a, art, slug, md } = o;
  const items = [];
  const add = (estado, nombre, detalle) => items.push({ estado, nombre, detalle });
  const total = contar(a.texto);
  const clinico = CLINICAS.has(art.carpeta);
  const { grupo, keywords } = keywordsDelBacklog(slug);
  const principal = keywords[0]?.keyword;

  // 1. Longitud
  add(total < MIN_PALABRAS ? 'mal' : total < META_PALABRAS ? 'ojo' : 'ok', 'Longitud',
    `${miles(total)} palabras (mínimo ${miles(MIN_PALABRAS)}, meta ${miles(META_PALABRAS)})`);

  // 2. Respuesta directa
  const primero = a.parrafos[0] || '';
  const nPrimero = contar(limpiar(primero));
  const nombraPrincipal = principal ? cubre(normal(primero), principal) : true;
  add(nPrimero >= 25 && nPrimero <= 80 && nombraPrincipal ? 'ok' : 'ojo', 'Respuesta directa al inicio',
    `${nPrimero} palabras en el primer párrafo (ideal 25-80)${principal && !nombraPrincipal ? `; no nombra «${principal}»` : ''}`);

  // 3. Cobertura de keywords
  if (keywords.length) {
    const tn = normal(a.texto);
    const volTotal = keywords.reduce((s, k) => s + k.volumen, 0) || 1;
    const cubiertas = keywords.filter((k) => cubre(tn, k.keyword));
    const pct = Math.round((cubiertas.reduce((s, k) => s + k.volumen, 0) / volTotal) * 100);
    const faltan = keywords.filter((k) => !cubre(tn, k.keyword)).slice(0, 8).map((k) => `${k.keyword} (${miles(k.volumen)})`);
    add(pct < 60 ? 'mal' : pct < 85 ? 'ojo' : 'ok', 'Cobertura de keywords',
      `${pct} % del volumen (${cubiertas.length} de ${keywords.length} keywords del grupo #${grupo.rank})${faltan.length ? `. Faltan: ${faltan.join(' · ')}` : ''}`);
    const enEncabezados = normal(a.encabezados.map((h) => h.texto).join(' | '));
    const sinEncabezado = keywords.slice(0, 5).filter((k) => !cubre(enEncabezados, k.keyword)).map((k) => k.keyword);
    const faltaPrincipal = sinEncabezado.includes(principal);
    add(faltaPrincipal || sinEncabezado.length > 2 ? 'ojo' : 'ok', 'Keywords en encabezados',
      sinEncabezado.length ? `ningún H2/H3 nombra: ${sinEncabezado.join(' · ')}` : 'las 5 principales aparecen en encabezados');
  } else {
    add('ojo', 'Cobertura de keywords', 'sin keywords del backlog para este slug (corre seo-backlog-articulos o usa --grupo=N)');
  }

  // 4. Estructura
  const h2 = a.encabezados.filter((h) => h.nivel === 2);
  const preguntas = a.encabezados.filter((h) => h.nivel >= 2 && h.texto.trim().endsWith('?'));
  add(h2.length < 3 ? 'mal' : 'ok', 'Secciones H2', `${h2.length} H2 · ${a.listas} ítems de lista · ${a.tablas} tabla(s)`);
  add(preguntas.length < 3 ? 'ojo' : 'ok', 'Encabezados en forma de pregunta', `${preguntas.length} (ayudan a que la IA extraiga la respuesta)`);
  add(/en resumen/i.test(md) ? 'ok' : 'ojo', 'Bloque «En resumen»', /en resumen/i.test(md) ? 'presente' : 'falta');
  const iFaq = a.encabezados.findIndex((h) => h.nivel === 2 && /preguntas frecuentes/i.test(h.texto));
  if (iFaq < 0) add('mal', 'Preguntas frecuentes', 'falta «## Preguntas frecuentes» (alimenta FAQPage)');
  else {
    let n = 0;
    for (let i = iFaq + 1; i < a.encabezados.length && a.encabezados[i].nivel > 2; i++) if (a.encabezados[i].nivel === 3) n++;
    add(n < 4 ? 'ojo' : 'ok', 'Preguntas frecuentes', `${n} preguntas (ideal 4-6, sacadas de la cola larga)`);
  }
  if (clinico) {
    add(a.encabezados.some((h) => /cu[aá]ndo consultar/i.test(h.texto)) ? 'ok' : 'ojo', 'Cuándo consultar', 'sección para pacientes');
    add(/no reemplaza|no sustituye/i.test(md) ? 'ok' : 'ojo', 'Descargo', '«no reemplaza la consulta…»');
    const dosis = (a.texto.match(/\b\d+(?:[.,]\d+)?\s?(?:mg|mcg|µg|g|ml|mL|UI)\b/g) || []).length;
    add('info', 'Dosis mencionadas', `${dosis}: Karla las verifica con la ficha técnica`);
  }

  // 5. Fuentes
  const externos = a.enlaces.filter((u) => /^https?:\/\//.test(u));
  const autoridad = [...new Set(externos.map((u) => { try { return new URL(u).hostname; } catch { return ''; } }).filter((h) => AUTORIDAD.test(h)))];
  const seccionFuentes = a.encabezados.some((h) => /fuentes|referencias|bibliograf/i.test(h.texto));
  add(seccionFuentes ? 'ok' : 'mal', 'Sección de fuentes', seccionFuentes ? 'presente' : 'falta «## Fuentes»');
  add(autoridad.length === 0 ? 'mal' : autoridad.length === 1 ? 'ojo' : 'ok', 'Fuentes de referencia',
    `${externos.length} enlaces externos; dominios oficiales o académicos: ${autoridad.join(', ') || 'ninguno'}`);

  // 6. Enlaces internos
  const internos = a.enlaces.filter((u) => u.startsWith('/'));
  const porMil = total ? (internos.length / total) * 1000 : 0;
  add(internos.length < 3 || porMil < 3 ? 'ojo' : 'ok', 'Enlaces internos', `${internos.length} (${porMil.toFixed(1)} por cada 1.000 palabras; ideal 3-5)`);
  const aCurso = internos.filter((u) => /^\/(curso-de-|cursos\b|aula\b)/.test(u));
  add(aCurso.length ? 'ok' : 'ojo', 'Enlace de venta', aCurso.length ? aCurso.slice(0, 3).join(', ') : 'ningún enlace a /curso-de-… o /cursos');
  const rotos = internos.filter((u) => u.startsWith('/articulos/') && !u.startsWith('/articulos/categoria'))
    .map((u) => u.split(/[?#]/)[0].replace(/^\/articulos\//, '').replace(/\/$/, ''))
    .filter((s) => s && !existeArticulo(s));
  if (rotos.length) add('mal', 'Enlaces internos rotos', rotos.map((s) => `/articulos/${s}`).join(', '));

  // 7. Título y descripción
  const seo = await entradaSeo(slug);
  if (!seo) add('ojo', 'Título y descripción', 'no encontré la entrada en src/data/articulosSEO.js');
  else {
    const t = seo.seoTitle || '';
    const d = seo.seoDescription || '';
    add(t.length < 16 || t.length > 65 ? 'mal' : t.length > 60 ? 'ojo' : 'ok', 'Título SEO', `${t.length} caracteres (máx. 60): «${t}»`);
    add(d.length < 61 || d.length > 161 ? 'mal' : d.length > 155 ? 'ojo' : 'ok', 'Descripción SEO', `${d.length} caracteres (61-155)`);
    if (principal) add(cubre(normal(t), principal) ? 'ok' : 'ojo', 'Keyword en el título', `«${principal}»`);
  }

  // 8. Similitud
  if (sims) {
    const top = sims.get(slug) || [];
    const max = top[0]?.j || 0;
    add(max >= SIMILITUD_MAX ? 'mal' : max >= 0.2 ? 'ojo' : 'ok', 'Similitud con otros artículos',
      top.length ? top.map((x) => `${x.slug} ${x.j.toFixed(2)}`).join(' · ') : 'sin coincidencias');
  }

  // 9. Formato y estilo
  if (/<!--/.test(md)) add('mal', 'Comentarios HTML', 'react-markdown los muestra como texto: quítalos');
  const textoMin = sinTildes(a.texto);
  const relleno = RELLENO.filter((f) => textoMin.includes(sinTildes(f)));
  if (relleno.length) add('ojo', 'Frases de relleno', relleno.join(' · '));
  const frases = a.texto.split(/[.!?]+\s/).map((f) => contar(f)).filter((n) => n > 3);
  const media = frases.length ? frases.reduce((s, n) => s + n, 0) / frases.length : 0;
  const largos = a.parrafos.filter((p) => contar(limpiar(p)) > 110).length;
  add(media > 24 || largos ? 'ojo' : 'ok', 'Legibilidad', `${media.toFixed(1)} palabras por frase (ideal 15-22); ${largos} párrafo(s) de más de 110 palabras`);

  // Informe
  const malos = items.filter((i) => i.estado === 'mal').length;
  const ojos = items.filter((i) => i.estado === 'ojo').length;
  fallas += malos ? 1 : 0;
  const rel = path.relative(RAIZ, art.ruta).split(path.sep).join('/');
  console.log(`\n━━ ${slug}  (${rel}${clinico ? ' · contenido de salud: revisa Karla' : ''})`);
  for (const i of items) console.log(` ${SIMBOLO[i.estado]} ${i.nombre}: ${i.detalle}`);
  console.log(` → ${malos} ✗ · ${ojos} ⚠ · ${malos ? 'NO está listo para revisión' : 'listo para la revisión de Karla'}`);
}
process.exit(fallas ? 1 : 0);
