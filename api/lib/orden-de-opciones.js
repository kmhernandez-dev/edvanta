/**
 * En qué orden se muestran las opciones de un caso de clase.
 *
 * Quien escribe un caso suele poner la respuesta correcta siempre en el mismo
 * lugar: el 3-dic-2026 casi todas las clases la tenían en la segunda opción, y
 * un estudiante acertaba sin leer. En vez de corregir cada caso a mano, el
 * orden se decide aquí, en un solo sitio, para la pantalla del aula y para la
 * página pública.
 *
 * El orden depende solo del texto del caso: no cambia al recargar, es el mismo
 * para todos y no toca lo que hay guardado.
 */

/** Número entero a partir de un texto (FNV-1a de 32 bits). */
function semillaDe(texto) {
  let h = 2166136261;
  for (let i = 0; i < texto.length; i += 1) {
    h ^= texto.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Generador con semilla (mulberry32): números entre 0 y 1. */
function generador(semilla) {
  let s = semilla;
  return () => {
    s = (s + 0x6D2B79F5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Copia de las opciones del caso, en el orden en que se muestran. */
export function opcionesEnOrden(caso) {
  const opciones = [...(caso?.opciones || [])];
  const azar = generador(semillaDe(`${caso?.titulo || ''}|${caso?.pregunta || ''}|${opciones.map((o) => o.texto).join('|')}`));
  for (let i = opciones.length - 1; i > 0; i -= 1) {
    const j = Math.floor(azar() * (i + 1));
    [opciones[i], opciones[j]] = [opciones[j], opciones[i]];
  }
  return opciones;
}
