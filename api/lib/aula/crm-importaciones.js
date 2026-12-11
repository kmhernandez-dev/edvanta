/**
 * ============================================================
 *  crm-importaciones.js — Cargar al CRM una lista de contactos
 *  (EDV-CRM-001, «Listas importadas»)
 *
 *  Para personas que se registraron fuera del sistema: un formulario
 *  externo, un evento. Administración sube el CSV y primero ve una vista
 *  previa: cuántas filas entran, cuántas no y por qué. Al confirmar:
 *   · la lista queda en crm_importaciones con su huella SHA-256, cómo se
 *     recogieron los datos (lo escribe quien la carga) y los conteos;
 *   · cada persona queda en crm_contactos_importados con lo que contó al
 *     registrarse y cuándo;
 *   · la carga queda en la bitácora (crm.importar) y el CRM se sincroniza.
 *
 *  UNA LISTA NO DA PERMISO. Sin prueba de qué autorizó cada persona
 *  (Decreto 1377 de 2013, art. 8), nadie de una lista es apto para correo
 *  comercial. El único correo posible es el de la ruta gratuita
 *  (campana-ruta-gratuita.js): entrega lo que la persona pidió y le
 *  pregunta si quiere seguir recibiendo novedades.
 *
 *  NO ENTRAN: correos inválidos o repetidos, quien ya pidió no recibir
 *  correos (correos_bajas) y quien vive en Europa: el RGPD y, en España,
 *  la LSSI (art. 21) exigen consentimiento previo y expreso para el correo
 *  comercial, y no lo podemos probar.
 *
 *  FORMATO. CSV con fila de títulos, separado por comas, punto y coma o
 *  tabulador. Se reconocen: Email o Correo (obligatoria), Nombre,
 *  País/Ciudad (o País y Ciudad por separado), Perfil o Profesión,
 *  Intereses, Segmento, Fecha de registro y Fuente. Las demás columnas se
 *  ignoran. Las fechas sin zona horaria se leen en UTC.
 * ============================================================
 */
import { createHash } from 'node:crypto';
import { audit } from './audit.js';
import { badRequest, bool, conflict, str } from './http.js';
import { normalizarCorreo, sincronizarContactos } from './crm-contactos.js';

export const MAX_FILAS = 5000;
const MAX_TEXTO = 2_000_000;
const LOTE = 500;

const sinTildes = (t) => String(t ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const norma = (t) => sinTildes(t).replace(/[^a-z0-9]+/g, ' ').trim();
const limpio = (t, max = 200) => {
  const s = String(t ?? '').replace(/\s+/g, ' ').trim();
  return s ? s.slice(0, max) : null;
};

// ── CSV ──────────────────────────────────────────────────────

/** Filas del CSV (arreglos de celdas). Admite comillas, saltos dentro de comillas y BOM. */
export function leerCsv(texto) {
  let s = String(texto ?? '');
  if (s.charCodeAt(0) === 0xfeff) s = s.slice(1);
  // El separador: el que más aparece en la fila de títulos.
  const fin = s.search(/\r?\n/);
  const cabecera = fin === -1 ? s : s.slice(0, fin);
  const [separador, veces] = [',', ';', '\t']
    .map((c) => [c, cabecera.split(c).length - 1])
    .sort((a, b) => b[1] - a[1])[0];
  const sep = veces > 0 ? separador : ',';

  const filas = [];
  let fila = [];
  let campo = '';
  let comillas = false;
  const cerrarFila = () => {
    fila.push(campo);
    campo = '';
    if (fila.some((x) => x.trim() !== '')) filas.push(fila);
    fila = [];
  };
  for (let i = 0; i < s.length; i += 1) {
    const ch = s[i];
    if (comillas) {
      if (ch === '"') {
        if (s[i + 1] === '"') { campo += '"'; i += 1; } else comillas = false;
      } else campo += ch;
    } else if (ch === '"') comillas = true;
    else if (ch === sep) { fila.push(campo); campo = ''; }
    else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && s[i + 1] === '\n') i += 1;
      cerrarFila();
    } else campo += ch;
  }
  if (campo !== '' || fila.length) cerrarFila();
  return filas;
}

const TITULOS = {
  correo: ['email', 'e mail', 'correo', 'correo electronico', 'mail'],
  nombre: ['nombre', 'nombres', 'nombre completo', 'name'],
  lugar: ['pais ciudad', 'ciudad pais', 'ubicacion'],
  pais: ['pais', 'country'],
  ciudad: ['ciudad', 'city'],
  perfil: ['perfil', 'profesion', 'ocupacion', 'cargo'],
  intereses: ['intereses originales', 'intereses', 'interes'],
  segmento: ['segmento principal', 'segmento'],
  fecha: ['fecha registro', 'fecha de registro', 'registrado el', 'fecha'],
  fuente: ['fuente', 'origen'],
};

/** Índice de cada columna conocida en la fila de títulos (−1 si no está). */
export function columnasDe(cabecera = []) {
  const claves = cabecera.map(norma);
  return Object.fromEntries(Object.entries(TITULOS).map(([campo, nombres]) => [
    campo,
    nombres.map((n) => claves.indexOf(n)).find((i) => i >= 0) ?? -1,
  ]));
}

// ── País y ciudad ────────────────────────────────────────────
// Primero los de varias palabras: «Costa Rica» antes que cualquier otro.
const PAISES = [
  ['republica dominicana', 'República Dominicana'], ['costa rica', 'Costa Rica'], ['el salvador', 'El Salvador'],
  ['puerto rico', 'Puerto Rico'], ['estados unidos', 'Estados Unidos'], ['paises bajos', 'Países Bajos'],
  ['reino unido', 'Reino Unido'], ['republica checa', 'República Checa'],
  ['colombia', 'Colombia'], ['peru', 'Perú'], ['mexico', 'México'], ['argentina', 'Argentina'], ['chile', 'Chile'],
  ['venezuela', 'Venezuela'], ['ecuador', 'Ecuador'], ['bolivia', 'Bolivia'], ['paraguay', 'Paraguay'],
  ['uruguay', 'Uruguay'], ['guatemala', 'Guatemala'], ['honduras', 'Honduras'], ['nicaragua', 'Nicaragua'],
  ['panama', 'Panamá'], ['cuba', 'Cuba'], ['brasil', 'Brasil'], ['canada', 'Canadá'], ['eeuu', 'Estados Unidos'],
  ['usa', 'Estados Unidos'],
  // Europa: la Unión Europea, el Espacio Económico Europeo, Reino Unido y Suiza.
  ['espana', 'España'], ['spain', 'España'], ['portugal', 'Portugal'], ['francia', 'Francia'], ['italia', 'Italia'],
  ['alemania', 'Alemania'], ['holanda', 'Países Bajos'], ['belgica', 'Bélgica'], ['irlanda', 'Irlanda'],
  ['suiza', 'Suiza'], ['austria', 'Austria'], ['suecia', 'Suecia'], ['noruega', 'Noruega'],
  ['dinamarca', 'Dinamarca'], ['finlandia', 'Finlandia'], ['polonia', 'Polonia'], ['grecia', 'Grecia'],
  ['rumania', 'Rumanía'], ['hungria', 'Hungría'], ['chequia', 'República Checa'], ['eslovaquia', 'Eslovaquia'],
  ['eslovenia', 'Eslovenia'], ['croacia', 'Croacia'], ['bulgaria', 'Bulgaria'], ['luxemburgo', 'Luxemburgo'],
  ['malta', 'Malta'], ['chipre', 'Chipre'], ['estonia', 'Estonia'], ['letonia', 'Letonia'], ['lituania', 'Lituania'],
  ['islandia', 'Islandia'], ['liechtenstein', 'Liechtenstein'], ['inglaterra', 'Reino Unido'], ['escocia', 'Reino Unido'],
];

/** Países donde el correo comercial exige consentimiento previo y probado. */
export const EUROPA = new Set([
  'España', 'Portugal', 'Francia', 'Italia', 'Alemania', 'Países Bajos', 'Bélgica', 'Irlanda', 'Suiza', 'Austria',
  'Suecia', 'Noruega', 'Dinamarca', 'Finlandia', 'Polonia', 'Grecia', 'Rumanía', 'Hungría', 'República Checa',
  'Eslovaquia', 'Eslovenia', 'Croacia', 'Bulgaria', 'Luxemburgo', 'Malta', 'Chipre', 'Estonia', 'Letonia', 'Lituania',
  'Islandia', 'Liechtenstein', 'Reino Unido',
]);

// Ciudades que dicen el país sin nombrarlo. Solo las que no se confunden:
// Cartagena, Córdoba, Valencia o Santiago existen en varios países.
const CIUDADES = [
  [/\b(bogota|medellin|cali|barranquilla|bucaramanga|pereira|manizales|cucuta|ibague|santa marta|villavicencio|monteria|valledupar|sincelejo|popayan|tunja|neiva|chia|itagui|jamundi|envigado|soacha|cundinamarca|antioquia)\b/, 'Colombia'],
  [/\b(madrid|barcelona|sevilla|bilbao|zaragoza|malaga)\b/, 'España'],
];

/**
 * «Perú / Lima», «Heredia, Costa Rica», «Quito Ecuador», «Bogotá D.C» →
 * { pais, ciudad }. Si no se reconoce el país, queda null.
 */
export function lugarDe(texto) {
  const original = limpio(texto, 160);
  if (!original) return { pais: null, ciudad: null };
  const partes = original.split(/\s*[/,|;]\s*|\s*[-–]\s*/).map((p) => p.trim()).filter(Boolean);
  let pais = null;
  const resto = [];
  for (const parte of partes) {
    const n = norma(parte);
    const hallado = !pais && PAISES.find(([k]) => new RegExp(`(^| )${k}( |$)`).test(n));
    if (!hallado) { resto.push(parte); continue; }
    pais = hallado[1];
    // «Quito Ecuador»: lo que queda de la parte sin el país es la ciudad.
    const palabras = parte.split(/\s+/);
    const largo = hallado[0].split(' ').length;
    for (let i = 0; i + largo <= palabras.length; i += 1) {
      if (palabras.slice(i, i + largo).map(norma).join(' ') === hallado[0]) { palabras.splice(i, largo); break; }
    }
    const queda = palabras.join(' ').trim();
    if (queda) resto.push(queda);
  }
  if (!pais) pais = CIUDADES.find(([re]) => re.test(norma(original)))?.[1] || null;
  return { pais, ciudad: limpio(resto.join(', '), 80) };
}

// ── Fechas ───────────────────────────────────────────────────
const DIA = 24 * 60 * 60 * 1000;
const zona = (z) => (z === 'Z' ? 'Z' : `${z.slice(0, 3)}:${z.slice(-2)}`);

/** «2026-05-14 03:46», «2026-05-14», ISO con zona o «14/05/2026» (día/mes). Sin zona: UTC. */
export function fechaDeLista(valor, ahora = new Date()) {
  const t = String(valor ?? '').trim();
  if (!t) return null;
  let d = null;
  let partes = null;
  let m = /^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}):(\d{2})(?::(\d{2})(?:\.\d+)?)?)?\s*(Z|[+-]\d{2}:?\d{2})?$/.exec(t);
  if (m) {
    const [, y, mo, da, h = '00', mi = '00', s = '00', z] = m;
    d = new Date(`${y}-${mo}-${da}T${h}:${mi}:${s}${z ? zona(z) : 'Z'}`);
    partes = z ? null : [y, mo, da];
  } else if ((m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\s+(\d{1,2}):(\d{2}))?$/.exec(t))) {
    const [, da, mo, y, h = '0', mi = '00'] = m;
    d = new Date(Date.UTC(Number(y), Number(mo) - 1, Number(da), Number(h), Number(mi)));
    partes = [y, mo, da];
  }
  if (!d || Number.isNaN(d.getTime())) return null;
  // Sin desbordes: el 31 de febrero no es el 3 de marzo.
  if (partes && (d.getUTCFullYear() !== Number(partes[0]) || d.getUTCMonth() + 1 !== Number(partes[1]) || d.getUTCDate() !== Number(partes[2]))) return null;
  if (d.getUTCFullYear() < 2000 || d.getTime() > ahora.getTime() + DIA) return null;
  return d;
}

// ── Vista previa e importación ───────────────────────────────

export const MOTIVOS_DE_OMISION = Object.freeze({
  correo_invalido: 'Correo vacío o inválido',
  repetido: 'Correo repetido en el archivo',
  europa: 'Vive en Europa (exige consentimiento previo)',
  suprimido: 'Ya pidió no recibir correos',
});

/**
 * Lee el archivo y dice qué entraría, sin escribir nada.
 * @returns {{ archivo, huella, filas, columnas, validas, omitidos, yaEnCrm, nuevos,
 *             porSegmento, porPais, porFuente, sinFecha, yaImportada }}
 */
export async function prepararImportacion(db, { archivo, contenido } = {}, { ahora = new Date() } = {}) {
  const nombre = str(archivo, 'archivo', 'El nombre del archivo', { max: 200 });
  const texto = typeof contenido === 'string' ? contenido : '';
  if (!texto.trim()) throw badRequest('El archivo está vacío.', { field: 'contenido' });
  if (texto.length > MAX_TEXTO) throw badRequest('El archivo pesa más de 2 MB. Divídelo en varias listas.', { field: 'contenido' });
  const [cabecera = [], ...datos] = leerCsv(texto);
  const col = columnasDe(cabecera);
  if (col.correo === -1) throw badRequest('No encontré la columna del correo: ponle de título «Email» o «Correo».', { field: 'contenido' });
  if (datos.length > MAX_FILAS) throw badRequest(`La lista tiene ${datos.length} filas; el máximo por carga es ${MAX_FILAS}.`, { field: 'contenido' });
  const valor = (f, campo) => (col[campo] >= 0 ? f[col[campo]] : null);

  const omitidos = Object.fromEntries(Object.keys(MOTIVOS_DE_OMISION).map((k) => [k, 0]));
  const vistos = new Set();
  const candidatas = [];
  for (const f of datos) {
    const correo = normalizarCorreo(valor(f, 'correo'));
    if (!correo) { omitidos.correo_invalido += 1; continue; }
    if (vistos.has(correo)) { omitidos.repetido += 1; continue; }
    vistos.add(correo);
    const lugar = lugarDe(valor(f, 'lugar'));
    const paisSuelto = limpio(valor(f, 'pais'), 80);
    const pais = (paisSuelto && (lugarDe(paisSuelto).pais || paisSuelto)) || lugar.pais;
    const ciudad = limpio(valor(f, 'ciudad'), 80) || lugar.ciudad;
    if (EUROPA.has(pais)) { omitidos.europa += 1; continue; }
    candidatas.push({
      correo,
      nombre: limpio(valor(f, 'nombre'), 200),
      pais: pais ? pais.slice(0, 80) : null,
      ciudad,
      perfil: limpio(valor(f, 'perfil'), 200),
      intereses: limpio(valor(f, 'intereses'), 500),
      segmento: limpio(valor(f, 'segmento'), 120),
      fuente: limpio(valor(f, 'fuente'), 120),
      registrado_el: fechaDeLista(valor(f, 'fecha'), ahora)?.toISOString() || null,
    });
  }

  // Quien ya pidió no recibir correos no vuelve a entrar por una lista.
  const correos = candidatas.map((c) => c.correo);
  const { rows: bajas } = await db.query('SELECT correo FROM correos_bajas WHERE correo = ANY($1::text[])', [correos]);
  const suprimidos = new Set(bajas.map((b) => b.correo));
  const validas = candidatas.filter((c) => {
    if (!suprimidos.has(c.correo)) return true;
    omitidos.suprimido += 1;
    return false;
  });
  const { rows: existentes } = await db.query(
    'SELECT count(*)::int AS n FROM crm_contactos WHERE correo = ANY($1::text[])',
    [validas.map((v) => v.correo)],
  );
  const huella = createHash('sha256').update(texto).digest('hex');
  const { rows: [previa] } = await db.query('SELECT id, archivo, created_at FROM crm_importaciones WHERE huella = $1', [huella]);
  const cuenta = (campo) => {
    const m = {};
    for (const v of validas) { const k = v[campo] || 'Sin dato'; m[k] = (m[k] || 0) + 1; }
    return m;
  };
  return {
    archivo: nombre,
    huella,
    filas: datos.length,
    columnas: Object.fromEntries(Object.entries(col).filter(([, i]) => i >= 0).map(([k, i]) => [k, String(cabecera[i]).trim()])),
    validas,
    omitidos,
    yaEnCrm: existentes[0].n,
    nuevos: validas.length - existentes[0].n,
    porSegmento: cuenta('segmento'),
    porPais: cuenta('pais'),
    porFuente: cuenta('fuente'),
    sinFecha: validas.filter((v) => !v.registrado_el).length,
    yaImportada: previa ? { id: Number(previa.id), archivo: previa.archivo, el: previa.created_at } : null,
  };
}

function aImportacion(r) {
  return {
    id: Number(r.id),
    archivo: r.archivo,
    origen: r.origen,
    huella: r.huella,
    filas: r.filas,
    importados: r.importados,
    omitidos: r.omitidos || {},
    registradoPor: r.registrado_por_correo || r.registrado_por,
    el: r.created_at,
    personas: r.personas ?? null,
    confirmaron: r.confirmaron ?? null,
    suprimidos: r.suprimidos ?? null,
  };
}

/**
 * Sin `confirmar`: la vista previa. Con `confirmar` y `origen` (cómo se
 * recogieron los datos): guarda la lista, deja la carga en la bitácora y
 * sincroniza el CRM.
 */
export async function importarContactos(db, cuerpo = {}, { actor = null, ip = null, ahora = new Date() } = {}) {
  const confirmar = bool(cuerpo.confirmar, 'confirmar', 'Confirmar', { optional: true, fallback: false });
  const prep = await prepararImportacion(db, cuerpo, { ahora });
  const resumen = {
    archivo: prep.archivo,
    filas: prep.filas,
    importables: prep.validas.length,
    omitidos: prep.omitidos,
    yaEnCrm: prep.yaEnCrm,
    nuevos: prep.nuevos,
    porSegmento: prep.porSegmento,
    porPais: prep.porPais,
    porFuente: prep.porFuente,
    sinFecha: prep.sinFecha,
    columnas: prep.columnas,
    yaImportada: prep.yaImportada,
    motivos: MOTIVOS_DE_OMISION,
  };
  if (!confirmar) {
    return { vistaPrevia: true, ...resumen, muestra: prep.validas.slice(0, 8) };
  }
  const origen = str(cuerpo.origen, 'origen', 'El origen de los datos', { min: 10, max: 500 });
  if (prep.yaImportada) throw conflict(`Esta lista ya se cargó (importación #${prep.yaImportada.id}).`);
  if (!prep.validas.length) throw badRequest('No queda ninguna fila para importar.');

  let importacion;
  try {
    importacion = await db.tx(async (t) => {
      const { rows: [imp] } = await t.query(
        `INSERT INTO crm_importaciones (archivo, huella, origen, filas, importados, omitidos, registrado_por)
         VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
        [prep.archivo, prep.huella, origen, prep.filas, prep.validas.length, JSON.stringify(prep.omitidos),
          actor?.id ? `admin:${actor.id}` : 'sistema'],
      );
      for (let i = 0; i < prep.validas.length; i += LOTE) {
        await t.query(
          `INSERT INTO crm_contactos_importados
             (importacion_id, correo, nombre, pais, ciudad, perfil, intereses, segmento, fuente, registrado_el)
           SELECT $1, x.correo, x.nombre, x.pais, x.ciudad, x.perfil, x.intereses, x.segmento, x.fuente, x.registrado_el
             FROM jsonb_to_recordset($2::jsonb) AS x(correo text, nombre text, pais text, ciudad text, perfil text,
                  intereses text, segmento text, fuente text, registrado_el timestamptz)`,
          [imp.id, JSON.stringify(prep.validas.slice(i, i + LOTE))],
        );
      }
      const fuera = Object.values(prep.omitidos).reduce((a, b) => a + b, 0);
      await audit(t, {
        actor,
        action: 'crm.importar',
        entityType: 'crm_importacion',
        entityId: imp.id,
        summary: `Importó ${prep.validas.length} contactos de «${prep.archivo}»${fuera ? ` (${fuera} filas no entraron)` : ''}`,
        // Solo conteos: los datos de las personas quedan en su tabla, no aquí.
        after: { importacion_id: Number(imp.id), filas: prep.filas, importados: prep.validas.length, omitidos: prep.omitidos, origen },
        ip,
      });
      return imp;
    });
  } catch (e) {
    if (e.code === '23505') throw conflict('Esta lista ya se cargó.');
    throw e;
  }

  // El CRM la muestra ya, sin esperar la vuelta de cada hora.
  let sincronizacion;
  try {
    sincronizacion = await sincronizarContactos(db, { origen: 'manual', actor });
  } catch (e) {
    console.error(JSON.stringify({ level: 'error', msg: 'CRM: no se sincronizó después de importar', error: e.message }));
    sincronizacion = { error: true };
  }
  return { importacion: aImportacion(importacion), sincronizacion, ...resumen };
}

/** Las listas cargadas, con cuántas personas confirmaron el permiso y cuántas se dieron de baja. */
export async function listarImportaciones(db) {
  const { rows } = await db.query(`
    SELECT m.*, u.email AS registrado_por_correo,
           (SELECT count(*) FROM crm_contactos_importados i WHERE i.importacion_id = m.id)::int AS personas,
           (SELECT count(DISTINCT i.correo) FROM crm_contactos_importados i
              JOIN crm_consentimientos k ON k.correo = i.correo AND k.fuente = 'confirmacion' AND k.accion = 'otorga'
             WHERE i.importacion_id = m.id)::int AS confirmaron,
           (SELECT count(DISTINCT i.correo) FROM crm_contactos_importados i
              JOIN correos_bajas b ON b.correo = i.correo
             WHERE i.importacion_id = m.id)::int AS suprimidos
      FROM crm_importaciones m
      LEFT JOIN aula_users u ON m.registrado_por = 'admin:' || u.id::text
     ORDER BY m.created_at DESC, m.id DESC
     LIMIT 100`);
  return rows.map(aImportacion);
}
