/**
 * Datos que la API dejó en el HTML de la página (11-dic-2026).
 *
 * api/routes/paginas-publicas.js escribe en <script type="application/json"
 * id="datos-iniciales"> lo mismo que devolvería la API (ficha de curso o
 * clase abierta). La aplicación arranca con eso en vez de borrar la página
 * del servidor y esperar la API: así ni un renderizador que toma la foto
 * antes de tiempo ni uno sin acceso a /api (Google, cuando robots.txt la
 * bloqueaba) ven «Cargando…» o «No encontramos este curso».
 *
 * Solo devuelve los datos si son del tipo y la página que se piden: tras
 * navegar dentro de la app, el script sigue en el documento pero es de la
 * primera página.
 */
export function datosDelHtml(tipo, ref, doc = typeof document !== 'undefined' ? document : null) {
  const nodo = doc?.getElementById?.('datos-iniciales');
  if (!nodo || !ref) return null;
  try {
    const j = JSON.parse(nodo.textContent || 'null');
    if (j?.tipo !== tipo || !j.data) return null;
    const url = String(j.data.url || '');
    return j.ref === ref || url.slice(1) === ref || j.data.id === ref ? j : null;
  } catch {
    return null;
  }
}
