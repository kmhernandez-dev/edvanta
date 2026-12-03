import { existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { describe, expect, it } from 'vitest';
import { htmlDeExperiencia } from '../lib/experiencia.js';
import { opcionesEnOrden } from '../lib/orden-de-opciones.js';

const CASO = {
  titulo: 'El frasco sin fecha',
  pregunta: '¿Qué haces?',
  opciones: [
    { texto: 'Repetir', correcta: false, retro: 'No.' },
    { texto: 'Investigar', correcta: true, retro: 'Sí.' },
    { texto: 'Borrar', correcta: false, retro: 'Tampoco.' },
  ],
};

describe('el orden de las opciones de un caso', () => {
  it('es el mismo cada vez, conserva las opciones y no cambia lo guardado', () => {
    const antes = CASO.opciones.map((o) => o.texto);
    const uno = opcionesEnOrden(CASO);
    expect(opcionesEnOrden(CASO)).toEqual(uno);
    expect(uno.map((o) => o.texto).sort()).toEqual([...antes].sort());
    expect(uno.filter((o) => o.correcta)).toHaveLength(1);
    expect(CASO.opciones.map((o) => o.texto)).toEqual(antes);
  });

  it('no falla con un caso vacío', () => {
    expect(opcionesEnOrden(undefined)).toEqual([]);
    expect(opcionesEnOrden({ titulo: 'x' })).toEqual([]);
  });

  it('la página pública usa el mismo orden que la pantalla', () => {
    const html = htmlDeExperiencia({
      gancho: { titulo: 'g', texto: 't' }, objetivos: ['o'], secciones: [], resumen: ['r'], referencias: [], caso: { ...CASO, contexto: 'c' },
    });
    const lista = html.match(/<section id="caso">[\s\S]*?<ul>([\s\S]*?)<\/ul>/)[1];
    expect([...lista.matchAll(/<li>(.*?)<\/li>/g)].map((m) => m[1])).toEqual(opcionesEnOrden(CASO).map((o) => o.texto));
  });

  // Antes, casi todas las clases tenían la respuesta correcta en el segundo
  // lugar: se acertaba sin leer.
  it('la respuesta correcta queda repartida en los cursos escritos a mano', async () => {
    const base = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../contenido/experiencias');
    const cuenta = [0, 0, 0, 0];
    let total = 0;
    for (const carpeta of readdirSync(base)) {
      const indice = path.join(base, carpeta, 'index.mjs');
      if (!existsSync(indice)) continue;
      const { CLASES = [] } = await import(/* @vite-ignore */ pathToFileURL(indice).href);
      for (const { caso } of CLASES) {
        if (caso?.opciones?.length !== 3) continue;
        cuenta[opcionesEnOrden(caso).findIndex((o) => o.correcta)] += 1;
        total += 1;
      }
    }
    expect(total).toBeGreaterThan(400);
    for (const posicion of [0, 1, 2]) {
      expect(cuenta[posicion] / total, `posición ${posicion}`).toBeGreaterThan(0.25);
      expect(cuenta[posicion] / total, `posición ${posicion}`).toBeLessThan(0.42);
    }
  });
});
