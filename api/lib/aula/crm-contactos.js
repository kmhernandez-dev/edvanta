/**
 * ============================================================
 *  crm-contactos.js — CRM de contactos y correos (EDV-CRM-001)
 *
 *  Una ficha por correo con lo que sabemos de esa persona en todo el
 *  sistema, para escribirle solo si lo autorizó y con lo que le sirve.
 *  Documento controlado: docs/crm/CRM-CONTACTOS-Y-CORREOS.md.
 *
 *  FUENTES (se leen; el CRM nunca las modifica):
 *    solicitudes              formularios de Edvanta: rol, profesión, áreas
 *    aula_users               cuentas del aula: cargo, inscripciones, pagos
 *    comunidad_inscripciones  grupos de apoyo: rol (paciente, cuidador…)
 *    contigo_alto_costo       programa Contigo Alto Costo: rol
 *    leads                    suscripciones de Feliz Sin Tiroides
 *    ventas_guias, orders     compras de guías (Hotmart, Mercado Pago)
 *    crm_contactos_importados listas cargadas por administración
 *                             (crm-importaciones.js): perfil y fecha de
 *                             registro. Una lista no da permiso.
 *
 *  PÚBLICO Y PROFESIÓN. Reglas que se leen y se explican: gana lo que la
 *  persona eligió en una lista (rol), luego lo que escribió (profesión,
 *  cargo), luego el contexto y, al final, lo que se deduce de lo que
 *  hizo. Cada ficha guarda de dónde salió su público (publico_fuente).
 *  Administración puede corregirlo: va en columnas *_manual, que la
 *  sincronización no toca, con motivo obligatorio y en la bitácora.
 *
 *  PERMISO. Solo hay permiso de correo comercial si la persona marcó la
 *  casilla de novedades de una marca o lo confirmó con el botón de un
 *  correo (permiso-novedades.js) (Ley 1581 de 2012, art. 9). Cada
 *  permiso y cada revocación queda en crm_consentimientos, un libro que
 *  solo admite inserciones, con la tabla y el registro de origen: es la
 *  prueba de la autorización (Decreto 1377 de 2013, art. 8).
 *
 *  SUPRESIÓN. correos_bajas es la lista que respetan todas las campañas.
 *  Motivos: baja (enlace del correo), rebote permanente, queja (spam) y
 *  solicitud por otro canal. Una baja o una solicitud pierden efecto si
 *  la persona vuelve a autorizar después (igual que en la campaña); un
 *  rebote o una queja, no.
 *
 *  SIN DATOS DE SALUD. «Paciente» o «cuidador» es el público. La
 *  condición, el medicamento o el grupo de apoyo no se copian, ni el
 *  recurso que alguien descargó (puede nombrar un medicamento).
 * ============================================================
 */
import { CANDADOS } from '../candado.js';
import { audit } from './audit.js';
import { badRequest, bool, notFound, oneOf, str } from './http.js';

// ── Diccionarios (iguales a los CHECK de las migraciones 203 y 204) ───
export const PUBLICOS = Object.freeze({
  profesional: 'Profesional',
  estudiante: 'Estudiante',
  institucion: 'Institución',
  paciente: 'Paciente',
  cuidador: 'Cuidador o familiar',
  sin_clasificar: 'Sin clasificar',
});

export const PROFESIONES = Object.freeze({
  quimico_farmaceutico: 'Químico farmacéutico',
  regente: 'Regente de farmacia',
  auxiliar_farmacia: 'Auxiliar o técnico de farmacia',
  medico: 'Medicina',
  enfermeria: 'Enfermería',
  bacteriologia: 'Bacteriología y laboratorio',
  nutricion: 'Nutrición',
  odontologia: 'Odontología',
  psicologia: 'Psicología',
  fisioterapia: 'Fisioterapia',
  otro_salud: 'Otro profesional de la salud',
  docente: 'Docente',
  otro: 'Otra ocupación',
  sin_dato: 'Sin dato',
});

export const MARCAS = Object.freeze({
  edvanta: 'Edvanta',
  'feliz-sin-tiroides': 'Feliz Sin Tiroides',
  contigo: 'Edvanta Contigo',
});

export const FUENTES = Object.freeze({
  solicitudes: 'Formularios de Edvanta',
  aula: 'Cuenta del aula',
  comunidades: 'Grupos de apoyo',
  contigo: 'Contigo Alto Costo',
  leads: 'Feliz Sin Tiroides',
  ventas_guias: 'Compras en Hotmart',
  orders: 'Compras con Mercado Pago',
  importados: 'Listas importadas',
});

export const SUPRESIONES = Object.freeze({
  baja: 'Se dio de baja',
  rebote: 'Rebote permanente',
  queja: 'Lo marcó como spam',
  solicitud: 'Lo pidió por otro canal',
});

export const ESTADOS = Object.freeze({
  aptos: 'Aptos para correo comercial',
  sin_permiso: 'Sin permiso de correo comercial',
  suprimidos: 'Suprimidos',
  equipo: 'Equipo de Edvanta',
});

export const INTERACCIONES = Object.freeze({
  '30': 'Abrió o hizo clic en 30 días',
  '90': 'Abrió o hizo clic en 90 días',
  nunca: 'Recibió correos y nunca abrió',
});

// Fuerza de cada señal de público o profesión: gana la más alta y, si
// empatan, la más reciente.
const INSTITUCION = 85; // pidió una propuesta para su institución
const DECLARADO = 80; // lo eligió en una lista (rol)
const ESCRITO = 60; // lo escribió (profesión, cargo)
const CONTEXTO = 40; // la página desde la que escribió
const INFERIDO = 20; // se deduce de lo que hizo

const PUBLICO_DE_ROL = Object.freeze({
  // solicitudes.rol
  quimico: 'profesional',
  regente: 'profesional',
  auxiliar: 'profesional',
  otro_profesional: 'profesional',
  estudiante: 'estudiante',
  paciente: 'paciente',
  cuidador: 'cuidador',
  // comunidad_inscripciones.rol: «en-estudio» es en proceso de diagnóstico.
  'en-estudio': 'paciente',
  profesional: 'profesional',
});

const PROFESION_DE_ROL = Object.freeze({
  quimico: 'quimico_farmaceutico',
  regente: 'regente',
  auxiliar: 'auxiliar_farmacia',
  otro_profesional: 'otro_salud',
});

const PRIORIDAD_DEL_NOMBRE = ['aula', 'solicitudes', 'comunidades', 'contigo', 'leads', 'ventas_guias', 'orders', 'importados'];

// ── Utilidades ───────────────────────────────────────────────
const CORREO_VALIDO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function normalizarCorreo(valor) {
  const c = String(valor ?? '').trim().toLowerCase();
  return c && c.length <= 254 && CORREO_VALIDO.test(c) ? c : null;
}

const sinTildes = (t) => String(t ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

const limpio = (t, max = 200) => {
  const s = String(t ?? '').replace(/\s+/g, ' ').trim();
  return s ? s.slice(0, max) : null;
};

const aFecha = (v) => {
  if (!v) return null;
  const d = v instanceof Date ? v : new Date(v);
  return Number.isNaN(d.getTime()) ? null : d;
};
const iso = (d) => (d ? d.toISOString() : null);
const masReciente = (...fechas) => fechas.filter(Boolean).reduce((a, b) => (!a || b > a ? b : a), null);
const masAntigua = (...fechas) => fechas.filter(Boolean).reduce((a, b) => (!a || b < a ? b : a), null);
const enOrden = (valores, orden) => orden.filter((k) => valores.has(k));
const especifica = (p) => Boolean(p) && p !== 'otro' && p !== 'sin_dato';

// En SQL: el mismo correo normalizado que en JS (sin espacios a los lados,
// en minúsculas) y la misma validación.
const NORMAL = (col) => `lower(regexp_replace(${col}, '^[[:space:]]+|[[:space:]]+$', '', 'g'))`;
const VALIDO = (col) => `(${NORMAL(col)} ~ '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@]+$' AND char_length(${col}) <= 254)`;

// ── Profesión: texto libre → código ──────────────────────────
const SIN_DATO = /^(n ?a|no aplica|ningun[oa]?|otr[oa]|x|sin dato|no|ninguna de las anteriores)$/;
const ESTUDIANTE = /\bestudiante|\bestudi(o|a|ando)\b|\bpregrado\b|\ben formacion\b|\baprendiz|\bpracticante|\bsemestre\b/;
const PALABRAS_DE_ESTUDIANTE = /\b(estudiante|estudio|estudia|estudiando|pregrado|en formacion|aprendiz|practicante|semestre|ultimo|de|del|en|la|el|y|\d+)\b/g;
// Frases con «farmacéutico» o «médico» que no hablan de la profesión.
const RUIDO = /servicios? farmaceuticos?|industria farmaceutica|laboratorios? farmaceuticos?|empresas? farmaceuticas?|sector farmaceutico|visitador\w*( medic\w*)?|representante\w* (medic\w*|de ventas)|dispositivos? medicos?|equipos? medicos?/g;

function profesionDeTexto(t) {
  if (/\bregen(te|cia)\b/.test(t)) return 'regente';
  if (/enfermer/.test(t)) return 'enfermeria';
  if (/\b(auxiliar|tecnic[oa]|tecnolog[oa]|asistente|dependiente)\b.*\b(farmac|drogu)|\bdroguist|\bdispensador/.test(t)) return 'auxiliar_farmacia';
  const s = t.replace(RUIDO, ' ');
  if (/\bquimic[oa]s?( a)? farmac|(^| )q ?f( |$)|\bfarmaceutic[oa]s?\b/.test(s)) return 'quimico_farmaceutico';
  if (/\bmedic[oa]s?\b|\bmedicina\b/.test(s)) return 'medico';
  if (/bacteriolog|microbiolog|laboratorio clinico/.test(s)) return 'bacteriologia';
  if (/nutricion|dietist/.test(s)) return 'nutricion';
  if (/odontolog|dentist|higienista oral/.test(s)) return 'odontologia';
  if (/psicolog/.test(s)) return 'psicologia';
  if (/fisioterap/.test(s)) return 'fisioterapia';
  if (/\bdocente|\bprofesor|\bcatedratic|\binstructor/.test(s)) return 'docente';
  if (/salud|clinic|hospital|terapeut|terapia|instrumentad|optometr|fonoaudiolog|gerontolog|farmac|drogu|epidemiolog|toxicolog|radiolog|regulatori|invima/.test(t)) return 'otro_salud';
  return 'otro';
}

/**
 * Clasifica una profesión o un cargo escritos a mano.
 * @returns {{ profesion: string, estudiante: boolean }}
 */
export function clasificarOcupacion(texto) {
  const t = sinTildes(texto).replace(/[.,;:()/\\|_+·-]+/g, ' ').replace(/\s+/g, ' ').trim();
  if (!t || SIN_DATO.test(t)) return { profesion: 'sin_dato', estudiante: false };
  const estudiante = ESTUDIANTE.test(t);
  let profesion = profesionDeTexto(t);
  // «Estudiante» a secas no dice qué estudia.
  if (estudiante && profesion === 'otro' && !t.replace(PALABRAS_DE_ESTUDIANTE, ' ').trim()) profesion = 'sin_dato';
  return { profesion, estudiante };
}

// ── Señales: lo que cada fuente dice de una persona ──────────
// { correo, fuente, marca, fecha, actividadEl, nombre, pais, ciudad,
//   publicos: [{valor, prioridad, origen}], profesiones: [...], areas,
//   cuentaAula, equipo, cursos, compras, ultimaCompraEl }

export function senalDeSolicitud(s) {
  const correo = normalizarCorreo(s.correo);
  if (!correo) return null;
  const n = `Solicitud #${s.id}`;
  const ocupacion = clasificarOcupacion([s.profesion, s.cargo].filter(Boolean).join(' · '));
  const publicos = [];
  if (s.tipo === 'propuesta' || s.publico === 'institucion') {
    publicos.push({ valor: 'institucion', prioridad: INSTITUCION, origen: `${n} · propuesta institucional` });
  }
  if (PUBLICO_DE_ROL[s.rol]) publicos.push({ valor: PUBLICO_DE_ROL[s.rol], prioridad: DECLARADO, origen: `${n} · rol elegido` });
  else if (ocupacion.estudiante) publicos.push({ valor: 'estudiante', prioridad: ESCRITO, origen: `${n} · profesión escrita` });
  else if (especifica(ocupacion.profesion)) publicos.push({ valor: 'profesional', prioridad: ESCRITO, origen: `${n} · profesión escrita` });
  else if (s.publico === 'paciente') publicos.push({ valor: 'paciente', prioridad: CONTEXTO, origen: `${n} · página para pacientes` });
  if (!publicos.length) publicos.push({ valor: 'profesional', prioridad: INFERIDO, origen: `${n} · formulario de cursos de Edvanta` });

  const profesiones = [];
  const deRol = PROFESION_DE_ROL[s.rol];
  if (deRol && !(deRol === 'otro_salud' && especifica(ocupacion.profesion))) {
    profesiones.push({ valor: deRol, prioridad: DECLARADO, origen: `${n} · rol elegido` });
  }
  if (ocupacion.profesion !== 'sin_dato') {
    profesiones.push({ valor: ocupacion.profesion, prioridad: ocupacion.profesion === 'otro' ? INFERIDO : ESCRITO, origen: `${n} · profesión escrita` });
  }
  return {
    correo,
    fuente: 'solicitudes',
    marca: 'edvanta',
    fecha: aFecha(s.created_at),
    nombre: limpio(s.nombre),
    pais: limpio(s.pais, 80),
    ciudad: limpio(s.ciudad, 80),
    publicos,
    profesiones,
    areas: Array.isArray(s.areas) ? s.areas : [],
  };
}

export function senalDeUsuario(u) {
  const correo = normalizarCorreo(u.correo ?? u.email);
  if (!correo) return null;
  const ocupacion = clasificarOcupacion(u.job_title);
  const publicos = [];
  if (ocupacion.estudiante) publicos.push({ valor: 'estudiante', prioridad: ESCRITO, origen: 'Aula · cargo escrito' });
  else if (especifica(ocupacion.profesion)) publicos.push({ valor: 'profesional', prioridad: ESCRITO, origen: 'Aula · cargo escrito' });
  else publicos.push({ valor: 'profesional', prioridad: INFERIDO, origen: 'Aula · cuenta de formación' });
  const profesiones = ocupacion.profesion === 'sin_dato'
    ? []
    : [{ valor: ocupacion.profesion, prioridad: ocupacion.profesion === 'otro' ? INFERIDO : ESCRITO, origen: 'Aula · cargo escrito' }];
  return {
    correo,
    fuente: 'aula',
    marca: 'edvanta',
    fecha: aFecha(u.created_at),
    actividadEl: aFecha(u.last_login_at),
    nombre: limpio([u.first_name, u.last_name].filter(Boolean).join(' ')),
    publicos,
    profesiones,
    cuentaAula: true,
    equipo: u.role === 'admin',
    cursos: Number(u.cursos) || 0,
    compras: Number(u.compras) || 0,
    ultimaCompraEl: aFecha(u.ultima_compra),
  };
}

function senalDeRol({ correo, rol, fuente, marca, etiqueta, fecha, actividadEl, nombre, pais, ciudad }) {
  const c = normalizarCorreo(correo);
  if (!c) return null;
  const valor = PUBLICO_DE_ROL[rol];
  return {
    correo: c,
    fuente,
    marca,
    fecha: aFecha(fecha),
    actividadEl: aFecha(actividadEl),
    nombre: limpio(nombre),
    pais: limpio(pais, 80),
    ciudad: limpio(ciudad, 80),
    publicos: valor ? [{ valor, prioridad: DECLARADO, origen: `${etiqueta} · rol elegido` }] : [],
    profesiones: [],
  };
}

export const senalDeComunidad = (c) => senalDeRol({
  correo: c.correo, rol: c.rol, fuente: 'comunidades', marca: 'contigo', etiqueta: 'Grupo de apoyo',
  fecha: c.created_at, actividadEl: c.updated_at, nombre: c.nombre, pais: c.pais, ciudad: c.ciudad,
});

export const senalDeContigo = (r) => senalDeRol({
  correo: r.correo ?? r.email, rol: r.rol, fuente: 'contigo', marca: 'contigo', etiqueta: 'Contigo Alto Costo',
  fecha: r.creado_en, actividadEl: r.actualizado_en, nombre: r.nombre,
});

export function senalDeLead(l) {
  const correo = normalizarCorreo(l.correo ?? l.email);
  if (!correo) return null;
  return {
    correo,
    fuente: 'leads',
    marca: 'feliz-sin-tiroides',
    fecha: aFecha(l.created_at),
    actividadEl: aFecha(l.updated_at),
    nombre: limpio(l.nombre ?? l.name),
    pais: limpio(l.pais ?? l.country, 80),
    publicos: [],
    profesiones: [],
  };
}

/**
 * Una persona de una lista importada: lo que contó al registrarse (perfil)
 * y cuándo. No trae permiso: eso solo sale del libro.
 */
export function senalDeImportado(r) {
  const correo = normalizarCorreo(r.correo);
  if (!correo) return null;
  const n = `Lista importada #${r.importacion_id}`;
  const ocupacion = clasificarOcupacion(r.perfil);
  const publicos = [];
  if (ocupacion.estudiante) publicos.push({ valor: 'estudiante', prioridad: ESCRITO, origen: `${n} · perfil del registro` });
  else if (especifica(ocupacion.profesion)) publicos.push({ valor: 'profesional', prioridad: ESCRITO, origen: `${n} · perfil del registro` });
  else publicos.push({ valor: 'profesional', prioridad: INFERIDO, origen: `${n} · registro de formación profesional` });
  const profesiones = ocupacion.profesion === 'sin_dato'
    ? []
    : [{ valor: ocupacion.profesion, prioridad: ocupacion.profesion === 'otro' ? INFERIDO : ESCRITO, origen: `${n} · perfil del registro` }];
  return {
    correo,
    fuente: 'importados',
    marca: 'edvanta',
    // La fecha en que la persona se registró, no la de la carga de la lista.
    fecha: aFecha(r.registrado_el) || aFecha(r.created_at),
    nombre: limpio(r.nombre),
    pais: limpio(r.pais, 80),
    ciudad: limpio(r.ciudad, 80),
    publicos,
    profesiones,
    areas: r.segmento ? [r.segmento] : [],
  };
}

export function senalDeCompras(f, fuente) {
  const correo = normalizarCorreo(f.correo);
  if (!correo) return null;
  return {
    correo,
    fuente,
    marca: null,
    fecha: aFecha(f.primera),
    nombre: limpio(f.nombre),
    pais: limpio(f.pais, 80),
    publicos: [],
    profesiones: [],
    compras: Number(f.compras) || 0,
    ultimaCompraEl: aFecha(f.ultima),
  };
}

// ── Permiso y supresión ──────────────────────────────────────

/**
 * Lee el libro de una persona en orden y dice qué marcas tienen permiso
 * vigente. «revoca todas» apaga todas; un permiso nuevo enciende su marca.
 */
export function estadoDePermisos(filas = []) {
  const orden = [...filas].sort((a, b) => (aFecha(a.ocurrido_el) - aFecha(b.ocurrido_el)) || (Number(a.id) - Number(b.id)));
  const vigentes = new Map();
  let ultimaOtorga = null;
  for (const f of orden) {
    const el = aFecha(f.ocurrido_el);
    if (f.accion === 'otorga') {
      if (!vigentes.has(f.marca)) vigentes.set(f.marca, el);
      ultimaOtorga = masReciente(ultimaOtorga, el);
    } else if (f.marca === 'todas') {
      vigentes.clear();
    } else {
      vigentes.delete(f.marca);
    }
  }
  const marcas = Object.keys(MARCAS).filter((m) => vigentes.has(m));
  return { marcas, desde: masAntigua(...marcas.map((m) => vigentes.get(m))), ultimaOtorga };
}

export function motivoDeSupresion(origen) {
  return ['rebote', 'queja', 'solicitud'].includes(origen) ? origen : 'baja';
}

/** La fila de correos_bajas de una persona, si sigue vigente. */
export function supresionVigente(baja, ultimaOtorga) {
  if (!baja) return null;
  const motivo = motivoDeSupresion(baja.origen);
  const el = aFecha(baja.created_at) || new Date(0);
  if ((motivo === 'baja' || motivo === 'solicitud') && ultimaOtorga && ultimaOtorga > el) return null;
  return { motivo, el };
}

// ── Consolidación: todas las señales de un correo → una ficha ──
const mejor = (candidatos) => [...candidatos]
  .sort((a, b) => (b.prioridad - a.prioridad) || ((b.fecha?.getTime() ?? 0) - (a.fecha?.getTime() ?? 0)))[0] || null;

function fichaDe(correo, todas, { permiso, baja, interaccion, ultimoEnvio, borradoEl }) {
  // Quien pidió borrar sus datos: solo cuenta lo que llegó después.
  const lista = borradoEl ? todas.filter((s) => s.fecha && s.fecha > borradoEl) : todas;
  const porFecha = [...lista].sort((a, b) => (b.fecha?.getTime() ?? 0) - (a.fecha?.getTime() ?? 0));
  const reciente = (campo) => porFecha.map((s) => s[campo]).find(Boolean) || null;
  const candidatos = (campo) => lista.flatMap((s) => (s[campo] || []).map((c) => ({ ...c, fecha: s.fecha })));

  const publicos = candidatos('publicos');
  const publico = mejor(publicos);
  // Perfiles: el público principal y lo que la persona declaró o escribió;
  // lo deducido solo cuenta si es lo único que hay.
  const perfiles = new Set(publicos.filter((p) => p.prioridad >= ESCRITO).map((p) => p.valor));
  if (publico) perfiles.add(publico.valor);
  const profesion = mejor(candidatos('profesiones'));
  const supresion = supresionVigente(baja, permiso.ultimaOtorga);
  const fechas = lista.map((s) => s.fecha).filter(Boolean);

  return {
    correo,
    nombre: PRIORIDAD_DEL_NOMBRE.map((f) => porFecha.find((s) => s.fuente === f && s.nombre)?.nombre).find(Boolean) || null,
    pais: reciente('pais'),
    ciudad: reciente('ciudad'),
    publico: publico?.valor || 'sin_clasificar',
    publico_fuente: publico?.origen || null,
    perfiles: enOrden(perfiles, Object.keys(PUBLICOS)),
    profesion: profesion?.valor || 'sin_dato',
    areas: [...new Set(lista.flatMap((s) => s.areas || []).map((a) => limpio(a, 80)).filter(Boolean))]
      .sort((a, b) => a.localeCompare(b, 'es')).slice(0, 20),
    marcas: enOrden(new Set(lista.map((s) => s.marca).filter(Boolean)), Object.keys(MARCAS)),
    fuentes: enOrden(new Set(lista.map((s) => s.fuente)), Object.keys(FUENTES)),
    cuenta_aula: lista.some((s) => s.cuentaAula),
    equipo: lista.some((s) => s.equipo),
    cursos_inscritos: Math.max(0, ...lista.map((s) => s.cursos || 0)),
    compras: lista.reduce((n, s) => n + (s.compras || 0), 0),
    ultima_compra_el: iso(masReciente(...lista.map((s) => s.ultimaCompraEl))),
    novedades: permiso.marcas,
    permiso_el: iso(permiso.desde),
    suprimido: supresion?.motivo || null,
    suprimido_el: iso(supresion?.el),
    primera_vez_el: iso(masAntigua(...fechas)),
    ultima_actividad_el: iso(masReciente(
      ...lista.flatMap((s) => [s.fecha, s.actividadEl, s.ultimaCompraEl]), interaccion.apertura, interaccion.clic,
    )),
    ultimo_envio_el: iso(ultimoEnvio),
    ultima_apertura_el: iso(interaccion.apertura),
    ultimo_clic_el: iso(interaccion.clic),
  };
}

/**
 * Agrupa las señales por correo y arma una ficha por persona. Entran
 * también los correos que solo están en el libro de permisos, en las
 * bajas o ya en el CRM (sus columnas de origen se recalculan).
 */
export function consolidar(senales, {
  libro = new Map(), bajas = new Map(), interaccion = new Map(), envios = new Map(), borrados = new Map(), existentes = [],
} = {}) {
  const grupos = new Map();
  const grupo = (correo) => {
    if (!grupos.has(correo)) grupos.set(correo, []);
    return grupos.get(correo);
  };
  for (const s of senales) if (s?.correo) grupo(s.correo).push(s);
  for (const correo of [...libro.keys(), ...bajas.keys(), ...existentes]) grupo(correo);
  return [...grupos].map(([correo, lista]) => fichaDe(correo, lista, {
    permiso: estadoDePermisos(libro.get(correo)),
    baja: bajas.get(correo) || null,
    interaccion: interaccion.get(correo) || {},
    ultimoEnvio: aFecha(envios.get(correo)),
    borradoEl: aFecha(borrados.get(correo)),
  }));
}

// ── Lectura de las fuentes ───────────────────────────────────
const TABLAS = [
  'solicitudes', 'aula_users', 'aula_enrollments', 'aula_certificate_payments', 'comunidad_inscripciones',
  'contigo_alto_costo', 'contigo_alto_costo_autorizaciones', 'leads', 'ventas_guias', 'orders', 'correos_bajas',
  'embudo_correos', 'crm_contactos_importados',
];

async function tablasPresentes(db) {
  const { rows } = await db.query('SELECT n, to_regclass(n) IS NOT NULL AS hay FROM unnest($1::text[]) AS n', [TABLAS]);
  return new Set(rows.filter((r) => r.hay).map((r) => r.n));
}

/**
 * Copia al libro los permisos y revocaciones nuevos de cada fuente.
 * Idempotente: (fuente, fuente_id, marca, acción) es único.
 * @returns cuántas filas nuevas entraron
 */
export async function registrarConsentimientos(db, hay = null) {
  const tablas = hay || await tablasPresentes(db);
  const pasos = [
    ['solicitudes', `
      SELECT ${NORMAL('correo')}, 'edvanta', 'otorga', 'solicitudes', id::text, created_at,
             'Casilla de novedades en un formulario de Edvanta'
        FROM solicitudes WHERE acepta_novedades AND ${VALIDO('correo')}`],
    ['comunidad_inscripciones', `
      SELECT ${NORMAL('correo')}, 'contigo', 'otorga', 'comunidad_inscripciones', id::text, created_at,
             'Casilla de novedades al unirse a un grupo de apoyo'
        FROM comunidad_inscripciones WHERE acepta_novedades AND ${VALIDO('correo')}`],
    // Un mismo registro de leads puede volver a autorizar: cada fecha cuenta.
    ['leads', `
      SELECT ${NORMAL('email')}, 'feliz-sin-tiroides', 'otorga', 'leads',
             id::text || ':' || floor(extract(epoch FROM COALESCE(consent_at, created_at)))::bigint::text,
             COALESCE(consent_at, created_at), 'Autorización en un formulario de Feliz Sin Tiroides'
        FROM leads WHERE consent AND ${VALIDO('email')}`],
    ['contigo_alto_costo_autorizaciones', `
      SELECT ${NORMAL('r.email')}, 'contigo', a.accion, 'contigo_alto_costo_autorizaciones', a.id::text, a.creado_en,
             left('Comunicaciones de Contigo Alto Costo · versión ' || a.version, 300)
        FROM contigo_alto_costo_autorizaciones a
        JOIN contigo_alto_costo r ON r.id = a.registro_id
       WHERE a.finalidad = 'comunicaciones' AND ${VALIDO('r.email')}`],
    ['contigo_alto_costo', `
      SELECT ${NORMAL('email')}, 'contigo', 'revoca', 'contigo_alto_costo', id::text, suprimido_en,
             'Pidió suprimir sus datos de Contigo Alto Costo'
        FROM contigo_alto_costo WHERE suprimido_en IS NOT NULL AND ${VALIDO('email')}`],
    // Las bajas de la persona. Los rebotes no son su voluntad (no van al
    // libro) y las solicitudes ya las anota administración al registrarlas.
    ['correos_bajas', `
      SELECT ${NORMAL('correo')}, 'todas', 'revoca', 'correos_bajas',
             ${NORMAL('correo')} || '@' || floor(extract(epoch FROM created_at) * 1000)::bigint::text, created_at,
             CASE WHEN origen = 'queja' THEN 'Marcó un correo como spam' ELSE 'Se dio de baja de los correos comerciales' END
        FROM correos_bajas WHERE origen NOT IN ('rebote', 'solicitud') AND ${VALIDO('correo')}`],
  ];
  let nuevos = 0;
  for (const [tabla, select] of pasos) {
    if (!tablas.has(tabla)) continue;
    if (tabla === 'contigo_alto_costo_autorizaciones' && !tablas.has('contigo_alto_costo')) continue;
    const { rows } = await db.query(
      `INSERT INTO crm_consentimientos (correo, marca, accion, fuente, fuente_id, ocurrido_el, detalle)
       ${select}
       ON CONFLICT (fuente, fuente_id, marca, accion) DO NOTHING
       RETURNING 1 AS nuevo`,
    );
    nuevos += rows.length;
  }
  return nuevos;
}

const porCorreo = (filas, valor = (f) => f) => {
  const m = new Map();
  for (const f of filas) {
    const c = normalizarCorreo(f.correo);
    if (c) m.set(c, valor(f));
  }
  return m;
};

/** Lee todas las fuentes y devuelve las señales y el contexto para consolidar. */
export async function leerFuentes(db, hay = null) {
  const tablas = hay || await tablasPresentes(db);
  const q = async (tabla, sql) => (tablas.has(tabla) ? (await db.query(sql)).rows : []);
  const senales = [];
  const sumar = (filas, fn) => { for (const f of filas) { const s = fn(f); if (s) senales.push(s); } };

  sumar(await q('solicitudes', `
    SELECT id, tipo, rol, publico, profesion, cargo, areas, nombre, correo, pais, ciudad, created_at
      FROM solicitudes WHERE correo LIKE '%@%'`), senalDeSolicitud);

  if (tablas.has('aula_users')) {
    const cursos = tablas.has('aula_enrollments')
      ? 'SELECT user_id, count(*)::int AS cursos FROM aula_enrollments WHERE withdrawn_at IS NULL GROUP BY user_id'
      : 'SELECT NULL::bigint AS user_id, 0 AS cursos WHERE FALSE';
    const pagos = tablas.has('aula_certificate_payments')
      ? `SELECT user_id, count(*)::int AS compras, max(COALESCE(approved_at, created_at)) AS ultima
           FROM aula_certificate_payments WHERE status = 'aprobado' GROUP BY user_id`
      : 'SELECT NULL::bigint AS user_id, 0 AS compras, NULL::timestamptz AS ultima WHERE FALSE';
    sumar((await db.query(`
      SELECT u.email AS correo, u.first_name, u.last_name, u.role, u.job_title, u.created_at, u.last_login_at,
             COALESCE(e.cursos, 0) AS cursos, COALESCE(p.compras, 0) AS compras, p.ultima AS ultima_compra
        FROM aula_users u
        LEFT JOIN (${cursos}) e ON e.user_id = u.id
        LEFT JOIN (${pagos}) p ON p.user_id = u.id
       WHERE u.deleted_at IS NULL AND NOT u.is_demo`)).rows, senalDeUsuario);
  }

  sumar(await q('comunidad_inscripciones', `
    SELECT correo, nombre, pais, ciudad, rol, created_at, updated_at FROM comunidad_inscripciones`), senalDeComunidad);
  sumar(await q('contigo_alto_costo', `
    SELECT email AS correo, nombre, rol, creado_en, actualizado_en FROM contigo_alto_costo WHERE suprimido_en IS NULL`), senalDeContigo);
  sumar(await q('leads', 'SELECT email AS correo, name AS nombre, country AS pais, created_at, updated_at FROM leads'), senalDeLead);
  sumar(await q('ventas_guias', `
    SELECT comprador_correo AS correo, max(comprador_nombre) AS nombre, max(pais) AS pais, count(*)::int AS compras,
           max(COALESCE(aprobada_el, created_at)) AS ultima, min(COALESCE(aprobada_el, created_at)) AS primera
      FROM ventas_guias WHERE estado = 'aprobada' AND comprador_correo LIKE '%@%' GROUP BY comprador_correo`),
  (f) => senalDeCompras(f, 'ventas_guias'));
  sumar(await q('orders', `
    SELECT email AS correo, count(*)::int AS compras,
           max(COALESCE(date_approved, date_created, logged_at)) AS ultima, min(COALESCE(date_approved, date_created, logged_at)) AS primera
      FROM orders WHERE status = 'approved' AND email LIKE '%@%' GROUP BY email`),
  (f) => senalDeCompras(f, 'orders'));
  // Quien pidió borrar sus datos ya no tiene nada en su fila importada.
  sumar(await q('crm_contactos_importados', `
    SELECT importacion_id, correo, nombre, pais, ciudad, perfil, segmento, registrado_el, created_at
      FROM crm_contactos_importados WHERE datos_borrados_el IS NULL`), senalDeImportado);

  const libro = new Map();
  for (const f of (await db.query('SELECT id, correo, marca, accion, ocurrido_el FROM crm_consentimientos')).rows) {
    if (!libro.has(f.correo)) libro.set(f.correo, []);
    libro.get(f.correo).push(f);
  }
  const bajas = porCorreo(await q('correos_bajas', 'SELECT correo, origen, created_at FROM correos_bajas'));
  const envios = porCorreo(
    await q('embudo_correos', 'SELECT lower(correo) AS correo, max(created_at) AS el FROM embudo_correos WHERE enviado GROUP BY lower(correo)'),
    (f) => f.el,
  );
  const interaccion = porCorreo((await db.query(`
    SELECT correo, max(ocurrido_el) FILTER (WHERE tipo = 'abierto') AS apertura, max(ocurrido_el) FILTER (WHERE tipo = 'clic') AS clic
      FROM crm_correo_eventos WHERE tipo IN ('abierto', 'clic') GROUP BY correo`)).rows,
  (f) => ({ apertura: aFecha(f.apertura), clic: aFecha(f.clic) }));
  const { rows: actuales } = await db.query('SELECT correo, datos_borrados_el FROM crm_contactos');
  const borrados = porCorreo(actuales.filter((c) => c.datos_borrados_el), (c) => c.datos_borrados_el);

  return { senales, libro, bajas, envios, interaccion, borrados, existentes: actuales.map((c) => c.correo) };
}

// ── Guardado por lotes ───────────────────────────────────────
const COLUMNAS = [
  ['correo', 'text'], ['nombre', 'text'], ['pais', 'text'], ['ciudad', 'text'],
  ['publico', 'text'], ['publico_fuente', 'text'], ['perfiles', 'text[]'], ['profesion', 'text'],
  ['areas', 'text[]'], ['marcas', 'text[]'], ['fuentes', 'text[]'], ['cuenta_aula', 'boolean'], ['equipo', 'boolean'],
  ['cursos_inscritos', 'integer'], ['compras', 'integer'], ['ultima_compra_el', 'timestamptz'],
  ['novedades', 'text[]'], ['permiso_el', 'timestamptz'], ['suprimido', 'text'], ['suprimido_el', 'timestamptz'],
  ['primera_vez_el', 'timestamptz'], ['ultima_actividad_el', 'timestamptz'], ['ultimo_envio_el', 'timestamptz'],
  ['ultima_apertura_el', 'timestamptz'], ['ultimo_clic_el', 'timestamptz'],
];
const DEFINICION = COLUMNAS.map(([c, t]) => `${c} ${t}`).join(', ');
const TODAS = COLUMNAS.map(([c]) => c);
const SIN_CORREO = TODAS.slice(1);
const LOTE = 500;

async function guardarFichas(db, fichas) {
  let nuevos = 0;
  let actualizados = 0;
  for (let i = 0; i < fichas.length; i += LOTE) {
    const lote = JSON.stringify(fichas.slice(i, i + LOTE));
    const x = `x AS (SELECT * FROM jsonb_to_recordset($1::jsonb) AS x(${DEFINICION}))`;
    // Solo se tocan las fichas que cambiaron: updated_at dice cuándo cambió algo.
    const { rows: cambiadas } = await db.query(
      `WITH ${x}
       UPDATE crm_contactos c
          SET ${SIN_CORREO.map((k) => `${k} = x.${k}`).join(', ')}, updated_at = NOW()
         FROM x
        WHERE c.correo = x.correo
          AND (${SIN_CORREO.map((k) => `c.${k}`).join(', ')}) IS DISTINCT FROM (${SIN_CORREO.map((k) => `x.${k}`).join(', ')})
       RETURNING c.id`,
      [lote],
    );
    actualizados += cambiadas.length;
    const { rows: insertadas } = await db.query(
      `WITH ${x}
       INSERT INTO crm_contactos (${TODAS.join(', ')})
       SELECT ${TODAS.map((k) => `x.${k}`).join(', ')} FROM x
        WHERE NOT EXISTS (SELECT 1 FROM crm_contactos c WHERE c.correo = x.correo)
       ON CONFLICT (correo) DO NOTHING
       RETURNING id`,
      [lote],
    );
    nuevos += insertadas.length;
  }
  return { nuevos, actualizados };
}

/**
 * Una vuelta completa: permisos nuevos al libro, lectura de las fuentes,
 * consolidación y guardado. Todo en una transacción y un proceso a la vez
 * (candado de PostgreSQL). Las vueltas programadas se saltan si otra
 * terminó hace menos de 10 minutos (hay varios procesos de la API).
 */
export async function sincronizarContactos(db, { origen = 'programada', actor = null } = {}) {
  return db.tx(async (t) => {
    const { rows: [candado] } = await t.query('SELECT pg_try_advisory_xact_lock($1::bigint) AS ok', [CANDADOS.CRM]);
    if (!candado.ok) return { ocupado: true };
    if (origen === 'programada') {
      const { rows: [r] } = await t.query(
        "SELECT count(*)::int AS n FROM crm_sincronizaciones WHERE fin_el > NOW() - interval '10 minutes'",
      );
      if (r.n > 0) return { reciente: true };
    }
    const inicio = new Date();
    const hay = await tablasPresentes(t);
    const permisosNuevos = await registrarConsentimientos(t, hay);
    const datos = await leerFuentes(t, hay);
    const fichas = consolidar(datos.senales, datos);
    const { nuevos, actualizados } = await guardarFichas(t, fichas);
    const { rows: [c] } = await t.query(
      'SELECT count(*)::int AS contactos, count(*) FILTER (WHERE apto)::int AS aptos FROM crm_contactos',
    );
    const resultado = { contactos: c.contactos, nuevos, actualizados, permisos_nuevos: permisosNuevos, aptos: c.aptos };
    await t.query(
      `INSERT INTO crm_sincronizaciones (origen, actor_id, inicio_el, contactos, nuevos, actualizados, permisos_nuevos, aptos)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
      [origen, actor?.id ?? null, inicio, c.contactos, nuevos, actualizados, permisosNuevos, c.aptos],
    );
    return resultado;
  });
}

// ── Consultas para administración ────────────────────────────
const POR_PAGINA = 50;

function aContacto(r) {
  return {
    id: Number(r.id),
    codigo: r.codigo,
    correo: r.correo,
    nombre: r.nombre,
    pais: r.pais,
    ciudad: r.ciudad,
    publico: r.publico_efectivo,
    publicoCalculado: r.publico,
    publicoManual: r.publico_manual,
    publicoFuente: r.publico_fuente,
    perfiles: r.perfiles_efectivos || [],
    profesion: r.profesion_efectiva,
    profesionCalculada: r.profesion,
    profesionManual: r.profesion_manual,
    areas: r.areas || [],
    marcas: r.marcas || [],
    fuentes: r.fuentes || [],
    cuentaAula: r.cuenta_aula,
    equipo: r.equipo,
    cursosInscritos: r.cursos_inscritos,
    compras: r.compras,
    ultimaCompraEl: r.ultima_compra_el,
    novedades: r.novedades || [],
    permisoEl: r.permiso_el,
    suprimido: r.suprimido,
    suprimidoEl: r.suprimido_el,
    apto: r.apto,
    primeraVezEl: r.primera_vez_el,
    ultimaActividadEl: r.ultima_actividad_el,
    ultimoEnvioEl: r.ultimo_envio_el,
    ultimaAperturaEl: r.ultima_apertura_el,
    ultimoClicEl: r.ultimo_clic_el,
    etiquetas: r.etiquetas || [],
    notas: r.notas,
    datosBorradosEl: r.datos_borrados_el,
    actualizadoEl: r.updated_at,
  };
}

const escaparLike = (t) => t.replace(/[\\%_]/g, (c) => `\\${c}`);

/** Filtros de la lista, del CSV y de la audiencia, validados. */
export function filtrosSql(f = {}) {
  const condiciones = [];
  const params = [];
  const p = (v) => { params.push(v); return `$${params.length}`; };
  const valor = (k) => (f[k] === undefined || f[k] === null || f[k] === '' ? null : String(f[k]));

  const q = valor('q');
  if (q) {
    const patron = p(`%${escaparLike(q.trim().slice(0, 100))}%`);
    condiciones.push(`(correo ILIKE ${patron} OR nombre ILIKE ${patron} OR codigo ILIKE ${patron})`);
  }
  const publico = oneOf(valor('publico'), 'publico', 'El público', Object.keys(PUBLICOS), { optional: true });
  if (publico) condiciones.push(`perfiles_efectivos @> ARRAY[${p(publico)}]::text[]`);
  const profesion = oneOf(valor('profesion'), 'profesion', 'La profesión', Object.keys(PROFESIONES), { optional: true });
  if (profesion) condiciones.push(`profesion_efectiva = ${p(profesion)}`);
  const marca = oneOf(valor('marca'), 'marca', 'La marca', Object.keys(MARCAS), { optional: true });
  if (marca) condiciones.push(`novedades @> ARRAY[${p(marca)}]::text[]`);
  const fuente = oneOf(valor('fuente'), 'fuente', 'La fuente', Object.keys(FUENTES), { optional: true });
  if (fuente) condiciones.push(`fuentes @> ARRAY[${p(fuente)}]::text[]`);
  const estado = oneOf(valor('estado'), 'estado', 'El estado', Object.keys(ESTADOS), { optional: true });
  if (estado === 'aptos') condiciones.push('apto');
  if (estado === 'sin_permiso') condiciones.push('suprimido IS NULL AND cardinality(novedades) = 0');
  if (estado === 'suprimidos') condiciones.push('suprimido IS NOT NULL');
  if (estado === 'equipo') condiciones.push('equipo');
  const interaccion = oneOf(valor('interaccion'), 'interaccion', 'La interacción', Object.keys(INTERACCIONES), { optional: true });
  if (interaccion === 'nunca') {
    condiciones.push('ultimo_envio_el IS NOT NULL AND ultima_apertura_el IS NULL AND ultimo_clic_el IS NULL');
  } else if (interaccion) {
    condiciones.push(`GREATEST(ultima_apertura_el, ultimo_clic_el) >= NOW() - make_interval(days => ${p(Number(interaccion))}::int)`);
  }
  const etiqueta = valor('etiqueta');
  if (etiqueta) condiciones.push(`etiquetas @> ARRAY[${p(etiqueta.trim().toLowerCase().slice(0, 40))}]::text[]`);
  const area = valor('area');
  if (area) condiciones.push(`${p(area.trim().slice(0, 80))} = ANY(areas)`);

  return { where: condiciones.length ? `WHERE ${condiciones.join(' AND ')}` : '', params };
}

export async function listarContactos(db, f = {}) {
  const { where, params } = filtrosSql(f);
  const pagina = Math.max(1, Math.min(10_000, Number.parseInt(f.pagina, 10) || 1));
  const { rows } = await db.query(
    `SELECT *, count(*) OVER()::int AS total_filtrado FROM crm_contactos ${where}
      ORDER BY ultima_actividad_el DESC NULLS LAST, id DESC
      LIMIT ${POR_PAGINA} OFFSET ${(pagina - 1) * POR_PAGINA}`,
    params,
  );
  let total = rows[0]?.total_filtrado ?? 0;
  if (!rows.length && pagina > 1) {
    const { rows: [c] } = await db.query(`SELECT count(*)::int AS n FROM crm_contactos ${where}`, params);
    total = c.n;
  }
  return { contactos: rows.map(aContacto), total, pagina, porPagina: POR_PAGINA, hayMas: pagina * POR_PAGINA < total };
}

const conteo = (filas) => Object.fromEntries(filas.map((f) => [f.clave, f]));

/** Estadísticas de cada correo del embudo y de cada campaña (últimos 180 días). */
export async function estadisticasDeCampanas(db) {
  const { rows } = await db.query(`
    SELECT e.plantilla,
           CASE WHEN e.plantilla LIKE 'campana-%' THEN e.clave ELSE '' END AS clave,
           count(DISTINCT e.id) FILTER (WHERE e.enviado)::int AS enviados,
           count(DISTINCT e.id) FILTER (WHERE e.enviado AND e.resend_id IS NOT NULL)::int AS rastreables,
           count(DISTINCT e.id) FILTER (WHERE ev.tipo = 'entregado')::int AS entregados,
           count(DISTINCT e.id) FILTER (WHERE ev.tipo = 'abierto')::int AS abiertos,
           count(DISTINCT e.id) FILTER (WHERE ev.tipo = 'clic')::int AS clics,
           count(DISTINCT e.id) FILTER (WHERE ev.tipo = 'rebote')::int AS rebotes,
           count(DISTINCT e.id) FILTER (WHERE ev.tipo = 'queja')::int AS quejas,
           count(DISTINCT e.id) FILTER (WHERE b.correo IS NOT NULL)::int AS bajas,
           min(e.created_at) AS desde,
           max(e.created_at) AS hasta
      FROM embudo_correos e
      LEFT JOIN crm_correo_eventos ev ON e.resend_id IS NOT NULL AND ev.resend_id = e.resend_id
      LEFT JOIN correos_bajas b ON b.correo = e.correo AND b.created_at >= e.created_at AND b.origen NOT IN ('rebote', 'queja')
     WHERE e.created_at >= NOW() - interval '180 days'
     GROUP BY 1, 2
     ORDER BY max(e.created_at) DESC
     LIMIT 60`);
  return rows;
}

export async function resumenCrm(db) {
  // Una consulta tras otra: una visita al panel no acapara conexiones.
  const uno = async (sql, params) => (await db.query(sql, params)).rows;
  const [totales] = await uno(`
    SELECT count(*)::int AS total, count(*) FILTER (WHERE apto)::int AS aptos,
           count(*) FILTER (WHERE suprimido IS NOT NULL)::int AS suprimidos,
           count(*) FILTER (WHERE suprimido IS NULL AND cardinality(novedades) = 0)::int AS sin_permiso,
           count(*) FILTER (WHERE equipo)::int AS equipo
      FROM crm_contactos`);
  const publicos = await uno('SELECT publico_efectivo AS clave, count(*)::int AS total, count(*) FILTER (WHERE apto)::int AS aptos FROM crm_contactos GROUP BY 1');
  const profesiones = await uno('SELECT profesion_efectiva AS clave, count(*)::int AS total, count(*) FILTER (WHERE apto)::int AS aptos FROM crm_contactos GROUP BY 1');
  const marcas = await uno(`
    SELECT m AS clave, count(*) FILTER (WHERE m = ANY(c.marcas))::int AS contactos,
           count(*) FILTER (WHERE m = ANY(c.novedades))::int AS con_permiso,
           count(*) FILTER (WHERE m = ANY(c.novedades) AND c.apto)::int AS aptos
      FROM crm_contactos c CROSS JOIN unnest($1::text[]) AS m GROUP BY m`, [Object.keys(MARCAS)]);
  const fuentes = await uno('SELECT f AS clave, count(*)::int AS total FROM crm_contactos CROSS JOIN unnest(fuentes) AS f GROUP BY f');
  const supresiones = await uno('SELECT suprimido AS clave, count(*)::int AS total FROM crm_contactos WHERE suprimido IS NOT NULL GROUP BY 1');
  const [sincronizacion] = await uno(`
    SELECT origen, inicio_el, fin_el, contactos, nuevos, actualizados, permisos_nuevos, aptos
      FROM crm_sincronizaciones ORDER BY fin_el DESC LIMIT 1`);
  const eventos = await uno(`
    SELECT tipo AS clave, count(*)::int AS eventos, count(DISTINCT correo)::int AS personas
      FROM crm_correo_eventos WHERE ocurrido_el >= NOW() - interval '30 days' GROUP BY tipo`);
  const [ultimo] = await uno('SELECT max(registrado_el) AS el FROM crm_correo_eventos');
  const campanas = await estadisticasDeCampanas(db);
  return {
    totales,
    porPublico: conteo(publicos),
    porProfesion: conteo(profesiones),
    porMarca: conteo(marcas),
    porFuente: conteo(fuentes),
    porSupresion: conteo(supresiones),
    ultimaSincronizacion: sincronizacion || null,
    eventos30: conteo(eventos),
    ultimoEventoEl: ultimo?.el || null,
    campanas,
    etiquetas: {
      publicos: PUBLICOS, profesiones: PROFESIONES, marcas: MARCAS, fuentes: FUENTES,
      supresiones: SUPRESIONES, estados: ESTADOS, interacciones: INTERACCIONES,
    },
  };
}

async function contactoPorId(db, id, { bloquear = false } = {}) {
  const { rows } = await db.query(`SELECT * FROM crm_contactos WHERE id = $1${bloquear ? ' FOR UPDATE' : ''}`, [id]);
  if (!rows.length) throw notFound('Este contacto no existe.');
  return rows[0];
}

export async function detalleContacto(db, id) {
  const c = await contactoPorId(db, id);
  const uno = async (sql, params) => (await db.query(sql, params)).rows;
  const permisos = await uno(`
    SELECT id, marca, accion, fuente, fuente_id, ocurrido_el, registrado_el, registrado_por, detalle, evidencia
      FROM crm_consentimientos WHERE correo = $1 ORDER BY ocurrido_el DESC, id DESC LIMIT 200`, [c.correo]);
  // De qué listas importadas viene: es parte de la prueba del origen del dato.
  const listas = await uno(`
    SELECT i.importacion_id, m.archivo, m.origen, m.created_at AS cargada_el, i.registrado_el, i.fuente,
           i.segmento, i.perfil, i.datos_borrados_el
      FROM crm_contactos_importados i JOIN crm_importaciones m ON m.id = i.importacion_id
     WHERE i.correo = $1 ORDER BY m.created_at DESC, i.id DESC LIMIT 20`, [c.correo]);
  const bajas = await uno('SELECT origen, created_at FROM correos_bajas WHERE correo = $1', [c.correo]);
  const envios = await uno(`
    SELECT id, plantilla, clave, detalle, enviado, resend_id, created_at
      FROM embudo_correos WHERE correo = $1 ORDER BY created_at DESC LIMIT 100`, [c.correo]);
  const eventos = await uno(`
    SELECT tipo, asunto, enlace, campana, detalle, resend_id, ocurrido_el
      FROM crm_correo_eventos WHERE correo = $1 ORDER BY ocurrido_el DESC, id DESC LIMIT 200`, [c.correo]);
  const cambios = await uno(`
    SELECT action, summary, reason, actor_email, before_data, after_data, created_at
      FROM aula_audit_log WHERE entity_type = 'crm_contacto' AND entity_id = $1
     ORDER BY created_at DESC LIMIT 50`, [id]);
  return {
    contacto: aContacto(c),
    permisos: permisos.map((p) => ({
      id: Number(p.id), marca: p.marca, accion: p.accion, fuente: p.fuente, fuenteId: p.fuente_id,
      ocurridoEl: p.ocurrido_el, registradoEl: p.registrado_el, registradoPor: p.registrado_por, detalle: p.detalle,
      evidencia: p.evidencia || null,
    })),
    listas: listas.map((l) => ({
      importacionId: Number(l.importacion_id), archivo: l.archivo, origen: l.origen, cargadaEl: l.cargada_el,
      registradoEl: l.registrado_el, fuente: l.fuente, segmento: l.segmento, perfil: l.perfil,
      datosBorradosEl: l.datos_borrados_el,
    })),
    baja: bajas[0] ? { origen: bajas[0].origen, motivo: motivoDeSupresion(bajas[0].origen), el: bajas[0].created_at } : null,
    envios: envios.map((e) => ({
      id: Number(e.id), plantilla: e.plantilla, clave: e.clave, detalle: e.detalle, enviado: e.enviado,
      rastreable: Boolean(e.resend_id), el: e.created_at,
    })),
    eventos: eventos.map((e) => ({
      tipo: e.tipo, asunto: e.asunto, enlace: e.enlace, campana: e.campana, detalle: e.detalle, el: e.ocurrido_el,
    })),
    cambios: cambios.map((a) => ({
      accion: a.action, resumen: a.summary, motivo: a.reason, actor: a.actor_email,
      antes: a.before_data, despues: a.after_data, el: a.created_at,
    })),
  };
}

const ETIQUETA = /^[a-z0-9áéíóúüñ][a-z0-9áéíóúüñ -]{0,39}$/;

function etiquetasDe(valor) {
  const lista = Array.isArray(valor) ? valor : String(valor ?? '').split(',');
  const limpias = [...new Set(lista.map((e) => String(e ?? '').trim().toLowerCase().replace(/\s+/g, ' ')).filter(Boolean))];
  if (limpias.length > 20) throw badRequest('Máximo 20 etiquetas por contacto.', { field: 'etiquetas' });
  const mala = limpias.find((e) => !ETIQUETA.test(e));
  if (mala) throw badRequest(`La etiqueta «${mala.slice(0, 40)}» solo admite letras, números, espacios y guiones (hasta 40).`, { field: 'etiquetas' });
  return limpias.sort((a, b) => a.localeCompare(b, 'es'));
}

const motivoDe = (v) => str(v, 'motivo', 'El motivo', { min: 5, max: 300 });
const lo = (c) => ({
  publico_manual: c.publico_manual, profesion_manual: c.profesion_manual, etiquetas: c.etiquetas || [], notas: c.notas,
});

/**
 * Corrección manual: público, profesión, etiquetas y notas. Exige motivo y
 * deja antes y después en la bitácora. Vacío ('') quita la corrección.
 */
export async function actualizarContacto(db, id, cambios = {}, { actor = null, ip = null } = {}) {
  const motivo = motivoDe(cambios.motivo);
  const nuevos = {};
  if (cambios.publicoManual !== undefined) {
    nuevos.publico_manual = oneOf(cambios.publicoManual || null, 'publicoManual', 'El público',
      Object.keys(PUBLICOS).filter((k) => k !== 'sin_clasificar'), { optional: true });
  }
  if (cambios.profesionManual !== undefined) {
    nuevos.profesion_manual = oneOf(cambios.profesionManual || null, 'profesionManual', 'La profesión',
      Object.keys(PROFESIONES).filter((k) => k !== 'sin_dato'), { optional: true });
  }
  if (cambios.etiquetas !== undefined) nuevos.etiquetas = etiquetasDe(cambios.etiquetas);
  if (cambios.notas !== undefined) nuevos.notas = str(cambios.notas, 'notas', 'La nota', { optional: true, max: 2000 });

  return db.tx(async (t) => {
    const antes = await contactoPorId(t, id, { bloquear: true });
    const distintos = Object.keys(nuevos).filter((k) => JSON.stringify(nuevos[k] ?? null) !== JSON.stringify(antes[k] ?? (k === 'etiquetas' ? [] : null)));
    if (!distintos.length) throw badRequest('No hay nada que cambiar.');
    const { rows: [despues] } = await t.query(
      `UPDATE crm_contactos SET ${distintos.map((k, i) => `${k} = $${i + 2}`).join(', ')}, updated_at = NOW()
        WHERE id = $1 RETURNING *`,
      [id, ...distintos.map((k) => nuevos[k])],
    );
    await audit(t, {
      actor,
      action: 'crm.contacto_corregir',
      entityType: 'crm_contacto',
      entityId: id,
      summary: `Contacto ${antes.codigo} corregido: ${distintos.join(', ')}`,
      before: Object.fromEntries(distintos.map((k) => [k, lo(antes)[k]])),
      after: Object.fromEntries(distintos.map((k) => [k, lo(despues)[k]])),
      reason: motivo,
      ip,
    });
    return aContacto(despues);
  });
}

/**
 * La persona pidió por otro canal no recibir más correos comerciales (y,
 * si lo pidió, que se borren sus datos). Entra a correos_bajas, se apaga
 * su casilla de novedades como en la baja de un clic, queda en el libro
 * con quien lo registró y en la bitácora. Con borrarDatos, el CRM deja
 * solo el correo y la supresión: la bitácora no guarda los datos borrados.
 */
export async function suprimirContacto(db, id, cuerpo = {}, { actor = null, ip = null } = {}) {
  const motivo = motivoDe(cuerpo.motivo);
  const borrarDatos = bool(cuerpo.borrarDatos, 'borrarDatos', 'Borrar los datos', { optional: true, fallback: false });
  return db.tx(async (t) => {
    const antes = await contactoPorId(t, id, { bloquear: true });
    const ahora = new Date();
    await t.query(
      `INSERT INTO correos_bajas (correo, origen) VALUES ($1, 'solicitud')
       ON CONFLICT (correo) DO UPDATE SET origen = 'solicitud', created_at = NOW()
        WHERE correos_bajas.origen NOT IN ('rebote', 'queja')`,
      [antes.correo],
    );
    const { rows: [baja] } = await t.query('SELECT origen, created_at FROM correos_bajas WHERE correo = $1', [antes.correo]);
    await t.query(
      "UPDATE solicitudes SET acepta_novedades = FALSE, updated_at = NOW() WHERE lower(correo) = $1 AND acepta_novedades",
      [antes.correo],
    );
    await t.query(
      'UPDATE comunidad_inscripciones SET acepta_novedades = FALSE, updated_at = NOW() WHERE correo = $1 AND acepta_novedades',
      [antes.correo],
    );
    await t.query(
      `INSERT INTO crm_consentimientos (correo, marca, accion, fuente, fuente_id, ocurrido_el, registrado_por, detalle)
       VALUES ($1, 'todas', 'revoca', 'administracion', $2, $3, $4, $5)`,
      [
        antes.correo, `${id}:${ahora.getTime()}`, ahora, actor?.id ? `admin:${actor.id}` : 'sistema',
        borrarDatos ? 'Pidió no recibir correos y borrar sus datos' : 'Pidió no recibir correos comerciales',
      ],
    );
    // Sus filas de listas importadas quedan sin datos (el correo se queda:
    // es lo que hace respetar la supresión).
    if (borrarDatos) {
      await t.query(
        `UPDATE crm_contactos_importados
            SET nombre = NULL, pais = NULL, ciudad = NULL, perfil = NULL, intereses = NULL, segmento = NULL,
                fuente = NULL, registrado_el = NULL, datos_borrados_el = $2
          WHERE correo = $1 AND datos_borrados_el IS NULL`,
        [antes.correo, ahora],
      );
    }
    const motivoSupresion = motivoDeSupresion(baja.origen);
    const borrado = borrarDatos
      ? `, nombre = NULL, pais = NULL, ciudad = NULL, notas = NULL, etiquetas = '{}', publico_manual = NULL,
         profesion_manual = NULL, publico = 'sin_clasificar', publico_fuente = NULL, perfiles = '{}',
         profesion = 'sin_dato', areas = '{}', datos_borrados_el = $4`
      : '';
    const { rows: [despues] } = await t.query(
      `UPDATE crm_contactos SET suprimido = $2, suprimido_el = $3, novedades = '{}', permiso_el = NULL,
              updated_at = NOW()${borrado}
        WHERE id = $1 RETURNING *`,
      borrarDatos ? [id, motivoSupresion, baja.created_at, ahora] : [id, motivoSupresion, baja.created_at],
    );
    await audit(t, {
      actor,
      action: 'crm.contacto_suprimir',
      entityType: 'crm_contacto',
      entityId: id,
      summary: `Contacto ${antes.codigo} dado de baja por solicitud${borrarDatos ? ' y con sus datos borrados' : ''}`,
      // Sin nombre ni notas: si pidió borrarlos, tampoco quedan aquí.
      before: { suprimido: antes.suprimido, novedades: antes.novedades },
      after: { suprimido: despues.suprimido, novedades: despues.novedades, datos_borrados: borrarDatos },
      reason: motivo,
      ip,
    });
    return aContacto(despues);
  });
}

// ── CSV ──────────────────────────────────────────────────────
const celda = (v) => {
  let t = Array.isArray(v) ? v.join(' | ') : v instanceof Date ? v.toISOString() : String(v ?? '');
  // Evita que Excel ejecute fórmulas escritas en un nombre o una nota.
  if (/^[=+\-@\t\r]/.test(t)) t = `'${t}`;
  return /[",\n;]/.test(t) ? `"${t.replaceAll('"', '""')}"` : t;
};
const fechaCsv = (v) => (v ? new Date(v).toISOString() : '');

/** La lista filtrada en CSV (Excel). Queda en la bitácora: son datos personales. */
export async function contactosCsv(db, f = {}, { actor = null, ip = null } = {}) {
  const { where, params } = filtrosSql(f);
  const { rows } = await db.query(
    `SELECT * FROM crm_contactos ${where} ORDER BY ultima_actividad_el DESC NULLS LAST, id DESC LIMIT 50000`,
    params,
  );
  const columnas = [
    ['codigo', (c) => c.codigo], ['correo', (c) => c.correo], ['nombre', (c) => c.nombre],
    ['pais', (c) => c.pais], ['ciudad', (c) => c.ciudad],
    ['publico', (c) => PUBLICOS[c.publico_efectivo]], ['perfiles', (c) => (c.perfiles_efectivos || []).map((p) => PUBLICOS[p])],
    ['profesion', (c) => PROFESIONES[c.profesion_efectiva]], ['areas', (c) => c.areas],
    ['marcas', (c) => (c.marcas || []).map((m) => MARCAS[m])],
    ['permiso_correo_comercial', (c) => (c.novedades || []).map((m) => MARCAS[m])], ['permiso_desde', (c) => fechaCsv(c.permiso_el)],
    ['apto', (c) => (c.apto ? 'si' : 'no')], ['suprimido', (c) => (c.suprimido ? SUPRESIONES[c.suprimido] : '')],
    ['suprimido_el', (c) => fechaCsv(c.suprimido_el)],
    ['fuentes', (c) => (c.fuentes || []).map((x) => FUENTES[x])], ['cuenta_aula', (c) => (c.cuenta_aula ? 'si' : 'no')],
    ['cursos_inscritos', (c) => c.cursos_inscritos], ['compras', (c) => c.compras], ['ultima_compra', (c) => fechaCsv(c.ultima_compra_el)],
    ['ultimo_envio', (c) => fechaCsv(c.ultimo_envio_el)], ['ultima_apertura', (c) => fechaCsv(c.ultima_apertura_el)],
    ['ultimo_clic', (c) => fechaCsv(c.ultimo_clic_el)], ['etiquetas', (c) => c.etiquetas],
    ['primera_vez', (c) => fechaCsv(c.primera_vez_el)], ['ultima_actividad', (c) => fechaCsv(c.ultima_actividad_el)],
  ];
  const csv = [columnas.map(([n]) => n), ...rows.map((c) => columnas.map(([, fn]) => fn(c)))]
    .map((linea) => linea.map(celda).join(','))
    .join('\n');
  const usados = Object.entries(f).filter(([k, v]) => v && k !== 'pagina').map(([k, v]) => `${k}=${String(v).slice(0, 40)}`);
  await audit(db, {
    actor,
    action: 'crm.exportar',
    entityType: 'crm_contacto',
    summary: `Exportó ${rows.length} contactos del CRM${usados.length ? ` (${usados.join(', ')})` : ''}`,
    ip,
  });
  return { csv, filas: rows.length };
}

// ── Audiencia para una campaña ───────────────────────────────

/**
 * A quién se le puede escribir un correo comercial de una marca: apto,
 * con permiso vigente de esa marca y, si se piden, solo ciertos públicos,
 * profesiones, áreas o quien abrió o hizo clic en los últimos N días.
 */
export async function audienciaComercial(db, {
  marca, publicos = [], profesiones = [], areas = [], interaccionDias = null, limite = 50000,
} = {}) {
  oneOf(marca, 'marca', 'La marca', Object.keys(MARCAS));
  const { rows } = await db.query(
    `SELECT codigo, correo, nombre, publico_efectivo AS publico, profesion_efectiva AS profesion, areas
       FROM crm_contactos
      WHERE apto AND novedades @> ARRAY[$1]::text[]
        AND (cardinality($2::text[]) = 0 OR perfiles_efectivos && $2::text[])
        AND (cardinality($3::text[]) = 0 OR profesion_efectiva = ANY($3::text[]))
        AND (cardinality($4::text[]) = 0 OR areas && $4::text[])
        AND ($5::int IS NULL OR GREATEST(ultima_apertura_el, ultimo_clic_el) >= NOW() - make_interval(days => $5::int))
      ORDER BY id
      LIMIT $6`,
    [marca, publicos, profesiones, areas, interaccionDias, limite],
  );
  return rows;
}
