/**
 * ============================================================
 *  ArticuloPage.jsx — /articulos/:slug
 *
 *  Una sola página de lectura para todos los artículos, con el sistema
 *  de diseño de Edvanta. Lo que hace que alguien lea hasta el final y
 *  siga con otro:
 *
 *   · Barra de progreso de lectura.
 *   · Índice lateral que marca la sección en la que vas.
 *   · Cajas de «En resumen», tablas y avisos con estilo propio.
 *   · Al terminar: relacionados del mismo tema, la siguiente acción según
 *     el público (pacientes o profesionales) y compartir por WhatsApp.
 *
 *  El texto sale de los .md y se limpia con lib/articulos/markdown.js,
 *  el mismo código que usa el script de páginas estáticas para Google.
 * ============================================================
 */

import { Children, isValidElement, useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import BotonesDeCompra from '../components/curso/BotonesDeCompra';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import {
  ArrowRight, BookOpen, BookOpenCheck, CalendarDays, Check, Clock, HeartPulse, Link2, ListOrdered, MessageCircle, ShieldCheck,
} from 'lucide-react';
import SiteHeader from '../components/edvanta/SiteHeader';
import { TEXTO_CASOS, TITULO_CASOS, casosDeArticulo } from '../lib/casosClinicos/enlacesInversos.js';
import SiteFooter from '../components/edvanta/SiteFooter';
import { Breadcrumb } from '../components/edvanta/ui';
import StudyTools from '../components/articulos/HerramientasDeEstudio';
import ArticleComments from '../components/articulos/ComentariosDeArticulo';
import HerramientaArticulo from '../components/articulos/HerramientaArticulo';
import BloqueComunidad from '../components/comunidad/BloqueComunidad';
import GuiaRecomendada from '../components/curso/GuiaRecomendada';
import { guiaParaArticulo } from '../data/guiaParaArticulo';
import AffiliateCourseButton from '../components/AffiliateCourseButton';
import { articulos, getArticulo } from '../data/articulos';
import { crearSeries, crearVecinos } from '../lib/articulosRelacionados';
import { comunidadDeArticulo, herramientaDeArticulo } from '../data/comunidadesSalud';
import { examenDeArticulo } from '../data/examenes';
import { trackEvent } from '../utils/analytics';
import { getFeaturedCourse } from '../data/featuredCourses';
import {
  TEXTO_CLASES_DEL_ARTICULO, TITULO_CLASES_DEL_ARTICULO, clasesDelArticulo, urlsAbsolutas,
} from '../../api/lib/enlaces-de-salud.js';
import {
  limpiarMarkdown, minutosDeLectura, preguntasFrecuentes, relDeEnlaceExterno, secciones, slugify,
} from '../lib/articulos/markdown';
import { registrarLectura } from '../lib/articulos/lecturas';
import { entidadAutor, entidadRevisor, esAutoraKarla } from '../lib/seo/autoria';
import { citasDeArticulo, hoyEnColombia } from '../lib/seo/citas';
import { robotsDeArticulo, tieneRevisionClinica } from '../lib/seo/indexabilidad';
import { updatePageSeo } from '../utils/seo';
import { descripcionDeArticulo, tituloDeArticulo } from '../lib/seo/titulos';
import { rutaDeCategoria, rutaDeCurso } from '../lib/slug';

const MARCA = {
  fst: { to: '/feliz-sin-tiroides', name: 'Feliz Sin Tiroides' },
  atenfarma: { to: '/atenfarmaclinic', name: 'AtenFarmaClinic' },
  contigo: { to: '/contigo', name: 'Edvanta Contigo' },
  biblioteca: { to: '/articulos', name: 'Edvanta' },
  edvanta: { to: '/articulos', name: 'Edvanta' },
};

const SALUD = ['fst', 'contigo', 'atenfarma'];

// «Sigue leyendo»: vecinos en anillo dentro de la categoría (mismo cálculo
// que el HTML estático de scripts/prerenderizar-articulos.mjs).
const vecinosDeArticulo = crearVecinos(articulos);
// La serie del artículo y su página pilar (mismo cálculo que el HTML estático).
const serieDeArticulo = crearSeries(articulos);

const fechaLarga = (iso) => {
  try {
    return new Date(`${iso}T12:00:00`).toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' });
  } catch { return iso; }
};

/** Texto plano de los hijos de un nodo de React (para dar id a los títulos). */
function textoDe(children) {
  return Children.toArray(children).map((c) => {
    if (typeof c === 'string' || typeof c === 'number') return String(c);
    if (isValidElement(c)) return textoDe(c.props.children);
    return '';
  }).join('');
}

/**
 * Parte el cuerpo en dos antes de una sección (H2), para insertar la
 * herramienta interactiva en medio de la lectura. Si el título no está
 * en ese artículo, devuelve todo el cuerpo en la primera parte.
 */
function partirAntesDe(md, titulo) {
  if (!md || !titulo) return [md, ''];
  const lineas = md.split('\n');
  const objetivo = slugify(titulo);
  const i = lineas.findIndex((l) => /^##\s/.test(l) && slugify(l.replace(/^##\s+/, '')) === objetivo);
  if (i < 0) return [md, ''];
  return [lineas.slice(0, i).join('\n'), lineas.slice(i).join('\n')];
}

// El id sale solo del texto del título: sin contadores, para que no
// cambie entre un dibujado y otro y coincida con el del índice.
// Los espacios de imagen del artículo (art.imagenes) se muestran después
// del título indicado, solo cuando ya tienen foto (src).
function crearComponentes(imagenes = []) {
  const despuesDe = new Map(
    imagenes.filter((i) => i.src && i.despuesDe).map((i) => [slugify(i.despuesDe), i]),
  );
  return {
    h2: ({ children }) => {
      const id = slugify(textoDe(children));
      const img = despuesDe.get(id);
      return (
        <>
          <h2 id={id}>{children}</h2>
          {img && (
            <figure className="my-6">
              <img src={img.src} alt={img.alt} loading="lazy" decoding="async" className="w-full rounded-[14px] object-cover" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
            </figure>
          )}
        </>
      );
    },
    h3: ({ children }) => <h3 id={slugify(textoDe(children))}>{children}</h3>,
    table: ({ children }) => <div className="ed-table"><table>{children}</table></div>,
    // Las imágenes del cuerpo esperan a que se acerque la lectura: no le
    // quitan ancho de banda a la imagen principal (LCP, Search Console 11-dic).
    img: ({ src, alt }) => <img src={src} alt={alt || ''} loading="lazy" decoding="async" />,
    a: ({ href = '', children }) => (href.startsWith('/')
      ? <Link to={href}>{children}</Link>
      : <a href={href} target="_blank" rel={relDeEnlaceExterno(href)}>{children}</a>),
  };
}

function useProgresoDeLectura() {
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const medir = () => {
      raf = 0;
      const el = document.documentElement;
      const max = el.scrollHeight - el.clientHeight;
      setP(max > 0 ? Math.min(1, el.scrollTop / max) : 0);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(medir); };
    window.addEventListener('scroll', onScroll, { passive: true });
    medir();
    return () => { window.removeEventListener('scroll', onScroll); if (raf) cancelAnimationFrame(raf); };
  }, []);
  return p;
}

/**
 * La sección en la que vas: la última cuyo título ya pasó bajo el
 * encabezado fijo. Se calcula con la posición, así funciona también al
 * saltar desde el índice.
 */
function useSeccionActiva(ids) {
  const [activa, setActiva] = useState(null);
  useEffect(() => {
    if (!ids.length) return undefined;
    let raf = 0;
    const medir = () => {
      raf = 0;
      let actual = null;
      for (const i of ids) {
        const el = document.getElementById(i);
        if (el && el.getBoundingClientRect().top < 170) actual = i;
      }
      setActiva(actual);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(medir); };
    window.addEventListener('scroll', onScroll, { passive: true });
    const t = setTimeout(medir, 80);
    return () => { clearTimeout(t); window.removeEventListener('scroll', onScroll); if (raf) cancelAnimationFrame(raf); };
  }, [ids]);
  return activa;
}

function Indice({ items, activa }) {
  return (
    <ol className="space-y-0.5 border-l border-edvanta-border">
      {items.map((s) => (
        <li key={s.id}>
          <a
            href={`#${s.id}`}
            className={`-ml-px block border-l-2 py-1.5 pl-4 text-[13.5px] leading-snug transition-colors ${activa === s.id ? 'border-edvanta-teal font-semibold text-edvanta-blue' : 'border-transparent text-edvanta-muted hover:text-edvanta-blue'}`}
          >
            {s.texto}
          </a>
        </li>
      ))}
    </ol>
  );
}

function Compartir({ titulo, url }) {
  const [copiado, setCopiado] = useState(false);
  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2500);
    } catch { /* el navegador no dejó copiar */ }
  };
  return (
    <div className="flex flex-wrap gap-2">
      <a
        href={`https://wa.me/?text=${encodeURIComponent(`${titulo} ${url}`)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="ed-btn ed-btn--secondary ed-btn--sm"
      >
        <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
        Compartir
      </a>
      <button
        type="button"
        onClick={copiar}
        className="ed-btn ed-btn--secondary ed-btn--sm"
      >
        {copiado ? <Check className="h-4 w-4 text-edvanta-teal" aria-hidden="true" /> : <Link2 className="h-4 w-4 text-edvanta-blue" aria-hidden="true" />}
        {copiado ? 'Enlace copiado' : 'Copiar enlace'}
      </button>
    </div>
  );
}

/** «Cómo citar este artículo»: Vancouver y APA 7 listas para copiar, con la fecha de consulta de hoy. */
function CitarArticulo({ art }) {
  const citas = useMemo(() => citasDeArticulo(art, { citado: hoyEnColombia() }), [art]);
  const [copiada, setCopiada] = useState('');
  const copiar = async (estilo) => {
    try {
      await navigator.clipboard.writeText(citas[estilo]);
      setCopiada(estilo);
      setTimeout(() => setCopiada(''), 2500);
    } catch { /* el navegador no dejó copiar; la cita sigue visible para seleccionarla */ }
  };
  const estilos = [
    ['vancouver', 'Vancouver', 'Ciencias de la salud'],
    ['apa', 'APA 7', 'Otras disciplinas'],
  ];
  return (
    <details className="mt-8 rounded-[14px] border border-edvanta-border bg-white p-5">
      <summary className="cursor-pointer list-none text-sm font-bold text-edvanta-blue">Cómo citar este artículo</summary>
      <div className="mt-4 space-y-4">
        {estilos.map(([clave, nombre, uso]) => (
          <div key={clave}>
            <p className="text-xs font-bold uppercase tracking-[.12em] text-edvanta-muted">{nombre} · {uso}</p>
            <p className="mt-1 select-all break-words text-sm leading-6 text-edvanta-deep">{citas[clave]}</p>
            <button type="button" onClick={() => copiar(clave)} className="ed-btn ed-btn--secondary ed-btn--sm mt-2">
              {copiada === clave ? <Check className="h-4 w-4 text-edvanta-teal" aria-hidden="true" /> : <Link2 className="h-4 w-4 text-edvanta-blue" aria-hidden="true" />}
              {copiada === clave ? 'Cita copiada' : `Copiar cita ${nombre}`}
            </button>
          </div>
        ))}
        <p className="text-xs leading-5 text-edvanta-muted">
          Si citas este artículo en un trabajo, una tesis o una página web, enlázalo con su dirección: así tus lectores llegan a la versión actualizada.
        </p>
      </div>
    </details>
  );
}

function TarjetaRelacionada({ a }) {
  return (
    <Link
      to={`/articulos/${a.slug}`}
      className="group flex h-full flex-col rounded-[14px] border border-edvanta-border bg-white p-5 shadow-[0_1px_2px_rgba(23,34,59,.04)] transition duration-200 hover:-translate-y-0.5 hover:border-edvanta-blue/30 hover:shadow-[0_12px_36px_rgba(23,34,59,.12)]"
    >
      <span className="text-xs font-bold uppercase tracking-[.12em] text-edvanta-tealdark">{a.category}</span>
      <span className="mt-2 font-display text-[1.05rem] font-bold leading-snug text-edvanta-deep group-hover:text-edvanta-blue">{a.title}</span>
      <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-bold text-edvanta-blue">
        Leer
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </span>
    </Link>
  );
}

const RECETA_FST = /(receta|batido|caldo|semillas|aloe|magnesio|adapt[oó]genos|aceites|vinagre|desayuno|almuerzo|cena|snack|men[uú]|sopa|ensalada|prote[ií]na|postre|batch)/i;

function pasoPaciente(art) {
  if (art.marca === 'fst') {
    const receta = RECETA_FST.test(art.title);
    return receta
      ? {
        eyebrow: 'Recetas y alimentación',
        title: 'Come bien sin perder de vista tu tratamiento',
        desc: 'Recetas y guías para organizar comidas compatibles con tu medicación tiroidea.',
        primary: { to: '/recetas', label: 'Buscar recetas' },
        secondary: { to: '/fst-app', label: 'Abrir la app FST' },
      }
      : {
        eyebrow: 'Feliz Sin Tiroides',
        title: 'Entiende tu tiroides y tu tratamiento',
        desc: 'Información clara sobre levotiroxina, controles y vida con una condición tiroidea.',
        primary: { to: '/contigo/tiroides', label: 'Explorar salud tiroidea' },
        secondary: { to: '/recurso/levotiroxina', label: 'Guía gratuita de levotiroxina' },
      };
  }
  if (art.category === 'Nutrición y recetas' || art.category === 'Bajar de peso') {
    return {
      eyebrow: 'Edvanta Contigo',
      title: 'Lleva lo que aprendiste a tu mesa',
      desc: 'Recetas, menús y herramientas para organizar una alimentación más clara y sostenible.',
      primary: { to: '/recetas', label: 'Explorar recetas' },
      secondary: { to: '/fst-app', label: 'Conocer la app FST' },
    };
  }
  if (['Medicamentos', 'Enfermedades y síntomas', 'Plantas medicinales', 'Homeopatía'].includes(art.category)) {
    return {
      eyebrow: 'Edvanta Contigo',
      title: 'Comprende tu salud. Participa en tu cuidado.',
      desc: 'Guías en lenguaje claro para leer en casa y llevar a tu próxima consulta.',
      primary: { to: '/contigo', label: 'Ir a Edvanta Contigo' },
      secondary: { to: '/fst-app', label: 'Conocer la app FST' },
    };
  }
  return {
    eyebrow: 'Edvanta Contigo',
    title: 'Comprende tu salud. Participa en tu cuidado.',
    desc: 'Guías en lenguaje claro para leer en casa y llevar a tu próxima consulta.',
    primary: { to: '/contigo', label: 'Ir a Edvanta Contigo' },
    secondary: { to: '/fst-app', label: 'Conocer la app FST' },
  };
}

const PASO_PRO = {
  'Atención Farmacéutica': {
    eyebrow: 'Escuela de Salud y Farmacia Clínica',
    title: 'Formación para la práctica clínica',
    desc: 'Cursos y rutas para fortalecer la entrevista, la valoración y el seguimiento farmacoterapéutico.',
    primary: { to: '/escuelas/salud-y-farmacia-clinica', label: 'Explorar la escuela' },
    secondary: { to: '/curso-de-operacion-segura-del-servicio-farmaceutico', label: 'Ver curso en vivo' },
  },
  Farmacoterapia: {
    eyebrow: 'Escuela de Salud y Farmacia Clínica',
    title: 'Formación para la práctica clínica',
    desc: 'Cursos y rutas para fortalecer la entrevista, la valoración y el seguimiento farmacoterapéutico.',
    primary: { to: '/escuelas/salud-y-farmacia-clinica', label: 'Explorar la escuela' },
    secondary: { to: '/curso-de-operacion-segura-del-servicio-farmaceutico', label: 'Ver curso en vivo' },
  },
  'Calidad farmacéutica': {
    eyebrow: 'Escuela de Calidad y Producción',
    title: 'Formación para calidad, producción y BPM',
    desc: 'Cursos y rutas para sostener sistemas de calidad, validaciones y operaciones farmacéuticas.',
    primary: { to: '/escuelas/calidad-y-produccion-farmaceutica', label: 'Explorar la escuela' },
    secondary: { to: '/instituciones', label: 'Formación para instituciones' },
  },
  'Gestión de Calidad': {
    eyebrow: 'Escuela de Calidad y Producción',
    title: 'Formación para calidad y mejora continua',
    desc: 'Cursos y rutas para sostener sistemas de calidad, auditorías y mejora de procesos.',
    primary: { to: '/escuelas/calidad-y-produccion-farmaceutica', label: 'Explorar la escuela' },
    secondary: { to: '/instituciones', label: 'Formación para instituciones' },
  },
  'Gestión de calidad': {
    eyebrow: 'Escuela de Calidad y Producción',
    title: 'Formación para calidad y mejora continua',
    desc: 'Cursos y rutas para sostener sistemas de calidad, auditorías y mejora de procesos.',
    primary: { to: '/escuelas/calidad-y-produccion-farmaceutica', label: 'Explorar la escuela' },
    secondary: { to: '/instituciones', label: 'Formación para instituciones' },
  },
  Auditoría: {
    eyebrow: 'Escuela de Calidad y Producción',
    title: 'Formación para auditar y mejorar procesos',
    desc: 'Cursos y rutas para preparar auditorías, leer hallazgos y sostener acciones de mejora.',
    primary: { to: '/escuelas/calidad-y-produccion-farmaceutica', label: 'Explorar la escuela' },
    secondary: { to: '/instituciones', label: 'Formación para instituciones' },
  },
  Lean: {
    eyebrow: 'Escuela de Calidad y Producción',
    title: 'Formación para mejorar procesos',
    desc: 'Cursos y rutas sobre Lean, Six Sigma y mejora continua aplicada a operaciones farmacéuticas.',
    primary: { to: '/escuelas/calidad-y-produccion-farmaceutica', label: 'Explorar la escuela' },
    secondary: { to: '/cursos', label: 'Ver cursos' },
  },
  'Lean Six Sigma': {
    eyebrow: 'Escuela de Calidad y Producción',
    title: 'Formación para mejorar procesos',
    desc: 'Cursos y rutas sobre Lean, Six Sigma y mejora continua aplicada a operaciones farmacéuticas.',
    primary: { to: '/escuelas/calidad-y-produccion-farmaceutica', label: 'Explorar la escuela' },
    secondary: { to: '/cursos', label: 'Ver cursos' },
  },
  'Asuntos regulatorios': {
    eyebrow: 'Escuela de Asuntos Regulatorios',
    title: 'Formación regulatoria aplicada',
    desc: 'Cursos y rutas para gestionar registros, expedientes y cambios regulatorios con criterio.',
    primary: { to: '/escuelas/asuntos-regulatorios', label: 'Explorar la escuela' },
    secondary: { to: '/instituciones', label: 'Formación para instituciones' },
  },
  'Noticias farmacéuticas': {
    eyebrow: 'Escuela de Asuntos Regulatorios',
    title: 'Formación regulatoria aplicada',
    desc: 'Cursos y rutas para entender el entorno normativo y su impacto en la operación.',
    primary: { to: '/escuelas/asuntos-regulatorios', label: 'Explorar la escuela' },
    secondary: { to: '/instituciones', label: 'Formación para instituciones' },
  },
  'Farmacia y profesión': {
    eyebrow: 'Escuela de Salud y Farmacia Clínica',
    title: 'Formación para el servicio farmacéutico',
    desc: 'Cursos y rutas para ordenar la operación, la dispensación y la atención en farmacia.',
    primary: { to: '/curso-de-operacion-segura-del-servicio-farmaceutico', label: 'Ver curso en vivo' },
    secondary: { to: '/escuelas/salud-y-farmacia-clinica', label: 'Explorar la escuela' },
  },
  Profesiones: {
    eyebrow: 'Edvanta para tu carrera',
    title: 'Herramientas para avanzar en tu perfil',
    desc: 'Ofertas, hoja de vida, rutas y recursos para conectar tu formación con oportunidades reales.',
    primary: { to: '/empleo', label: 'Ir al centro de empleo' },
    secondary: { to: '/herramientas', label: 'Ver herramientas' },
  },
  'Técnicas de estudio': {
    eyebrow: 'Edvanta para estudiar mejor',
    title: 'Herramientas para aprender con método',
    desc: 'Recursos y técnicas para organizar el estudio y sostener el aprendizaje en el tiempo.',
    primary: { to: '/herramientas', label: 'Ver herramientas' },
    secondary: { to: '/cursos', label: 'Explorar cursos' },
  },
  'Power BI': {
    eyebrow: 'Ruta de datos e indicadores',
    title: 'Aprende a convertir datos en decisiones',
    desc: 'Ruta y cursos para modelar datos, construir tableros y comunicar resultados con claridad.',
    primary: { to: '/rutas/datos-indicadores', label: 'Ver la ruta' },
    secondary: { to: '/cursos', label: 'Explorar cursos' },
  },
  Emprendimiento: {
    eyebrow: 'Edvanta para emprender',
    title: 'Convierte tu formación en un proyecto',
    desc: 'Ideas, casos y recursos para explorar modelos de negocio en el sector farmacéutico.',
    primary: { to: '/emprendimiento-farmaceutico', label: 'Ver emprendimientos' },
    secondary: { to: '/herramientas', label: 'Explorar herramientas' },
  },
};

const PASO_PRO_DEFAULT = {
  eyebrow: 'Escuelas de Edvanta',
  title: 'Sigue formándote en el tema que te importa',
  desc: 'Cursos, rutas y recursos para profundizar con criterio profesional.',
  primary: { to: '/escuelas', label: 'Explorar las escuelas' },
  secondary: { to: '/cursos', label: 'Ver cursos' },
};

/** La siguiente acción depende de a quién le habla el artículo. */
function SiguientePaso({ art }) {
  const pacientes = art.publico === 'pacientes' || art.marca === 'fst' || art.marca === 'contigo';
  const paso = pacientes ? pasoPaciente(art) : (PASO_PRO[art.category] || PASO_PRO_DEFAULT);
  return (
    <div className="ed-edge relative overflow-hidden rounded-2xl bg-edvanta-blue p-6 text-white sm:p-8">
      <div className={`pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full blur-3xl ${pacientes ? 'bg-edvanta-teal/35' : 'bg-edvanta-violet/40'}`} aria-hidden="true" />
      <div className="relative">
        <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.14em] text-white/80">
          {pacientes ? <HeartPulse className="h-4 w-4" aria-hidden="true" /> : <BookOpen className="h-4 w-4" aria-hidden="true" />}
          {paso.eyebrow}
        </p>
        <p className="mt-2 font-display text-2xl font-extrabold leading-tight">{paso.title}</p>
        <p className="mt-2 max-w-xl text-[15px] leading-7 text-white/85">{paso.desc}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link to={paso.primary.to} className="inline-flex min-h-11 items-center rounded-xl bg-white px-5 text-sm font-semibold text-edvanta-blue transition hover:bg-edvanta-light">{paso.primary.label}</Link>
          <Link to={paso.secondary.to} className="inline-flex min-h-11 items-center rounded-xl border border-white/40 px-5 text-sm font-semibold text-white transition hover:bg-white/10">{paso.secondary.label}</Link>
        </div>
      </div>
    </div>
  );
}

export default function ArticuloPage() {
  const { slug } = useParams();
  const art = getArticulo(slug);
  const [texto, setTexto] = useState('');
  const [estado, setEstado] = useState('cargando');
  const progreso = useProgresoDeLectura();

  useEffect(() => { window.scrollTo(0, 0); }, [slug]);

  useEffect(() => {
    if (!art) return undefined;
    let vivo = true;
    setEstado('cargando');
    fetch(art.mdPath)
      .then((r) => (r.ok ? r.text() : Promise.reject()))
      .then((t) => { if (vivo) { setTexto(t); setEstado('ok'); } })
      .catch(() => { if (vivo) setEstado('error'); });
    registrarLectura(art.slug);
    return () => { vivo = false; };
  }, [art]);

  const comunidad = useMemo(() => (art ? comunidadDeArticulo(art.slug) : null), [art]);
  const examen = useMemo(() => (art ? examenDeArticulo(art.slug) : null), [art]);
  const herramienta = useMemo(() => (art ? herramientaDeArticulo(art.slug) : null), [art]);
  const cuerpo = useMemo(() => limpiarMarkdown(texto), [texto]);
  const [cuerpoAntes, cuerpoDespues] = useMemo(
    () => partirAntesDe(cuerpo, herramienta?.antesDe),
    [cuerpo, herramienta],
  );
  const indice = useMemo(() => {
    const propios = texto ? secciones(texto) : [];
    return herramienta ? [...propios, { texto: herramienta.titulo, id: 'herramienta' }] : propios;
  }, [texto, herramienta]);
  const ids = useMemo(() => indice.map((s) => s.id), [indice]);
  const activa = useSeccionActiva(estado === 'ok' ? ids : []);
  const componentes = useMemo(() => crearComponentes(art?.imagenes), [cuerpo, art]);
  const minutos = texto ? `${minutosDeLectura(texto)} min` : art?.readingTime;

  const relacionados = useMemo(() => {
    if (!art) return [];
    // Vecinos en anillo dentro de la categoría (src/lib/articulosRelacionados.js).
    const mismos = vecinosDeArticulo(art, 3);
    const otros = mismos.length >= 3 ? [] : articulos.filter((a) => a.slug !== art.slug && a.category !== art.category && a.marca === art.marca);
    return [...mismos, ...otros].slice(0, 3);
  }, [art]);
  const serie = useMemo(() => (art ? serieDeArticulo(art) : null), [art]);

  useEffect(() => {
    if (!art) return;
    const canonical = `https://edvanta.co/articulos/${art.slug}`;
    const imagen = `https://edvanta.co${art.image || '/img/og-edvanta.png'}`;
    const imagenJsonLd = { '@type': 'ImageObject', url: imagen, caption: art.imageAlt || art.title };
    const autor = art.autor || (art.marca === 'fst' ? 'Karla Hernández' : 'Equipo editorial de Edvanta');
    const faq = texto ? preguntasFrecuentes(texto) : [];
    const clasesPro = clasesDelArticulo(art.slug);
    const relatedLink = urlsAbsolutas([...clasesPro.clases, ...clasesPro.cursos]);
    const grafo = [
      {
        '@type': SALUD.includes(art.marca) ? 'MedicalWebPage' : 'Article',
        headline: art.title,
        name: art.title,
        description: art.description,
        image: imagenJsonLd,
        articleSection: art.category,
        inLanguage: 'es-CO',
        author: entidadAutor(art),
        ...(entidadRevisor(art) ? { reviewedBy: entidadRevisor(art) } : {}),
        ...(tieneRevisionClinica(art) && SALUD.includes(art.marca) ? { lastReviewed: art.reviewedAt || art.reviewed_at || art.fechaRevision } : {}),
        datePublished: art.date,
        dateModified: art.updated || art.date,
        publisher: { '@type': 'Organization', name: 'Edvanta', url: 'https://edvanta.co', logo: { '@type': 'ImageObject', url: 'https://edvanta.co/img/logo-edvanta.png' } },
        mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
        ...(relatedLink.length ? { relatedLink } : {}),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://edvanta.co/' },
          { '@type': 'ListItem', position: 2, name: 'Artículos', item: 'https://edvanta.co/articulos' },
          { '@type': 'ListItem', position: 3, name: art.title, item: canonical },
        ],
      },
    ];
    if (faq.length) {
      grafo.push({
        '@type': 'FAQPage',
        mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      });
    }
    updatePageSeo({
      title: tituloDeArticulo(art),
      description: descripcionDeArticulo(art),
      canonical,
      image: imagen,
      imageAlt: art.imageAlt || art.title,
      keywords: art.keywords,
      type: 'article',
      robots: robotsDeArticulo(art),
      jsonLdId: 'articulo',
      jsonLd: { '@context': 'https://schema.org', '@graph': grafo },
    });
  }, [art, texto]);

  // Un enlace viejo no debe dejar a la persona en la portada sin
  // explicación: se dice que no está y se ofrece dónde seguir.
  if (!art) {
    return (
      <div className="min-h-screen bg-white">
        <SiteHeader />
        <div className="flex min-h-[60vh] items-center justify-center px-4">
          <div className="max-w-md text-center">
            <h1 className="font-display text-2xl font-extrabold text-edvanta-blue">No encontramos este artículo</h1>
            <p className="mt-3 text-sm leading-6 text-edvanta-muted">Puede que haya cambiado de dirección o que ya no esté publicado.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link to="/articulos" className="ed-btn ed-btn--primary">Ver todos los artículos</Link>
              <Link to="/buscar" className="ed-btn ed-btn--secondary">Buscar en Edvanta</Link>
            </div>
          </div>
        </div>
        <SiteFooter />
      </div>
    );
  }

  const marca = MARCA[art.marca] || MARCA.edvanta;
  const autor = art.autor || (art.marca === 'fst' ? 'Karla Hernández · Química Farmacéutica' : 'Equipo editorial de Edvanta');
  const relatedCourse = art.courseSlug ? getFeaturedCourse(art.courseSlug) : null;
  const url = `https://edvanta.co/articulos/${art.slug}`;
  const esSalud = SALUD.includes(art.marca);
  // Las clases gratuitas que enseñan lo mismo (api/lib/enlaces-de-salud.js).
  const clasesPro = clasesDelArticulo(art.slug);
  const casosPractica = casosDeArticulo(art.slug);

  return (
    <div className="min-h-screen bg-white">
      <div className="ed-progress w-full" style={{ transform: `scaleX(${progreso})` }} aria-hidden="true" />
      <SiteHeader />

      <header className="relative overflow-hidden">
        <div className="ed-backdrop" aria-hidden="true" />
        <div className="ed-grid" aria-hidden="true" />
        <div className="relative mx-auto max-w-4xl px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14 lg:px-8">
          <Breadcrumb items={[
            { label: 'Inicio', to: '/' },
            { label: 'Artículos', to: '/articulos' },
            { label: art.category },
          ]} />
          <div className="hx-fade mt-6 flex flex-wrap items-center gap-2">
            <Link to={rutaDeCategoria(art.category)} className="rounded-full bg-white/80 px-3 py-1 text-xs font-bold text-edvanta-blue ring-1 ring-edvanta-border transition hover:ring-edvanta-blue/40">
              {art.category}
            </Link>
            {art.marca !== 'edvanta' && art.marca !== 'biblioteca' && (
              <Link to={marca.to} className="rounded-full bg-edvanta-mint px-3 py-1 text-xs font-bold text-edvanta-tealdark transition hover:bg-white">
                {marca.name}
              </Link>
            )}
          </div>
          <h1 className="hx-fade mt-4 font-display text-[2rem] font-extrabold leading-[1.1] tracking-[-0.03em] text-edvanta-blue sm:text-[2.8rem]">
            {art.title}
          </h1>
          <p className="hx-fade mt-4 max-w-3xl text-lg leading-8 text-edvanta-muted">{art.description}</p>
          <div className="hx-fade mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-edvanta-muted">
            <span className="inline-flex items-center gap-2 font-semibold text-edvanta-deep">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-edvanta-blue text-xs font-bold text-white">
                {autor.startsWith('Karla') ? 'KH' : 'ED'}
              </span>
              <Link to={esAutoraKarla(art) ? '/autores/karla-hernandez' : '/equipo-editorial'} className="underline decoration-edvanta-border underline-offset-4 hover:text-edvanta-blue">
                {autor}
              </Link>
            </span>
            {art.revisor && (
              <span className="inline-flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 shrink-0 text-edvanta-teal" aria-hidden="true" />
                {/* Un solo bloque de texto: en el celular se lee de corrido, sin columnas. */}
                <span>
                  Revisado por{' '}
                  {art.revisorUrl
                    ? <a href={art.revisorUrl} target="_blank" rel="noopener noreferrer" className="underline decoration-edvanta-border underline-offset-4 hover:text-edvanta-blue">{art.revisor}</a>
                    : art.revisor}
                  {tieneRevisionClinica(art) ? ` el ${fechaLarga(art.reviewedAt || art.reviewed_at || art.fechaRevision)}` : ' · fecha de revisión pendiente'}
                </span>
              </span>
            )}
            <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-4 w-4" aria-hidden="true" />Actualizado el {fechaLarga(art.updated || art.date)}</span>
            {minutos && <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4" aria-hidden="true" />{minutos} de lectura</span>}
          </div>
        </div>
      </header>

      {art.image && (
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <img src={art.image} alt={art.imageAlt || art.title} width="1200" height="600" loading="eager" fetchpriority="high" decoding="async" className="aspect-[16/8] w-full rounded-2xl object-cover shadow-[0_18px_44px_rgba(23,34,59,.12)]" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
        </div>
      )}

      <div className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-12">
          <article className="mx-auto w-full max-w-[46rem]">
            {indice.length > 2 && (
              <details className="mb-8 rounded-[14px] border border-edvanta-border bg-edvanta-bg p-4 lg:hidden">
                <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-bold text-edvanta-blue">
                  <ListOrdered className="h-4 w-4" aria-hidden="true" />
                  En este artículo
                </summary>
                <div className="mt-3"><Indice items={indice} activa={activa} /></div>
              </details>
            )}

            {estado === 'cargando' && (
              <div className="space-y-3" aria-label="Cargando artículo">
                {[90, 100, 84, 96, 70].map((w) => <div key={w} className="h-4 animate-pulse rounded bg-edvanta-bg" style={{ width: `${w}%` }} />)}
              </div>
            )}
            {estado === 'error' && (
              <p className="rounded-[14px] bg-red-50 p-5 text-sm font-semibold text-red-700">No pudimos cargar el artículo. Recarga la página en un momento.</p>
            )}
            {estado === 'ok' && (
              <>
                <div className="ed-prose">
                  <ReactMarkdown remarkPlugins={[remarkGfm]} components={componentes}>{cuerpoAntes}</ReactMarkdown>
                </div>
                {herramienta && (
                  <HerramientaArticulo
                    herramienta={herramienta}
                    comunidad={comunidad}
                    articuloSlug={art.slug}
                  />
                )}
                {cuerpoDespues && (
                  <div className="ed-prose">
                    <ReactMarkdown remarkPlugins={[remarkGfm]} components={componentes}>{cuerpoDespues}</ReactMarkdown>
                  </div>
                )}
              </>
            )}

            {esSalud && (
              <div className="mt-10 flex gap-3 rounded-[14px] border border-amber-200 bg-amber-50 p-5 text-sm leading-6 text-amber-900">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                <p>
                  Este contenido es educativo y no reemplaza la consulta, el diagnóstico ni el tratamiento de un profesional de la salud.
                  No inicies, cambies ni suspendas un medicamento sin indicación. <Link to="/descargo-medico" className="font-semibold underline">Descargo médico</Link>.
                </p>
              </div>
            )}

            {/* La guía de Hotmart que resuelve lo mismo que este artículo (guiaParaArticulo.js). */}
            <GuiaRecomendada guia={guiaParaArticulo(art)} origen="articulo" etiqueta="Guía recomendada" className="mt-10" />

            {comunidad && (
              <BloqueComunidad comunidad={comunidad} articuloSlug={art.slug} origen="articulo" />
            )}

            {examen && (
              <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-edvanta-border bg-white p-5">
                <div>
                  <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.12em] text-edvanta-tealdark">
                    <BookOpenCheck className="h-4 w-4" aria-hidden="true" />
                    Practica lo que acabas de leer
                  </p>
                  <p className="mt-2 font-display text-lg font-bold text-edvanta-deep">{examen.titulo}</p>
                  <p className="mt-1 text-sm leading-6 text-edvanta-muted">{examen.preguntas.length} preguntas con corrección y explicación. Sin registro.</p>
                </div>
                <Link
                  to={examen.ruta}
                  onClick={() => trackEvent('exam_clicked', { origen: 'articulo', articulo: art.slug, examen: examen.slug })}
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-edvanta-blue px-5 text-sm font-bold text-white transition hover:bg-edvanta-bluedark"
                >
                  Hacer el examen
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            )}

            <div className="mt-8 rounded-[14px] border border-edvanta-border bg-white p-5 text-sm leading-6 text-edvanta-muted">
              <p className="font-semibold text-edvanta-deep">Transparencia editorial</p>
              <p className="mt-2">
                {esSalud && !tieneRevisionClinica(art)
                  ? 'Este artículo está pendiente de revisión clínica. Mientras se completa, no se indexa en buscadores.'
                  : 'Este contenido sigue nuestra política editorial y de revisión clínica.'}{' '}
                <Link to="/politica-de-revision-clinica" className="font-semibold text-edvanta-blue underline">Cómo se revisa</Link>
                {' · '}
                <Link to="/fuentes" className="font-semibold text-edvanta-blue underline">Fuentes</Link>
                {' · '}
                <Link to="/politica-editorial" className="font-semibold text-edvanta-blue underline">Política editorial</Link>
              </p>
            </div>

            <CitarArticulo art={art} />

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-edvanta-border pt-6">
              <p className="text-sm font-semibold text-edvanta-deep">¿Le sirve a alguien que conoces?</p>
              <Compartir titulo={art.title} url={url} />
            </div>


            {casosPractica.length > 0 && (
              <section id="casos-clinicos" className="mt-10 rounded-[14px] border border-edvanta-border bg-edvanta-lilac/40 p-5">
                <p className="text-xs font-bold uppercase tracking-[.12em] text-edvanta-violet">Examen interactivo · Gratis</p>
                <h2 className="mt-2 font-display text-xl font-bold text-edvanta-deep">{TITULO_CASOS}</h2>
                <p className="mt-2 text-sm leading-6 text-edvanta-muted">{TEXTO_CASOS}</p>
                <ul className="mt-4 space-y-2">
                  {casosPractica.map((c) => (
                    <li key={c.ruta}><Link to={c.ruta} className="font-semibold text-edvanta-blue hover:underline">{c.titulo}</Link></li>
                  ))}
                </ul>
                <p className="mt-3 text-sm"><Link to="/casos-clinicos" className="font-semibold text-edvanta-blue underline">Ver todos los casos clínicos</Link></p>
              </section>
            )}

            {clasesPro.clases.length > 0 && (
              <section id="clases-para-profesionales" className="mt-10 rounded-[14px] border border-edvanta-border bg-edvanta-bg p-5">
                <p className="text-xs font-bold uppercase tracking-[.12em] text-edvanta-tealdark">Clases abiertas · Edvanta</p>
                <h2 className="mt-2 font-display text-xl font-bold text-edvanta-deep">{TITULO_CLASES_DEL_ARTICULO}</h2>
                <p className="mt-2 text-sm leading-6 text-edvanta-muted">{TEXTO_CLASES_DEL_ARTICULO}</p>
                <ul className="mt-4 space-y-3">
                  {clasesPro.clases.map((c) => (
                    <li key={c.ruta}>
                      <Link to={c.ruta} className="inline-flex items-start gap-2 font-semibold text-edvanta-blue hover:underline">
                        <BookOpen className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{c.titulo}</span>
                      </Link>
                      {c.curso && <span className="block pl-6 text-xs text-edvanta-muted">{c.curso.nombre}</span>}
                    </li>
                  ))}
                </ul>
                {clasesPro.cursos.map((c, i) => (
                  <div key={c.ruta} className="mt-5 border-t border-edvanta-border pt-4">
                    <p className="text-sm leading-6 text-edvanta-ink">
                      Curso completo: <Link to={c.ruta} className="font-semibold text-edvanta-blue underline">{c.nombre}</Link>
                    </p>
                    <BotonesDeCompra cursoUrl={c.ruta} origen="articulo" extra={{ articulo: art.slug }} compacto conPrecio={i === clasesPro.cursos.length - 1} className="mt-3" />
                  </div>
                ))}
              </section>
            )}

            {relatedCourse && (
              <div className="mt-10 rounded-[14px] border border-edvanta-border bg-edvanta-bg p-5">
                <p className="text-xs font-bold uppercase tracking-[.12em] text-edvanta-tealdark">Curso recomendado de otra plataforma</p>
                <p className="mt-2 font-display text-xl font-bold text-edvanta-deep">{relatedCourse.title}</p>
                <p className="mt-2 text-sm leading-6 text-edvanta-muted">{relatedCourse.shortDescription}</p>
                <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                  <Link to={rutaDeCurso(relatedCourse)} className="ed-btn ed-btn--secondary">Ver la ficha del curso</Link>
                  <AffiliateCourseButton course={relatedCourse} sourceSection="article_page" articleSlug={art.slug} className="text-sm">Ir al curso</AffiliateCourseButton>
                </div>
              </div>
            )}

            <div className="mt-10"><SiguientePaso art={art} /></div>

            <details className="mt-10 rounded-[14px] border border-edvanta-border p-4">
              <summary className="cursor-pointer list-none text-sm font-bold text-edvanta-blue">Subrayar y tomar notas de este artículo</summary>
              <StudyTools slug={art.slug} />
            </details>

            <ArticleComments slug={art.slug} />
          </article>

          <aside className="hidden lg:block">
            <div className="sticky top-36 space-y-6">
              {indice.length > 2 && (
                <nav aria-label="En este artículo">
                  <p className="mb-3 text-xs font-bold uppercase tracking-[.14em] text-edvanta-muted">En este artículo</p>
                  <Indice items={indice} activa={activa} />
                </nav>
              )}
              <div>
                <p className="mb-3 text-xs font-bold uppercase tracking-[.14em] text-edvanta-muted">Compartir</p>
                <Compartir titulo={art.title} url={url} />
              </div>
            </div>
          </aside>
        </div>
      </div>

      {serie && (
        <section id="serie" className="border-t border-edvanta-border bg-white">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
            <p className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[.14em] text-edvanta-blue">
              <span className="h-[3px] w-6 rounded-full" style={{ background: 'var(--ed-gradient-brand)' }} aria-hidden="true" />
              Serie
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-edvanta-deep sm:text-3xl">{serie.titulo}</h2>
            <Link to={serie.pilar.ruta} className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-edvanta-blue hover:underline">
              {serie.pilar.nombre}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <ol className="mt-6 grid gap-2 sm:grid-cols-2">
              {serie.articulos.map((a, i) => (
                <li key={a.slug}>
                  {a.slug === serie.actual ? (
                    <span className="flex gap-3 rounded-xl border border-edvanta-teal/40 bg-edvanta-mint/30 px-4 py-3 text-sm font-semibold leading-6 text-edvanta-deep" aria-current="page"><span className="text-edvanta-muted">{i + 1}.</span> {a.titulo}</span>
                  ) : (
                    <Link to={`/articulos/${a.slug}`} className="flex gap-3 rounded-xl border border-edvanta-border bg-white px-4 py-3 text-sm font-semibold leading-6 text-edvanta-deep transition hover:border-edvanta-teal/40 hover:text-edvanta-blue"><span className="text-edvanta-muted">{i + 1}.</span> {a.titulo}</Link>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {relacionados.length > 0 && (
        <section className="border-t border-edvanta-border bg-edvanta-bg">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[.14em] text-edvanta-blue">
                  <span className="h-[3px] w-6 rounded-full" style={{ background: 'var(--ed-gradient-brand)' }} aria-hidden="true" />
                  Sigue leyendo
                </p>
                <h2 className="mt-2 font-display text-2xl font-extrabold text-edvanta-deep sm:text-3xl">Más sobre {art.category.toLowerCase()}</h2>
              </div>
              <Link to="/articulos" className="inline-flex items-center gap-1.5 text-sm font-bold text-edvanta-blue hover:underline">
                Todos los artículos
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {relacionados.map((a) => <TarjetaRelacionada key={a.slug} a={a} />)}
            </div>
          </div>
        </section>
      )}

      <SiteFooter />
    </div>
  );
}
