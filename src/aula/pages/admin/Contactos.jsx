/**
 * ============================================================
 *  Contactos.jsx — CRM de contactos y correos (EDV-CRM-001)
 *
 *  Todas las personas de la base en una ficha por correo: a quién se le
 *  puede escribir (permiso por marca y supresiones), su público y su
 *  profesión, y qué pasó con cada correo (entregado, abierto, clic,
 *  rebote, queja). Documento: docs/crm/CRM-CONTACTOS-Y-CORREOS.md.
 *
 *  Las fichas las arma el servidor cada hora desde las fuentes; aquí se
 *  consultan, se corrigen (con motivo) y se exportan. Cada corrección,
 *  baja y exportación queda en la bitácora.
 * ============================================================
 */

import { Fragment, useEffect, useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Download, MailCheck, MailX, RefreshCw, Search, ShieldOff, Users } from 'lucide-react';
import { downloadFrom, get, post } from '../../api';
import { Card, PageHeader, StatCard } from '../../ui/Page';
import { Button } from '../../ui/Button';
import { useAsync } from '../../hooks';

const n = (v) => Number(v || 0).toLocaleString('es-CO');
const pct = (a, b) => (Number(b) > 0 ? `${Math.round((Number(a) / Number(b)) * 100)} %` : '—');

const fecha = (iso, conHora = false) => {
  if (!iso) return '—';
  try {
    return new Date(iso).toLocaleString('es-CO', {
      day: 'numeric', month: 'short', year: 'numeric', ...(conHora ? { hour: '2-digit', minute: '2-digit' } : {}),
    });
  } catch { return '—'; }
};

const hace = (iso) => {
  if (!iso) return '';
  const min = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
  if (min < 1) return 'hace un momento';
  if (min < 60) return `hace ${min} min`;
  const h = Math.round(min / 60);
  if (h < 48) return `hace ${h} h`;
  return `hace ${Math.round(h / 24)} días`;
};

const EVENTOS = {
  enviado: 'Enviado', entregado: 'Entregado', demorado: 'Demorado', abierto: 'Abierto', clic: 'Clic',
  rebote: 'Rebote', queja: 'Queja (spam)', fallido: 'Falló', suprimido: 'Suprimido por Resend',
};

const ORIGENES_DEL_PERMISO = {
  solicitudes: 'Formulario de Edvanta',
  comunidad_inscripciones: 'Grupo de apoyo',
  leads: 'Feliz Sin Tiroides',
  contigo_alto_costo: 'Contigo Alto Costo',
  contigo_alto_costo_autorizaciones: 'Contigo Alto Costo',
  correos_bajas: 'Lista de bajas',
  resend: 'Resend',
  administracion: 'Administración',
};

const PLANTILLAS = {
  'campana-gestion-calidad': 'Campaña · Gestión de Calidad',
  'registro-profesional': 'Bienvenida · profesional',
  'registro-guia': 'Guía solicitada',
  'registro-paciente': 'Bienvenida · paciente',
  'bienvenida-comunidad': 'Bienvenida · grupo de apoyo',
  'registro-institucion': 'Propuesta institucional',
  'registro-asesoria': 'Asesoría',
  'inscripcion-curso': 'Inscripción a un curso',
  'bienvenida-curso': 'Bienvenida al curso',
  'recordatorio-curso': 'Recordatorio del curso',
  'reactivacion-curso': 'Reactivación del curso',
  'curso-completado': 'Curso completado',
  'pago-pendiente': 'Pago pendiente',
  'certificado-emitido': 'Certificado emitido',
  'certificado-pagado': 'Certificado pagado',
  'certificado-por-vencer': 'Certificado por vencer',
};
const plantilla = (p) => PLANTILLAS[p] || p;

const CHIP = {
  neutral: 'bg-[var(--aula-neutral-soft)] text-[var(--aula-muted)]',
  ok: 'bg-[#ECFDF3] text-[#067647]',
  alerta: 'bg-[#FFFAEB] text-[#B54708]',
  peligro: 'bg-[#FEF3F2] text-[#B42318]',
  info: 'bg-[#E8EEFB] text-[#082E86]',
};

function Chip({ tono = 'neutral', children }) {
  return <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold ${CHIP[tono]}`}>{children}</span>;
}

function Estado({ c, e }) {
  if (c.suprimido) return <Chip tono="peligro">{e?.supresiones?.[c.suprimido] || 'Suprimido'}</Chip>;
  if (c.equipo) return <Chip>Equipo</Chip>;
  if (c.apto) return <Chip tono="ok">Apto</Chip>;
  return <Chip tono="alerta">Sin permiso</Chip>;
}

const selectCls = 'min-h-9 rounded-full border border-[var(--aula-border)] bg-white px-3 text-sm font-semibold text-[var(--aula-text)]';
const campoCls = 'mt-1 w-full rounded-[var(--aula-radius)] border border-[var(--aula-border)] bg-white p-2.5 text-sm outline-none focus:border-[var(--aula-secondary)]';

function Segmentos({ resumen, e, onFiltro }) {
  const publicos = Object.keys(e.publicos).map((k) => [k, resumen.porPublico[k]]).filter(([, v]) => v);
  const profesiones = Object.keys(e.profesiones)
    .map((k) => [k, resumen.porProfesion[k]]).filter(([, v]) => v)
    .sort((a, b) => b[1].total - a[1].total);
  const fila = (clave, etiqueta, total, aptos, onClick) => (
    <li key={clave}>
      <button type="button" onClick={onClick}
        className="flex w-full items-center justify-between gap-3 rounded-[var(--aula-radius-sm)] px-2 py-1.5 text-left text-sm hover:bg-[var(--aula-neutral-soft)]">
        <span className="font-semibold text-[var(--aula-text)]">{etiqueta}</span>
        <span className="tabular-nums text-[var(--aula-muted)]">{n(total)} · <span className="font-bold text-[#067647]">{n(aptos)} aptos</span></span>
      </button>
    </li>
  );
  return (
    <Card title="Segmentos" description="Haz clic en un segmento para ver sus contactos. «Aptos» son los que tienen permiso vigente y no están suprimidos.">
      <div className="grid gap-6 lg:grid-cols-3">
        <div>
          <h3 className="mb-2 text-xs font-bold uppercase tracking-wide text-[var(--aula-muted)]">Por público</h3>
          <ul>{publicos.map(([k, v]) => fila(k, e.publicos[k], v.total, v.aptos, () => onFiltro({ publico: k })))}</ul>
        </div>
        <div>
          <h3 className="mb-2 text-xs font-bold uppercase tracking-wide text-[var(--aula-muted)]">Por profesión</h3>
          <ul>{profesiones.map(([k, v]) => fila(k, e.profesiones[k], v.total, v.aptos, () => onFiltro({ profesion: k })))}</ul>
        </div>
        <div>
          <h3 className="mb-2 text-xs font-bold uppercase tracking-wide text-[var(--aula-muted)]">Por marca (permiso de correo comercial)</h3>
          <ul>
            {Object.keys(e.marcas).map((k) => {
              const v = resumen.porMarca[k] || { con_permiso: 0, aptos: 0, contactos: 0 };
              return fila(k, `${e.marcas[k]} · ${n(v.contactos)} contactos`, v.con_permiso, v.aptos, () => onFiltro({ marca: k }));
            })}
          </ul>
          <p className="mt-3 text-xs leading-5 text-[var(--aula-muted)]">
            Una persona puede estar en más de un público (por ejemplo, profesional y paciente). Quien solo bajó una guía de
            Feliz Sin Tiroides queda «Sin clasificar»: no dijo si es paciente.
          </p>
        </div>
      </div>
    </Card>
  );
}

function Campanas({ filas }) {
  return (
    <Card title="Correos y campañas · últimos 180 días"
      description="Las tasas se calculan sobre los envíos con id de Resend (los que salieron desde que existe el CRM). Bajas: personas que se dieron de baja después de ese correo.">
      {!filas.length ? (
        <p className="text-sm text-[var(--aula-muted)]">Aún no hay envíos registrados.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wide text-[var(--aula-muted)]">
                <th className="py-2 pr-3">Correo</th>
                <th className="py-2 pr-3 text-right">Enviados</th>
                <th className="py-2 pr-3 text-right">Entregados</th>
                <th className="py-2 pr-3 text-right">Abiertos</th>
                <th className="py-2 pr-3 text-right">Clics</th>
                <th className="py-2 pr-3 text-right">Rebotes</th>
                <th className="py-2 pr-3 text-right">Quejas</th>
                <th className="py-2 text-right">Bajas</th>
              </tr>
            </thead>
            <tbody>
              {filas.map((f) => (
                <tr key={`${f.plantilla}-${f.clave}`} className="border-t border-[var(--aula-border)]">
                  <td className="py-2 pr-3">
                    <p className="font-semibold text-[var(--aula-text)]">{plantilla(f.plantilla)}</p>
                    <p className="text-xs text-[var(--aula-muted)]">{f.clave ? `${f.clave} · ` : ''}{fecha(f.desde)} – {fecha(f.hasta)}</p>
                  </td>
                  <td className="py-2 pr-3 text-right tabular-nums">{n(f.enviados)}{f.rastreables < f.enviados && <span className="block text-xs text-[var(--aula-muted)]">{n(f.rastreables)} con id</span>}</td>
                  <td className="py-2 pr-3 text-right tabular-nums">{n(f.entregados)} <span className="text-xs text-[var(--aula-muted)]">{pct(f.entregados, f.rastreables)}</span></td>
                  <td className="py-2 pr-3 text-right tabular-nums">{n(f.abiertos)} <span className="text-xs text-[var(--aula-muted)]">{pct(f.abiertos, f.entregados)}</span></td>
                  <td className="py-2 pr-3 text-right tabular-nums">{n(f.clics)} <span className="text-xs text-[var(--aula-muted)]">{pct(f.clics, f.entregados)}</span></td>
                  <td className="py-2 pr-3 text-right tabular-nums">{n(f.rebotes)}</td>
                  <td className="py-2 pr-3 text-right tabular-nums">{n(f.quejas)}</td>
                  <td className="py-2 text-right tabular-nums">{n(f.bajas)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
}

function Corregir({ c, e, onListo }) {
  const [publico, setPublico] = useState(c.publicoManual || '');
  const [profesion, setProfesion] = useState(c.profesionManual || '');
  const [etiquetas, setEtiquetas] = useState((c.etiquetas || []).join(', '));
  const [notas, setNotas] = useState(c.notas || '');
  const [motivo, setMotivo] = useState('');
  const [estado, setEstado] = useState({ ocupado: false, error: '' });

  const guardar = async (ev) => {
    ev.preventDefault();
    setEstado({ ocupado: true, error: '' });
    try {
      await post(`/admin/contactos/${c.id}`, {
        publicoManual: publico, profesionManual: profesion, notas,
        etiquetas: etiquetas.split(',').map((x) => x.trim()).filter(Boolean), motivo,
      });
      setMotivo('');
      setEstado({ ocupado: false, error: '' });
      onListo('Corrección guardada y registrada en la bitácora.');
    } catch (err) {
      setEstado({ ocupado: false, error: err.message });
    }
  };

  return (
    <form onSubmit={guardar} className="rounded-[var(--aula-radius)] border border-[var(--aula-border)] p-4">
      <h4 className="text-sm font-bold text-[var(--aula-text)]">Corregir clasificación</h4>
      <p className="mt-0.5 text-xs text-[var(--aula-muted)]">Lo corregido manda sobre lo calculado y la sincronización no lo cambia. Vacío vuelve a lo calculado.</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <label className="text-xs font-bold text-[var(--aula-muted)]">Público
          <select value={publico} onChange={(ev) => setPublico(ev.target.value)} className={campoCls}>
            <option value="">Calculado: {e.publicos[c.publicoCalculado]}</option>
            {Object.entries(e.publicos).filter(([k]) => k !== 'sin_clasificar').map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
        </label>
        <label className="text-xs font-bold text-[var(--aula-muted)]">Profesión
          <select value={profesion} onChange={(ev) => setProfesion(ev.target.value)} className={campoCls}>
            <option value="">Calculada: {e.profesiones[c.profesionCalculada]}</option>
            {Object.entries(e.profesiones).filter(([k]) => k !== 'sin_dato').map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
        </label>
        <label className="text-xs font-bold text-[var(--aula-muted)] sm:col-span-2">Etiquetas (separadas por comas)
          <input value={etiquetas} onChange={(ev) => setEtiquetas(ev.target.value)} maxLength={900} className={campoCls} placeholder="feria 2026, interesado en auditoría" />
        </label>
        <label className="text-xs font-bold text-[var(--aula-muted)] sm:col-span-2">Notas internas
          <textarea value={notas} onChange={(ev) => setNotas(ev.target.value)} rows={2} maxLength={2000} className={`${campoCls} resize-y`}
            placeholder="Qué se habló. No escribas datos de salud (diagnósticos, medicamentos)." />
        </label>
        <label className="text-xs font-bold text-[var(--aula-muted)] sm:col-span-2">Motivo del cambio (obligatorio)
          <input value={motivo} onChange={(ev) => setMotivo(ev.target.value)} required minLength={5} maxLength={300} className={campoCls}
            placeholder="Ej.: confirmó por WhatsApp que es regente" />
        </label>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <Button size="sm" type="submit" disabled={estado.ocupado || motivo.trim().length < 5}>Guardar corrección</Button>
        {estado.error && <span role="alert" className="text-xs font-semibold text-[var(--aula-danger)]">{estado.error}</span>}
      </div>
    </form>
  );
}

function DarDeBaja({ c, onListo }) {
  const [motivo, setMotivo] = useState('');
  const [borrar, setBorrar] = useState(false);
  const [estado, setEstado] = useState({ ocupado: false, error: '' });

  const enviar = async (ev) => {
    ev.preventDefault();
    const texto = borrar
      ? `¿Dar de baja a ${c.correo} y borrar sus datos del CRM? Quedarán solo el correo y la fecha de la baja.`
      : `¿Dar de baja a ${c.correo}? No recibirá más correos comerciales de ninguna marca.`;
    if (!window.confirm(texto)) return;
    setEstado({ ocupado: true, error: '' });
    try {
      await post(`/admin/contactos/${c.id}/suprimir`, { motivo, borrarDatos: borrar });
      setEstado({ ocupado: false, error: '' });
      onListo('Baja registrada. La persona ya no recibirá correos comerciales.');
    } catch (err) {
      setEstado({ ocupado: false, error: err.message });
    }
  };

  if (c.suprimido === 'solicitud') return null;
  return (
    <form onSubmit={enviar} className="rounded-[var(--aula-radius)] border border-[#FECDCA] bg-[#FFFBFA] p-4">
      <h4 className="flex items-center gap-1.5 text-sm font-bold text-[#B42318]"><ShieldOff className="h-4 w-4" aria-hidden="true" /> Dar de baja por solicitud</h4>
      <p className="mt-0.5 text-xs text-[var(--aula-muted)]">Para cuando la persona lo pide por WhatsApp, teléfono o correo. Los correos de sus cursos y compras siguen llegando.</p>
      <label className="mt-3 block text-xs font-bold text-[var(--aula-muted)]">Motivo (obligatorio)
        <input value={motivo} onChange={(ev) => setMotivo(ev.target.value)} required minLength={5} maxLength={300} className={campoCls}
          placeholder="Ej.: lo pidió por WhatsApp el 7 de diciembre" />
      </label>
      <label className="mt-2 flex items-start gap-2 text-xs text-[var(--aula-text)]">
        <input type="checkbox" checked={borrar} onChange={(ev) => setBorrar(ev.target.checked)} className="mt-0.5" />
        También pidió borrar sus datos (el CRM conserva solo el correo, la baja y la prueba del permiso, como exige la Ley 1581).
      </label>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <Button size="sm" variant="secondary" type="submit" disabled={estado.ocupado || motivo.trim().length < 5}>Registrar baja</Button>
        {estado.error && <span role="alert" className="text-xs font-semibold text-[var(--aula-danger)]">{estado.error}</span>}
      </div>
    </form>
  );
}

function Ficha({ id, e, onCambio }) {
  const [version, setVersion] = useState(0);
  const [aviso, setAviso] = useState('');
  const detalle = useAsync(({ signal }) => get(`/admin/contactos/${id}`, { signal }), [id, version]);
  const listo = (texto) => { setAviso(texto); setVersion((v) => v + 1); onCambio(); };

  if (detalle.loading && !detalle.data) return <p className="p-4 text-sm text-[var(--aula-muted)]">Cargando la ficha…</p>;
  if (detalle.error) return <p role="alert" className="p-4 text-sm font-semibold text-[var(--aula-danger)]">{detalle.error.message}</p>;
  const { contacto: c, permisos, baja, envios, eventos, cambios } = detalle.data;

  const datos = [
    ['Código', c.codigo],
    ['Ubicación', [c.ciudad, c.pais].filter(Boolean).join(', ')],
    ['Fuentes', c.fuentes.map((f) => e.fuentes[f]).join(', ') || 'Sin fuentes vigentes'],
    ['Cuenta del aula', c.cuentaAula ? `Sí · ${n(c.cursosInscritos)} cursos` : 'No'],
    ['Compras', c.compras ? `${n(c.compras)} · última ${fecha(c.ultimaCompraEl)}` : 'Ninguna'],
    ['Primera vez', fecha(c.primeraVezEl)],
    ['Última actividad', fecha(c.ultimaActividadEl, true)],
    ['Último correo', fecha(c.ultimoEnvioEl, true)],
    ['Última apertura', fecha(c.ultimaAperturaEl, true)],
    ['Último clic', fecha(c.ultimoClicEl, true)],
  ];

  return (
    <div className="space-y-4 bg-[var(--aula-neutral-soft)] p-4">
      {aviso && <p role="status" className="rounded-[var(--aula-radius-sm)] bg-[#ECFDF3] p-2.5 text-sm font-semibold text-[#067647]">{aviso}</p>}
      {c.datosBorradosEl && (
        <p className="rounded-[var(--aula-radius-sm)] bg-white p-2.5 text-sm text-[var(--aula-muted)]">
          Datos borrados a pedido de la persona el {fecha(c.datosBorradosEl)}. Solo se conserva lo que llegue después.
        </p>
      )}
      <div className="grid gap-4 lg:grid-cols-2">
        <section className="rounded-[var(--aula-radius)] bg-white p-4">
          <h4 className="text-sm font-bold text-[var(--aula-text)]">Datos</h4>
          <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
            {datos.map(([k, v]) => (
              <Fragment key={k}>
                <dt className="font-semibold text-[var(--aula-text)]">{k}</dt>
                <dd className="text-[var(--aula-muted)]">{v || '—'}</dd>
              </Fragment>
            ))}
          </dl>
        </section>
        <section className="rounded-[var(--aula-radius)] bg-white p-4">
          <h4 className="text-sm font-bold text-[var(--aula-text)]">Clasificación</h4>
          <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
            <dt className="font-semibold">Público</dt>
            <dd className="text-[var(--aula-muted)]">
              {e.publicos[c.publico]}
              {c.publicoManual ? ` · corregido a mano (calculado: ${e.publicos[c.publicoCalculado]})` : c.publicoFuente ? ` · ${c.publicoFuente}` : ''}
            </dd>
            <dt className="font-semibold">Perfiles</dt>
            <dd className="text-[var(--aula-muted)]">{c.perfiles.map((p) => e.publicos[p]).join(', ')}</dd>
            <dt className="font-semibold">Profesión</dt>
            <dd className="text-[var(--aula-muted)]">{e.profesiones[c.profesion]}{c.profesionManual ? ` · corregida a mano (calculada: ${e.profesiones[c.profesionCalculada]})` : ''}</dd>
            <dt className="font-semibold">Áreas</dt>
            <dd className="text-[var(--aula-muted)]">{c.areas.join(', ') || '—'}</dd>
            <dt className="font-semibold">Etiquetas</dt>
            <dd className="text-[var(--aula-muted)]">{c.etiquetas.join(', ') || '—'}</dd>
            {c.notas && (<><dt className="font-semibold">Notas</dt><dd className="whitespace-pre-wrap text-[var(--aula-muted)]">{c.notas}</dd></>)}
          </dl>
        </section>
      </div>

      <section className="rounded-[var(--aula-radius)] bg-white p-4">
        <div className="flex flex-wrap items-center gap-2">
          <h4 className="text-sm font-bold text-[var(--aula-text)]">Permiso de correo comercial</h4>
          {c.novedades.length ? c.novedades.map((m) => <Chip key={m} tono="ok">{e.marcas[m]}</Chip>) : <Chip tono="alerta">Sin permiso vigente</Chip>}
          {baja && <Chip tono="peligro">{e.supresiones[baja.motivo]} · {fecha(baja.el)}</Chip>}
          {baja && !c.suprimido && <Chip tono="info">La baja ya no rige: volvió a autorizar después</Chip>}
        </div>
        {!permisos.length ? (
          <p className="mt-2 text-sm text-[var(--aula-muted)]">No hay permisos ni revocaciones registrados.</p>
        ) : (
          <div className="mt-2 overflow-x-auto">
            <table className="w-full min-w-[620px] text-sm">
              <thead><tr className="text-left text-xs uppercase tracking-wide text-[var(--aula-muted)]">
                <th className="py-1.5 pr-3">Fecha</th><th className="py-1.5 pr-3">Marca</th><th className="py-1.5 pr-3">Acción</th><th className="py-1.5 pr-3">Origen</th><th className="py-1.5">Detalle</th>
              </tr></thead>
              <tbody>
                {permisos.map((p) => (
                  <tr key={p.id} className="border-t border-[var(--aula-border)]">
                    <td className="py-1.5 pr-3 whitespace-nowrap">{fecha(p.ocurridoEl, true)}</td>
                    <td className="py-1.5 pr-3">{p.marca === 'todas' ? 'Todas' : e.marcas[p.marca]}</td>
                    <td className="py-1.5 pr-3">{p.accion === 'otorga' ? <Chip tono="ok">Autoriza</Chip> : <Chip tono="peligro">Revoca</Chip>}</td>
                    <td className="py-1.5 pr-3">{ORIGENES_DEL_PERMISO[p.fuente] || p.fuente} <span className="text-xs text-[var(--aula-muted)]">#{p.fuenteId}</span></td>
                    <td className="py-1.5 text-[var(--aula-muted)]">{p.detalle}{p.registradoPor !== 'sistema' ? ` · ${p.registradoPor}` : ''}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="rounded-[var(--aula-radius)] bg-white p-4">
          <h4 className="text-sm font-bold text-[var(--aula-text)]">Correos enviados</h4>
          {!envios.length ? <p className="mt-2 text-sm text-[var(--aula-muted)]">Ninguno del embudo ni de campañas.</p> : (
            <ul className="mt-2 space-y-1.5 text-sm">
              {envios.map((x) => (
                <li key={x.id} className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-semibold text-[var(--aula-text)]">{plantilla(x.plantilla)}{x.detalle ? <span className="font-normal text-[var(--aula-muted)]"> · {x.detalle}</span> : ''}</span>
                  <span className="text-xs text-[var(--aula-muted)]">{fecha(x.el, true)} · {x.enviado ? 'salió' : 'no salió'}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
        <section className="rounded-[var(--aula-radius)] bg-white p-4">
          <h4 className="text-sm font-bold text-[var(--aula-text)]">Lo que pasó con sus correos</h4>
          {!eventos.length ? <p className="mt-2 text-sm text-[var(--aula-muted)]">Sin avisos de Resend todavía.</p> : (
            <ul className="mt-2 space-y-1.5 text-sm">
              {eventos.map((x, i) => (
                <li key={`${x.el}-${i}`} className="flex flex-wrap items-baseline justify-between gap-2">
                  <span>
                    <Chip tono={['rebote', 'queja', 'fallido', 'suprimido'].includes(x.tipo) ? 'peligro' : x.tipo === 'clic' || x.tipo === 'abierto' ? 'ok' : 'neutral'}>{EVENTOS[x.tipo]}</Chip>{' '}
                    <span className="text-[var(--aula-text)]">{x.asunto || ''}</span>
                    {x.enlace && <span className="block text-xs text-[var(--aula-muted)]">{x.enlace}</span>}
                    {x.detalle?.mensaje && <span className="block text-xs text-[var(--aula-muted)]">{x.detalle.mensaje}</span>}
                  </span>
                  <span className="text-xs text-[var(--aula-muted)]">{fecha(x.el, true)}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Corregir key={`corregir-${c.actualizadoEl}`} c={c} e={e} onListo={listo} />
        <DarDeBaja key={`baja-${c.actualizadoEl}`} c={c} onListo={listo} />
      </div>

      {cambios.length > 0 && (
        <section className="rounded-[var(--aula-radius)] bg-white p-4">
          <h4 className="text-sm font-bold text-[var(--aula-text)]">Cambios registrados</h4>
          <ul className="mt-2 space-y-1.5 text-sm">
            {cambios.map((x, i) => (
              <li key={`${x.el}-${i}`}>
                <span className="font-semibold text-[var(--aula-text)]">{x.resumen}</span>
                <span className="text-[var(--aula-muted)]"> · {x.actor || 'sistema'} · {fecha(x.el, true)}</span>
                {x.motivo && <span className="block text-xs text-[var(--aula-muted)]">Motivo: {x.motivo}</span>}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

const VACIO = { q: '', publico: '', profesion: '', marca: '', estado: '', fuente: '', interaccion: '' };

export default function Contactos() {
  const [filtros, setFiltros] = useState(VACIO);
  const [busqueda, setBusqueda] = useState('');
  const [pagina, setPagina] = useState(1);
  const [version, setVersion] = useState(0);
  const [abierto, setAbierto] = useState(null);
  const [aviso, setAviso] = useState({ texto: '', error: false });
  const [sincronizando, setSincronizando] = useState(false);
  const [descargando, setDescargando] = useState(false);

  const consulta = useMemo(
    () => new URLSearchParams(Object.entries(filtros).filter(([, v]) => v)).toString(),
    [filtros],
  );
  const resumen = useAsync(({ signal }) => get('/admin/contactos/resumen', { signal }), [version]);
  const lista = useAsync(
    ({ signal }) => get(`/admin/contactos?${consulta}${consulta ? '&' : ''}pagina=${pagina}`, { signal }),
    [consulta, pagina, version],
  );

  useEffect(() => {
    const t = setTimeout(() => setFiltros((f) => (f.q === busqueda.trim() ? f : { ...f, q: busqueda.trim() })), 350);
    return () => clearTimeout(t);
  }, [busqueda]);
  useEffect(() => { setPagina(1); setAbierto(null); }, [consulta]);

  const poner = (cambios) => setFiltros((f) => ({ ...f, ...cambios }));
  const limpiar = () => { setBusqueda(''); setFiltros(VACIO); };
  const recargar = () => setVersion((v) => v + 1);

  const sincronizar = async () => {
    setSincronizando(true);
    setAviso({ texto: '', error: false });
    try {
      const r = await post('/admin/contactos/sincronizar', {});
      setAviso({ texto: `Sincronizado: ${n(r.contactos)} contactos · ${n(r.nuevos)} nuevos · ${n(r.actualizados)} actualizados · ${n(r.permisos_nuevos)} permisos nuevos en el libro.`, error: false });
      recargar();
    } catch (err) {
      setAviso({ texto: err.message, error: true });
    } finally {
      setSincronizando(false);
    }
  };

  const descargar = async () => {
    setDescargando(true);
    try {
      await downloadFrom(`/admin/contactos.csv${consulta ? `?${consulta}` : ''}`, 'contactos-edvanta.csv');
    } catch (err) {
      setAviso({ texto: err.message, error: true });
    } finally {
      setDescargando(false);
    }
  };

  const r = resumen.data;
  const e = r?.etiquetas;
  const datos = lista.data;
  const hayFiltros = Object.values(filtros).some(Boolean);

  return (
    <>
      <PageHeader
        title="Contactos y correos"
        description="Una ficha por persona con todo lo que sabemos de ella: a quién se le puede escribir y por qué, su público y su profesión, y qué pasó con cada correo."
        actions={(
          <>
            <Button variant="secondary" icon={RefreshCw} disabled={sincronizando} onClick={sincronizar}>
              {sincronizando ? 'Sincronizando…' : 'Sincronizar ahora'}
            </Button>
            <Button variant="secondary" icon={Download} disabled={descargando} onClick={descargar}>
              {hayFiltros ? 'Descargar esta lista (CSV)' : 'Descargar todo (CSV)'}
            </Button>
          </>
        )}
      />

      {aviso.texto && (
        <p role={aviso.error ? 'alert' : 'status'} className={`mb-4 rounded-[var(--aula-radius)] p-3 text-sm font-semibold ${aviso.error ? 'bg-red-50 text-red-700' : 'bg-[#ECFDF3] text-[#067647]'}`}>
          {aviso.texto}
        </p>
      )}
      {resumen.error && (
        <p role="alert" className="mb-4 rounded-[var(--aula-radius)] bg-red-50 p-3 text-sm font-semibold text-red-700">
          {resumen.error.message} <button type="button" onClick={recargar} className="underline">Reintentar</button>
        </p>
      )}

      {r && e && (
        <div className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard label="Contactos" value={n(r.totales.total)} icon={Users} hint="Una ficha por correo, sin duplicados" />
            <StatCard label="Aptos para correo comercial" value={n(r.totales.aptos)} icon={MailCheck} tone="success" hint="Con permiso vigente y sin baja" />
            <StatCard label="Sin permiso" value={n(r.totales.sin_permiso)} tone="warning" hint="Solo correos de sus cursos o compras" />
            <StatCard label="Suprimidos" value={n(r.totales.suprimidos)} icon={MailX} tone="danger"
              hint={Object.entries(r.porSupresion).map(([k, v]) => `${e.supresiones[k]}: ${n(v.total)}`).join(' · ') || 'Bajas, rebotes y quejas'} />
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs text-[var(--aula-muted)]">
            <span>
              Última sincronización:{' '}
              {r.ultimaSincronizacion
                ? `${fecha(r.ultimaSincronizacion.fin_el, true)} (${r.ultimaSincronizacion.origen}) · ${n(r.ultimaSincronizacion.nuevos)} nuevos · ${n(r.ultimaSincronizacion.actualizados)} actualizados`
                : 'todavía no hay; usa «Sincronizar ahora» o espera la vuelta de cada hora'}
            </span>
            <span>
              Avisos de Resend:{' '}
              {r.webhookConfigurado
                ? (r.ultimoEventoEl ? `conectado · último aviso ${hace(r.ultimoEventoEl)}` : 'configurado, sin avisos todavía')
                : 'sin conectar (falta RESEND_WEBHOOK_SECRET): no se ven entregas, aperturas ni rebotes'}
            </span>
          </div>

          <Segmentos resumen={r} e={e} onFiltro={(f) => { setBusqueda(''); setFiltros({ ...VACIO, ...f }); }} />
          <Campanas filas={r.campanas} />
        </div>
      )}

      <section className="mt-6">
        <div className="flex flex-wrap items-center gap-2">
          <label className="relative min-w-[220px] flex-1">
            <span className="sr-only">Buscar por correo, nombre o código</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--aula-muted)]" aria-hidden="true" />
            <input value={busqueda} onChange={(ev) => setBusqueda(ev.target.value)} placeholder="Buscar por correo, nombre o código"
              className="min-h-9 w-full rounded-full border border-[var(--aula-border)] bg-white pl-9 pr-3 text-sm outline-none focus:border-[var(--aula-secondary)]" />
          </label>
          {e && (
            <>
              <select value={filtros.publico} onChange={(ev) => poner({ publico: ev.target.value })} aria-label="Público" className={selectCls}>
                <option value="">Todo público</option>
                {Object.entries(e.publicos).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
              <select value={filtros.profesion} onChange={(ev) => poner({ profesion: ev.target.value })} aria-label="Profesión" className={selectCls}>
                <option value="">Toda profesión</option>
                {Object.entries(e.profesiones).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
              <select value={filtros.marca} onChange={(ev) => poner({ marca: ev.target.value })} aria-label="Permiso por marca" className={selectCls}>
                <option value="">Cualquier permiso</option>
                {Object.entries(e.marcas).map(([k, v]) => <option key={k} value={k}>Con permiso de {v}</option>)}
              </select>
              <select value={filtros.estado} onChange={(ev) => poner({ estado: ev.target.value })} aria-label="Estado" className={selectCls}>
                <option value="">Todo estado</option>
                {Object.entries(e.estados).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
              <select value={filtros.fuente} onChange={(ev) => poner({ fuente: ev.target.value })} aria-label="Fuente" className={selectCls}>
                <option value="">Toda fuente</option>
                {Object.entries(e.fuentes).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
              <select value={filtros.interaccion} onChange={(ev) => poner({ interaccion: ev.target.value })} aria-label="Interacción" className={selectCls}>
                <option value="">Cualquier interacción</option>
                {Object.entries(e.interacciones).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
            </>
          )}
          {hayFiltros && <Button size="sm" variant="ghost" onClick={limpiar}>Quitar filtros</Button>}
        </div>

        {lista.loading && !datos && <p className="mt-6 text-sm text-[var(--aula-muted)]">Cargando contactos…</p>}
        {lista.error && (
          <p role="alert" className="mt-6 rounded-[var(--aula-radius)] bg-red-50 p-4 text-sm font-semibold text-red-700">
            {lista.error.message} <button type="button" onClick={recargar} className="underline">Reintentar</button>
          </p>
        )}
        {datos && !datos.contactos.length && (
          <p className="mt-6 rounded-[var(--aula-radius)] bg-[var(--aula-neutral-soft)] p-6 text-sm text-[var(--aula-muted)]">
            {hayFiltros ? 'No hay contactos con estos filtros.' : 'Todavía no hay contactos. Usa «Sincronizar ahora» para armar las fichas.'}
          </p>
        )}

        {datos?.contactos.length > 0 && e && (
          <>
            <p className="mt-4 text-sm text-[var(--aula-muted)]">{n(datos.total)} contactos{hayFiltros ? ' con estos filtros' : ''}.</p>
            <div className="mt-2 overflow-x-auto rounded-[var(--aula-radius-lg)] border border-[var(--aula-border)] bg-white">
              <table className="w-full min-w-[900px] text-sm">
                <thead>
                  <tr className="border-b border-[var(--aula-border)] text-left text-xs uppercase tracking-wide text-[var(--aula-muted)]">
                    <th className="px-4 py-2.5">Persona</th>
                    <th className="px-4 py-2.5">Público</th>
                    <th className="px-4 py-2.5">Profesión</th>
                    <th className="px-4 py-2.5">Permiso</th>
                    <th className="px-4 py-2.5">Estado</th>
                    <th className="px-4 py-2.5">Última actividad</th>
                    <th className="px-4 py-2.5"><span className="sr-only">Ver ficha</span></th>
                  </tr>
                </thead>
                <tbody>
                  {datos.contactos.map((c) => (
                    <FilaContacto key={c.id} c={c} e={e} abierto={abierto === c.id}
                      onAlternar={() => setAbierto((a) => (a === c.id ? null : c.id))} onCambio={recargar} />
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-4 flex items-center gap-3">
              {pagina > 1 && <Button size="sm" variant="secondary" onClick={() => setPagina((p) => p - 1)}>Anteriores</Button>}
              {datos.hayMas && <Button size="sm" variant="secondary" onClick={() => setPagina((p) => p + 1)}>Siguientes</Button>}
              <span className="text-xs text-[var(--aula-muted)]">Página {pagina}</span>
            </div>
          </>
        )}
      </section>
    </>
  );
}

function FilaContacto({ c, e, abierto, onAlternar, onCambio }) {
  return (
    <>
      <tr className={`border-b border-[var(--aula-border)] align-top ${abierto ? 'bg-[var(--aula-neutral-soft)]' : 'hover:bg-[#FAFBFC]'}`}>
        <td className="px-4 py-2.5">
          <p className="font-semibold text-[var(--aula-text)]">{c.nombre || 'Sin nombre'}</p>
          <p className="text-xs text-[var(--aula-muted)]">{c.correo} · {c.codigo}</p>
        </td>
        <td className="px-4 py-2.5">
          <p className="text-[var(--aula-text)]">{e.publicos[c.publico]}{c.publicoManual ? ' *' : ''}</p>
          {c.perfiles.length > 1 && <p className="text-xs text-[var(--aula-muted)]">También: {c.perfiles.filter((p) => p !== c.publico).map((p) => e.publicos[p]).join(', ')}</p>}
        </td>
        <td className="px-4 py-2.5 text-[var(--aula-text)]">{e.profesiones[c.profesion]}{c.profesionManual ? ' *' : ''}</td>
        <td className="px-4 py-2.5">
          <div className="flex flex-wrap gap-1">
            {c.novedades.length ? c.novedades.map((m) => <Chip key={m} tono="info">{e.marcas[m]}</Chip>) : <span className="text-xs text-[var(--aula-muted)]">—</span>}
          </div>
        </td>
        <td className="px-4 py-2.5"><Estado c={c} e={e} /></td>
        <td className="px-4 py-2.5 text-xs text-[var(--aula-muted)]">{fecha(c.ultimaActividadEl)}</td>
        <td className="px-4 py-2.5 text-right">
          <button type="button" onClick={onAlternar} aria-expanded={abierto}
            className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold text-[var(--aula-primary)] hover:bg-[var(--aula-neutral-soft)]">
            {abierto ? 'Cerrar' : 'Ver ficha'}
            {abierto ? <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" /> : <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />}
          </button>
        </td>
      </tr>
      {abierto && (
        <tr className="border-b border-[var(--aula-border)]">
          <td colSpan={7} className="p-0"><Ficha id={c.id} e={e} onCambio={onCambio} /></td>
        </tr>
      )}
    </>
  );
}
