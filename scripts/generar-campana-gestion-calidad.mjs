#!/usr/bin/env node
/**
 * ============================================================
 *  generar-campana-gestion-calidad.mjs — Vista previa de la campaña
 *
 *  Escribe en docs/email-marketing/campana-gestion-calidad/ un HTML por
 *  segmento, armado con el MISMO código que envía el servidor
 *  (api/lib/aula/campana-gestion-calidad.js), y un index.html para
 *  verlos juntos con su asunto, su preencabezado y su curso adicional.
 *
 *  El enlace de baja de las vistas previas no es válido a propósito:
 *  cada correo real lleva el suyo, firmado.
 *
 *  Uso: node scripts/generar-campana-gestion-calidad.mjs
 * ============================================================
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CAMPANA, CURSOS_EXTRA, SEGMENTOS, correoDeCampana } from '../api/lib/aula/campana-gestion-calidad.js';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
const SALIDA = join(RAIZ, 'docs', 'email-marketing', 'campana-gestion-calidad');
const SITIO = 'https://edvanta.co';
const curso = { slug: CAMPANA.slugCurso, certificate_price: 60000 };
const ahora = new Date();
const bajaUrl = `${SITIO}/api/correos/baja?i=0&t=vista-previa`;
const esc = (v) => String(v ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

mkdirSync(SALIDA, { recursive: true });

const DIA = 24 * 60 * 60 * 1000;
const filas = [];
let n = 0;
for (const [clave, s] of Object.entries(SEGMENTOS)) {
  n += 1;
  const num = String(n).padStart(2, '0');
  // «Ya inscrito» cambia según su plazo: con descuento vigente (y su fecha)
  // o con el plazo vencido (precio de lista, sin hablar de descuento).
  const casos = clave === 'inscrito'
    ? [
      { archivo: `${num}b-inscrito-con-descuento.html`, nombre: `${s.nombre}, dentro de sus 7 días`, persona: { correo: 'luis@ejemplo.co', nombre: 'Luis', segmento: clave, inscritoEl: new Date(ahora.getTime() - 2 * DIA).toISOString(), avance: 25 } },
      { archivo: `${num}-${clave}.html`, nombre: `${s.nombre}, plazo vencido`, persona: { correo: 'luis@ejemplo.co', nombre: 'Luis', segmento: clave, inscritoEl: '2026-10-01T12:00:00Z', avance: 40 } },
    ]
    : [{ archivo: `${num}-${clave}.html`, nombre: s.nombre, persona: { correo: 'ana@ejemplo.co', nombre: 'Ana', segmento: clave } }];
  for (const c of casos) {
    const m = correoDeCampana(c.persona, { siteUrl: SITIO, curso, bajaUrl, ahora });
    writeFileSync(join(SALIDA, c.archivo), m.html);
    const pre = m.html.match(/<div style="display:none;[^>]*>([^&<]*)/)?.[1] || '';
    filas.push({ archivo: c.archivo, nombre: c.nombre, asunto: m.subject, pre, extra: s.extra ? CURSOS_EXTRA[s.extra].titulo : '—' });
  }
}

writeFileSync(join(SALIDA, 'index.html'), `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Campaña · Curso de Gestión de Calidad Farmacéutica</title>
<style>
body{margin:0;background:#F2F4F7;font-family:Inter,'Segoe UI',Roboto,Arial,sans-serif;color:#3C4658}
main{max-width:1100px;margin:32px auto;padding:0 20px}
h1{color:#14213D;font-size:24px;margin:0 0 6px}
p{line-height:1.6}
table{width:100%;border-collapse:collapse;background:#fff;border:1px solid #E3E7EE;border-radius:8px;overflow:hidden;font-size:14px}
th,td{text-align:left;padding:12px 14px;border-bottom:1px solid #E3E7EE;vertical-align:top}
th{background:#0F2557;color:#fff;font-weight:600}
a{color:#1F4FB0;font-weight:600}
.pre{color:#6B7488;font-size:13px}
</style></head>
<body><main>
<h1>Campaña: Curso de Gestión de Calidad Farmacéutica</h1>
<p>Un correo por segmento, armado con el mismo código que envía el servidor. Los nombres son de ejemplo. «Ya inscrito» sale dos veces: dentro de sus 7 días, con su fecha real de vencimiento, y con el plazo vencido, cuando paga el precio de lista y el correo no habla de descuento.</p>
<table>
<thead><tr><th>Segmento</th><th>Asunto y preencabezado</th><th>Curso adicional</th><th>Vista</th></tr></thead>
<tbody>
${filas.map((f) => `<tr><td>${esc(f.nombre)}</td><td>${esc(f.asunto)}<div class="pre">${esc(f.pre)}</div></td><td>${esc(f.extra)}</td><td><a href="${f.archivo}">Ver correo</a></td></tr>`).join('\n')}
</tbody></table>
</main></body></html>
`);

console.log(`Listo: ${filas.length} correos en ${SALIDA}`);
