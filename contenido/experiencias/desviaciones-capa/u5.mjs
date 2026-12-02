/**
 * Unidad 5. Sistema CAPA, efectividad, indicadores e inspecciones (9 clases).
 */
import { R } from './refs.mjs';

const UNIDAD = 'Unidad 5. Sistema CAPA, efectividad, indicadores e inspecciones';

export default [
  {
    titulo: 'Introducción a la unidad: del hallazgo a la mejora sostenida',
    unidad: UNIDAD,
    duracion: 20,
    gancho: {
      titulo: 'Cerradas a tiempo, repetidas igual',
      texto: 'El tablero de calidad de una planta muestra que el 95 % de las CAPA se cierra a tiempo. Es el mejor indicador de la empresa. Pero las mismas desviaciones (despejes de línea incompletos, pesadas sin verificación) aparecen trimestre tras trimestre. **Cerrar** una CAPA no es lo mismo que **resolver** un problema. Esta unidad trata el sistema CAPA como lo que debe ser: el mecanismo que convierte cada hallazgo en una **mejora que se sostiene** y que se puede demostrar con datos.',
    },
    objetivos: [
      'Describir el ciclo completo del sistema CAPA, del hallazgo a la mejora verificada.',
      'Diferenciar el cumplimiento de plazos de la efectividad real de las acciones.',
      'Reconocer la ruta de la unidad: marco, tipos de acción, plan, efectividad, indicadores, cambios e inspecciones.',
    ],
    conceptos: [
      { icono: 'RefreshCw', termino: 'Sistema CAPA', definicion: 'Sistema para implementar acciones correctivas y preventivas a partir de quejas, rechazos, no conformidades, retiros, desviaciones, auditorías, inspecciones y tendencias (ICH Q10, 3.2.2).' },
      { icono: 'Target', termino: 'Efectividad', definicion: 'Demostración, con datos, de que la acción eliminó o redujo la causa y de que el problema no se repite.' },
      { icono: 'Sparkles', termino: 'Mejora continua', definicion: 'Según ICH Q10, la metodología CAPA debe producir mejoras del producto y del proceso y un mayor conocimiento de ambos.' },
    ],
    mapa: {
      centro: 'Ciclo CAPA',
      ramas: [
        { titulo: 'Origen', icono: 'Search', nodos: ['Desviaciones y OOS', 'Quejas y retiros', 'Auditorías e inspecciones', 'Tendencias'] },
        { titulo: 'Plan', icono: 'ClipboardList', nodos: ['Acciones sobre la causa', 'Responsables y fechas', 'Control de cambios'] },
        { titulo: 'Verificar', icono: 'CheckCircle2', nodos: ['Implementación', 'Efectividad', 'Indicadores'] },
        { titulo: 'Aprender', icono: 'Lightbulb', nodos: ['Revisión por la dirección', 'Revisión anual de producto', 'Conocimiento del proceso'] },
      ],
    },
    secciones: [
      {
        titulo: 'Cerrar no es mejorar',
        parrafos: [
          '**ICH Q10** pide que la metodología CAPA produzca **mejoras del producto y del proceso** y un **mayor conocimiento** de ambos, y en su tabla de aplicación durante el ciclo de vida indica que en la fabricación comercial las CAPA deben usarse y su **efectividad debe evaluarse**. Los principios de BPM de la **OMS** (TRS 986, anexo 2, de 2014) dicen lo mismo con otras palabras: identificar la causa raíz más probable, tomar las CAPA apropiadas y **vigilar su efectividad**.',
          'Un sistema CAPA que solo mide plazos premia el cierre rápido, aunque el problema siga ahí. La medida real del éxito es la **recurrencia**: si los mismos tipos de evento dejan de aparecer, el sistema funciona; si reaparecen con otras personas, en otros lotes o en otras líneas, las investigaciones se están quedando cortas o las acciones no atacan la causa.',
        ],
      },
      {
        titulo: 'La ruta de la unidad',
        parrafos: [
          'Empezamos por el marco de **ICH Q10 (3.2.2) y la OMS**. Luego diferenciamos **corrección, acción correctiva y acción preventiva**, con la referencia de dispositivos médicos (21 CFR 820 e ISO 13485). Después vemos cómo escribir un **plan de acción SMART**, cómo diseñar la **verificación de efectividad** y qué **indicadores y tendencias** vigilar. Cerramos con la relación entre CAPA, **control de cambios** y documentación, y con dos miradas externas: las **cartas de advertencia de la FDA** y la **guía de inspección del INVIMA** de la Resolución 1160.',
        ],
      },
    ],
    caso: {
      titulo: 'El indicador verde',
      contexto: 'La gerencia propone mantener el indicador de CAPA cerradas a tiempo como único indicador del sistema, porque «está en verde desde hace un año».',
      pregunta: '¿Qué le recomiendas?',
      opciones: [
        { texto: 'Mantenerlo: si se cierran a tiempo, el sistema funciona.', correcta: false, retro: 'El plazo mide disciplina, no resultados; las desviaciones repetidas muestran que las acciones no atacan la causa.' },
        { texto: 'Complementarlo con la recurrencia de eventos, la efectividad verificada y la calidad de las investigaciones.', correcta: true, retro: 'Correcto. La efectividad y la recurrencia muestran si el sistema realmente mejora el proceso.' },
        { texto: 'Eliminar los indicadores porque generan presión.', correcta: false, retro: 'Sin indicadores no hay forma de saber si el sistema mejora; el problema es medir solo una cosa.' },
      ],
    },
    errores: [
      { error: 'Medir el sistema CAPA solo por plazos.', correccion: 'Mide también recurrencia y efectividad verificada.' },
      { error: 'Cerrar CAPA sin verificar efectividad.', correccion: 'Planea y documenta la verificación de efectividad de cada acción.' },
      { error: 'Tratar cada CAPA como un trámite aislado.', correccion: 'Conecta las CAPA con tendencias, revisión por la dirección y conocimiento del proceso.' },
    ],
    comprueba: [
      { pregunta: '¿Qué debe producir la metodología CAPA según ICH Q10?', respuesta: 'Mejoras del producto y del proceso y un mayor conocimiento de ambos.' },
      { pregunta: '¿Qué dice la OMS (TRS 986) sobre la efectividad?', respuesta: 'Que la efectividad de las CAPA debe vigilarse.' },
      { pregunta: '¿Cuál es la medida real del éxito del sistema CAPA?', respuesta: 'La recurrencia: que los mismos tipos de evento dejen de aparecer.' },
    ],
    resumen: [
      'El sistema CAPA convierte hallazgos en **mejoras verificadas**.',
      '**ICH Q10** y la **OMS** exigen evaluar y vigilar la **efectividad**.',
      'La medida del éxito es la **recurrencia**, no solo el plazo de cierre.',
    ],
    referencias: [R.ichQ10, R.oms986, R.euGmp1],
    keywords: ['sistema capa', 'qué es capa en calidad', 'mejora continua capa', 'acciones correctivas y preventivas farmacéuticas', 'ciclo capa'],
  },
  {
    titulo: 'El sistema CAPA en ICH Q10 (sección 3.2.2) y la OMS',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: 'Dos documentos, una misma idea',
      texto: 'ICH Q10 se publicó en 2008; la actualización de los principios de BPM de la OMS, en 2014. Uno nació en la armonización entre agencias reguladoras y la industria; el otro, en el comité de expertos de la OMS. Sin embargo, sobre el sistema CAPA dicen casi lo mismo: investigar con **método**, actuar sobre la **causa**, ajustar el esfuerzo al **riesgo** y comprobar que las acciones **funcionan**. Conocer bien ambos textos permite diseñar un procedimiento CAPA que resiste cualquier inspección.',
    },
    objetivos: [
      'Explicar los requisitos de la sección 3.2.2 de ICH Q10 y su aplicación en el ciclo de vida.',
      'Identificar los requisitos de la OMS (TRS 986, anexo 2) sobre investigaciones y CAPA.',
      'Integrar ambos referentes en el procedimiento CAPA de la empresa.',
    ],
    conceptos: [
      { icono: 'Workflow', termino: 'Enfoque estructurado', definicion: 'Investigación con un método definido, cuyo objetivo es determinar la causa raíz (ICH Q10, 3.2.2).' },
      { icono: 'Scale', termino: 'Proporcionalidad', definicion: 'El esfuerzo, la formalidad y la documentación de la investigación deben corresponder al nivel de riesgo, en línea con ICH Q9.' },
      { icono: 'Route', termino: 'Ciclo de vida', definicion: 'Desarrollo, transferencia de tecnología, fabricación comercial y discontinuación del producto; ICH Q10 describe el papel de las CAPA en cada etapa.' },
    ],
    mapa: {
      centro: 'ICH Q10 y OMS',
      ramas: [
        { titulo: 'ICH Q10, 3.2.2', icono: 'BookOpen', nodos: ['Fuentes de CAPA', 'Causa raíz con enfoque estructurado', 'Esfuerzo proporcional al riesgo', 'Mejora y conocimiento'] },
        { titulo: 'Ciclo de vida', icono: 'Route', nodos: ['Desarrollo', 'Transferencia', 'Fabricación comercial', 'Discontinuación'] },
        { titulo: 'OMS, TRS 986', icono: 'Globe', nodos: ['Nivel apropiado de análisis', 'Causa más probable', 'Efectividad vigilada', 'Revisión de producto'] },
        { titulo: 'Integración', icono: 'Network', nodos: ['Revisión por la dirección', 'Gestión de cambios', 'Gestión del conocimiento'] },
      ],
    },
    secciones: [
      {
        titulo: 'ICH Q10',
        parrafos: [
          'La sección **3.2.2** pide un sistema para implementar acciones correctivas y preventivas que resulten de investigar **quejas, rechazos de producto, no conformidades, retiros, desviaciones, auditorías, inspecciones y hallazgos regulatorios**, y **tendencias** del desempeño del proceso y de la calidad del producto. La investigación debe seguir un **enfoque estructurado** para determinar la causa raíz, con un esfuerzo, una formalidad y una documentación **proporcionales al riesgo** (ICH Q9), y la metodología debe producir **mejoras** y **conocimiento**.',
          'Su **tabla II** describe el papel de las CAPA en el ciclo de vida: en el **desarrollo**, se explora la variabilidad y las acciones se incorporan al diseño iterativo; en la **transferencia de tecnología**, sirven como sistema de retroalimentación y mejora continua; en la **fabricación comercial**, deben usarse y su **efectividad debe evaluarse**; tras la **discontinuación**, deben **continuar**, considerando el producto que sigue en el mercado y otros productos que puedan verse afectados. La sección 3.2.4 agrega que la **revisión por la dirección** incluye la efectividad de los cambios, incluidos los que surgen de las CAPA.',
        ],
      },
      {
        titulo: 'La OMS',
        parrafos: [
          'Los **principios de BPM de la OMS** (TRS 986, anexo 2, 2014) incluyen en su sistema de calidad farmacéutica que las desviaciones, los defectos sospechados del producto y otros problemas se **reporten, investiguen y registren**; que se aplique un **nivel apropiado** de análisis de causa raíz; que se identifique la **causa raíz más probable** y se tomen las CAPA apropiadas, y que se **vigile su efectividad**. También piden usar los resultados del monitoreo del producto y del proceso en la investigación de desviaciones y para tomar **acciones preventivas**, y una **revisión de calidad del producto** que incluya las desviaciones significativas y la efectividad de las CAPA resultantes.',
          'La Resolución 1160 de 2016 adoptó manuales basados en versiones anteriores de esa misma familia de documentos (informes 37 y 45 de la OMS), y el INVIMA es observador de la ICH desde 2017. Un procedimiento CAPA que cumpla la Resolución 1160 y que, además, incorpore estos elementos de ICH Q10 y de la OMS queda alineado con lo que hoy esperan las autoridades de referencia.',
        ],
      },
    ],
    caso: {
      titulo: 'Un procedimiento CAPA a medias',
      contexto: 'El procedimiento CAPA de una empresa solo se activa con desviaciones de producción. Las quejas, los hallazgos de auditoría y las tendencias se manejan por separado, sin CAPA formales.',
      pregunta: '¿Qué ajuste propones?',
      opciones: [
        { texto: 'Ninguno: las desviaciones son la fuente principal.', correcta: false, retro: 'ICH Q10 incluye quejas, rechazos, retiros, auditorías, inspecciones y tendencias como fuentes del sistema CAPA.' },
        { texto: 'Ampliar el alcance a todas las fuentes de ICH Q10, con investigación proporcional al riesgo, causa más probable cuando no hay certeza y verificación de efectividad.', correcta: true, retro: 'Correcto. Así el procedimiento se alinea con ICH Q10 (3.2.2) y con los principios de la OMS.' },
        { texto: 'Crear un procedimiento CAPA distinto para cada fuente.', correcta: false, retro: 'Varios sistemas separados fragmentan las tendencias; conviene un solo sistema CAPA con entradas múltiples.' },
      ],
    },
    errores: [
      { error: 'Limitar el sistema CAPA a las desviaciones.', correccion: 'Incluye quejas, rechazos, retiros, auditorías, inspecciones y tendencias.' },
      { error: 'Aplicar la misma profundidad a todo.', correccion: 'Ajusta esfuerzo y formalidad al riesgo (ICH Q9).' },
      { error: 'Abandonar las CAPA al discontinuar un producto.', correccion: 'Continúalas y evalúa el producto que sigue en el mercado y otros productos.' },
    ],
    comprueba: [
      { pregunta: '¿Qué fuentes de CAPA enumera ICH Q10 (3.2.2)?', respuesta: 'Quejas, rechazos, no conformidades, retiros, desviaciones, auditorías, inspecciones y hallazgos regulatorios, y tendencias del proceso y del producto.' },
      { pregunta: '¿Qué dice la tabla II sobre la fabricación comercial?', respuesta: 'Que las CAPA deben usarse y su efectividad debe evaluarse.' },
      { pregunta: '¿Qué pide la OMS cuando no se conoce la causa con certeza?', respuesta: 'Identificar la causa raíz más probable y tomar las CAPA apropiadas, vigilando su efectividad.' },
    ],
    resumen: [
      '**ICH Q10 (3.2.2)**: fuentes múltiples, enfoque estructurado, esfuerzo **proporcional al riesgo**.',
      '**Tabla II**: las CAPA acompañan todo el **ciclo de vida**, incluso tras la discontinuación.',
      '**OMS (TRS 986)**: causa **más probable**, CAPA apropiadas y **efectividad vigilada**.',
    ],
    referencias: [R.ichQ10, R.oms986, R.ichQ9, R.res1160],
    keywords: ['ich q10 3.2.2', 'ich q10 capa', 'sistema capa oms', 'trs 986 anexo 2', 'ich q10 en español'],
  },
  {
    titulo: 'Corrección, acción correctiva y acción preventiva; referencia FDA 21 CFR 820 / ISO 13485',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: '«Acción correctiva: se reetiquetaron las cajas»',
      texto: 'Así decía un formato CAPA después de una mezcla de etiquetas. Reetiquetar fue necesario, pero no es una acción correctiva: es una **corrección**. Atendió el efecto y dejó intacta la causa, que era que dos etiquetas casi idénticas se guardaban en el mismo estante. Confundir los tres tipos de acción es la forma más común de cerrar un CAPA sin haber cambiado nada. Esta clase los separa con las definiciones de ICH Q10 y con la referencia más explícita que existe: la de los dispositivos médicos.',
    },
    objetivos: [
      'Diferenciar corrección, acción correctiva y acción preventiva con las definiciones de referencia.',
      'Clasificar correctamente las acciones de un plan CAPA.',
      'Reconocer los requisitos de la ISO 13485 y del 21 CFR 820 (QMSR) como referencia.',
    ],
    conceptos: [
      { icono: 'Wrench', termino: 'Corrección', definicion: 'Acción para eliminar una no conformidad detectada (por ejemplo, reetiquetar, reemplazar, reprocesar con autorización); no actúa sobre la causa.' },
      { icono: 'Target', termino: 'Acción correctiva', definicion: 'Acción para eliminar la causa de una no conformidad detectada u otra situación indeseable; se toma para evitar que se repita (ICH Q10, de la ISO 9000).' },
      { icono: 'ShieldCheck', termino: 'Acción preventiva', definicion: 'Acción para eliminar la causa de una no conformidad potencial u otra situación potencialmente indeseable; se toma para evitar que ocurra (ICH Q10, de la ISO 9000).' },
    ],
    mapa: {
      centro: 'Tres tipos de acción',
      ramas: [
        { titulo: 'Corrección', icono: 'Wrench', nodos: ['Actúa sobre el efecto', 'Inmediata', 'No evita la repetición'] },
        { titulo: 'Acción correctiva', icono: 'Target', nodos: ['Actúa sobre la causa', 'Evita la recurrencia', 'Después de investigar'] },
        { titulo: 'Acción preventiva', icono: 'ShieldCheck', nodos: ['Actúa sobre un riesgo potencial', 'Evita la ocurrencia', 'Nace de tendencias y análisis de riesgo'] },
        { titulo: 'Referentes', icono: 'BookOpen', nodos: ['ICH Q10 e ISO 9000', 'ISO 13485: 8.5.2 y 8.5.3', '21 CFR 820 (QMSR)'] },
      ],
    },
    secciones: [
      {
        titulo: 'Tres acciones distintas',
        parrafos: [
          'El glosario de **ICH Q10** toma de la **ISO 9000** (edición de 2005) sus definiciones: la **acción correctiva** elimina la causa de una no conformidad **detectada** u otra situación indeseable, y la **acción preventiva** elimina la causa de una no conformidad **potencial**; la nota de ambas lo resume: la correctiva se toma para evitar la **recurrencia** y la preventiva para evitar la **ocurrencia**. La **corrección**, en cambio, elimina la no conformidad detectada sin tocar su causa.',
          'En el ejemplo de las etiquetas: la **corrección** fue inspeccionar al 100 % y reetiquetar las cajas; la **acción correctiva**, separar físicamente las etiquetas parecidas, cambiar su diseño para diferenciarlas y agregar una verificación por código de barras en la línea; la **acción preventiva**, aplicar la misma revisión a otras líneas y productos con etiquetas parecidas donde el problema todavía no ha ocurrido. Un buen formato CAPA muestra los tres tipos por separado y vincula cada acción con la **causa** que ataca.',
        ],
      },
      {
        titulo: 'La referencia de los dispositivos médicos',
        parrafos: [
          'En Estados Unidos, la parte **820 del 21 CFR** se transformó en el **Reglamento del Sistema de Gestión de la Calidad (QMSR)**: la regla final se publicó el 2 de febrero de 2024 y entró en vigor el 2 de febrero de 2026, e **incorpora por referencia la ISO 13485:2016**. Esa norma mantiene cláusulas separadas para la **acción correctiva (8.5.2)** y la **acción preventiva (8.5.3)**, y les exige, entre otros elementos, revisar las no conformidades (incluidas las quejas), determinar sus causas, evaluar la necesidad de actuar, documentar e implementar las acciones, verificar que no afecten el cumplimiento regulatorio ni la seguridad y el desempeño del dispositivo, y **revisar su efectividad**.',
          'Aunque este curso trata medicamentos, esta referencia es útil por su claridad y porque muchas empresas fabrican ambos tipos de producto. Contrasta con la **ISO 9001**, que desde su edición de 2015 dejó de tener una cláusula separada de acción preventiva y la reemplazó por el enfoque basado en riesgos. En el mundo farmacéutico, la acción preventiva conserva su lugar: ICH Q10 la incluye en el sistema CAPA y la OMS pide usar el monitoreo del proceso para prevenir desviaciones futuras.',
        ],
      },
    ],
    caso: {
      titulo: 'Clasificar el plan',
      contexto: 'Tras una mezcla de etiquetas, el plan incluye: A) reetiquetar el lote; B) instalar lectura de código de barras en la línea 2; C) revisar el diseño de etiquetas parecidas en las líneas 1 y 3.',
      pregunta: '¿Cómo se clasifican?',
      opciones: [
        { texto: 'Las tres son acciones correctivas.', correcta: false, retro: 'Reetiquetar atiende el efecto (corrección) y revisar otras líneas atiende un riesgo potencial (preventiva).' },
        { texto: 'A es corrección, B es acción correctiva y C es acción preventiva.', correcta: true, retro: 'Correcto. Cada una tiene un propósito distinto y las tres son necesarias.' },
        { texto: 'A es acción correctiva y B y C son preventivas.', correcta: false, retro: 'B ataca la causa del problema que ya ocurrió en la línea 2: es correctiva.' },
      ],
    },
    errores: [
      { error: 'Registrar una corrección como acción correctiva.', correccion: 'Separa la acción sobre el efecto de la acción sobre la causa.' },
      { error: 'Olvidar la acción preventiva.', correccion: 'Pregunta dónde más podría ocurrir el mismo problema y actúa antes.' },
      { error: 'No verificar efectos secundarios de la acción.', correccion: 'Evalúa que la acción no afecte el cumplimiento regulatorio ni la calidad (ISO 13485).' },
    ],
    comprueba: [
      { pregunta: '¿Cuál es la diferencia entre acción correctiva y preventiva según ICH Q10?', respuesta: 'La correctiva elimina la causa de una no conformidad detectada para evitar la recurrencia; la preventiva, la de una potencial para evitar la ocurrencia.' },
      { pregunta: '¿Qué norma incorpora por referencia el 21 CFR 820 (QMSR)?', respuesta: 'La ISO 13485:2016.' },
      { pregunta: '¿Qué cláusulas de la ISO 13485 tratan las acciones correctivas y preventivas?', respuesta: 'La 8.5.2 (acción correctiva) y la 8.5.3 (acción preventiva).' },
    ],
    resumen: [
      '**Corrección**: el efecto; **correctiva**: la causa, contra la **recurrencia**; **preventiva**: el riesgo, contra la **ocurrencia**.',
      'Un buen plan muestra las tres y vincula cada acción con su **causa**.',
      'El **21 CFR 820 (QMSR)** incorpora la **ISO 13485**, con cláusulas 8.5.2 y 8.5.3.',
    ],
    referencias: [R.ichQ10, R.cfr820, R.oms986],
    keywords: ['corrección acción correctiva y acción preventiva', 'diferencia entre acción correctiva y preventiva', 'iso 13485 capa', '21 cfr 820 qmsr', 'acción preventiva ejemplos'],
  },
  {
    titulo: 'Plan de acción SMART',
    unidad: UNIDAD,
    duracion: 25,
    gancho: {
      titulo: '«Mejorar la capacitación del área»',
      texto: 'Acción: «Mejorar la capacitación del área». Responsable: «Producción». Fecha: «Tercer trimestre». Seis meses después, nadie sabe si se hizo, quién debía hacerla ni cómo se iba a saber que había funcionado. Una acción así no se puede cumplir ni incumplir. El formato **SMART** convierte intenciones en **compromisos verificables**, y obliga a que cada acción esté conectada con la causa que se encontró.',
    },
    objetivos: [
      'Redactar acciones CAPA con los criterios SMART.',
      'Vincular cada acción con una causa confirmada o probable.',
      'Definir responsables, fechas, acciones interinas y evidencia de cierre.',
    ],
    conceptos: [
      { icono: 'Target', termino: 'SMART', definicion: 'Criterios para redactar acciones: específica, medible, alcanzable, relevante y con tiempo definido.' },
      { icono: 'FileCheck', termino: 'Evidencia de cierre', definicion: 'Documento que demuestra que la acción se implementó: procedimiento aprobado, orden de trabajo cerrada, registro de capacitación con evaluación, etc.' },
      { icono: 'Clock', termino: 'Acción interina', definicion: 'Medida temporal que controla el riesgo mientras se implementa la acción definitiva.' },
    ],
    mapa: {
      centro: 'Plan de acción SMART',
      ramas: [
        { titulo: 'Específica', icono: 'Crosshair', nodos: ['Qué se cambia', 'Dónde', 'Vinculada a una causa'] },
        { titulo: 'Medible', icono: 'Ruler', nodos: ['Criterio de cumplimiento', 'Evidencia de cierre definida'] },
        { titulo: 'Alcanzable y relevante', icono: 'CheckCircle2', nodos: ['Recursos asignados', 'Ataca la causa', 'Proporcional al riesgo'] },
        { titulo: 'Con tiempo', icono: 'CalendarClock', nodos: ['Fecha realista', 'Hitos', 'Acciones interinas'] },
      ],
    },
    secciones: [
      {
        titulo: 'De la intención al compromiso',
        parrafos: [
          'Una acción **específica** dice qué se cambia y dónde: «modificar el registro de lote del producto X para unificar las cantidades en kilogramos y agregar un campo de verificación independiente en los pasos 5 a 9». Es **medible** cuando tiene un criterio de cumplimiento y una **evidencia de cierre** definida de antemano (la versión aprobada del registro). Es **alcanzable** cuando tiene recursos y un **responsable con nombre propio**, no un área. Es **relevante** cuando ataca una causa confirmada o probable. Y tiene **tiempo** cuando su fecha es realista y, si es larga, se divide en hitos.',
          'Si la acción definitiva tomará meses (un equipo nuevo, una validación), el plan debe incluir **acciones interinas** que controlen el riesgo mientras tanto, por ejemplo, una verificación adicional o una inspección reforzada. La interina se documenta igual que las demás y se retira cuando la definitiva está implementada y verificada.',
        ],
      },
      {
        titulo: 'Coherencia del plan',
        parrafos: [
          'Cada causa confirmada o probable debe tener al menos una acción, y cada acción debe poder rastrearse hasta una causa: las acciones sueltas, sin causa, son señal de un plan escrito por costumbre. La magnitud del plan es **proporcional al riesgo**, como pide ICH Q10. Y cada acción se evalúa por sus posibles **efectos secundarios**: ICH Q9 recuerda que una mejora debe resolver el problema **sin crear otro**.',
          'Cuando una acción modifica un procedimiento, un proceso, un equipo, una especificación o un proveedor, pasa por el **control de cambios**: la Resolución 1160 exige un sistema para aprobar los cambios que pueden afectar la calidad. Al aprobar el plan se define también **cómo se verificará la efectividad** (lo verás en la siguiente clase). Y si una fecha no se puede cumplir, la prórroga se justifica y se aprueba antes del vencimiento: las CAPA vencidas sin explicación son un hallazgo frecuente de inspección.',
        ],
      },
    ],
    caso: {
      titulo: 'Tres redacciones',
      contexto: 'La causa confirmada es que el registro de lote mezcla gramos y kilogramos y no exige verificación independiente de las pesadas críticas.',
      pregunta: '¿Cuál es una acción SMART?',
      opciones: [
        { texto: 'Reforzar la cultura de calidad en pesaje durante el año.', correcta: false, retro: 'No dice qué cambia, no es medible y no ataca la causa encontrada.' },
        { texto: 'Antes del 15 de marzo, la jefa de documentación aprobará la nueva versión del registro de lote del producto X, con cantidades en kilogramos y verificación independiente en los pasos 5 a 9; evidencia: versión aprobada y vigente.', correcta: true, retro: 'Correcto. Es específica, medible, alcanzable, relevante para la causa y con fecha.' },
        { texto: 'Producción revisará los formatos cuando tenga tiempo.', correcta: false, retro: 'Sin responsable con nombre, sin fecha y sin criterio de cumplimiento.' },
      ],
    },
    errores: [
      { error: 'Asignar acciones a un área en lugar de a una persona.', correccion: 'Nombra a un responsable que pueda rendir cuentas.' },
      { error: 'Escribir acciones sin evidencia de cierre definida.', correccion: 'Define de antemano qué documento demuestra la implementación.' },
      { error: 'Implementar cambios fuera del control de cambios.', correccion: 'Toda acción que modifica procesos o documentos pasa por control de cambios.' },
    ],
    comprueba: [
      { pregunta: '¿Qué significa SMART?', respuesta: 'Específica, medible, alcanzable, relevante y con tiempo definido.' },
      { pregunta: '¿Para qué sirve una acción interina?', respuesta: 'Para controlar el riesgo mientras se implementa la acción definitiva.' },
      { pregunta: '¿Qué recuerda ICH Q9 sobre las mejoras?', respuesta: 'Que deben resolver el problema sin crear otro.' },
    ],
    resumen: [
      'Acciones **SMART**, con **responsable con nombre** y **evidencia de cierre** definida.',
      'Cada acción se vincula con una **causa**; las acciones largas llevan **interinas**.',
      'Los cambios pasan por **control de cambios** y la efectividad se planea desde el inicio.',
    ],
    referencias: [R.ichQ10, R.ichQ9, R.res1160],
    keywords: ['plan de acción smart', 'acciones smart capa', 'plan de acción capa ejemplo', 'cómo redactar una capa', 'formato capa'],
  },
  {
    titulo: 'Verificación de efectividad',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: 'Efectiva después de dos lotes',
      texto: 'Una CAPA sobre errores de despeje de línea introdujo una lista de chequeo nueva en marzo. En abril se cerró como «efectiva» porque el error no se repitió. Pero en abril la línea solo empacó dos lotes: el error ocurría, en promedio, una vez cada quince. Con tan pocas oportunidades, no repetirse no demuestra nada. La **verificación de efectividad** exige un **criterio**, un **periodo** y **datos** suficientes, definidos antes de empezar.',
    },
    objetivos: [
      'Diferenciar la verificación de implementación de la verificación de efectividad.',
      'Definir criterio, método y periodo de una verificación de efectividad.',
      'Decidir qué hacer cuando una CAPA no resulta efectiva.',
    ],
    conceptos: [
      { icono: 'FileCheck', termino: 'Verificación de implementación', definicion: 'Confirmación de que la acción se hizo como se planeó, con su evidencia de cierre.' },
      { icono: 'Target', termino: 'Verificación de efectividad', definicion: 'Confirmación, con datos, de que la acción eliminó o redujo la causa y de que el problema no se repite.' },
      { icono: 'Ruler', termino: 'Criterio de efectividad', definicion: 'Meta medible definida de antemano, por ejemplo, cero recurrencias en un número de lotes o meses con suficientes oportunidades de falla.' },
    ],
    mapa: {
      centro: 'Verificación de efectividad',
      ramas: [
        { titulo: 'Planear', icono: 'ClipboardList', nodos: ['Criterio medible', 'Método y fuente de datos', 'Periodo o número de lotes'] },
        { titulo: 'Medir', icono: 'LineChart', nodos: ['Recurrencia del evento', 'Indicadores del proceso', 'Observación en el puesto'] },
        { titulo: 'Decidir', icono: 'Split', nodos: ['Efectiva: cerrar', 'No efectiva: reabrir la investigación', 'Datos insuficientes: extender'] },
        { titulo: 'Referentes', icono: 'BookOpen', nodos: ['ICH Q10, tabla II', 'GMP europeas 1.4 y 8.18', 'OMS, TRS 986'] },
      ],
    },
    secciones: [
      {
        titulo: 'Implementar no es ser efectivo',
        parrafos: [
          'Todos los referentes lo piden. **ICH Q10** establece que en la fabricación comercial la **efectividad** de las acciones debe evaluarse. Las **GMP europeas** exigen vigilar y evaluar la efectividad de las CAPA con los principios de gestión de riesgos (capítulo 1, 1.4 xiv) y lo repiten para los defectos de calidad (capítulo 8, 8.18). La **OMS** pide vigilar la efectividad de las CAPA, y la revisión de calidad del producto debe incluir la efectividad de las CAPA derivadas de las desviaciones significativas.',
          'La **verificación de implementación** responde «¿se hizo?» (el procedimiento está aprobado, el equipo está instalado, la capacitación se dio). La **verificación de efectividad** responde «¿funcionó?»: la causa se eliminó o se redujo y el problema no volvió. Una CAPA puede estar perfectamente implementada y no ser efectiva, por ejemplo, porque la causa identificada no era la verdadera.',
        ],
      },
      {
        titulo: 'Cómo se diseña',
        parrafos: [
          'La verificación se define **al aprobar la CAPA**, no al cerrarla: qué se medirá (recurrencia del evento, un indicador del proceso, el resultado de auditorías de ejecución), con qué **fuente de datos**, durante qué **periodo** y con qué **criterio** se declarará efectiva. El periodo depende de la frecuencia de la operación y del evento: debe haber **suficientes oportunidades** para que el problema reaparezca. «Cero errores de despeje en los próximos 30 lotes empacados en la línea 3» es un criterio útil; «no se repitió en abril» no lo es.',
          'Si la acción **no** fue efectiva, no basta con agregar otra capacitación: se **reabre la investigación**, porque probablemente la causa estaba mal identificada o la acción no la atacaba. Si los datos son insuficientes, se **extiende** el periodo de forma justificada. La profundidad de la verificación es **proporcional al riesgo**: una acción menor puede verificarse con una revisión sencilla; una CAPA sobre un evento crítico necesita datos robustos. Las autoridades lo revisan: en sus cartas de advertencia, la FDA pide evaluar si el programa CAPA **asegura la efectividad** de las acciones.',
        ],
      },
    ],
    caso: {
      titulo: 'La lista de chequeo de despeje',
      contexto: 'El error ocurría una vez cada quince lotes. La CAPA se implementó en marzo y en abril la línea empacó dos lotes sin errores.',
      pregunta: '¿Qué corresponde?',
      opciones: [
        { texto: 'Cerrarla como efectiva: no hubo errores.', correcta: false, retro: 'Dos lotes no ofrecen oportunidades suficientes para un evento que ocurría una vez cada quince.' },
        { texto: 'Mantenerla abierta con un criterio definido, por ejemplo, cero errores en los próximos 30 lotes, y complementar con observación del despeje en el puesto.', correcta: true, retro: 'Correcto. El criterio considera la frecuencia del evento y la observación confirma que la lista se usa como se diseñó.' },
        { texto: 'Cerrarla y abrir una nueva CAPA si el error vuelve.', correcta: false, retro: 'Eso fragmenta la historia del problema y oculta que la primera acción no se verificó.' },
      ],
    },
    errores: [
      { error: 'Confundir implementación con efectividad.', correccion: 'Verifica por separado que la acción se hizo y que funcionó.' },
      { error: 'Definir el criterio al momento de cerrar.', correccion: 'Defínelo al aprobar la CAPA, con datos, periodo y meta.' },
      { error: 'Responder a una CAPA no efectiva con más capacitación.', correccion: 'Reabre la investigación: la causa o la acción pueden estar equivocadas.' },
    ],
    comprueba: [
      { pregunta: '¿Qué diferencia hay entre verificar implementación y efectividad?', respuesta: 'La implementación confirma que la acción se hizo; la efectividad, con datos, que funcionó y el problema no se repite.' },
      { pregunta: '¿De qué depende el periodo de verificación?', respuesta: 'De la frecuencia de la operación y del evento: debe haber suficientes oportunidades para que el problema reaparezca.' },
      { pregunta: '¿Qué hacer si la CAPA no fue efectiva?', respuesta: 'Reabrir la investigación, porque la causa o la acción pueden estar equivocadas.' },
    ],
    resumen: [
      '**ICH Q10**, las **GMP europeas** y la **OMS** exigen evaluar la **efectividad**.',
      'Criterio, método y periodo se definen **al aprobar** la CAPA, con oportunidades suficientes de falla.',
      'Si no funcionó, se **reabre la investigación**.',
    ],
    referencias: [R.ichQ10, R.euGmp1, R.euGmp8, R.oms986, R.fdaWlExcelvision],
    keywords: ['verificación de efectividad capa', 'efectividad de acciones correctivas', 'cómo medir la efectividad de una capa', 'eficacia de la capa', 'cierre de capa'],
  },
  {
    titulo: 'Tendencias e indicadores de desviaciones y CAPA',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: 'Nueve desviaciones menores',
      texto: 'El tablero mensual muestra 42 desviaciones, dentro de lo normal. Pero nueve vienen de la misma llenadora, con el mismo tipo de falla, y cada una se clasificó como «menor», se investigó por separado y se cerró con una corrección. Ninguna, por sí sola, llamaba la atención. Juntas, señalan un problema del equipo que puede terminar en una desviación crítica. Solo el análisis de **tendencias** hace visible lo que los casos aislados esconden.',
    },
    objetivos: [
      'Definir indicadores útiles para el sistema de desviaciones y CAPA.',
      'Analizar tendencias para detectar recurrencias y problemas sistémicos.',
      'Usar los indicadores en la revisión por la dirección y en la revisión anual de producto.',
    ],
    conceptos: [
      { icono: 'BarChart3', termino: 'Indicador', definicion: 'Medida periódica del desempeño del sistema, como el porcentaje de CAPA efectivas o los días para cerrar una investigación.' },
      { icono: 'Repeat', termino: 'Recurrencia', definicion: 'Repetición de un evento con la misma causa o el mismo modo de falla, especialmente después de una CAPA.' },
      { icono: 'AlertTriangle', termino: 'Límite de alerta', definicion: 'Nivel de un indicador o de una tendencia que, al superarse, obliga a revisar e investigar.' },
    ],
    mapa: {
      centro: 'Indicadores y tendencias',
      ramas: [
        { titulo: 'Desviaciones', icono: 'AlertTriangle', nodos: ['Número por tipo, área y equipo', 'Oportunidad del reporte', 'Días para cerrar', 'Vencidas'] },
        { titulo: 'Investigaciones', icono: 'Search', nodos: ['Con causa raíz determinada', 'Con error humano como causa', 'Recurrencia'] },
        { titulo: 'CAPA', icono: 'RefreshCw', nodos: ['Implementadas a tiempo', 'Efectivas en la primera verificación', 'Prórrogas'] },
        { titulo: 'Uso', icono: 'Users', nodos: ['Revisión por la dirección', 'Revisión anual de producto', 'Acciones preventivas'] },
      ],
    },
    secciones: [
      {
        titulo: 'Qué medir',
        parrafos: [
          'Un conjunto equilibrado de indicadores mira **volumen** (desviaciones por tipo, área, producto y equipo, para encontrar concentraciones), **oportunidad** (días entre el evento y el reporte), **desempeño** (días para cerrar, investigaciones vencidas, prórrogas), **calidad de las investigaciones** (porcentaje con causa raíz determinada, porcentaje que concluye «error humano», que si es alto suele indicar investigaciones superficiales) y **resultados** (recurrencia, CAPA efectivas en la primera verificación). Ningún indicador debe premiar el silencio: un número bajo de desviaciones no es una meta.',
          'Los referentes ubican estos datos en la gestión del sistema. ICH Q10 incluye las **tendencias** entre las fuentes de CAPA y pide que la **revisión por la dirección** considere la efectividad de los cambios, incluidos los que surgen de las CAPA. La OMS exige **revisiones periódicas por la dirección**, con participación de la alta gerencia. Y la revisión de calidad del producto, en las GMP europeas y en la OMS, incluye las **desviaciones significativas**, sus investigaciones y la **efectividad de las CAPA**.',
        ],
      },
      {
        titulo: 'Cómo analizar tendencias',
        parrafos: [
          'Para que las tendencias funcionen, las desviaciones deben **clasificarse siempre igual**: tipo de evento, categoría de causa, equipo, producto y área, con listas definidas en el procedimiento. Con esa base, se revisan los datos cada mes o cada trimestre con herramientas sencillas: un **diagrama de Pareto** para ver dónde se concentran los eventos, **gráficos de control** para detectar cambios en el tiempo y **límites de alerta** definidos de antemano.',
          'Cuando varias desviaciones menores comparten equipo, causa o modo de falla, el conjunto se trata como una **señal sistémica**: se abre una investigación del grupo, con la criticidad que corresponde al patrón y no a cada caso aislado. La guía de inspección de la **Resolución 1160** pregunta si se inicia una investigación y se toman acciones correctivas cuando los resultados superan los límites de alerta definidos en las tendencias, y si la gerencia de la compañía recibe el reporte de autoinspección y las acciones correctivas.',
        ],
      },
    ],
    caso: {
      titulo: 'La llenadora de las nueve desviaciones',
      contexto: 'Las nueve desviaciones menores de la llenadora tienen el mismo modo de falla y se cerraron con ajustes del operario. El mantenimiento preventivo del equipo está al día.',
      pregunta: '¿Qué haces?',
      opciones: [
        { texto: 'Nada: cada desviación se investigó y se cerró correctamente.', correcta: false, retro: 'Cada cierre fue una corrección; el patrón indica una causa común que ninguna investigación aislada atacó.' },
        { texto: 'Agrupar los casos como una tendencia, abrir una investigación sistémica del equipo con la criticidad del patrón y definir CAPA con verificación de efectividad.', correcta: true, retro: 'Correcto. La tendencia convierte casos menores en una señal que justifica investigar la causa común.' },
        { texto: 'Reclasificar las nueve como mayores para mejorar el indicador.', correcta: false, retro: 'Cambiar etiquetas no investiga la causa; lo que hace falta es una investigación del patrón.' },
      ],
    },
    errores: [
      { error: 'Analizar solo el número total de desviaciones.', correccion: 'Desglosa por tipo, causa, equipo, producto y área.' },
      { error: 'Clasificar las desviaciones con criterios variables.', correccion: 'Usa categorías definidas en el procedimiento para poder comparar.' },
      { error: 'Cerrar cada desviación menor por separado sin mirar el patrón.', correccion: 'Revisa tendencias y trata los grupos como señales sistémicas.' },
    ],
    comprueba: [
      { pregunta: '¿Qué indicador sugiere investigaciones superficiales?', respuesta: 'Un porcentaje alto de investigaciones que concluyen «error humano».' },
      { pregunta: '¿Qué incluye la revisión de calidad del producto sobre desviaciones?', respuesta: 'Las desviaciones significativas, sus investigaciones y la efectividad de las CAPA.' },
      { pregunta: '¿Qué hacer con varias desviaciones menores con la misma causa?', respuesta: 'Tratarlas como una señal sistémica y abrir una investigación del patrón.' },
    ],
    resumen: [
      'Mide **volumen, oportunidad, desempeño, calidad de investigación y resultados**.',
      'Clasifica siempre igual y usa **Pareto**, **gráficos de control** y **límites de alerta**.',
      'Los patrones de desviaciones menores son **señales sistémicas** que merecen investigación.',
    ],
    referencias: [R.ichQ10, R.euGmp1, R.oms986, R.res1160],
    keywords: ['indicadores de desviaciones', 'kpi capa', 'tendencias de desviaciones', 'indicadores de calidad farmacéutica', 'revisión por la dirección ich q10'],
  },
  {
    titulo: 'Relación con control de cambios, cierre y documentación',
    unidad: UNIDAD,
    duracion: 25,
    gancho: {
      titulo: 'El cambio que no pasó por control de cambios',
      texto: 'Una CAPA aumentó el tiempo de mezcla de un producto de 10 a 15 minutos. Se aprobó en el mismo formato de la desviación y se aplicó al siguiente lote. Meses después, el inspector pregunta por el control de cambios, la evaluación del impacto en la validación y la revisión frente al registro sanitario. No existen. La CAPA resolvió un problema y creó otro. Cuando una acción **cambia** algo, el **control de cambios** no es opcional.',
    },
    objetivos: [
      'Relacionar el sistema CAPA con el sistema de gestión de cambios.',
      'Definir criterios de cierre para la desviación y para la CAPA.',
      'Organizar la documentación con trazabilidad completa.',
    ],
    conceptos: [
      { icono: 'GitBranch', termino: 'Gestión de cambios', definicion: 'Sistema para evaluar, aprobar e implementar cambios; según ICH Q10, la innovación, la mejora continua, el monitoreo y las CAPA impulsan el cambio.' },
      { icono: 'ClipboardCheck', termino: 'Cierre de la desviación', definicion: 'Aprobación del informe con descripción, impacto, causa, disposición de los lotes y CAPA definidas.' },
      { icono: 'Network', termino: 'Trazabilidad', definicion: 'Vínculos entre desviación, investigación, CAPA, controles de cambio, lotes y verificación de efectividad.' },
    ],
    mapa: {
      centro: 'CAPA, cambios y cierre',
      ramas: [
        { titulo: 'Control de cambios', icono: 'GitBranch', nodos: ['Evaluar con gestión de riesgos', 'Impacto regulatorio', 'Validación y documentos', 'Evaluación después de implementar'] },
        { titulo: 'Cierre de la desviación', icono: 'ClipboardCheck', nodos: ['Causa e impacto', 'Disposición de lotes', 'CAPA definidas'] },
        { titulo: 'Cierre de la CAPA', icono: 'CheckCircle2', nodos: ['Implementada con evidencia', 'Efectividad verificada o programada'] },
        { titulo: 'Documentación', icono: 'Archive', nodos: ['Números vinculados', 'Informe comprensible', 'Lecciones aprendidas'] },
      ],
    },
    secciones: [
      {
        titulo: 'Cuando la CAPA cambia algo',
        parrafos: [
          '**ICH Q10** (3.2.3) lo dice desde la primera línea: la innovación, la mejora continua, los resultados del monitoreo y las **CAPA impulsan el cambio**, y para evaluarlo, aprobarlo e implementarlo bien hace falta un **sistema eficaz de gestión de cambios**. Ese sistema usa la **gestión de riesgos** para evaluar los cambios propuestos; los evalúa frente a la **autorización de comercialización** para saber si requieren un trámite regulatorio; los revisa con **equipos expertos**, y, **después de implementarlos**, evalúa si se lograron los objetivos sin efectos perjudiciales en la calidad.',
          'La **OMS** pide evaluar y aprobar los cambios planeados **antes** de implementarlos, considerando la notificación o aprobación regulatoria cuando se requiera, y la **Resolución 1160** exige un sistema para aprobar los cambios que pueden afectar la calidad. En Colombia, si el cambio afecta información del registro sanitario, puede requerir un trámite de **modificación** ante el INVIMA. La guía **PIC/S PI 054-1** describe cómo evaluar la efectividad del sistema de calidad en la gestión de cambios basada en riesgo.',
        ],
      },
      {
        titulo: 'Cierre y documentación',
        parrafos: [
          'Conviene distinguir dos cierres. La **desviación** se cierra cuando el informe está aprobado: descripción, evaluación de impacto, causa raíz (o más probable), disposición de los lotes y CAPA definidas. La **CAPA** se cierra cuando las acciones están implementadas con evidencia y la efectividad está **verificada**, o cuando su verificación queda programada como un registro propio que se sigue hasta el final. Así la decisión sobre los lotes no espera meses, pero la mejora tampoco se pierde.',
          'La documentación debe permitir que un tercero, por ejemplo un inspector, entienda el caso **sin explicaciones orales**: números únicos vinculados entre desviación, investigación, CAPA, controles de cambio y lotes; un informe con hechos, análisis, conclusión y seguimiento, como piden el 21 CFR 211.192 y la Resolución 1160 (17.21), y las **lecciones aprendidas** compartidas con otras líneas o productos, que es parte de la **gestión del conocimiento** que ICH Q10 considera un habilitador del sistema de calidad.',
        ],
      },
    ],
    caso: {
      titulo: 'El tiempo de mezcla',
      contexto: 'El cambio de 10 a 15 minutos ya se aplicó en tres lotes. El tiempo de 10 minutos figura en el proceso validado y en la documentación del registro sanitario.',
      pregunta: '¿Qué corresponde ahora?',
      opciones: [
        { texto: 'Nada: la CAPA estaba aprobada por calidad.', correcta: false, retro: 'Aprobar una CAPA no reemplaza la evaluación del cambio frente a la validación y al registro sanitario.' },
        { texto: 'Abrir una desviación por el cambio no controlado, tramitar el control de cambios con evaluación de riesgo, de validación y regulatoria, y evaluar el impacto en los tres lotes.', correcta: true, retro: 'Correcto. El cambio no controlado es en sí una desviación, y el control de cambios define si se mantiene y cómo se legaliza.' },
        { texto: 'Volver a 10 minutos sin documentar nada.', correcta: false, retro: 'Revertir en silencio oculta el evento y deja sin evaluar los tres lotes fabricados.' },
      ],
    },
    errores: [
      { error: 'Implementar cambios aprobados solo en el formato CAPA.', correccion: 'Toda acción que cambia procesos, documentos o equipos pasa por control de cambios.' },
      { error: 'Cerrar la CAPA sin verificar efectividad ni programarla.', correccion: 'Cierra con evidencia y con la efectividad verificada o programada.' },
      { error: 'Documentos que solo entiende quien los escribió.', correccion: 'Escribe para un tercero y vincula todos los registros con números únicos.' },
    ],
    comprueba: [
      { pregunta: '¿Qué impulsa el cambio según ICH Q10 (3.2.3)?', respuesta: 'La innovación, la mejora continua, los resultados del monitoreo del proceso y del producto y las CAPA.' },
      { pregunta: '¿Qué evalúa la gestión de cambios después de implementar?', respuesta: 'Que se lograron los objetivos del cambio sin impacto perjudicial en la calidad.' },
      { pregunta: '¿Cuándo se cierra una desviación?', respuesta: 'Cuando el informe está aprobado con impacto, causa, disposición de lotes y CAPA definidas.' },
    ],
    resumen: [
      'Las **CAPA impulsan el cambio**, y el cambio pasa por **control de cambios** (ICH Q10, 3.2.3).',
      'Se evalúan **riesgo**, **validación** e **impacto regulatorio** antes de implementar.',
      'Dos cierres distintos y documentación **trazable** y comprensible para un tercero.',
    ],
    referencias: [R.ichQ10, R.oms986, R.res1160, R.picsPi054],
    keywords: ['control de cambios capa', 'gestión de cambios ich q10', 'cierre de desviaciones', 'documentación capa', 'change control farmacéutico'],
  },
  {
    titulo: 'Cartas de advertencia FDA y citaciones frecuentes sobre investigaciones y CAPA',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: '«Por manipulación del cliente»',
      texto: 'Entre enero de 2023 y noviembre de 2024, un fabricante recibió varias quejas por moho, puntos negros y decoloración en sus productos. Sin evidencia que lo respaldara, atribuyó la causa a la manipulación de los clientes y concluyó que no hacía falta actuar. En agosto de 2024, dentro de ese mismo periodo, el muestreo ambiental de sus áreas encontró especies de *Penicillium*, *Fusarium* y *Aspergillus*. Así lo describe una **carta de advertencia** de la FDA de mayo de 2025. Leer estas cartas es la forma más directa de aprender de los errores de otros.',
    },
    objetivos: [
      'Explicar qué es una carta de advertencia de la FDA y cómo leerla.',
      'Identificar patrones frecuentes en las citaciones sobre investigaciones y CAPA.',
      'Usar las solicitudes de la FDA como lista de autoevaluación del propio sistema.',
    ],
    conceptos: [
      { icono: 'FileText', termino: 'Carta de advertencia', definicion: 'Comunicación pública de la FDA que describe violaciones significativas observadas y pide responder por escrito, usualmente en 15 días hábiles.' },
      { icono: 'ClipboardList', termino: 'Formulario FDA 483', definicion: 'Documento con las observaciones que los investigadores de la FDA entregan al terminar una inspección; la carta suele evaluar la respuesta de la empresa a ese formulario.' },
      { icono: 'Gavel', termino: '21 CFR 211.192', definicion: 'Norma que exige investigar a fondo cualquier discrepancia inexplicada o falla de un lote, aunque ya se haya distribuido, y extender la investigación a otros lotes.' },
    ],
    mapa: {
      centro: 'Lecciones de las cartas',
      ramas: [
        { titulo: 'Investigación superficial', icono: 'Search', nodos: ['Causa atribuida sin evidencia', 'Alcance que no se amplía', 'Muestras de quejas sin evaluar'] },
        { titulo: 'Evaluación de riesgo débil', icono: 'Scale', nodos: ['Minimiza la gravedad', 'Ignora la vía de administración', 'Ignora la población de pacientes'] },
        { titulo: 'CAPA ineficaces', icono: 'RefreshCw', nodos: ['Problemas recurrentes', 'Sin efectividad verificada', 'Poca supervisión de calidad'] },
        { titulo: 'Lo que pide la FDA', icono: 'ClipboardCheck', nodos: ['Evaluación independiente del sistema', 'Plan de acción detallado', 'Evaluación del programa CAPA'] },
      ],
    },
    secciones: [
      {
        titulo: 'Dos cartas, dos lecciones',
        parrafos: [
          'Las cartas de advertencia se publican en el sitio de la FDA y siguen una estructura reconocible: citan la norma incumplida, describen la evidencia, evalúan la respuesta de la empresa al **formulario 483** y piden acciones concretas, con respuesta escrita en **15 días hábiles**. Cuando se trata de investigaciones, la cita casi literal es: la empresa no investigó a fondo una discrepancia inexplicada o la falla de un lote para cumplir sus especificaciones, **aunque el lote ya se hubiera distribuido (21 CFR 211.192)**.',
          'En la carta a **Excelvision Fareva** (7 de mayo de 2025), la FDA señala que las investigaciones de quejas **no fueron exhaustivas**, **no ampliaron su alcance** como correspondía, carecieron de una **determinación científica de la causa raíz** y no incluyeron la **evaluación de las muestras** de las quejas; tampoco se identificaron CAPA adecuadas. En la carta a **Amneal** (27 de agosto de 2025), sobre partículas visibles recurrentes en una inyección de ropivacaína en bolsas, la empresa identificó las bolsas como fuente y usó una evaluación de riesgo para liberar lotes; la FDA consideró que esa evaluación **minimizó la gravedad** del riesgo, porque no tuvo en cuenta la **vía de administración**, que puede ser epidural, ni la **población de pacientes**.',
        ],
      },
      {
        titulo: 'Lo que pide la FDA y cómo usarlo',
        parrafos: [
          'Una solicitud se repite en muchas cartas recientes: una **evaluación integral e independiente** del sistema para investigar desviaciones, discrepancias, quejas, resultados OOS y fallas, con un plan de acción que incluya mejoras importantes en las **competencias de investigación**, la **determinación del alcance**, la **evaluación de la causa raíz**, la **efectividad de las CAPA**, la **supervisión de la unidad de calidad** y los **procedimientos escritos**. En la carta a Excelvision Fareva, la FDA pide además evaluar si el programa CAPA cuenta con personal competente, asegura la efectividad, **revisa con regularidad las tendencias** de las investigaciones, tiene derechos de decisión adecuados para calidad y recibe el **apoyo de la alta dirección**.',
          'Esa lista es una excelente **autoevaluación**. ¿Nuestras investigaciones amplían el alcance a otros lotes y productos? ¿Las causas se sostienen con evidencia? ¿Las evaluaciones de riesgo consideran la gravedad real para el paciente, la vía de administración y la población? ¿Medimos la efectividad de las CAPA? Una empresa colombiana que exporta, o que quiere hacerlo, puede leer cada trimestre algunas cartas de su tipo de producto y preguntarse si el mismo hallazgo podría aparecer en su planta.',
        ],
      },
    ],
    caso: {
      titulo: 'Quejas cerradas por «manipulación»',
      contexto: 'En la revisión de quejas del último año, el 40 % se cerró con la conclusión «manipulación inadecuada del paciente», sin análisis de las muestras devueltas.',
      pregunta: '¿Qué haces con este hallazgo interno?',
      opciones: [
        { texto: 'Nada: es una causa frecuente y razonable.', correcta: false, retro: 'Concluir sin evidencia es exactamente lo que la FDA citó en la carta de mayo de 2025.' },
        { texto: 'Revisar retrospectivamente esas quejas, analizar las muestras disponibles, ampliar el alcance a otros lotes y exigir evidencia para cualquier causa atribuida al usuario.', correcta: true, retro: 'Correcto. Es la lógica de lo que pide la FDA: investigaciones con evidencia, alcance ampliado y revisión retrospectiva.' },
        { texto: 'Cambiar la redacción a «causa no determinada».', correcta: false, retro: 'Cambiar la etiqueta no investiga nada; las quejas siguen sin análisis.' },
      ],
    },
    errores: [
      { error: 'Atribuir la causa al usuario o al operario sin evidencia.', correccion: 'Sostén cada causa con datos y análisis de muestras.' },
      { error: 'Evaluar el riesgo sin considerar la vía de administración y los pacientes.', correccion: 'Valora la gravedad real para la población que recibe el producto.' },
      { error: 'Leer las cartas de advertencia como noticias ajenas.', correccion: 'Úsalas como lista de autoevaluación periódica.' },
    ],
    comprueba: [
      { pregunta: '¿Qué norma se cita en las cartas cuando una investigación es insuficiente?', respuesta: 'El 21 CFR 211.192.' },
      { pregunta: '¿En qué plazo pide responder la FDA una carta de advertencia?', respuesta: 'Por escrito, en 15 días hábiles.' },
      { pregunta: '¿Qué falló en la evaluación de riesgo citada en la carta a Amneal?', respuesta: 'Minimizó la gravedad de las partículas al no considerar la vía de administración, que puede ser epidural, ni la población de pacientes.' },
    ],
    resumen: [
      'Las **cartas de advertencia** son públicas y citan el **21 CFR 211.192** ante investigaciones insuficientes.',
      'Patrones: causas **sin evidencia**, alcance **sin ampliar**, riesgo **minimizado**, CAPA **ineficaces**.',
      'Lo que pide la FDA sirve como **autoevaluación** del propio sistema.',
    ],
    referencias: [R.fdaWlExcelvision, R.fdaWlAmneal, R.cfr211192, R.fdaWarningLetters],
    keywords: ['cartas de advertencia fda', 'fda warning letter capa', '21 cfr 211.192', 'observaciones fda 483', 'hallazgos fda investigaciones'],
  },
  {
    titulo: 'Hallazgos INVIMA y preparación del sistema CAPA para inspección',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: 'El lunes llega el INVIMA',
      texto: 'La visita de certificación de buenas prácticas empieza el lunes. La guía de inspección de la Resolución 1160 tiene preguntas directas: ¿las desviaciones significativas se registran e investigan?, ¿se hace seguimiento de las acciones correctivas?, ¿la gerencia conoce los resultados de las autoinspecciones? Cada pregunta tiene una calificación de criticidad. Prepararse no es ordenar carpetas: es asegurarse de que el sistema **responde con evidencia** cada una de esas preguntas.',
    },
    objetivos: [
      'Identificar las preguntas de la guía de inspección de la Resolución 1160 sobre desviaciones y CAPA, con su criticidad.',
      'Preparar el sistema CAPA para una inspección.',
      'Responder los hallazgos de una inspección con la lógica de una CAPA.',
    ],
    conceptos: [
      { icono: 'ClipboardCheck', termino: 'Guía de inspección', definicion: 'Instrumento de la Resolución 1160 con el que se verifica cada numeral del manual de BPM, calificado por criticidad.' },
      { icono: 'Gauge', termino: 'Criticidad del numeral', definicion: 'Crítico (C): alto impacto en la calidad y puede poner en peligro la seguridad de los consumidores; mayor (M): impacto medio; menor (m): impacto bajo sin afectar la seguridad; informativo (I): sin impacto.' },
      { icono: 'FileCheck', termino: 'Respuesta a hallazgos', definicion: 'Plan con causa raíz, alcance, correcciones, acciones correctivas y preventivas, responsables, fechas y verificación de efectividad.' },
    ],
    mapa: {
      centro: 'Preparación para inspección',
      ramas: [
        { titulo: 'Lo que pregunta la guía', icono: 'ClipboardList', nodos: ['Desviaciones registradas e investigadas', 'Quejas y acciones correctivas', 'Seguimiento de las acciones', 'Información a la gerencia'] },
        { titulo: 'Evidencia lista', icono: 'Archive', nodos: ['Procedimientos vigentes', 'Lista de desviaciones y CAPA', 'Investigaciones completas', 'Indicadores y tendencias'] },
        { titulo: 'Durante la visita', icono: 'Eye', nodos: ['Responder con registros', 'Personas que conocen sus casos', 'Sin reconstrucciones'] },
        { titulo: 'Después', icono: 'RefreshCw', nodos: ['Hallazgos como fuente de CAPA', 'Causa raíz del hallazgo', 'Plan con fechas', 'Cumplir los compromisos'] },
      ],
    },
    secciones: [
      {
        titulo: 'Lo que pregunta la guía de la Resolución 1160',
        parrafos: [
          'La guía califica cada numeral como **crítico (C)**, **mayor (M)**, **menor (m)** o **informativo (I)**. Entre las preguntas relacionadas con este curso están: si las desviaciones de instrucciones o procedimientos se manejan según el **procedimiento aprobado** y se autorizan **por escrito** con participación de control de calidad (**C**); si se registran los problemas de la fabricación con **autorización firmada** para cualquier desviación de la fórmula maestra (**C**); si las desviaciones significativas del **rendimiento** esperado se registran e investigan (**C**), y si cualquier desviación significativa se registra y se investiga (**M**).',
          'Sobre resultados y quejas, pregunta si los **OOS** se investigan y se toman las acciones correctivas (**M**); si existe e implementa un procedimiento de revisión de **quejas** con acciones correctivas (**C**), y si se investigan las causas de los defectos y se toman medidas para **prevenir la recurrencia** (**M**). Sobre el sistema, si se hace **seguimiento de las acciones correctivas** (**M**) y si la **gerencia** recibe el reporte de autoinspección y las acciones correctivas (**M**). En monitoreo, si se investiga y se actúa cuando los resultados superan los límites definidos (**C**) o los límites de alerta de las tendencias (**M**).',
        ],
      },
      {
        titulo: 'Prepararse y responder',
        parrafos: [
          'La preparación empieza con una **autoinspección** usando la propia guía, como pide la Resolución 1160 (sección 8). Conviene revisar: los procedimientos vigentes; la lista de desviaciones y CAPA, con las **abiertas y vencidas** y sus prórrogas; tres a cinco investigaciones recientes de punta a punta (hechos, impacto, otros lotes, causa, disposición, CAPA y efectividad); los **indicadores** y la evidencia de la **revisión por la dirección**. Durante la visita, se responde **con registros**, cada caso lo explica quien lo conoce y nunca se crean ni se modifican documentos para la ocasión.',
          'Después, cada hallazgo es una **fuente de CAPA**: ICH Q10 incluye las inspecciones y los hallazgos regulatorios entre las entradas del sistema, y su revisión por la dirección incluye los **compromisos asumidos con las autoridades**. La respuesta se construye con la misma lógica del curso: causa raíz del hallazgo (por qué el sistema no lo detectó antes), **alcance** a otras áreas y productos, correcciones, acciones correctivas y preventivas con responsables y fechas, y **verificación de efectividad**. La guía **PIC/S PI 040-1** muestra cómo clasifican los inspectores sus hallazgos, útil para priorizar la respuesta.',
        ],
      },
    ],
    caso: {
      titulo: 'Tres CAPA vencidas',
      contexto: 'Durante la visita, el inspector encuentra tres CAPA vencidas hace más de dos meses, sin prórroga aprobada. Una corresponde a una desviación mayor de un producto estéril.',
      pregunta: '¿Cuál es la respuesta adecuada?',
      opciones: [
        { texto: 'Cerrar las tres CAPA esa misma noche para mostrarlas al día siguiente.', correcta: false, retro: 'Crear o cerrar documentos para la ocasión compromete la integridad de los datos y agrava el hallazgo.' },
        { texto: 'Reconocer el hallazgo con los registros, evaluar el riesgo interino, investigar por qué el sistema no detectó los vencimientos y proponer un plan con responsables, fechas y verificación de efectividad.', correcta: true, retro: 'Correcto. El hallazgo se trata como una fuente de CAPA, con causa raíz en el sistema de seguimiento.' },
        { texto: 'Argumentar que las CAPA no tienen plazo legal.', correcta: false, retro: 'Aunque la norma no fije días, el inspector evalúa el cumplimiento del propio procedimiento y el seguimiento de las acciones correctivas, calificado como mayor.' },
      ],
    },
    errores: [
      { error: 'Prepararse ordenando carpetas.', correccion: 'Prepárate verificando que el sistema responda cada pregunta de la guía con evidencia.' },
      { error: 'Crear o modificar registros durante la visita.', correccion: 'Responde con lo que existe y trata las brechas como hallazgos.' },
      { error: 'Responder hallazgos con correcciones puntuales.', correccion: 'Busca la causa raíz del hallazgo, su alcance y verifica la efectividad.' },
    ],
    comprueba: [
      { pregunta: '¿Qué significa la calificación C en la guía de la Resolución 1160?', respuesta: 'Que el incumplimiento tiene alto impacto en la calidad y puede poner en peligro la seguridad de los consumidores.' },
      { pregunta: '¿Cómo califica la guía el seguimiento de las acciones correctivas?', respuesta: 'Como mayor (M).' },
      { pregunta: '¿Qué incluye ICH Q10 entre las fuentes de CAPA relacionadas con las autoridades?', respuesta: 'Las inspecciones y los hallazgos regulatorios, y en la revisión por la dirección, los compromisos asumidos con las autoridades.' },
    ],
    resumen: [
      'La guía de la **Resolución 1160** califica cada pregunta como **C, M, m o I**.',
      'Prepárate con **autoinspección**, casos completos e **indicadores**; responde siempre con **registros**.',
      'Cada hallazgo es una **fuente de CAPA**: causa raíz, alcance, plan y **efectividad**.',
    ],
    referencias: [R.res1160, R.ichQ10, R.picsPi040],
    keywords: ['inspección invima bpm', 'guía de inspección resolución 1160', 'hallazgos invima', 'preparación para auditoría capa', 'certificación bpm invima'],
  },
];
