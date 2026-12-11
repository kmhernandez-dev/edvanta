/**
 * Resultados de aprendizaje de las fichas prioritarias.
 *
 * Se usan solo mientras `aula_courses.learning_outcomes` esté vacío. Se
 * derivan de las unidades y clases publicadas, no de una promesa externa.
 * Karla debe revisarlos antes de ampliarlos o convertirlos en una
 * evaluación formal.
 */
export const RESULTADOS_DE_CURSOS = {
  'curso-de-buenas-practicas-de-manufactura-bpm': [
    'Interpretar los requisitos de BPM de la Resolución 1160 de 2016 y su relación con el registro sanitario.',
    'Distinguir el alcance de la certificación BPM del INVIMA por línea de producción y la evidencia que la sostiene.',
    'Reconocer los controles de personal, instalaciones, equipos, documentación y producción que evitan contaminación y errores de lote.',
    'Preparar una autoinspección y un plan de mejoramiento con hallazgos clasificados por riesgo.',
  ],
  'curso-de-aseguramiento-de-la-calidad-farmaceutica': [
    'Diferenciar las funciones de aseguramiento y control de calidad y su independencia dentro del sistema de calidad.',
    'Revisar un registro de lote y sustentar la decisión de liberación con criterios documentados.',
    'Gestionar control de cambios, proveedores, quejas, devoluciones y retiro del mercado con enfoque de riesgo.',
    'Evaluar calificación, validación, integridad de datos y la interfaz con farmacovigilancia y tecnovigilancia.',
  ],
  'curso-de-gestion-de-riesgos-en-la-calidad-farmaceutica': [
    'Aplicar el proceso de gestión de riesgos para la calidad de ICH Q9(R1) en una operación farmacéutica.',
    'Seleccionar y usar herramientas de identificación, análisis y evaluación de riesgos.',
    'Integrar la gestión de riesgos en el ciclo de vida del producto y en los procesos de calidad.',
    'Sustentar decisiones de riesgo ante la autoridad sanitaria y en un caso integrador.',
  ],
};

export const resultadosDeCurso = (slug) => RESULTADOS_DE_CURSOS[String(slug || '')] || [];
