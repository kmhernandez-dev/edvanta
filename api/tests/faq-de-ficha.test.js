import { describe, expect, it } from 'vitest';
import { cuerpoDeCurso, faqDeCurso, preguntasDeCurso } from '../lib/html-de-ficha.js';

const ficha = (extra = {}) => ({
  url: '/curso-de-control-de-calidad-de-medicamentos',
  titulo: 'Curso de Control de Calidad de Medicamentos',
  dondeSeEstudia: 'edvanta',
  proveedor: { nombre: 'Edvanta' },
  unidades: 5,
  clases: 35,
  queAprenderas: ['Leer una monografía de farmacopea.', 'Validar un método analítico.', 'Investigar un OOS.', 'Otra cosa.'],
  certificado: { estado: 'available', horas: 20, precio: 60000 },
  temario: [],
  ...extra,
});

describe('Preguntas de la ficha con la búsqueda del curso', () => {
  it('usa la palabra clave del curso y los datos de la ficha', () => {
    const p = preguntasDeCurso(ficha(), 'Edvanta S.A.S.');
    const q = p.map((x) => x.q);
    expect(q).toContain('¿El curso de control de calidad es online?');
    expect(q).toContain('¿Cuánto dura el curso de control de calidad?');
    expect(q).toContain('¿Qué aprendo en el curso de control de calidad?');
    expect(q).toContain('¿El certificado tiene validez?');
    expect(p.find((x) => x.q.startsWith('¿Cuánto dura')).a).toMatch(/^Tiene 5 unidades y 35 clases, con una duración de 20 horas\./);
    expect(p.find((x) => x.q.startsWith('¿Qué aprendo')).a).toBe('Entre otras cosas: Leer una monografía de farmacopea; Validar un método analítico; Investigar un OOS.');
  });

  it('los cursos curados no reciben las preguntas de la búsqueda', () => {
    const q = preguntasDeCurso(ficha({ dondeSeEstudia: 'externo', proveedor: { nombre: 'Coursera' } }), 'Edvanta S.A.S.').map((x) => x.q);
    expect(q.some((x) => /es online\?$/.test(x))).toBe(false);
  });

  it('el FAQPage tiene las mismas preguntas que se ven', () => {
    const f = ficha();
    const faq = faqDeCurso(f, 'Edvanta S.A.S.', 'https://edvanta.co/x');
    expect(faq['@type']).toBe('FAQPage');
    expect(faq.mainEntity.map((x) => x.name)).toEqual(preguntasDeCurso(f, 'Edvanta S.A.S.').map((x) => x.q));
  });

  it('con precio, la ficha no dice «Acceso gratis al contenido»', () => {
    const html = cuerpoDeCurso(ficha(), { nombre: 'Curso de Control de Calidad de Medicamentos', relacionados: [], emisor: 'Edvanta S.A.S.' });
    expect(html).not.toMatch(/Acceso gratis al contenido/);
    expect(html).toMatch(/Primera unidad abierta\. Curso completo con certificado/);
  });

  it('el curso de BPM distingue su certificado de la certificación BPM del establecimiento', () => {
    const f = ficha({ url: '/curso-de-buenas-practicas-de-manufactura-bpm' });
    const p = preguntasDeCurso(f, 'Edvanta S.A.S.').find((x) => x.q.includes('BPM de mi planta'));
    expect(p.a).toMatch(/no sustituye esa certificación/i);
    expect(p.a).toMatch(/la otorga el INVIMA/i);
  });

  it('no promete todo el contenido gratis y explica la oferta real', () => {
    const html = cuerpoDeCurso(ficha(), { nombre: 'Curso de Control de Calidad de Medicamentos', relacionados: [], emisor: 'Edvanta S.A.S.' });
    expect(html).not.toMatch(/todo el contenido del curso, sin certificado/i);
    expect(html).toMatch(/Primera unidad abierta/);
    expect(html).toMatch(/\$60\.000 COP en Colombia/);
    expect(html).toMatch(/\$65\.000 COP desde otros países/);
    expect(html).toMatch(/\$199\.000 COP/);
    expect(html).toMatch(/7 días siguientes/);
  });

  it('enlaza la escuela del área, la evaluación y la landing de inscripción', () => {
    const html = cuerpoDeCurso(ficha({ area: 'Calidad' }), { nombre: 'Curso de Control de Calidad de Medicamentos', relacionados: [], emisor: 'Edvanta S.A.S.' });
    expect(html).toContain('href="/escuelas/calidad-y-produccion-farmaceutica"');
    expect(html).toContain('href="/curso-de-control-de-calidad-de-medicamentos/inscripcion"');
    expect(html).toContain('Evaluaciones por unidad, actividades de aplicación y foros de discusión.');
  });

  it('la pregunta de precio incluye el plazo y no dice «cuando quieras»', () => {
    const p = preguntasDeCurso(ficha(), 'Edvanta S.A.S.').find((x) => x.q.includes('Cuánto cuesta'));
    expect(p.a).toMatch(/\$60\.000 COP en Colombia/);
    expect(p.a).toMatch(/\$199\.000 COP/);
    expect(p.a).toMatch(/7 días siguientes/);
    expect(p.a).not.toMatch(/cuando quieras/i);
  });
});
