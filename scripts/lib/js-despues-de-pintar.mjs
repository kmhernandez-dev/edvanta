/**
 * ============================================================
 *  js-despues-de-pintar.mjs — El texto primero, la aplicación después
 *
 *  Core Web Vitals (3-dic-2026): las páginas ya salen con su texto en el
 *  HTML, pero la aplicación (React) competía con la hoja de estilos y la
 *  imagen por la red y, al arrancar, borraba el texto antes de que el
 *  celular alcanzara a pintarlo. Google medía un LCP de más de 2,5 s en
 *  113 artículos.
 *
 *  Este paso (vite.config.js lo aplica al compilar) quita las precargas
 *  de JavaScript y pide la aplicación cuando ya se pintó la página. Tres
 *  disparadores, el que llegue primero: dos cuadros después de pintar,
 *  el evento «load» y, por si acaso, 4 segundos.
 *
 *  La CSP del sitio permite este guion en línea (script-src 'self'
 *  'unsafe-inline', nginx.conf).
 * ============================================================
 */

const MODULO = /<script type="module"[^>]*\ssrc="([^"]+)"[^>]*><\/script>/;

/** El HTML sin precargas y con la aplicación pedida después de pintar. */
export function cargarDespuesDePintar(html) {
  const modulo = MODULO.exec(html);
  if (!modulo) return html;
  const src = modulo[1];
  // Solo rutas propias («/assets/…»); «//otro.sitio» o comillas no se tocan.
  if (!/^\/(?!\/)[A-Za-z0-9._/-]+\.js$/.test(src)) return html;
  const guion = '<script>(function(){var h=0;function c(){if(h)return;h=1;'
    + `var s=document.createElement("script");s.type="module";s.crossOrigin="";s.src="${src}";document.head.appendChild(s)}`
    + 'requestAnimationFrame(function(){requestAnimationFrame(function(){setTimeout(c,0)})});'
    + 'addEventListener("load",c);setTimeout(c,4000)})()</script>';
  return html
    .replace(modulo[0], () => guion)
    .replace(/[ \t]*<link rel="modulepreload"[^>]*>\r?\n?/g, '');
}

/** Plugin de Vite: aplica el cambio al index.html ya compilado. */
export function jsDespuesDePintar() {
  return {
    name: 'edvanta-js-despues-de-pintar',
    apply: 'build',
    transformIndexHtml: { order: 'post', handler: (html) => cargarDespuesDePintar(html) },
  };
}
