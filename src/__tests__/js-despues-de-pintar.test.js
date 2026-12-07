import { describe, expect, it } from 'vitest';
import { cargarDespuesDePintar } from '../../scripts/lib/js-despues-de-pintar.mjs';

const HTML = `<!DOCTYPE html>
<html><head>
    <title>X</title>
    <script type="application/ld+json">{"a":1}</script>
    <script type="module" crossorigin src="/assets/index-ABC123.js"></script>
    <link rel="modulepreload" crossorigin href="/assets/react-dom-1.js">
    <link rel="modulepreload" crossorigin href="/assets/supabase-2.js">
    <link rel="stylesheet" crossorigin href="/assets/index-9.css">
  </head><body><div id="root"><main><h1>Texto</h1></main></div></body></html>`;

// Rendimiento (3-dic-2026): el JavaScript no compite con el texto de la página.
describe('la aplicación se pide después de pintar', () => {
  const s = cargarDespuesDePintar(HTML);
  it('quita las precargas de JavaScript y la etiqueta de la aplicación', () => {
    expect(s).not.toContain('rel="modulepreload"');
    expect(s).not.toContain('<script type="module" crossorigin src=');
  });
  it('la pide con un guion que espera a que se vea la página, con dos respaldos', () => {
    expect(s).toContain('s.src="/assets/index-ABC123.js"');
    expect(s).toContain('requestAnimationFrame');
    expect(s).toContain('addEventListener("load",c)');
    expect(s).toContain('setTimeout(c,4000)');
  });
  it('conserva la hoja de estilos, los datos estructurados y el texto', () => {
    expect(s).toContain('<link rel="stylesheet" crossorigin href="/assets/index-9.css">');
    expect(s).toContain('<script type="application/ld+json">{"a":1}</script>');
    expect(s).toContain('<h1>Texto</h1>');
  });
  it('no cambia una página sin la etiqueta esperada', () => {
    expect(cargarDespuesDePintar('<html><head></head><body></body></html>')).toBe('<html><head></head><body></body></html>');
  });
  it('no toca una dirección rara', () => {
    const raro = HTML.replace('/assets/index-ABC123.js', '//otro.sitio/x.js');
    expect(cargarDespuesDePintar(raro)).toBe(raro);
  });
});
