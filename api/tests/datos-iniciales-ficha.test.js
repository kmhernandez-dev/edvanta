/**
 * La ficha de curso lleva sus datos en el HTML (11-dic-2026) para que la
 * aplicación no borre la página del servidor con «Cargando el curso…».
 * Lo que no puede fallar: que los datos cierren el <script> o inyecten HTML.
 */
import { describe, expect, it } from 'vitest';
import { conMetadatos } from '../routes/paginas-publicas.js';

const PLANTILLA = `<!doctype html><html><head>
<title>Edvanta</title>
<meta name="description" content="x" />
<link rel="canonical" href="https://edvanta.co/" />
<meta name="robots" content="index, follow" />
</head><body><div id="root"></div></body></html>`;

describe('datos iniciales de la ficha', () => {
  it('escribe los datos como JSON que no puede cerrar el script', () => {
    const datos = { tipo: 'ficha', ref: 'curso-de-x', data: { url: '/curso-de-x', titulo: '</script><script>alert(1)</script>' } };
    const html = conMetadatos(PLANTILLA, { titulo: 't', descripcion: 'd', canonical: 'https://edvanta.co/curso-de-x', datosIniciales: datos, cuerpo: '<h1>X</h1>' });
    const bloque = /<script type="application\/json" id="datos-iniciales">([\s\S]*?)<\/script>/.exec(html);
    expect(bloque).not.toBeNull();
    expect(bloque[1]).not.toContain('<');
    expect(JSON.parse(bloque[1])).toEqual(datos);
    // Un solo canonical y el cuerpo del servidor siguen en su lugar.
    expect(html.match(/rel="canonical"/g)).toHaveLength(1);
    expect(html).toContain('<div id="root"><h1>X</h1></div>');
  });

  it('sin datos iniciales no añade nada', () => {
    const html = conMetadatos(PLANTILLA, { titulo: 't', descripcion: 'd', canonical: 'https://edvanta.co/a' });
    expect(html).not.toContain('datos-iniciales');
  });
});
