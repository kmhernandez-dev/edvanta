/**
 * Certificado de aprobación del curso, dentro del aula (/aula/curso-de-…/certificado).
 *
 *  - Sin completar el curso: lo que falta, y cómo se verá.
 *  - Completado: la vista previa con su nombre, el documento (opcional) y
 *    el botón para emitirlo. Se emite una vez y no cambia después.
 *  - Emitido: el diploma, el PDF, el enlace de verificación y LinkedIn.
 *  - Si el curso cobra el certificado, se paga aquí (Mercado Pago) en
 *    cualquier momento; sin el pago aprobado no se emite.
 */
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowLeft, Award, Check, Copy, CreditCard, Download, ExternalLink, Share2, ShieldCheck, Star,
} from 'lucide-react';
import GuiaRecomendada from '../../../components/curso/GuiaRecomendada';
import { get, post } from '../../api';
import { pedirAceptacion } from '../../../lib/aceptacionCompra';
import { useAsync } from '../../hooks';
import { Button } from '../../ui/Button';
import { Alert, ErrorState, LoadingBlock } from '../../ui/States';
import { useToast } from '../../ui/Toast';
import Diploma from '../../../components/edvanta/Diploma';
import { enlaceDeLinkedin, urlDeVerificacion } from '../../../lib/certificado/formato';
import { useCourseData } from './CursoParticipante';

function Emitido({ c, onDescargar, descargando }) {
  const toast = useToast();
  const enlace = urlDeVerificacion(c.codigo);
  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(enlace);
      toast.success('Enlace copiado. Quien lo abra verá que tu certificado es auténtico.');
    } catch {
      toast.info(enlace);
    }
  };
  return (
    <div className="flex flex-col gap-5">
      {c.estado === 'revocado' && (
        <Alert tone="danger" title="Este certificado fue revocado">
          Ya no acredita la aprobación del curso. Escribe a Edvanta si crees que es un error.
        </Alert>
      )}
      <Diploma titular={c.titular} documento={c.documento} curso={c.curso} horas={c.horas} modalidad={c.modalidad} fecha={c.emitidoEl} codigo={c.codigo} />
      {c.estado === 'vigente' && (
        <div className="flex flex-wrap gap-2">
          <Button icon={Download} onClick={onDescargar} loading={descargando} loadingLabel="Preparando el PDF…">Descargar PDF</Button>
          <Button variant="secondary" icon={Copy} onClick={copiar}>Copiar enlace de verificación</Button>
          <Button variant="secondary" icon={Share2} href={enlaceDeLinkedin(c)} target="_blank" rel="noopener noreferrer">
            Agregar a LinkedIn
          </Button>
          <Button variant="ghost" iconRight={ExternalLink} href={enlace} target="_blank" rel="noopener noreferrer">
            Ver la verificación pública
          </Button>
        </div>
      )}
      <p className="flex items-start gap-2 text-sm leading-6 text-[var(--aula-muted)]">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[var(--aula-secondary)]" aria-hidden="true" />
        Código {c.codigo}. Cualquiera puede comprobarlo con el QR o en edvanta.co/certificados; de tu documento solo se muestran los últimos cuatro caracteres.
      </p>
    </div>
  );
}

/**
 * Después de emitir: pedir la valoración (las estrellas en Google y la
 * confianza de quien duda salen de valoraciones reales) y ofrecer la guía
 * que lleva el curso a la práctica.
 */
function SiguientePaso({ titulo, slug }) {
  return (
    <section aria-labelledby="siguiente-paso" className="mt-8 flex flex-col gap-4">
      <h2 id="siguiente-paso" className="text-lg font-extrabold text-[var(--aula-primary)]">Tu siguiente paso</h2>
      {slug && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--aula-radius-lg)] border border-[var(--aula-border)] bg-white p-5">
          <div className="min-w-0">
            <p className="flex items-center gap-2 font-bold"><Star className="h-4 w-4 text-[var(--ds-oro)]" aria-hidden="true" /> ¿Qué te pareció el curso?</p>
            <p className="mt-1 text-sm leading-6 text-[var(--aula-muted)]">Tu valoración ayuda a otros profesionales a decidir. Toma un minuto.</p>
          </div>
          <Button variant="secondary" href={`/${slug}#valoraciones`}>Calificar el curso</Button>
        </div>
      )}
      <GuiaRecomendada curso={{ titulo }} origen="aula-certificado" />
    </section>
  );
}

const pesos = (n) => new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(n);

/** Pago del certificado: precio, estado y botón a Mercado Pago. */
function PagoDelCertificado({ pago, courseId }) {
  const { pathname } = useLocation();
  const [pagando, setPagando] = useState(false);
  const [pagandoPayPal, setPagandoPayPal] = useState(false);
  const [error, setError] = useState(null);
  if (!pago?.requerido || pago.estado === 'pagado') return null;
  // PayPal cobra en dólares (api/lib/paypal.js): solo si está configurado.
  const pagarPayPal = async () => {
    setPagandoPayPal(true);
    setError(null);
    try {
      if (!(await pedirAceptacion())) { setPagandoPayPal(false); return; }
      const res = await post('/me/paypal/orden', { items: [{ id: `certificado-${courseId}` }], volverA: pathname, aceptaTerminos: true });
      if (res.aprobarUrl) window.location.href = res.aprobarUrl;
      else throw new Error('No se pudo abrir PayPal. Intenta de nuevo.');
    } catch (err) {
      setError(err);
      setPagandoPayPal(false);
    }
  };
  const pagar = async () => {
    setPagando(true);
    setError(null);
    try {
      // Aceptación expresa de los términos y del acceso inmediato (Ley 1480, art. 47).
      if (!(await pedirAceptacion())) { setPagando(false); return; }
      const res = await post('/me/checkout', { items: [{ id: `certificado-${courseId}` }], volverA: pathname, aceptaTerminos: true });
      if (res.initPoint) window.location.href = res.initPoint;
      else throw new Error('No se pudo abrir Mercado Pago. Intenta de nuevo.');
    } catch (err) {
      setError(err);
      setPagando(false);
    }
  };
  return (
    <div className="flex flex-col gap-3 rounded-[var(--aula-radius-lg)] border border-[var(--aula-border)] bg-white p-5">
      <p className="text-sm font-bold">Precio del certificado</p>
      <p className="text-2xl font-extrabold text-[var(--aula-primary)]">{pesos(pago.precio)} <span className="text-sm font-semibold text-[var(--aula-muted)]">COP · pago único</span>
        {pago.conDescuento && pago.lista && (
          <span className="ml-2 text-base"><s className="font-semibold text-[var(--aula-muted)]">{pesos(pago.lista)}</s> <b className="text-[var(--ds-teal-strong)]">−{pago.descuentoPct} %</b></span>
        )}
      </p>
      {pago.conDescuento && pago.venceEl && (
        <p className="text-xs text-[var(--aula-muted)]">
          Precio con descuento hasta el {new Date(pago.venceEl).toLocaleDateString('es-CO', { day: 'numeric', month: 'long', timeZone: 'America/Bogota' })}. Después rige el precio de lista.
        </p>
      )}
      <p className="text-sm leading-6 text-[var(--aula-muted)]">
        El curso es gratis; el certificado tiene costo. Puedes pagarlo ahora o cuando termines. Al completar el curso lo emites aquí mismo.
      </p>
      {pago.estado === 'pendiente' && (
        <Alert tone="info" title="Tienes un pago en proceso">
          Si ya pagaste, Mercado Pago puede tardar unos minutos en confirmarlo: recarga esta página más tarde. Si no terminaste el pago, puedes intentarlo de nuevo.
        </Alert>
      )}
      {error && <p role="alert" className="text-sm font-semibold text-[var(--aula-danger)]">{error.message}</p>}
      <Button icon={CreditCard} onClick={pagar} loading={pagando} loadingLabel="Abriendo Mercado Pago…">Pagar mi certificado</Button>
      {pago.paypal?.activo && (
        <>
          <Button variant="secondary" onClick={pagarPayPal} loading={pagandoPayPal} loadingLabel="Abriendo PayPal…">
            Pagar con PayPal · USD {pago.paypal.usd}
          </Button>
          <p className="text-xs text-[var(--aula-muted)]">Fuera de Colombia puedes pagar con PayPal, en dólares.</p>
        </>
      )}
    </div>
  );
}

export default function CertificadoCurso() {
  const { data, courseId, rutas, reload } = useCourseData();
  const toast = useToast();
  const estado = useAsync(({ signal }) => get(`/me/courses/${courseId}/certificate`, { signal }), [courseId]);
  const [documento, setDocumento] = useState('');
  const [emitiendo, setEmitiendo] = useState(false);
  const [descargando, setDescargando] = useState(false);
  const [error, setError] = useState(null);

  const emitir = async (e) => {
    e.preventDefault();
    setEmitiendo(true);
    setError(null);
    try {
      const res = await post(`/me/courses/${courseId}/certificate`, { documento });
      estado.setData((d) => ({ ...d, certificado: res.certificado }));
      reload?.();
      toast.success('¡Listo! Tu certificado ya está emitido.');
    } catch (err) {
      setError(err);
    } finally {
      setEmitiendo(false);
    }
  };

  const descargar = async () => {
    setDescargando(true);
    try {
      const { descargarCertificado } = await import('../../../lib/certificado/pdf');
      await descargarCertificado(estado.data.certificado);
    } catch {
      toast.error('No pudimos preparar el PDF. Intenta de nuevo.');
    } finally {
      setDescargando(false);
    }
  };

  const e = data.enrollment;
  const d = estado.data;
  const { search } = useLocation();
  const volvioDePagar = new URLSearchParams(search).get('pago');
  // Al volver de Mercado Pago, el webhook puede tardar unos segundos.
  useEffect(() => {
    if (volvioDePagar !== 'exitoso') return undefined;
    const t = setTimeout(() => estado.reload(), 4000);
    return () => clearTimeout(t);
  }, [volvioDePagar]); // eslint-disable-line react-hooks/exhaustive-deps
  // Al volver de PayPal (?paypal=retorno&token=<orden>) se captura el pago aquí.
  const consulta = new URLSearchParams(search);
  const volvioDePayPal = consulta.get('paypal');
  const ordenPayPal = consulta.get('token');
  const [confirmandoPayPal, setConfirmandoPayPal] = useState(volvioDePayPal === 'retorno' && Boolean(ordenPayPal));
  useEffect(() => {
    if (volvioDePayPal !== 'retorno' || !ordenPayPal) return;
    let vivo = true;
    post('/me/paypal/capturar', { ordenId: ordenPayPal })
      .then((r) => {
        if (!vivo) return;
        if (r.estado === 'COMPLETED') toast.success('¡Pago recibido! Ya tienes el curso completo y tu certificado.');
        else toast.error('PayPal aún no confirma el pago. Si ya pagaste, recarga en unos minutos.');
        estado.reload();
        reload?.();
      })
      .catch(() => vivo && toast.error('No pudimos confirmar el pago con PayPal. Si ya pagaste, escríbenos por WhatsApp.'))
      .finally(() => vivo && setConfirmandoPayPal(false));
    return () => { vivo = false; };
  }, [volvioDePayPal, ordenPayPal]); // eslint-disable-line react-hooks/exhaustive-deps
  const debePago = Boolean(d?.pago?.requerido && d.pago.estado !== 'pagado');

  return (
    <div className="aula-root min-h-screen">
      <div className="mx-auto max-w-5xl px-4 py-6 sm:py-10">
        <Link to={rutas.base} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--aula-muted)] hover:text-[var(--aula-primary)]">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> {data.snapshot.course.title}
        </Link>
        <h1 className="mt-3 flex items-center gap-2 text-2xl font-extrabold text-[var(--aula-primary)]">
          <Award className="h-6 w-6" aria-hidden="true" /> Tu certificado de aprobación
        </h1>

        <div className="mt-6">
          {estado.loading && !d && <LoadingBlock rows={3} label="Cargando tu certificado" />}
          {estado.error && <ErrorState error={estado.error} onRetry={estado.reload} />}

          {confirmandoPayPal && (
            <Alert tone="info" title="Confirmando tu pago con PayPal" className="mb-5">Un momento, estamos confirmando el pago.</Alert>
          )}
          {volvioDePayPal === 'cancelado' && debePago && (
            <Alert tone="info" title="No se completó el pago" className="mb-5">Cancelaste el pago en PayPal. Puedes intentarlo de nuevo cuando quieras.</Alert>
          )}
          {volvioDePagar === 'exitoso' && debePago && (
            <Alert tone="success" title="Recibimos tu pago" className="mb-5">
              Mercado Pago lo está confirmando. En unos minutos aparecerá como pagado y podrás emitir tu certificado.
            </Alert>
          )}

          {d?.certificado && <Emitido c={d.certificado} onDescargar={descargar} descargando={descargando} />}
          {d?.certificado?.estado === 'vigente' && (
            <SiguientePaso titulo={data.snapshot.course.title} slug={data.courseSlug} />
          )}

          {d && !d.certificado && !d.elegible && (
            <div className="flex flex-col gap-5">
              <Alert tone="info" title="Lo obtienes al completar el curso">
                Llevas {e.lessons.done} de {e.lessons.required} clases obligatorias. Cuando las completes, aquí mismo emites tu certificado.
              </Alert>
              <Diploma muestra curso={d.borrador.curso} horas={d.borrador.horas} modalidad={d.borrador.modalidad} />
              <PagoDelCertificado pago={d.pago} courseId={courseId} />
              <div><Button to={rutas.base} variant="secondary">Volver al curso</Button></div>
            </div>
          )}

          {d && !d.certificado && d.elegible && (
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-start">
              <Diploma previa titular={d.borrador.titular} documento={documento.trim() || null} curso={d.borrador.curso} horas={d.borrador.horas} modalidad={d.borrador.modalidad} />
              <form onSubmit={emitir} className="flex flex-col gap-4 rounded-[var(--aula-radius-lg)] border border-[var(--aula-border)] bg-white p-5">
                <p className="flex items-center gap-2 text-sm font-bold text-[var(--aula-success)]">
                  <Check className="h-4 w-4" aria-hidden="true" /> Completaste el curso
                </p>
                <div>
                  <p className="text-sm font-semibold">Tu nombre en el certificado</p>
                  <p className="mt-1 text-base font-bold text-[var(--aula-primary)]">{d.borrador.titular || 'Tu cuenta no tiene nombre'}</p>
                  <p className="mt-1 text-xs leading-5 text-[var(--aula-muted)]">
                    Sale como está en tu cuenta. ¿Está mal escrito? <Link to="/aula/cuenta" className="font-semibold text-[var(--aula-primary)] underline">Corrígelo en Mi cuenta</Link> antes de emitirlo: después no cambia.
                  </p>
                </div>
                <label className="flex flex-col gap-1.5 text-sm font-semibold">
                  Documento de identidad <span className="font-normal text-[var(--aula-muted)]">(opcional)</span>
                  <input
                    value={documento}
                    onChange={(ev) => setDocumento(ev.target.value)}
                    inputMode="text"
                    maxLength={20}
                    autoComplete="off"
                    className="min-h-11 rounded-[var(--aula-radius)] border border-[var(--aula-border)] px-3 font-normal outline-none focus:border-[var(--aula-secondary)] focus:ring-2 focus:ring-[var(--aula-secondary)]/25"
                  />
                  <span className="text-xs font-normal leading-5 text-[var(--aula-muted)]">
                    Si lo escribes, sale en tu certificado. En la verificación pública solo se ven sus últimos cuatro caracteres.
                  </span>
                </label>
                {error && <p role="alert" className="text-sm font-semibold text-[var(--aula-danger)]">{error.message}</p>}
                {debePago && (
                  <p className="text-sm leading-6 text-[var(--aula-muted)]">Para emitirlo, primero paga el certificado ({pesos(d.pago.precio)} COP).</p>
                )}
                <Button type="submit" icon={Award} loading={emitiendo} loadingLabel="Emitiendo…" disabled={!d.borrador.titular || debePago}>
                  Emitir mi certificado
                </Button>
              </form>
              {debePago && <div className="lg:col-start-2"><PagoDelCertificado pago={d.pago} courseId={courseId} /></div>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
