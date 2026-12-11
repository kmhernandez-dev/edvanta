/**
 * Aula Edvanta: aula virtual empresarial (/aula/*).
 * Participantes en /aula, administración en /aula/admin.
 */
import { lazy, Suspense, useEffect } from 'react';
import { Navigate, Route, Routes, useLocation, useSearchParams } from 'react-router-dom';
import { setMeta } from '../utils/seo';
import './aula.css';
import { AdminShell, DocenteShell, ParticipantShell } from './layout/Shells';
import { Acceso, Entrar, Recuperar } from './pages/Acceso';
import Cuenta from './pages/Cuenta';
import MiAula from './pages/MiAula';
import Moderacion from './pages/admin/Moderacion';
import Solicitudes from './pages/admin/Solicitudes';
import Comunidades from './pages/admin/Comunidades';
import Bitacora from './pages/admin/Bitacora';
import Empresas, { EmpresaDetalle } from './pages/admin/Empresas';
import Grupos, { GrupoDetalle } from './pages/admin/Grupos';
import Importar from './pages/admin/Importar';
import Participantes, { ParticipanteDetalle } from './pages/admin/Participantes';
import Resumen from './pages/admin/Resumen';
import { AulaSessionProvider, homeFor, RequireAula, useAulaSession } from './session';
import { Button } from './ui/Button';
import { EmptyState, PageLoader } from './ui/States';
import { ToastProvider } from './ui/Toast';

// El editor de cursos (texto enriquecido, arrastrar y soltar, visor PDF)
// se descarga solo cuando un administrador lo abre.
const Cursos = lazy(() => import('./pages/admin/Cursos'));
const Seguimiento = lazy(() => import('./pages/admin/Seguimiento'));
const Contactos = lazy(() => import('./pages/admin/Contactos'));
// Edvanta Assist: un solo archivo, cargado solo cuando se abre.
const AssistLayout = lazy(() => import('./pages/admin/Assist'));
const AssistBandeja = lazy(() => import('./pages/admin/Assist').then((m) => ({ default: m.AssistBandeja })));
const AssistPersonas = lazy(() => import('./pages/admin/Assist').then((m) => ({ default: m.AssistPersonas })));
const AssistPersona = lazy(() => import('./pages/admin/Assist').then((m) => ({ default: m.AssistPersona })));
const AssistVentas = lazy(() => import('./pages/admin/Assist').then((m) => ({ default: m.AssistVentas })));
const CursoLayout = lazy(() => import('./pages/admin/curso/CursoLayout'));
const Contenido = lazy(() => import('./pages/admin/curso/Contenido'));
const ClaseEditor = lazy(() => import('./pages/admin/curso/ClaseEditor'));
const Informacion = lazy(() => import('./pages/admin/curso/Informacion'));
const Reglas = lazy(() => import('./pages/admin/curso/Reglas'));
const Revision = lazy(() => import('./pages/admin/curso/Revision'));
const Calificaciones = lazy(() => import('./pages/admin/curso/Calificaciones'));
const Participacion = lazy(() => import('./pages/admin/curso/Participacion'));
const Recursos = lazy(() => import('./pages/admin/curso/Recursos'));
const ParticipantesCurso = lazy(() => import('./pages/admin/curso/ParticipantesCurso'));
const DocentesCurso = lazy(() => import('./pages/admin/curso/DocentesCurso'));
const Versiones = lazy(() => import('./pages/admin/curso/Versiones'));
const VistaPrevia = lazy(() => import('./pages/admin/curso/VistaPrevia'));
const CursoParticipante = lazy(() => import('./pages/curso/CursoParticipante'));
const PortadaCurso = lazy(() => import('./pages/curso/PortadaCurso'));
const ClaseParticipante = lazy(() => import('./pages/curso/ClaseParticipante'));
const RecursosCurso = lazy(() => import('./pages/curso/RecursosCurso'));
const CertificadoCurso = lazy(() => import('./pages/curso/CertificadoCurso'));
const EvaluacionCurso = lazy(() => import('./pages/curso/EvaluacionCurso'));
const QuizCurso = lazy(() => import('./pages/curso/QuizCurso'));
const ActividadCurso = lazy(() => import('./pages/curso/ActividadCurso'));
const ForoCurso = lazy(() => import('./pages/curso/ForoCurso'));
const DocenteCursos = lazy(() => import('./pages/docente/DocenteCursos'));
const DocenteCurso = lazy(() => import('./pages/docente/DocenteCurso'));
const DocenteEntrega = lazy(() => import('./pages/docente/DocenteEntrega'));
const DocenteForo = lazy(() => import('./pages/docente/DocenteForo'));
const DocenteGestion = lazy(() => import('./pages/docente/DocenteGestion'));

const fullPage = (element) => <Suspense fallback={<PageLoader />}>{element}</Suspense>;

// Las páginas de un curso del participante, iguales por su nombre o por id.
const paginasDelCurso = (
  <>
    <Route index element={<PortadaCurso />} />
    <Route path="clase/:clase" element={<ClaseParticipante />} />
    <Route path="evaluacion" element={<EvaluacionCurso />} />
    <Route path="evaluacion/quiz/:quizId" element={<QuizCurso />} />
    <Route path="evaluacion/actividad/:activityId" element={<ActividadCurso />} />
    <Route path="evaluacion/foro/:forumId" element={<ForoCurso />} />
    <Route path="recursos" element={<RecursosCurso />} />
    <Route path="certificado" element={<CertificadoCurso />} />
  </>
);

const TITLES = [
  [/^\/aula\/entrar/, 'Entrar'],
  [/^\/aula\/recuperar/, 'Crear o restablecer contraseña'],
  [/^\/aula\/acceso/, 'Crear contraseña'],
  [/^\/aula\/cuenta/, 'Mi cuenta'],
  [/^\/aula\/admin\/assist\/ventas/, 'Ventas · Edvanta Assist'],
  [/^\/aula\/admin\/assist/, 'Edvanta Assist'],
  [/^\/aula\/admin\/auditoria/, 'Bitácora'],
  [/^\/aula\/admin\/solicitudes/, 'Solicitudes'],
  [/^\/aula\/admin\/comunidades/, 'Grupos de apoyo'],
  [/^\/aula\/admin\/cursos\/\d+\/vista-previa/, 'Vista previa'],
  [/^\/aula\/admin\/cursos\/\d+\/clases/, 'Editar clase'],
  [/^\/aula\/admin\/cursos\/\d+/, 'Editar curso'],
  [/^\/aula\/admin\/cursos/, 'Cursos'],
  [/^\/aula\/admin\/empresas/, 'Empresas'],
  [/^\/aula\/admin\/grupos/, 'Grupos'],
  [/^\/aula\/admin\/seguimiento/, 'Seguimiento CRM'],
  [/^\/aula\/admin\/contactos/, 'Contactos y correos'],
  [/^\/aula\/admin\/participantes\/importar/, 'Importar participantes'],
  [/^\/aula\/admin\/participantes/, 'Participantes'],
  [/^\/aula\/admin/, 'Administración'],
  [/^\/aula\/(curso\/\d+|curso-[^/]+)\/evaluacion\/quiz/, 'Quiz'],
  [/^\/aula\/(curso\/\d+|curso-[^/]+)\/evaluacion\/actividad/, 'Actividad'],
  [/^\/aula\/(curso\/\d+|curso-[^/]+)\/evaluacion\/foro/, 'Foro'],
  [/^\/aula\/(curso\/\d+|curso-[^/]+)\/evaluacion/, 'Evaluación'],
  [/^\/aula\/docente\/curso\/\d+\/gestion/, 'Gestionar curso · Docencia'],
  [/^\/aula\/docente\/curso/, 'Curso · Docencia'],
  [/^\/aula\/docente\/entrega/, 'Revisar entrega'],
  [/^\/aula\/docente\/foro/, 'Revisar foro'],
  [/^\/aula\/docente/, 'Docencia'],
  [/^\/aula\/(curso\/\d+|curso-[^/]+)\/clase/, 'Clase'],
  [/^\/aula\/(curso\/\d+|curso-[^/]+)\/recursos/, 'Recursos del curso'],
  [/^\/aula\/(curso\/\d+|curso-[^/]+)\/certificado/, 'Certificado'],
  [/^\/aula\/curso/, 'Curso'],
  [/^\/aula/, 'Mi aula'],
];

function DocumentMeta() {
  const { pathname } = useLocation();
  useEffect(() => {
    const title = TITLES.find(([re]) => re.test(pathname))?.[1] || 'Aula';
    document.title = `${title} · Aula Edvanta`;
    setMeta('name', 'robots', 'noindex,nofollow');
  }, [pathname]);
  return null;
}

/** Mismo contenido (p. ej. Mi cuenta) dentro del marco de cada rol. */
function RoleShell() {
  const { user } = useAulaSession();
  if (user.role === 'admin') return <AdminShell />;
  if (user.role === 'docente') return <DocenteShell />;
  return <ParticipantShell />;
}

function Home() {
  const { user } = useAulaSession();
  if (user.role === 'admin') return <Navigate to="/aula/admin" replace />;
  if (user.role === 'docente') return <Navigate to="/aula/docente" replace />;
  return <MiAula />;
}

function NotFoundInAula() {
  const { user } = useAulaSession();
  return (
    <EmptyState
      title="Esta página no existe"
      description="Puede que el enlace esté incompleto o que la sección se haya movido."
      action={<Button to={homeFor(user)}>Ir al inicio del aula</Button>}
    />
  );
}

/** Lleva al acceso único de Edvanta y vuelve aquí al entrar. */
function AlAccesoUnico() {
  const [params] = useSearchParams();
  const volver = params.get('volver') || '/aula';
  useEffect(() => {
    window.location.replace(`/cuenta?next=${encodeURIComponent(volver)}`);
  }, [volver]);
  return null;
}

export default function AulaApp() {
  return (
    <AulaSessionProvider>
      <ToastProvider>
        <DocumentMeta />
        <Routes>
          {/* Un solo inicio de sesión: el del aula se retira y redirige
              al de Edvanta, conservando a dónde quería ir la persona. */}
          <Route path="entrar" element={<AlAccesoUnico />} />
          <Route path="recuperar" element={<Recuperar />} />
          <Route path="acceso" element={<Acceso />} />

          <Route path="admin" element={<RequireAula role="admin"><AdminShell /></RequireAula>}>
            <Route index element={<Resumen />} />
            <Route path="assist" element={<AssistLayout />}>
              <Route index element={<AssistBandeja />} />
              <Route path="personas" element={<AssistPersonas />} />
              <Route path="persona" element={<AssistPersona />} />
              <Route path="ventas" element={<AssistVentas />} />
            </Route>
            <Route path="empresas" element={<Empresas />} />
            <Route path="empresas/:id" element={<EmpresaDetalle />} />
            <Route path="grupos" element={<Grupos />} />
            <Route path="grupos/:id" element={<GrupoDetalle />} />
            <Route path="participantes" element={<Participantes />} />
            <Route path="participantes/importar" element={<Importar />} />
            <Route path="participantes/:id" element={<ParticipanteDetalle />} />
            <Route path="seguimiento" element={fullPage(<Seguimiento />)} />
            <Route path="contactos" element={fullPage(<Contactos />)} />
            <Route path="cursos" element={<Cursos />} />
            <Route path="cursos/:id" element={<CursoLayout />}>
              <Route index element={<Contenido />} />
              <Route path="clases/:lessonId" element={<ClaseEditor />} />
              <Route path="informacion" element={<Informacion />} />
              <Route path="revision" element={<Revision />} />
              <Route path="calificaciones" element={<Calificaciones />} />
              <Route path="participacion" element={<Participacion />} />
              <Route path="reglas" element={<Reglas />} />
              <Route path="recursos" element={<Recursos />} />
              <Route path="participantes" element={<ParticipantesCurso />} />
              <Route path="docentes" element={<DocentesCurso />} />
              <Route path="versiones" element={<Versiones />} />
              <Route path="*" element={<NotFoundInAula />} />
            </Route>
            <Route path="comentarios" element={<Moderacion />} />
            <Route path="solicitudes" element={<Solicitudes />} />
            <Route path="comunidades" element={<Comunidades />} />
            <Route path="auditoria" element={<Bitacora />} />
            <Route path="*" element={<NotFoundInAula />} />
          </Route>

          {/* Vista previa a pantalla completa, como la vería un participante. */}
          <Route path="admin/cursos/:id/vista-previa" element={<RequireAula role="admin">{fullPage(<VistaPrevia />)}</RequireAula>} />
          <Route path="admin/cursos/:id/vista-previa/:lessonId" element={<RequireAula role="admin">{fullPage(<VistaPrevia />)}</RequireAula>} />

          <Route path="docente" element={<RequireAula roles={['docente', 'admin']}><DocenteShell /></RequireAula>}>
            <Route index element={fullPage(<DocenteCursos />)} />
            <Route path="curso/:courseId" element={fullPage(<DocenteCurso />)} />
            <Route path="curso/:courseId/gestion" element={fullPage(<DocenteGestion />)} />
            <Route path="entrega/:submissionId" element={fullPage(<DocenteEntrega />)} />
            <Route path="foro/:forumId" element={fullPage(<DocenteForo />)} />
            <Route path="*" element={<NotFoundInAula />} />
          </Route>

          {/* Curso del participante a pantalla completa, por su nombre
              (/aula/curso-de-…). La dirección vieja por id lleva a esa. */}
          <Route path=":cursoRef" element={<RequireAula>{fullPage(<CursoParticipante />)}</RequireAula>}>
            {paginasDelCurso}
          </Route>
          <Route path="curso/:courseId" element={<RequireAula>{fullPage(<CursoParticipante />)}</RequireAula>}>
            {paginasDelCurso}
          </Route>

          <Route element={<RequireAula><RoleShell /></RequireAula>}>
            <Route index element={<Home />} />
            <Route path="cuenta" element={<Cuenta />} />
            <Route path="*" element={<NotFoundInAula />} />
          </Route>
        </Routes>
      </ToastProvider>
    </AulaSessionProvider>
  );
}

