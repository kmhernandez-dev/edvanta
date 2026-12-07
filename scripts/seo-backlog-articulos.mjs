#!/usr/bin/env node
/**
 * ============================================================
 *  seo-backlog-articulos.mjs — Del CSV de keywords al backlog editorial
 *
 *  Primer paso del workflow /edvanta-articulos (.claude/skills/edvanta-articulos).
 *
 *  Lee el CSV de keywords (Semrush o Search Console) con las columnas
 *    tipo;keyword;volumen_mes;dificultad;intencion;cpc_usd;
 *    posicion_actual;url_actual;tema;prioridad;accion
 *  y arma la cola de trabajo:
 *   - agrupa las keywords por página destino: la que ya posiciona
 *     (url_actual) o la que nombra la columna «accion»;
 *   - decide la acción: MEJORAR (la página existe), CREAR (no existe),
 *     FICHA (ficha de curso: va al workflow GEO/SEO) o CONSOLIDAR;
 *   - estima los clics al mes que se ganarían con una curva de CTR por
 *     posición. Es una estimación para ORDENAR, no una promesa de tráfico:
 *       objetivo posición 3 al mejorar y 5 al crear;
 *       búsquedas navegacionales x0,3 (quieren el sitio oficial);
 *       facilidad: posición <=20 x1, <=40 x0,6, >40 x0,35;
 *       página nueva según dificultad: <=14 x0,6, <=29 x0,45, más x0,3;
 *   - busca en el repo los artículos del mismo tema (para no canibalizar)
 *     y en sitemap-cursos.xml las fichas de curso para enlazar y vender.
 *
 *  Escribe:
 *    seo/articulos/backlog.csv    una fila por página destino
 *    seo/articulos/backlog.json   lo mismo con todas sus keywords (lo usa
 *                                 scripts/seo-revisar-articulo.mjs)
 *    seo/articulos/backlog.md     el resumen para decidir el lote
 *
 *  Uso:
 *    node scripts/seo-backlog-articulos.mjs --csv=seo/articulos/keywords-2026-11-29.csv
 *    node scripts/seo-backlog-articulos.mjs --csv=... --sin-red      (sin consultar cursos)
 *    node scripts/seo-backlog-articulos.mjs --csv=... --por-lote=6
 * ============================================================
 */
import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ARGS = Object.fromEntries(process.argv.slice(2).map((a) => {
  const m = a.match(/^--([^=]+)(?:=(.*))?$/);
  return m ? [m[1], m[2] ?? true] : [a, true];
}));
const CSV = path.resolve(RAIZ, typeof ARGS.csv === 'string' ? ARGS.csv : 'seo/articulos/keywords.csv');
const SALIDA = path.join(RAIZ, 'seo', 'articulos');
const BASE = 'https://edvanta.co';
const POR_LOTE = Number(ARGS['por-lote'] || 6);
const DIR_ART = path.join(RAIZ, 'public', 'articulos', 'articulos_edvanta');

// Tandas generadas: se cuentan aparte (pueden canibalizar, pero no son la página fuerte).
const GENERADAS = new Set(['vademecum', 'materias-qf', 'estudiantes-cursos', 'cursos-recomendados', 'cursos-comunidades']);
// Contenido de salud: cualquier cambio vuelve a pasar por la revisión de Karla.
const CLINICAS = new Set(['salud', 'feliz-sin-tiroides', 'atencion-farmaceutica']);

// Curva de CTR orgánico aproximada por posición (estudios públicos 2024-2025).
const CTR = [0, 0.276, 0.158, 0.11, 0.08, 0.061, 0.046, 0.036, 0.029, 0.023, 0.019];
const ctr = (pos) => {
  if (!pos || pos > 100) return 0;
  if (pos <= 10) return CTR[Math.max(1, Math.round(pos))];
  if (pos <= 20) return 0.01;
  if (pos <= 30) return 0.004;
  return 0.001;
};
const FACTOR_INTENCION = { navigational: 0.3, informational: 1, commercial: 1, transactional: 1 };
const OBJETIVO = { mejorar: 3, crear: 5, ficha: 3, pagina: 3, consolidar: 3 };
const facilidadMejorar = (pos) => (pos <= 20 ? 1 : pos <= 40 ? 0.6 : 0.35);
const facilidadCrear = (kd) => (kd <= 14 ? 0.6 : kd <= 29 ? 0.45 : 0.3);

const sinTildes = (s) => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const VACIAS = new Set('a al como con de del el en es la las lo los o para por que se su sus un una y'.split(' '));
const GENERICAS = new Set(['sirve', 'sintomas', 'tratamiento', 'bajarla', 'bajar', 'consultar', 'cursos', 'gratis', 'articulos']);
const palabras = (s) => sinTildes(s).replace(/[^a-z0-9]+/g, ' ').trim().split(/\s+/).filter((t) => t && !VACIAS.has(t));
const slugDe = (s) => sinTildes(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const raiz = (t) => t.slice(0, Math.max(5, Math.ceil(t.length * 0.6)));
const ALIAS = { bpm: ['bpm', 'buenas-practicas-de-manufactura'] };
const num = (s) => {
  const t = String(s ?? '').trim().replace(',', '.');
  if (!t) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
};
const miles = (n) => Math.round(n).toLocaleString('es-CO');

function leerCsv(texto, sep) {
  const filas = [];
  let fila = [];
  let campo = '';
  let comillas = false;
  for (let i = 0; i < texto.length; i++) {
    const c = texto[i];
    if (comillas) {
      if (c === '"' && texto[i + 1] === '"') { campo += '"'; i++; } else if (c === '"') comillas = false;
      else campo += c;
    } else if (c === '"' && campo === '') comillas = true;
    else if (c === sep) { fila.push(campo); campo = ''; } else if (c === '\n') { fila.push(campo); filas.push(fila); fila = []; campo = ''; } else if (c !== '\r') campo += c;
  }
  if (campo !== '' || fila.length) { fila.push(campo); filas.push(fila); }
  return filas.filter((f) => f.some((x) => x.trim() !== ''));
}

// ── 1. Keywords ───────────────────────────────────────────────
if (!existsSync(CSV)) {
  console.error(`No encuentro el CSV: ${CSV}\nUso: node scripts/seo-backlog-articulos.mjs --csv=seo/articulos/keywords-AAAA-MM-DD.csv`);
  process.exit(2);
}
const texto = readFileSync(CSV, 'utf8').replace(/^﻿/, '');
const sep = texto.split(/\r?\n/, 1)[0].includes(';') ? ';' : ',';
const [cabecera, ...filas] = leerCsv(texto, sep);
const col = Object.fromEntries(cabecera.map((c, i) => [sinTildes(c).trim(), i]));
for (const requerida of ['tipo', 'keyword', 'volumen_mes']) {
  if (!(requerida in col)) { console.error(`Falta la columna «${requerida}» en ${CSV}`); process.exit(2); }
}
const campo = (f, nombre) => (nombre in col ? String(f[col[nombre]] ?? '').trim() : '');
const keywords = filas.map((f) => ({
  tipo: campo(f, 'tipo'),
  keyword: campo(f, 'keyword'),
  volumen: num(campo(f, 'volumen_mes')) ?? 0,
  kd: num(campo(f, 'dificultad')),
  intencion: campo(f, 'intencion'),
  pos: num(campo(f, 'posicion_actual')),
  url: campo(f, 'url_actual').replace(/^https?:\/\/[^/]+/, ''),
  tema: campo(f, 'tema'),
  accion: campo(f, 'accion'),
})).filter((k) => k.keyword);

// ── 2. Lo que ya existe en el repo ────────────────────────────
const articulos = new Map();
for (const carpeta of readdirSync(DIR_ART)) {
  const dir = path.join(DIR_ART, carpeta);
  if (!statSync(dir).isDirectory()) continue;
  for (const f of readdirSync(dir)) {
    if (f.endsWith('.md') && !articulos.has(f.slice(0, -3))) articulos.set(f.slice(0, -3), { carpeta, ruta: path.join(dir, f) });
  }
}
const revision = readFileSync(path.join(RAIZ, 'src', 'data', 'revisionClinica.js'), 'utf8');
const revisadoPorKarla = (slug) => new RegExp(`['"]${slug}['"]`).test(revision);
const contarPalabras = (ruta) => readFileSync(ruta, 'utf8').split(/\s+/).filter((t) => /[\p{L}\p{N}]/u.test(t)).length;
const rel = (ruta) => path.relative(RAIZ, ruta).split(path.sep).join('/');

async function fichasDeCurso() {
  if (ARGS['sin-red']) return [];
  try {
    const r = await fetch(`${BASE}/sitemap-cursos.xml`, { headers: { 'user-agent': 'edvanta-seo-backlog/1.0' }, signal: AbortSignal.timeout(30000) });
    if (!r.ok) return [];
    const xml = await r.text();
    return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)]
      .map((m) => m[1].replace(BASE, ''))
      .filter((u) => u.startsWith('/curso-de-') && !u.includes('/clase/'));
  } catch {
    return [];
  }
}

// ── 3. Agrupar por página destino ─────────────────────────────
function destinoDeAccion(accion) {
  const m = accion.match(/\/(?:articulos|vademecum|curso-de-|cursos|carreras|rutas|competencias|medicamentos|salud)[\w\-/]*/);
  return m ? m[0].replace(/[/.,;)]+$/, '') : null;
}
function claveDe(k) {
  if (k.tipo === 'posicionada' && k.url) return k.url;
  return destinoDeAccion(k.accion) || `nuevo:${k.tema}|${k.accion}`;
}
function clasificar(clave, acciones) {
  if (clave.startsWith('nuevo:')) {
    if (/p[aá]gina del curso|ficha|t[ií]tulo\/h1/i.test(acciones)) return 'ficha';
    if (/consolidar/i.test(acciones)) return 'consolidar';
    return 'crear';
  }
  if (clave.startsWith('/curso-de-') || clave === '/cursos') return 'ficha';
  if (clave.startsWith('/articulos/') || clave.startsWith('/vademecum/')) return 'mejorar';
  return 'pagina';
}
function estadoDe(clave) {
  if (clave.startsWith('/articulos/')) {
    const slug = clave.split('/')[2];
    const a = articulos.get(slug);
    if (!a) return { estado: 'no existe en el repo', slug };
    return {
      estado: 'existe', slug, carpeta: a.carpeta, archivo: rel(a.ruta), palabras: contarPalabras(a.ruta),
      clinico: CLINICAS.has(a.carpeta), revisado: revisadoPorKarla(slug),
    };
  }
  if (clave.startsWith('/vademecum/')) {
    const slug = clave.split('/')[2];
    const mono = path.join(RAIZ, 'src', 'data', 'vademecum', 'monografias', `${slug}.js`);
    return existsSync(mono)
      ? { estado: 'existe', slug, carpeta: 'vademécum (monografía)', archivo: rel(mono), clinico: true }
      : { estado: 'existe', slug, carpeta: 'vademécum (grupo)', clinico: true };
  }
  if (clave.startsWith('nuevo:')) return { estado: 'por crear', slug: null };
  return { estado: 'página de la app', slug: null };
}
function temaDe(g, est) {
  if (g.temas.size) return [...g.temas][0];
  if (est.slug) return est.slug.split('-').filter((t) => !VACIAS.has(t) && !GENERICAS.has(t)).slice(0, 2).join(' ');
  return '';
}
function coincide(slug, tema) {
  const claves = palabras(tema).filter((t) => !GENERICAS.has(t)).map((t) => ALIAS[t] || [raiz(t)]);
  return claves.length > 0 && claves.every((alts) => alts.some((x) => slug.includes(x)));
}
function relacionadas(tema, excluir) {
  const editoriales = [];
  let generadas = 0;
  for (const [slug, a] of articulos) {
    if (slug === excluir || !coincide(slug, tema)) continue;
    if (GENERADAS.has(a.carpeta)) generadas++;
    else editoriales.push(`/articulos/${slug}`);
  }
  return { editoriales, generadas };
}
function cursosDelTema(cursos, tema) {
  let lista = cursos.filter((u) => coincide(u, tema));
  if (!lista.length) {
    // Respaldo estricto: la palabra más larga del tema como palabra del slug
    // («auxiliar» no debe traer «primeros-auxilios»).
    const masLarga = palabras(tema).filter((t) => !GENERICAS.has(t) && t.length >= 6).sort((x, y) => y.length - x.length)[0];
    if (masLarga) lista = cursos.filter((u) => u.split(/[-/]/).some((seg) => seg.startsWith(masLarga.slice(0, -1))));
  }
  return lista.slice(0, 4);
}
function sugerencia(tipo, est, posPond, kws, intencion) {
  const s = [];
  if (tipo === 'mejorar') {
    if (posPond != null && posPond <= 20) s.push('Golpe rápido: ya está en la página 2 de Google; ampliar, cubrir las keywords que faltan y afinar título y respuesta inicial.');
    else if (posPond != null && posPond <= 40) s.push('Mejora media: reescritura parcial, preguntas frecuentes con la cola larga y más enlaces internos.');
    else s.push('Reescritura profunda: está lejos (posición > 40); revisar la intención en la SERP, ampliar y enlazar desde páginas fuertes.');
    if (est.palabras != null && est.palabras < 1000) s.push(`Tiene ${miles(est.palabras)} palabras: se queda corta.`);
    if (est.clinico) s.push('Es contenido de salud: el cambio vuelve a pasar por Karla antes de publicar.');
  }
  if (tipo === 'crear') {
    const fuertes = palabras(kws[0].keyword).filter((t) => !GENERICAS.has(t));
    const existentes = [...articulos.keys()].filter((slug) => !GENERADAS.has(articulos.get(slug).carpeta)
      && fuertes.length && fuertes.every((t) => slug.includes(raiz(t))));
    if (existentes.length) s.push(`Antes de crear, evaluar si se amplía ${existentes.slice(0, 3).map((x) => `/articulos/${x}`).join(', ')} (misma búsqueda: evita canibalizar).`);
  }
  if (tipo === 'ficha') s.push('Ficha de curso: va por el workflow /edvanta-geo-seo (título, H1 y contenido de la ficha).');
  if (tipo === 'consolidar') s.push('Elegir en Search Console la URL más fuerte, fusionar el contenido y redirigir (301) las demás.');
  if (tipo === 'pagina') s.push('Página de la app (hub): va por el workflow /edvanta-geo-seo.');
  if (intencion === 'navigational') s.push('Búsqueda sobre todo navegacional: el primer resultado será el sitio oficial; apuntar al paso a paso y al fragmento destacado.');
  const volTotal = kws.reduce((t, k) => t + k.volumen, 0) || 1;
  const volEmpleo = kws.filter((k) => /\b(empleos?|trabajos?|vacantes?|ofertas?)\b/.test(sinTildes(k.keyword))).reduce((t, k) => t + k.volumen, 0);
  if (volEmpleo / volTotal > 0.5) s.push('Son búsquedas de empleo: Google muestra ofertas y portales (Computrabajo, elempleo). Una guía solo compite si responde requisitos, salario con fuente y dónde buscar; validar con la SERP antes de escribir.');
  return s.join(' ');
}

const grupos = new Map();
for (const k of keywords) {
  const clave = claveDe(k);
  if (!grupos.has(clave)) grupos.set(clave, { clave, keywords: [], temas: new Set(), acciones: new Set() });
  const g = grupos.get(clave);
  g.keywords.push(k);
  if (k.tema) g.temas.add(k.tema);
  if (k.accion) g.acciones.add(k.accion);
}

// ── 4. Métricas y orden ───────────────────────────────────────
const cursos = await fichasDeCurso();
const resultado = [];
for (const g of grupos.values()) {
  const kws = g.keywords.sort((x, y) => y.volumen - x.volumen);
  const acciones = [...g.acciones].join(' · ');
  const tipo = clasificar(g.clave, acciones);
  const est = estadoDe(g.clave);
  const volumen = kws.reduce((s, k) => s + k.volumen, 0);
  const conPos = kws.filter((k) => k.pos);
  const volPos = conPos.reduce((s, k) => s + k.volumen, 0);
  const posPond = volPos ? conPos.reduce((s, k) => s + k.pos * k.volumen, 0) / volPos : null;
  const mejorPos = conPos.length ? Math.min(...conPos.map((k) => k.pos)) : null;
  const conKd = kws.filter((k) => k.kd != null);
  const kd = conKd.length ? conKd.reduce((s, k) => s + k.kd, 0) / conKd.length : null;
  const porIntencion = {};
  for (const k of kws) porIntencion[k.intencion || '—'] = (porIntencion[k.intencion || '—'] || 0) + k.volumen;
  const intencion = Object.entries(porIntencion).sort((x, y) => y[1] - x[1])[0][0];
  let hoy = 0;
  let meta = 0;
  for (const k of kws) {
    const f = FACTOR_INTENCION[k.intencion] ?? 1;
    hoy += k.volumen * ctr(k.pos) * f;
    meta += k.volumen * Math.max(ctr(OBJETIVO[tipo]), ctr(k.pos)) * f;
  }
  const potencial = Math.max(0, meta - hoy);
  const facilidad = tipo === 'crear' || (tipo !== 'mejorar' && posPond == null)
    ? facilidadCrear(kd ?? 20)
    : facilidadMejorar(posPond ?? 100);
  const tema = temaDe(g, est);
  const relac = relacionadas(tema, est.slug);
  const slugPropuesto = tipo === 'crear' ? slugDe(kws[0].keyword) : est.slug;
  resultado.push({
    tipo,
    destino: tipo === 'crear' ? `/articulos/${slugPropuesto}` : (g.clave.startsWith('nuevo:') ? '' : g.clave),
    slugPropuesto,
    provisional: tipo === 'crear',
    tema,
    acciones,
    estado: est.estado,
    carpeta: est.carpeta || '',
    archivo: est.archivo || '',
    palabras: est.palabras ?? null,
    clinico: Boolean(est.clinico),
    revisadoPorKarla: est.revisado ?? null,
    nKeywords: kws.length,
    volumen,
    posPonderada: posPond != null ? Math.round(posPond * 10) / 10 : null,
    mejorPos,
    kdMedio: kd != null ? Math.round(kd) : null,
    intencion,
    clicsHoy: Math.round(hoy),
    clicsMeta: Math.round(meta),
    potencial: Math.round(potencial),
    puntaje: Math.round(potencial * facilidad),
    keywordPrincipal: kws[0].keyword,
    relacionadas: relac.editoriales.slice(0, 6),
    relacionadasGeneradas: relac.generadas,
    cursos: cursosDelTema(cursos, tema),
    sugerencia: sugerencia(tipo, est, posPond, kws, intencion),
    keywords: kws.map((k) => ({ keyword: k.keyword, volumen: k.volumen, kd: k.kd, intencion: k.intencion, pos: k.pos, tipo: k.tipo })),
  });
}
resultado.sort((x, y) => y.puntaje - x.puntaje || y.volumen - x.volumen);
// Lotes de POR_LOTE páginas con un máximo de NUEVAS_POR_LOTE páginas nuevas:
// las mejoras dan resultados antes; las páginas nuevas tardan en indexarse.
// --nuevas-por-lote=0 deja las páginas nuevas «en espera» (por ejemplo, mientras
// rige un plan de recuperación que pide reforzar lo existente antes de publicar más).
const NUEVAS_POR_LOTE = ARGS['nuevas-por-lote'] != null ? Number(ARGS['nuevas-por-lote']) : 2;
// Lotes fijados a mano en seo/articulos/lotes.json: { "1": ["/articulos/a", "/articulos/b"], "2": [...] }.
// Mandan sobre el orden automático, que sigue después del último lote fijado.
const FIJOS = new Map();
const archivoLotes = path.join(SALIDA, 'lotes.json');
if (existsSync(archivoLotes)) {
  for (const [lote, urls] of Object.entries(JSON.parse(readFileSync(archivoLotes, 'utf8')))) {
    if (/^\d+$/.test(lote)) for (const u of urls) FIJOS.set(u, Number(lote));
  }
}
const lotes = Array.from({ length: Math.max(0, ...FIJOS.values()) }, () => ({ total: POR_LOTE, nuevas: NUEVAS_POR_LOTE }));
function asignarLote(tipo) {
  for (let i = 0; ; i++) {
    lotes[i] ||= { total: 0, nuevas: 0 };
    const l = lotes[i];
    if (l.total >= POR_LOTE || (tipo === 'crear' && l.nuevas >= NUEVAS_POR_LOTE)) continue;
    l.total++;
    if (tipo === 'crear') l.nuevas++;
    return i + 1;
  }
}
resultado.forEach((g, i) => {
  g.rank = i + 1;
  if (FIJOS.has(g.destino)) g.lote = FIJOS.get(g.destino);
  else if (g.tipo === 'crear' && NUEVAS_POR_LOTE === 0) g.lote = 'en espera';
  else g.lote = g.tipo === 'mejorar' || g.tipo === 'crear' ? asignarLote(g.tipo) : (g.tipo === 'consolidar' ? 'decidir' : 'GEO/SEO');
});
// Dos páginas nuevas del mismo tema pueden ser una sola: se decide con la SERP.
for (const g of resultado.filter((x) => x.tipo === 'crear')) {
  const gemelas = resultado.filter((x) => x !== g && x.tipo === 'crear' && x.tema && x.tema === g.tema).map((x) => `#${x.rank}`);
  if (gemelas.length) g.sugerencia = `${g.sugerencia} Mismo tema que ${gemelas.join(', ')}: decidir con la SERP si van en una sola página o en varias.`.trim();
}

// ── 5. Salidas ────────────────────────────────────────────────
mkdirSync(SALIDA, { recursive: true });
const HOY = new Date().toISOString().slice(0, 10);
const csvCampo = (v) => {
  const s = v == null ? '' : String(v);
  return /[;"\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
const COLUMNAS = ['rank', 'lote', 'tipo', 'destino', 'tema', 'estado', 'carpeta', 'palabras', 'clinico', 'revisadoPorKarla',
  'nKeywords', 'volumen', 'posPonderada', 'mejorPos', 'kdMedio', 'intencion', 'clicsHoy', 'clicsMeta', 'potencial', 'puntaje',
  'keywordPrincipal', 'keywordsTop', 'relacionadas', 'cursos', 'sugerencia'];
const lineas = [COLUMNAS.join(';')];
for (const g of resultado) {
  const fila = { ...g, keywordsTop: g.keywords.slice(0, 15).map((k) => k.keyword).join(' | '), relacionadas: g.relacionadas.join(' | '), cursos: g.cursos.join(' | ') };
  lineas.push(COLUMNAS.map((c) => csvCampo(fila[c])).join(';'));
}
writeFileSync(path.join(SALIDA, 'backlog.csv'), `﻿${lineas.join('\n')}\n`);

const total = {
  keywords: keywords.length,
  posicionadas: keywords.filter((k) => k.tipo === 'posicionada').length,
  oportunidades: keywords.filter((k) => k.tipo !== 'posicionada').length,
  paginasQuePosicionan: new Set(keywords.filter((k) => k.url).map((k) => k.url)).size,
  porTipo: Object.fromEntries(['mejorar', 'crear', 'ficha', 'pagina', 'consolidar'].map((t) => [t, resultado.filter((g) => g.tipo === t).length])),
  clicsHoy: resultado.reduce((s, g) => s + g.clicsHoy, 0),
  potencial: resultado.reduce((s, g) => s + g.potencial, 0),
};
writeFileSync(path.join(SALIDA, 'backlog.json'), `${JSON.stringify({ generado: HOY, csv: rel(CSV), total, grupos: resultado }, null, 1)}\n`);

const ACCION = { mejorar: 'Mejorar', crear: 'Crear', ficha: 'Ficha', pagina: 'Página', consolidar: 'Consolidar' };
const pos = (g) => (g.mejorPos ? `${g.mejorPos} (pond. ${g.posPonderada})` : '—');
const md = [];
md.push(`# Backlog editorial de Edvanta`, '');
md.push(`Generado el ${HOY} con \`node scripts/seo-backlog-articulos.mjs --csv=${rel(CSV)}\`. Workflow: \`/edvanta-articulos\`.`, '');
md.push(`- **${miles(total.keywords)} keywords**: ${miles(total.posicionadas)} ya posicionadas en ${total.paginasQuePosicionan} páginas y ${miles(total.oportunidades)} oportunidades nuevas.`);
md.push(`- **Páginas destino:** ${total.porTipo.mejorar} para mejorar, ${total.porTipo.crear} por crear, ${total.porTipo.ficha} fichas de curso, ${total.porTipo.pagina} páginas de la app y ${total.porTipo.consolidar} consolidaciones.`);
md.push(`- **Clics estimados hoy:** ~${miles(total.clicsHoy)} al mes. **Potencial estimado** si cada página llega a su objetivo: ~${miles(total.potencial)} clics al mes más.`);
md.push('- El potencial sale de una curva de CTR por posición (objetivo 3 al mejorar y 5 al crear; búsquedas navegacionales x0,3). Sirve para ordenar, no es una promesa de tráfico. «Puntaje» = potencial x facilidad.');
if (FIJOS.size) md.push(`- **Lotes fijados a mano** en \`seo/articulos/lotes.json\`: ${FIJOS.size} páginas. Mandan sobre el orden automático.`);
if (NUEVAS_POR_LOTE === 0) md.push('- **Páginas nuevas en espera** (`--nuevas-por-lote=0`): primero se refuerzan las existentes.');
md.push('');
md.push('## Orden sugerido', '');
md.push('| # | Lote | Acción | Página | KW | Volumen/mes | Mejor pos. | Dificultad | Potencial clics/mes | Puntaje |');
md.push('|---|---|---|---|---|---|---|---|---|---|');
for (const g of resultado.slice(0, 40)) {
  const pagina = g.destino ? `\`${g.destino}\`${g.provisional ? ' (provisional)' : ''}` : g.acciones;
  md.push(`| ${g.rank} | ${g.lote} | ${ACCION[g.tipo]} | ${pagina} | ${g.nKeywords} | ${miles(g.volumen)} | ${pos(g)} | ${g.kdMedio ?? '—'} | ${miles(g.potencial)} | ${miles(g.puntaje)} |`);
}
if (resultado.length > 40) md.push('', `Siguen ${resultado.length - 40} páginas más en \`backlog.csv\`.`);
md.push('', '## Detalle de las primeras 15', '');
for (const g of resultado.slice(0, 15)) {
  md.push(`### ${g.rank}. ${ACCION[g.tipo]} ${g.destino ? `\`${g.destino}\`` : ''}${g.provisional ? ' (slug provisional)' : ''}`);
  md.push(`- **Lote:** ${g.lote} · **Tema:** ${g.tema || '—'} · **Estado:** ${g.estado}${g.carpeta ? ` (${g.carpeta}${g.palabras != null ? `, ${miles(g.palabras)} palabras` : ''})` : ''}${g.revisadoPorKarla ? ' · revisado por Karla' : ''}`);
  md.push(`- **Keyword principal:** ${g.keywordPrincipal} · ${g.nKeywords} keywords, ${miles(g.volumen)} búsquedas al mes, intención ${g.intencion}, mejor posición ${pos(g)}.`);
  md.push(`- **Keywords a cubrir:** ${g.keywords.slice(0, 12).map((k) => `${k.keyword} (${miles(k.volumen)}${k.pos ? `, pos. ${k.pos}` : ''})`).join(' · ')}${g.nKeywords > 12 ? ` · y ${g.nKeywords - 12} más` : ''}`);
  if (g.acciones) md.push(`- **Acción pedida en el CSV:** ${g.acciones}`);
  if (g.relacionadas.length || g.relacionadasGeneradas) md.push(`- **Artículos del mismo tema:** ${g.relacionadas.map((u) => `\`${u}\``).join(', ') || 'ninguno editorial'}${g.relacionadasGeneradas ? ` + ${g.relacionadasGeneradas} de tandas generadas` : ''}`);
  md.push(`- **Cursos para enlazar:** ${g.cursos.length ? g.cursos.map((u) => `\`${u}\``).join(', ') : 'ninguna ficha del tema en sitemap-cursos.xml'}`);
  if (g.sugerencia) md.push(`- **Sugerencia:** ${g.sugerencia}`);
  md.push('');
}
writeFileSync(path.join(SALIDA, 'backlog.md'), `${md.join('\n')}\n`);

console.log(`Backlog: ${resultado.length} páginas destino desde ${miles(total.keywords)} keywords (${rel(CSV)})`);
console.log(`  mejorar ${total.porTipo.mejorar} · crear ${total.porTipo.crear} · fichas ${total.porTipo.ficha} · páginas ${total.porTipo.pagina} · consolidar ${total.porTipo.consolidar}`);
console.log(`  cursos leídos de sitemap-cursos.xml: ${cursos.length}${ARGS['sin-red'] ? ' (--sin-red)' : ''}`);
console.log('  escrito: seo/articulos/backlog.md, backlog.csv y backlog.json');
console.log('\nTop 10:');
for (const g of resultado.slice(0, 10)) {
  console.log(`  ${String(g.rank).padStart(2)}. [${String(g.lote).padEnd(7)}] ${ACCION[g.tipo].padEnd(10)} ${(g.destino || g.acciones).slice(0, 70).padEnd(70)} vol ${miles(g.volumen).padStart(7)} · pot ${miles(g.potencial).padStart(5)} · puntaje ${miles(g.puntaje)}`);
}
