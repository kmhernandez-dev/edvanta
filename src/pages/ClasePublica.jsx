/**
 * ============================================================
 *  ClasePublica — /curso-de-…/clase/…
 *
 *  Una clase abierta de un curso propio: la experiencia completa
 *  (ExperienciaDeClase), el índice de clases abiertas del curso y la
 *  invitación a inscribirse para seguir el avance, presentar
 *  evaluaciones y obtener el certificado.
 *
 *  La API escribe esta misma clase en el HTML (api/lib/clase-publica.js)
 *  para los buscadores; aquí se reemplaza al cargar.
 * ============================================================
 */
import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft, ArrowRight, Award, BadgeCheck, BookOpen, BookOpenCheck, ChevronDown, GraduationCap, HeartPulse, ListOrdered, Pill, Play, Sparkles,
} from 'lucide-react';
import SiteHeader from '../components/edvanta/SiteHeader';
import SiteFooter from '../components/edvanta/SiteFooter';
import ExperienciaDeClase from '../components/experiencia/ExperienciaDeClase';
import { apiUrl } from '../config/api';
import { datosDelHtml } from '../lib/datosIniciales';
import { updatePageSeo } from '../utils/seo';
import { faqDeExperiencia, textoDeExperiencia } from '../../api/lib/experiencia.js';
import { REVISION_DE_CLASES, fechaLarga } from '../../api/lib/revision-de-clases.js';
import { TITULOS_DE_LECTURAS } from '../../api/lib/enlaces-de-salud.js';
import '../styles/clase-publica.css';
import { PRECIO_CURSO_TEXTO, medirCta, rutaPrimeraUnidad } from '../components/curso/BotonesDeCompra';

/**
 * Lo que enlaza a esta clase (api/lib/enlaces-de-salud.js): la monografía
 * del vademécum y la lectura para explicarle al paciente.
 */
/**
 * La parte en texto de la clase: «En esta clase», «La clase en texto»,
 * ejemplo aplicado, puntos clave y referencias (el mismo formato en todos
 * los cursos). El HTML llega saneado desde la API (apoyoDeClase).
 */
function ClaseEnTexto({ apoyo }) {
  if (!apoyo?.length) return null;
  return (
    <section className="cp-texto" id="clase-en-texto" aria-label="La clase en texto">
      {apoyo.map((p, i) => {
        if (p.tipo === 'encabezado') return <h2 key={i} className="cp-texto__titulo">{p.titulo}</h2>;
        if (p.tipo === 'destacado') {
          return (
            <div key={i} className="cp-texto__destacado">
              {p.titulo && <h2>{p.titulo}</h2>}
              <div className="cp-texto__html" dangerouslySetInnerHTML={{ __html: p.html }} />
            </div>
          );
        }
        return <div key={i} className="cp-texto__html" dangerouslySetInnerHTML={{ __html: p.html }} />;
      })}
    </section>
  );
}

function Lecturas({ lecturas }) {
  const vademecum = lecturas?.vademecum || [];
  const articulos = lecturas?.articulos || [];
  if (!vademecum.length && !articulos.length) return null;
  const grupos = [
    { titulo: TITULOS_DE_LECTURAS.vademecum, Icono: Pill, items: vademecum.map((x) => ({ ruta: x.ruta, texto: x.nombre })) },
    { titulo: TITULOS_DE_LECTURAS.pacientes, Icono: HeartPulse, items: articulos.filter((a) => a.paciente).map((x) => ({ ruta: x.ruta, texto: x.titulo })) },
    { titulo: TITULOS_DE_LECTURAS.otras, Icono: BookOpen, items: articulos.filter((a) => !a.paciente).map((x) => ({ ruta: x.ruta, texto: x.titulo })) },
  ].filter((g) => g.items.length);
  return (
    <section className="cp-lecturas" id="para-profundizar" aria-labelledby="cp-lecturas-titulo">
      <h2 id="cp-lecturas-titulo">{TITULOS_DE_LECTURAS.seccion}</h2>
      <div className="cp-lecturas__grupos">
        {grupos.map(({ titulo, Icono, items }) => (
          <div key={titulo} className="cp-lecturas__grupo">
            <h3><Icono size={16} aria-hidden="true" /> {titulo}</h3>
            <ul>
              {items.map((x) => <li key={x.ruta}><Link to={x.ruta}>{x.texto}</Link></li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

const SITIO = 'https://edvanta.co';

function descripcion(exp) {
  const t = textoDeExperiencia(exp);
  if (t.length <= 155) return t;
  const c = t.slice(0, 152);
  return `${c.slice(0, c.lastIndexOf(' '))}…`;
}

/** Quién verificó la clase (Karla Hernández, química farmacéutica) y cuándo. */
function Revision({ revision = REVISION_DE_CLASES }) {
  return (
    <p className="cp-revision">
      <BadgeCheck size={17} aria-hidden="true" />
      <span>Verificada por <Link to={revision.perfil}>{revision.nombre}</Link>, {revision.profesion.toLowerCase()}</span>
      <span className="cp-revision__fecha">· Revisada el <time dateTime={revision.fecha}>{fechaLarga(revision.fecha)}</time></span>
    </p>
  );
}

/**
 * El video de la clase. Primero la miniatura (no carga el reproductor de
 * YouTube hasta que la persona lo pide: la página abre más rápido) y debajo
 * el crédito: el canal, YouTube y la licencia estándar de YouTube.
 */
function VideoDeClase({ video }) {
  const [activo, setActivo] = useState(false);
  return (
    <figure className="cp-video">
      {activo ? (
        <div className="cp-video__marco">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.videoId}?rel=0&autoplay=1`}
            title={video.titulo}
            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      ) : (
        <button type="button" className="cp-video__marco" onClick={() => setActivo(true)} aria-label={`Reproducir el video: ${video.titulo}`}>
          <img src={video.miniatura} alt="" width="480" height="360" loading="lazy" decoding="async" />
          <span className="cp-video__play"><Play size={30} aria-hidden="true" /></span>
        </button>
      )}
      <figcaption className="cp-video__credito">
        Video: <strong>«{video.titulo}»</strong>, de{' '}
        {video.canal
          ? (video.canalUrl ? <a href={video.canalUrl} target="_blank" rel="nofollow noopener noreferrer">{video.canal}</a> : video.canal)
          : 'su autor'}{' '}
        en YouTube. <a href={video.licenciaUrl} target="_blank" rel="nofollow noopener noreferrer">{video.licencia}</a>.
        {' '}Se reproduce con el reproductor oficial de YouTube; los derechos del video son de su autor.{' '}
        <a href={video.verEnYoutube} target="_blank" rel="nofollow noopener noreferrer">Ver en YouTube</a>
      </figcaption>
    </figure>
  );
}

function Indice({ indice, actual }) {
  let unidad = null;
  return (
    <ol className="cp-indice__lista">
      {indice.map((c) => {
        const cabecera = c.unidad !== unidad ? c.unidad : null;
        unidad = c.unidad;
        const es = c.ruta === actual;
        return (
          <li key={c.ruta}>
            {cabecera && <p className="cp-indice__unidad">{cabecera}</p>}
            <Link to={c.ruta} className={`cp-indice__clase${es ? ' is-actual' : ''}`} aria-current={es ? 'page' : undefined}>
              {c.titulo}
            </Link>
          </li>
        );
      })}
    </ol>
  );
}

export default function ClasePublica() {
  const { slugPublico = '', claseSlug = '' } = useParams();
  const navigate = useNavigate();
  const refClase = `${String(slugPublico).toLowerCase()}/clase/${String(claseSlug).toLowerCase()}`;
  // La clase que el servidor ya escribió en el HTML (datos-iniciales): se
  // pinta de una vez, sin pasar por la espera ni por el error si /api falla.
  const [estado, setEstado] = useState(() => {
    const delHtml = datosDelHtml('clase', refClase);
    return delHtml ? { cargando: false, datos: delHtml.data, error: null } : { cargando: true, datos: null, error: null };
  });
  const contenedor = useRef(null);
  // En el teléfono el índice empieza cerrado: primero la clase.
  const [indiceAbierto] = useState(() => typeof window === 'undefined' || !window.matchMedia || window.matchMedia('(min-width: 1100px)').matches);

  useEffect(() => {
    let vivo = true;
    const delHtml = datosDelHtml('clase', refClase);
    if (delHtml) {
      // Ya está pintada con los datos del servidor: no hace falta la API.
      setEstado({ cargando: false, datos: delHtml.data, error: null });
      window.scrollTo(0, 0);
      return () => { vivo = false; };
    }
    setEstado({ cargando: true, datos: null, error: null });
    fetch(apiUrl(`/api/clase-publica/${encodeURIComponent(slugPublico)}/${encodeURIComponent(claseSlug)}`))
      .then((r) => r.json().then((j) => ({ ok: r.ok, j })))
      .then(({ ok, j }) => {
        if (!vivo) return;
        if (ok && j.redirigir) { navigate(j.redirigir, { replace: true }); return; }
        if (!ok || !j.data) { setEstado({ cargando: false, datos: null, error: j.error || 'Esta clase no está disponible.' }); return; }
        setEstado({ cargando: false, datos: j.data, error: null });
      })
      .catch(() => vivo && setEstado({ cargando: false, datos: null, error: 'No pudimos cargar la clase. Revisa tu conexión.' }));
    window.scrollTo(0, 0);
    return () => { vivo = false; };
  }, [slugPublico, claseSlug, refClase, navigate]);

  const d = estado.datos;
  const ruta = d ? `/${d.curso.slug}/clase/${d.clase.slug}` : '';
  // Si el curso cobra el certificado, el botón principal lleva directo a la
  // compra: la inscripción con «?camino=certificado» crea la cuenta si hace
  // falta, inscribe y abre Mercado Pago (pedido de Karla, 20-nov).
  const conCertificado = Number(d?.curso?.precioCertificado) > 0;
  const compraDirecta = d ? `/${d.curso.slug}/inscripcion?camino=certificado` : '';

  useEffect(() => {
    if (!d) return;
    const canonical = `${SITIO}${ruta}`;
    const cursoUrl = `${SITIO}/${d.curso.slug}`;
    const exp = d.clase.experiencia;
    const titulo = `${d.clase.titulo} | ${d.curso.nombre}`;
    // La API manda el mismo título, descripción y datos estructurados que
    // escribe en el HTML del servidor (api/lib/clase-publica.js). Lo de abajo
    // es solo el respaldo si la respuesta no los trae.
    updatePageSeo(d.seo ? {
      title: d.seo.titulo,
      description: d.seo.descripcion,
      canonical,
      image: d.seo.imagen || undefined,
      type: 'article',
      keywords: exp.keywords,
      jsonLdId: `clase-${d.clase.id}`,
      jsonLd: d.seo.jsonLd,
      robots: d.seo.robots || 'index,follow',
    } : {
      title: titulo.length <= 60 ? titulo : `${d.clase.titulo} | Edvanta`,
      description: descripcion(exp),
      canonical,
      type: 'article',
      keywords: exp.keywords,
      jsonLdId: `clase-${d.clase.id}`,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'LearningResource',
          '@id': `${canonical}#clase`,
          name: d.clase.titulo,
          description: descripcion(exp),
          url: canonical,
          inLanguage: 'es-CO',
          learningResourceType: 'Clase',
          isAccessibleForFree: true,
          teaches: exp.objetivos,
          isPartOf: { '@type': 'Course', '@id': `${cursoUrl}#curso`, name: d.curso.nombre, url: cursoUrl },
          provider: { '@type': 'Organization', name: 'Edvanta', url: `${SITIO}/` },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITIO}/` },
            { '@type': 'ListItem', position: 2, name: 'Cursos', item: `${SITIO}/cursos` },
            { '@type': 'ListItem', position: 3, name: d.curso.nombre, item: cursoUrl },
            { '@type': 'ListItem', position: 4, name: d.clase.titulo, item: canonical },
          ],
        },
        faqDeExperiencia(exp, canonical),
      ].filter(Boolean),
    });
    // El menú de la clase queda fijo justo debajo del encabezado del sitio.
    const cabecera = document.querySelector('header.sticky');
    const ajustar = () => contenedor.current?.style.setProperty('--exp-sticky-top', `${cabecera?.offsetHeight || 72}px`);
    ajustar();
    const obs = typeof ResizeObserver !== 'undefined' && cabecera ? new ResizeObserver(ajustar) : null;
    obs?.observe(cabecera);
    return () => obs?.disconnect();
  }, [d, ruta]);

  return (
    <div className="min-h-screen bg-[#f7f9fc]">
      <SiteHeader />
      <main id="contenido" className="clase-publica" ref={contenedor}>
        {estado.cargando && (
          <div className="cp-cargando" role="status"><span className="cp-cargando__punto" /> Preparando la clase…</div>
        )}
        {!estado.cargando && estado.error && (
          <div className="cp-error">
            <h1>Esta clase no está disponible</h1>
            <p>{estado.error}</p>
            <Link to="/cursos" className="cp-boton">Ver los cursos</Link>
          </div>
        )}
        {d && (
          <>
            <header className="cp-hero">
              <div className="cp-ancho">
                <nav aria-label="Ruta de navegación" className="cp-migas">
                  <Link to="/">Inicio</Link><span aria-hidden="true">›</span>
                  <Link to="/cursos">Cursos</Link><span aria-hidden="true">›</span>
                  <Link to={`/${d.curso.slug}`}>{d.curso.nombre}</Link>
                </nav>
                <p className="cp-eyebrow"><BookOpenCheck size={15} aria-hidden="true" /> Clase abierta · {d.clase.unidad}</p>
                <h1 className="cp-titulo">{d.clase.titulo}</h1>
                <p className="cp-sub">Clase {d.numero} de {d.total} clases abiertas del <Link to={`/${d.curso.slug}`}>{d.curso.nombre}</Link>.</p>
                {(d.revision === undefined ? REVISION_DE_CLASES : d.revision) && <Revision revision={d.revision || REVISION_DE_CLASES} />}
                <div className="cp-acciones">
                  {conCertificado ? (
                    <>
                      <Link to={compraDirecta} onClick={() => medirCta('certificado', 'clase_encabezado', d.curso.slug, { clase: ruta })} className="cp-boton"><Award size={18} aria-hidden="true" /> Estudiar con certificado</Link>
                      <Link to={rutaPrimeraUnidad(d.curso.slug)} onClick={() => medirCta('primera_unidad', 'clase_encabezado', d.curso.slug, { clase: ruta })} className="cp-boton cp-boton--suave"><GraduationCap size={18} aria-hidden="true" /> Empezar la primera unidad gratis</Link>
                    </>
                  ) : (
                    <>
                      <Link to={`/${d.curso.slug}`} className="cp-boton"><GraduationCap size={18} aria-hidden="true" /> Inscríbete al curso</Link>
                      <a href="#indice-de-clases" className="cp-boton cp-boton--suave"><ListOrdered size={18} aria-hidden="true" /> Ver todas las clases</a>
                    </>
                  )}
                </div>
              </div>
            </header>

            <div className="cp-ancho cp-cuerpo">
              <aside className="cp-indice" id="indice-de-clases" aria-label="Clases abiertas del curso">
                <details open={indiceAbierto}>
                  <summary><span>Clases del curso ({d.indice.length})</span><ChevronDown size={16} aria-hidden="true" /></summary>
                  <Indice indice={d.indice} actual={ruta} />
                </details>
                <div className="cp-certificado">
                  <Award size={22} aria-hidden="true" />
                  <p><strong>Certifica lo que aprendes.</strong> Con el certificado, un docente revisa tus actividades, tienes acompañamiento por WhatsApp y al terminar emites tu certificado verificable.</p>
                  <Link to={conCertificado ? compraDirecta : `/${d.curso.slug}`} onClick={() => conCertificado && medirCta('certificado', 'clase_lateral', d.curso.slug, { clase: ruta })} className="cp-enlace">{conCertificado ? 'Estudiar con certificado' : 'Ir al curso'} <ArrowRight size={14} aria-hidden="true" /></Link>
                </div>
              </aside>

              <article className="cp-clase">
                {(d.clase.videos || []).map((v) => <VideoDeClase key={v.videoId} video={v} />)}
                <ExperienciaDeClase key={d.clase.id} data={d.clase.experiencia} idBase={`clase-${d.clase.id}`} />
                <ClaseEnTexto apoyo={d.clase.apoyo} />

                <nav className="cp-pasos" aria-label="Otras clases">
                  {d.anterior ? (
                    <Link to={d.anterior.ruta} rel="prev" className="cp-paso">
                      <span className="cp-paso__dir"><ArrowLeft size={16} aria-hidden="true" /> Clase anterior</span>
                      <span className="cp-paso__titulo">{d.anterior.titulo}</span>
                    </Link>
                  ) : <span />}
                  {d.siguiente && (
                    <Link to={d.siguiente.ruta} rel="next" className="cp-paso cp-paso--siguiente">
                      <span className="cp-paso__dir">Clase siguiente <ArrowRight size={16} aria-hidden="true" /></span>
                      <span className="cp-paso__titulo">{d.siguiente.titulo}</span>
                    </Link>
                  )}
                </nav>

                <Lecturas lecturas={d.lecturas} />

                {d.sigue && (
                  <section className="cp-sigue" aria-labelledby="cp-sigue-titulo">
                    <h2 id="cp-sigue-titulo">Lo que sigue en el {d.curso.nombre}</h2>
                    <p>{d.sigue.intro}</p>
                    {d.sigue.enUnidad.length > 0 && (
                      <>
                        <h3>Más clases de esta unidad</h3>
                        <ul>{d.sigue.enUnidad.slice(0, 6).map((c) => <li key={c.ruta}><Link to={c.ruta}>{c.titulo}</Link></li>)}</ul>
                      </>
                    )}
                    {d.sigue.despues.length > 0 && (
                      <>
                        <h3>Unidades que siguen</h3>
                        <ul>{d.sigue.despues.map((u) => <li key={u.ruta}><Link to={u.ruta}>{u.nombre}</Link> ({u.clases} {u.clases === 1 ? 'clase abierta' : 'clases abiertas'})</li>)}</ul>
                      </>
                    )}
                    <h3>Preguntas sobre el curso</h3>
                    {d.sigue.preguntas.map(([q, a]) => (
                      <details key={q}>
                        <summary>{q}</summary>
                        <p>{a}</p>
                      </details>
                    ))}
                  </section>
                )}

                <section className="cp-cta" aria-labelledby="cp-cta-titulo">
                  <Sparkles size={22} aria-hidden="true" />
                  <div>
                    <h2 id="cp-cta-titulo">{conCertificado ? 'Sigue el curso completo y certifícate' : 'Sigue el curso completo'}</h2>
                    <p>
                      {d.curso.clases ? `El ${d.curso.nombre} tiene ${d.curso.clases} clases${d.curso.unidades ? ` en ${d.curso.unidades} unidades` : ''}. ` : ''}
                      En el aula guardas tu avance, tomas apuntes, presentas quizzes, actividades y foros, y al terminar emites tu certificado del {d.curso.nombre}.
                    </p>
                  </div>
                  {conCertificado ? (
                    <div>
                      <div className="cp-acciones">
                        <Link to={compraDirecta} onClick={() => medirCta('certificado', 'clase_final', d.curso.slug, { clase: ruta })} className="cp-boton">Estudiar con certificado</Link>
                        <Link to={rutaPrimeraUnidad(d.curso.slug)} onClick={() => medirCta('primera_unidad', 'clase_final', d.curso.slug, { clase: ruta })} className="cp-boton cp-boton--suave">Empezar la primera unidad gratis</Link>
                      </div>
                      <p className="cp-precio">{PRECIO_CURSO_TEXTO}</p>
                    </div>
                  ) : (
                    <Link to={`/${d.curso.slug}`} className="cp-boton">Inscribirme al curso</Link>
                  )}
                </section>
              </article>
            </div>
          </>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
