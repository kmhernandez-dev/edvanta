/**
 * Unidad 2. Detección, registro, contención y evaluación de impacto (6 clases).
 */
import { R } from './refs.mjs';

const UNIDAD = 'Unidad 2. Detección, registro, contención y evaluación de impacto';

export default [
  {
    titulo: 'Introducción a la unidad: las primeras 24 horas de una desviación',
    unidad: UNIDAD,
    duracion: 20,
    gancho: {
      titulo: 'Viernes, 6:40 de la tarde',
      texto: 'La alarma de temperatura del bombo de recubrimiento suena durante cuarenta minutos al final del turno. El operario la silencia, termina el lote y se va. El lunes, el equipo ya está lavado, las impresiones del controlador se perdieron y nadie recuerda la hora exacta. La investigación empieza con lo que quedó, que es casi nada. **Las primeras 24 horas** de una desviación deciden si después habrá evidencia para encontrar la causa o solo suposiciones.',
    },
    objetivos: [
      'Describir la secuencia de acciones del primer día de una desviación.',
      'Explicar por qué la oportunidad del reporte y la protección de la evidencia condicionan la investigación.',
      'Reconocer las decisiones iniciales: contener, notificar, clasificar y definir el alcance.',
    ],
    conceptos: [
      { icono: 'Lock', termino: 'Cuarentena', definicion: 'Según la Resolución 1160 de 2016, estado en el que materiales o productos se aíslan físicamente o por otro medio efectivo mientras se decide su liberación, rechazo o reproceso.' },
      { icono: 'ShieldCheck', termino: 'Contención', definicion: 'Acciones inmediatas que limitan el impacto de un evento mientras se investiga: detener, segregar, bloquear y avisar.' },
      { icono: 'FileSearch', termino: 'Evidencia', definicion: 'Registros, datos de equipos, muestras, soluciones y testimonios que permiten reconstruir lo que pasó y verificar hipótesis.' },
    ],
    mapa: {
      centro: 'Las primeras 24 horas',
      ramas: [
        { titulo: 'Detectar y avisar', icono: 'Eye', nodos: ['Quien ve, reporta', 'Aviso al supervisor y a calidad', 'Hora y hechos concretos'] },
        { titulo: 'Contener', icono: 'Lock', nodos: ['Detener si hay riesgo', 'Cuarentena del material', 'Proteger la evidencia'] },
        { titulo: 'Clasificar', icono: 'Gauge', nodos: ['Criticidad inicial', 'Lotes involucrados', 'A quién notificar'] },
        { titulo: 'Organizar', icono: 'Users', nodos: ['Dueño de la investigación', 'Equipo necesario', 'Plazos del procedimiento'] },
      ],
    },
    secciones: [
      {
        titulo: 'Lo que pasa en el primer día',
        parrafos: [
          'La secuencia es parecida en todas las empresas, aunque cada procedimiento le pone sus nombres: quien **detecta** el evento lo comunica de inmediato a su supervisor y a calidad; se toman las **acciones de contención** (detener la operación si hay riesgo, poner el material en **cuarentena**, bloquear el equipo); se registran los **hechos** con hora, lugar, producto, lote y forma de detección; calidad hace una **clasificación inicial** por criticidad y define quién lidera la investigación. Al final del día debe existir un registro abierto, con número único, que cualquiera pueda leer y entender.',
          'La **Resolución 1160 de 2016** es clara: las desviaciones de instrucciones o procedimientos deben evitarse en lo posible y, si se producen, deben gestionarse **de acuerdo con un procedimiento aprobado**, con autorización escrita de una persona designada y participación de control de calidad cuando sea apropiado. En la guía de inspección, ambos numerales (16.3 y 16.4) están calificados como **críticos**.',
        ],
      },
      {
        titulo: 'Por qué la velocidad importa',
        parrafos: [
          'La evidencia se degrada con el tiempo: la memoria de los testigos se mezcla, las soluciones del laboratorio se descartan, los equipos se limpian y los datos de algunos controladores se sobrescriben. Además, mientras nadie reporta, se sigue fabricando en las mismas condiciones y otros lotes pueden quedar afectados. Por eso los procedimientos exigen el aviso **inmediato** y separan dos momentos: lo urgente (contener y proteger la evidencia) y lo importante (investigar con método, que puede tomar días).',
          'Tanto la **Resolución 1160** (numeral 17.21) como el reglamento estadounidense **21 CFR 211.192** exigen que cualquier divergencia o falla de un lote se **investigue a fondo**, que la investigación se **extienda a otros lotes** y productos asociados y que quede un **registro escrito** con conclusiones y seguimiento. Nada de eso es posible si en las primeras horas no se protegió la información.',
        ],
      },
    ],
    caso: {
      titulo: 'La alarma del viernes',
      contexto: 'Volviendo al caso inicial: el lunes, el supervisor encuentra el registro de alarmas del sistema de control, que sí guardó las horas y temperaturas, pero el operario dice que «la alarma suena a cada rato».',
      pregunta: '¿Qué debió pasar el viernes?',
      opciones: [
        { texto: 'Nada distinto: si el lote terminó, se revisa en la liberación.', correcta: false, retro: 'Esperar a la liberación retrasa la contención y deja perder evidencia; además, el lote siguiente pudo fabricarse en las mismas condiciones.' },
        { texto: 'Reportar de inmediato, dejar el lote en cuarentena, conservar las impresiones y datos del equipo, no lavar hasta registrar el estado y avisar a calidad.', correcta: true, retro: 'Correcto. Además, la frase «la alarma suena a cada rato» merece su propia investigación: una alarma que se ignora es una falla del sistema.' },
        { texto: 'Repetir el recubrimiento del lote para asegurarse.', correcta: false, retro: 'Un reproceso no autorizado agrega un problema; primero se contiene, se evalúa el impacto y luego se decide la disposición.' },
      ],
    },
    errores: [
      { error: 'Esperar al siguiente turno o a la siguiente semana para reportar.', correccion: 'El aviso es inmediato; la investigación puede tomar días, pero la contención no espera.' },
      { error: 'Limpiar el equipo o descartar muestras antes de registrar el estado.', correccion: 'Protege la evidencia: datos, impresiones, soluciones, fotos y testimonios.' },
      { error: 'Abrir el reporte con frases vagas.', correccion: 'Registra hechos concretos: qué, dónde, cuándo, quién, cómo se detectó y qué lotes.' },
    ],
    comprueba: [
      { pregunta: '¿Qué exige la Resolución 1160 cuando se produce una desviación?', respuesta: 'Gestionarla de acuerdo con un procedimiento aprobado, con autorización escrita de una persona designada y participación de control de calidad cuando sea apropiado.' },
      { pregunta: '¿Qué se separa en los primeros momentos?', respuesta: 'Lo urgente (contener y proteger la evidencia) de lo importante (investigar con método).' },
      { pregunta: '¿Qué define la cuarentena según la Resolución 1160?', respuesta: 'El aislamiento físico o por otro medio efectivo de materiales o productos mientras se decide su liberación, rechazo o reproceso.' },
    ],
    resumen: [
      'En las **primeras 24 horas** se reporta, se **contiene**, se protege la **evidencia** y se **clasifica**.',
      'La **Resolución 1160** exige gestionar las desviaciones con un **procedimiento aprobado**; la guía lo califica como **crítico**.',
      'Sin evidencia oportuna no hay investigación a fondo ni extensión a **otros lotes**.',
    ],
    referencias: [R.res1160, R.cfr211192, R.ichQ10],
    keywords: ['qué hacer ante una desviación', 'reporte de desviaciones bpm', 'contención de desviaciones', 'cuarentena de lotes', 'gestión de desviaciones primeras 24 horas'],
  },
  {
    titulo: 'Fuentes de detección y cultura de reporte',
    unidad: UNIDAD,
    duracion: 25,
    gancho: {
      titulo: 'Las desviaciones que llegan tarde',
      texto: 'En una planta, el 80 % de las desviaciones las detecta aseguramiento de la calidad al revisar los registros de lote, varios días después de fabricados. Casi ningún operario reporta en el momento. El dato dice mucho: los problemas se ven tarde, cuando la evidencia ya se perdió y otros lotes pueden estar afectados. Saber **de dónde vienen** las desviaciones y construir una **cultura** en la que la gente reporte sin miedo es la primera línea del sistema CAPA.',
    },
    objetivos: [
      'Identificar las fuentes internas y externas de detección de desviaciones.',
      'Explicar cómo la cultura de reporte determina la oportunidad de la detección.',
      'Proponer prácticas concretas para fortalecer el reporte.',
    ],
    conceptos: [
      { icono: 'ClipboardCheck', termino: 'Autoinspección', definicion: 'Programa que, según la Resolución 1160, evalúa el cumplimiento de las BPM en producción y control de calidad, detecta falencias y recomienda acciones correctivas.' },
      { icono: 'LineChart', termino: 'Revisión periódica de calidad del producto', definicion: 'Revisión, normalmente anual, que incluye las desviaciones significativas, sus investigaciones y la efectividad de las CAPA (EU GMP, capítulo 1, 1.10).' },
      { icono: 'Users', termino: 'Cultura de reporte', definicion: 'Ambiente en el que las personas comunican errores y casi eventos sin miedo, porque saben que se analizarán las condiciones y no se buscará un culpable.' },
    ],
    mapa: {
      centro: 'Fuentes de detección',
      ramas: [
        { titulo: 'En la operación', icono: 'Factory', nodos: ['Operarios y supervisores', 'Controles en proceso', 'Alarmas de equipos'] },
        { titulo: 'En la revisión', icono: 'FileSearch', nodos: ['Registros de lote', 'Conciliación de materiales', 'Datos electrónicos'] },
        { titulo: 'En el laboratorio', icono: 'FlaskConical', nodos: ['Resultados OOS', 'Tendencias atípicas', 'Monitoreo ambiental'] },
        { titulo: 'Fuera de la planta', icono: 'Truck', nodos: ['Quejas', 'Devoluciones', 'Farmacovigilancia'] },
        { titulo: 'En el sistema', icono: 'ClipboardCheck', nodos: ['Autoinspecciones', 'Auditorías e inspecciones', 'Revisión anual de producto'] },
      ],
    },
    secciones: [
      {
        titulo: 'De dónde vienen las desviaciones',
        parrafos: [
          'ICH Q10 enumera las fuentes que alimentan el sistema CAPA: **quejas, rechazos, no conformidades, retiros, desviaciones, auditorías, inspecciones** y las **tendencias** del desempeño del proceso y de la calidad del producto. En la práctica, las desviaciones aparecen en la **operación** (un operario que ve algo raro, un control en proceso fuera de límite, una alarma), en la **revisión** (registros de lote incompletos, datos electrónicos que no cuadran), en el **laboratorio** (resultados fuera de especificación o de tendencia, excursiones del monitoreo ambiental) y **fuera de la planta** (quejas, devoluciones, reportes de farmacovigilancia).',
          'La Resolución 1160 incluye varias fuentes explícitas: la **conciliación** de producto a granel y material de envase impreso, cuya discrepancia significativa debe investigarse antes de liberar (16.34); la revisión periódica de los registros de **quejas** para detectar problemas recurrentes (5.9), y la **autoinspección**, diseñada para detectar falencias en las BPM y recomendar acciones correctivas (8.1). Las GMP europeas agregan la **revisión periódica de calidad del producto**, que debe incluir las desviaciones significativas, sus investigaciones y la efectividad de las CAPA.',
        ],
      },
      {
        titulo: 'La cultura de reporte',
        parrafos: [
          'Todas esas fuentes dependen de personas que deciden contar lo que vieron. Si reportar trae sanciones, burlas o más trabajo sin retorno, la gente calla, corrige a escondidas o espera a que alguien más lo encuentre. La guía **HSG48** del Health and Safety Executive (HSE) del Reino Unido, una referencia clásica sobre factores humanos, muestra que el error está influido por el trabajo, la persona y la organización: castigar al que reporta no cambia ninguna de esas condiciones.',
          'Prácticas que funcionan: un canal de reporte **fácil y rápido**; **retroalimentación** al que reporta sobre lo que se hizo; reconocer los **casi eventos** (lo que pudo pasar y no pasó) como información valiosa; separar el análisis del error honesto del manejo de **violaciones deliberadas**; que los líderes reporten y hablen de sus propios errores, y medir la **oportunidad** del reporte, no solo el número de desviaciones. Un aumento de reportes después de una campaña suele ser una buena noticia: significa que se están viendo problemas que antes estaban ocultos.',
        ],
      },
    ],
    caso: {
      titulo: 'El bono por cero desviaciones',
      contexto: 'Para «mejorar la calidad», la gerencia de producción propone un bono trimestral para el turno que tenga cero desviaciones reportadas.',
      pregunta: '¿Qué le recomiendas?',
      opciones: [
        { texto: 'Aprobarlo: motiva a trabajar mejor.', correcta: false, retro: 'Premiar el cero reportado incentiva el subreporte: el problema sigue ocurriendo, pero deja de verse.' },
        { texto: 'Rechazarlo y medir en cambio la oportunidad del reporte, la calidad de las investigaciones y la recurrencia, reconociendo a quien reporta.', correcta: true, retro: 'Correcto. Los incentivos deben favorecer la detección y el aprendizaje, no el silencio.' },
        { texto: 'Aprobarlo solo para desviaciones menores.', correcta: false, retro: 'El incentivo al silencio funciona igual con las menores, que son las que muestran tendencias antes de un evento grave.' },
      ],
    },
    errores: [
      { error: 'Depender solo de la revisión de registros para detectar.', correccion: 'Fortalece la detección en la operación, donde la evidencia está fresca.' },
      { error: 'Sancionar al que reporta un error honesto.', correccion: 'Analiza las condiciones del error y maneja aparte las violaciones deliberadas.' },
      { error: 'Ignorar los casi eventos.', correccion: 'Regístralos: muestran fallas del sistema antes de que causen un daño.' },
    ],
    comprueba: [
      { pregunta: '¿Qué fuentes de CAPA menciona ICH Q10?', respuesta: 'Quejas, rechazos, no conformidades, retiros, desviaciones, auditorías, inspecciones y tendencias del proceso y del producto.' },
      { pregunta: '¿Qué dice la Resolución 1160 sobre la conciliación?', respuesta: 'Que cualquier discrepancia significativa o inusual en la conciliación de producto a granel y material de envase impreso se debe investigar antes de la liberación.' },
      { pregunta: '¿Qué incluye la revisión periódica de calidad del producto según las GMP europeas?', respuesta: 'Entre otros, las desviaciones significativas, sus investigaciones y la efectividad de las acciones correctivas y preventivas.' },
    ],
    resumen: [
      'Las desviaciones se detectan en la **operación**, la **revisión**, el **laboratorio**, el **mercado** y el **sistema**.',
      'La Resolución 1160 exige investigar la **conciliación**, revisar las **quejas** y hacer **autoinspecciones**.',
      'Sin **cultura de reporte**, las fuentes se apagan: mide la oportunidad y protege a quien reporta.',
    ],
    referencias: [R.ichQ10, R.res1160, R.euGmp1, R.hseHsg48],
    keywords: ['cultura de reporte', 'detección de desviaciones', 'autoinspección bpm', 'revisión anual de producto', 'reporte de errores en la industria farmacéutica'],
  },
  {
    titulo: 'Flujo del reporte: formato, roles y plazos',
    unidad: UNIDAD,
    duracion: 25,
    gancho: {
      titulo: '«Se presentó un problema y se corrigió»',
      texto: 'Así decía un reporte de desviación que el inspector pidió en una visita: sin hora, sin lote, sin descripción de lo que pasó ni de lo que se hizo. Seis meses después, nadie en la empresa pudo explicar el evento. Un reporte vale lo que vale la información que contiene. El **formato**, los **roles** y los **plazos** convierten un aviso informal en un registro que sirve para investigar, decidir sobre el lote y demostrar control.',
    },
    objetivos: [
      'Identificar el contenido mínimo de un reporte de desviación.',
      'Asignar los roles del flujo: quien detecta, supervisión, calidad, dueño de la investigación y persona autorizada.',
      'Definir plazos internos con criterio de riesgo y gestionar las prórrogas.',
    ],
    conceptos: [
      { icono: 'Tag', termino: 'Número único', definicion: 'Identificador del evento que permite vincularlo con lotes, investigaciones, CAPA, quejas y controles de cambio.' },
      { icono: 'UserCheck', termino: 'Dueño de la investigación', definicion: 'Persona responsable de conducir la investigación con el equipo necesario y de proponer las CAPA, usualmente del área donde ocurrió el evento.' },
      { icono: 'Clock', termino: 'Prórroga justificada', definicion: 'Ampliación del plazo de cierre aprobada por calidad, con la razón, la evaluación de riesgo interina y una nueva fecha.' },
    ],
    mapa: {
      centro: 'Reporte de desviación',
      ramas: [
        { titulo: 'Qué registrar', icono: 'FileText', nodos: ['Qué, dónde y cuándo', 'Cómo se detectó', 'Producto, lote y etapa', 'Acciones inmediatas'] },
        { titulo: 'Roles', icono: 'Users', nodos: ['Quien detecta', 'Supervisión', 'Calidad', 'Dueño del proceso', 'Persona autorizada'] },
        { titulo: 'Plazos', icono: 'CalendarClock', nodos: ['Aviso inmediato', 'Evaluación inicial', 'Cierre según criticidad', 'Prórroga justificada'] },
        { titulo: 'Integridad', icono: 'Fingerprint', nodos: ['Datos contemporáneos', 'Correcciones trazables', 'Firmas y fechas'] },
      ],
    },
    secciones: [
      {
        titulo: 'El contenido mínimo',
        parrafos: [
          'Un buen reporte responde, con **hechos** y no con suposiciones: **qué** pasó (descripción objetiva del apartamiento frente a lo aprobado), **dónde** (área, equipo, etapa), **cuándo** ocurrió y cuándo se detectó, **quién** lo detectó, **cómo** se detectó, qué **producto y lotes** están involucrados, qué **acciones inmediatas** se tomaron y quién las autorizó. Se agregan la clasificación inicial, los eventos relacionados (quejas, OOS, desviaciones previas) y los anexos (registros, fotos, impresiones de equipos).',
          'El reporte es un registro de buenas prácticas y debe cumplir los principios de **integridad de datos**: atribuible a quien lo escribe, legible, **contemporáneo** (escrito cuando ocurre, no reconstruido), original y exacto. Las correcciones se hacen de forma trazable, sin borrar lo anterior. El **21 CFR 211.192** y la **Resolución 1160** (17.21) exigen además que la investigación quede en un **registro escrito** con sus **conclusiones** y las **medidas de seguimiento**.',
        ],
      },
      {
        titulo: 'Roles y plazos',
        parrafos: [
          'Los roles típicos: quien **detecta** avisa y registra los hechos; el **supervisor** inicia la contención; **calidad** clasifica, define el alcance, designa al **dueño de la investigación** y aprueba el informe y las CAPA; el dueño, con un equipo multidisciplinario, investiga y propone las acciones; la **persona autorizada** decide sobre la liberación del lote con la información disponible. En las quejas, la Resolución 1160 pide que la persona responsable de control de calidad participe normalmente en la revisión de la investigación (5.5).',
          'Ni la norma colombiana ni las guías internacionales fijan un número de días para cerrar una desviación: cada empresa los define en su **procedimiento**, en función del riesgo. Como ejemplo de práctica, hay empresas que fijan aviso dentro del turno, evaluación inicial de calidad en uno o dos días hábiles y cierre en 30 días, con **prórrogas justificadas** para eventos complejos. Lo que sí revisa un inspector es que se **cumpla lo que el propio procedimiento dice**, que las prórrogas tengan razón y fecha, y que las investigaciones vencidas no se acumulen.',
        ],
      },
    ],
    caso: {
      titulo: 'Día 45 de una investigación mayor',
      contexto: 'El procedimiento fija 30 días para cerrar desviaciones mayores. Una investigación va en el día 45, sin prórroga aprobada, porque se espera un análisis externo.',
      pregunta: '¿Qué corresponde hacer?',
      opciones: [
        { texto: 'Cerrarla con la información disponible para cumplir el indicador.', correcta: false, retro: 'Cerrar sin causa raíz para cumplir un plazo produce CAPA ineficaces y hallazgos de inspección.' },
        { texto: 'Documentar una prórroga aprobada por calidad con la razón, la evaluación de riesgo interina del producto y la nueva fecha, y analizar por qué se venció sin aviso.', correcta: true, retro: 'Correcto. El plazo se gestiona con transparencia; el vencimiento sin prórroga es en sí una falla del sistema.' },
        { texto: 'Esperar el análisis sin documentar nada más.', correcta: false, retro: 'Un inspector vería una investigación vencida sin justificación ni evaluación del riesgo mientras tanto.' },
      ],
    },
    errores: [
      { error: 'Describir el evento con interpretaciones en lugar de hechos.', correccion: 'Registra lo observado y deja las hipótesis para la investigación.' },
      { error: 'Escribir o completar el reporte días después.', correccion: 'Regístralo de forma contemporánea; los datos reconstruidos pierden valor.' },
      { error: 'Dejar vencer investigaciones sin prórroga.', correccion: 'Gestiona prórrogas justificadas con evaluación de riesgo y nueva fecha.' },
    ],
    comprueba: [
      { pregunta: '¿Qué preguntas responde un buen reporte?', respuesta: 'Qué, dónde, cuándo, quién, cómo se detectó, qué producto y lotes y qué acciones inmediatas se tomaron.' },
      { pregunta: '¿Qué debe incluir el registro escrito de la investigación según la Resolución 1160 y el 21 CFR 211.192?', respuesta: 'Las conclusiones y las medidas de seguimiento.' },
      { pregunta: '¿Quién fija el plazo de cierre de una desviación?', respuesta: 'La propia empresa en su procedimiento, según el riesgo; la norma no fija un número de días.' },
    ],
    resumen: [
      'El reporte registra **hechos**: qué, dónde, cuándo, quién, cómo, lotes y acciones inmediatas.',
      'Roles claros: **detecta**, **contiene**, **clasifica**, **investiga**, **aprueba** y **libera**.',
      'Los **plazos** los fija el procedimiento según el riesgo; las prórrogas se **justifican**.',
    ],
    referencias: [R.res1160, R.cfr211192, R.ichQ10],
    keywords: ['formato de desviación', 'reporte de desviación farmacéutica', 'plazos de investigación de desviaciones', 'roles en la gestión de desviaciones', 'integridad de datos desviaciones'],
  },
  {
    titulo: 'Acciones inmediatas de contención',
    unidad: UNIDAD,
    duracion: 25,
    gancho: {
      titulo: 'El prospecto equivocado',
      texto: 'En plena operación de empaque, un auxiliar encuentra en un estuche el prospecto de otro producto. El primer impulso es cambiar el prospecto y seguir. Pero si apareció uno, ¿cuántos más hay en las cajas ya cerradas, en los lotes empacados esta semana, en las farmacias? La **contención** es lo que se hace antes de saber la causa para que el problema no crezca, y en este caso puede ser la diferencia entre un ajuste interno y un retiro del mercado.',
    },
    objetivos: [
      'Diferenciar contención, corrección y acción correctiva.',
      'Aplicar medidas de contención según el tipo de evento.',
      'Definir el perímetro de la contención hacia otros lotes y productos.',
    ],
    conceptos: [
      { icono: 'ShieldCheck', termino: 'Contención', definicion: 'Medidas inmediatas y temporales para limitar el impacto mientras se investiga: detener, segregar, bloquear, inspeccionar.' },
      { icono: 'Wrench', termino: 'Corrección', definicion: 'Acción que elimina la no conformidad detectada (por ejemplo, retirar el prospecto equivocado), sin atacar su causa.' },
      { icono: 'Target', termino: 'Acción correctiva', definicion: 'Acción que elimina la causa de la no conformidad para evitar que se repita; llega después de la investigación.' },
    ],
    mapa: {
      centro: 'Contención',
      ramas: [
        { titulo: 'Detener', icono: 'XCircle', nodos: ['Parar si hay riesgo', 'Bloquear el equipo', 'Avisar a calidad'] },
        { titulo: 'Segregar', icono: 'Lock', nodos: ['Cuarentena', 'Identificar el estado', 'Área restringida'] },
        { titulo: 'Proteger la evidencia', icono: 'FileSearch', nodos: ['Muestras y soluciones', 'Registros y datos del equipo', 'Fotos y testigos'] },
        { titulo: 'Ampliar la mirada', icono: 'Search', nodos: ['Otros lotes en proceso', 'Lotes en bodega', 'Lotes distribuidos'] },
      ],
    },
    secciones: [
      {
        titulo: 'Contener no es corregir',
        parrafos: [
          'Frente a un evento hay tres tipos de respuesta, en este orden: la **contención** limita el daño mientras se investiga; la **corrección** elimina el problema detectado (reemplazar el prospecto, reetiquetar, ajustar el parámetro); la **acción correctiva** elimina la **causa** para que no se repita, y solo puede definirse cuando la investigación la encontró. Confundirlas lleva a cerrar eventos con una corrección y a que vuelvan a ocurrir.',
          'Las medidas dependen del evento. En una **confusión de materiales** de empaque: detener la línea, hacer despeje, poner en cuarentena todo lo empacado desde el último punto verificado, **conciliar** los materiales impresos y hacer inspección al 100 % si se justifica. En una **excursión ambiental**: identificar el producto expuesto y segregarlo. En una **falla de equipo**: bloquearlo y etiquetarlo. En un **resultado fuera de especificación**: conservar las soluciones y preparaciones, porque la guía de la FDA indica que las hipótesis de error de laboratorio pueden probarse con las mismas preparaciones. La Resolución 1160 exige que los materiales rechazados se identifiquen y almacenen **separados en áreas restringidas** (14.28).',
        ],
      },
      {
        titulo: 'El perímetro de la contención',
        parrafos: [
          'La contención no se limita al lote donde se vio el problema. Hay que preguntar qué más comparte la posible causa: el **mismo equipo** o línea, el **mismo lote de material**, el **mismo periodo**, el mismo método o personal. La Resolución 1160 (17.21) y el 21 CFR 211.192 piden extender la investigación a **otros lotes del mismo producto y a otros productos** asociados con la falla. Si hay producto **distribuido** que podría estar afectado, se escala de inmediato a la evaluación de un posible **retiro**, que verás en la unidad 4.',
          'Toda contención se **documenta** con hora, responsable y alcance, porque después habrá que demostrar qué se aisló y cuándo. Es **temporal**: termina cuando se decide la disposición del material con base en la evaluación de impacto. Y es **proporcional**: detener una planta entera por un error documental es tan inadecuado como seguir empacando con una posible mezcla de productos.',
        ],
      },
    ],
    caso: {
      titulo: 'El prospecto equivocado',
      contexto: 'La línea empacó 18.000 unidades del lote antes del hallazgo. El último despeje de línea registrado fue antes de iniciar el lote. En la bodega hay dos lotes del mismo producto empacados esa semana en la misma línea.',
      pregunta: '¿Cuál es la contención adecuada?',
      opciones: [
        { texto: 'Cambiar el prospecto del estuche encontrado y continuar el empaque.', correcta: false, retro: 'Eso es una corrección puntual; no contiene el riesgo en las unidades ya empacadas ni en otros lotes.' },
        { texto: 'Detener la línea, poner en cuarentena el lote y los dos lotes de la bodega, conciliar los prospectos y definir una inspección para delimitar el alcance antes de decidir.', correcta: true, retro: 'Correcto. La conciliación de material impreso es una herramienta clave para estimar el alcance (Resolución 1160, 16.34).' },
        { texto: 'Destruir todo el lote de inmediato.', correcta: false, retro: 'La disposición se decide tras evaluar el impacto; destruir antes elimina evidencia y quizás producto conforme.' },
      ],
    },
    errores: [
      { error: 'Cerrar el evento con una corrección.', correccion: 'Corrige, pero investiga la causa y define la acción correctiva.' },
      { error: 'Contener solo el lote donde se vio el problema.', correccion: 'Extiende el perímetro a lo que comparte la posible causa.' },
      { error: 'No documentar qué se contuvo y cuándo.', correccion: 'Registra hora, responsable, cantidades y ubicación.' },
    ],
    comprueba: [
      { pregunta: '¿Cuál es la diferencia entre corrección y acción correctiva?', respuesta: 'La corrección elimina la no conformidad detectada; la acción correctiva elimina su causa para evitar que se repita.' },
      { pregunta: '¿Por qué conservar las soluciones ante un OOS?', respuesta: 'Porque las hipótesis de error de laboratorio pueden probarse con las mismas preparaciones.' },
      { pregunta: '¿Hasta dónde se extiende la contención?', respuesta: 'A otros lotes y productos que compartan la posible causa: equipo, material, periodo, método o personal, incluidos los distribuidos.' },
    ],
    resumen: [
      'Primero **contener**, luego **corregir** y, tras investigar, la **acción correctiva**.',
      'Medidas según el evento: detener, **cuarentena**, conciliar, bloquear, conservar evidencia.',
      'El perímetro incluye **otros lotes y productos**; si hay producto distribuido, evalúa un **retiro**.',
    ],
    referencias: [R.res1160, R.cfr211192, R.fdaOos],
    keywords: ['acciones de contención', 'contención de desviaciones', 'corrección vs acción correctiva', 'mezcla de materiales de empaque', 'cuarentena de producto'],
  },
  {
    titulo: 'Evaluación de impacto en producto, lote y otros lotes con gestión de riesgos',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: '«Igual cumplió especificaciones»',
      texto: 'Durante el secado de un granulado, la temperatura del aire superó el rango validado por 15 minutos. El lote se analizó y cumplió todas las especificaciones, así que la propuesta es liberarlo. Pero el análisis final evalúa una muestra, no la historia del lote: ¿qué pasa con los productos de degradación durante la vida útil, o con la disolución a los 18 meses? La **evaluación de impacto** responde con método qué pudo afectar la desviación, en qué lotes y con qué riesgo.',
    },
    objetivos: [
      'Aplicar los principios de gestión de riesgos de ICH Q9 a la evaluación de impacto de una desviación.',
      'Definir el alcance hacia otros lotes y productos.',
      'Documentar la evaluación con datos y controlar la subjetividad.',
    ],
    conceptos: [
      { icono: 'Scale', termino: 'Riesgo', definicion: 'Combinación de la probabilidad de que ocurra un daño y la gravedad de ese daño (ICH Q9).' },
      { icono: 'Search', termino: 'Evaluación del riesgo', definicion: 'Identificación de peligros y análisis y valoración de los riesgos asociados a la exposición a esos peligros (ICH Q9).' },
      { icono: 'Target', termino: 'Atributo crítico de calidad', definicion: 'Propiedad del producto que debe mantenerse dentro de un límite para asegurar la calidad, como la potencia, las impurezas o la disolución.' },
    ],
    mapa: {
      centro: 'Evaluación de impacto',
      ramas: [
        { titulo: 'Producto', icono: 'Pill', nodos: ['Atributos críticos', 'Estabilidad', 'Seguridad del paciente'] },
        { titulo: 'Lote', icono: 'Package', nodos: ['Etapa y cantidad afectada', 'Datos del proceso', 'Pruebas adicionales justificadas'] },
        { titulo: 'Otros lotes', icono: 'Boxes', nodos: ['Mismo equipo', 'Mismo material', 'Mismo periodo o método'] },
        { titulo: 'Cumplimiento', icono: 'Landmark', nodos: ['Registro sanitario', 'Estado validado', 'Comunicación a la autoridad'] },
      ],
    },
    secciones: [
      {
        titulo: 'Las preguntas que guían la evaluación',
        parrafos: [
          'Una evaluación de impacto sólida responde: ¿qué **atributos críticos** podría afectar la desviación y por qué mecanismo?; ¿qué dicen los **datos** del proceso, los controles en proceso y la historia de lotes anteriores?; ¿qué se sabe del **desarrollo** y la **validación** sobre ese parámetro?; ¿puede haber efecto en la **estabilidad**?; ¿cuál sería el **riesgo para el paciente**?; ¿el lote sigue cumpliendo lo **autorizado** en el registro sanitario?; ¿el proceso sigue en **estado validado**?',
          'Las **pruebas adicionales** pueden aportar datos (por ejemplo, impurezas o disolución en el lote afectado), pero no reemplazan el razonamiento: el análisis final evalúa una muestra y no demuestra por sí solo que el proceso estuvo bajo control. La guía de la FDA sobre resultados fuera de especificación califica de inaceptable la práctica de **probar hasta cumplir**; el mismo principio vale aquí: las pruebas se planean para responder una pregunta definida, no para buscar un resultado conveniente.',
        ],
      },
      {
        titulo: 'Otros lotes y gestión de riesgos',
        parrafos: [
          'La Resolución 1160 (17.21) y el 21 CFR 211.192 exigen extender la investigación a **otros lotes del mismo producto y a otros productos** asociados con la falla. Para delimitarlos, se busca lo que comparten con el lote afectado: **equipo** o línea, **lote de materia prima** o material de envase, **periodo** (desde el último punto verificado), **método** analítico, **personal** o condiciones ambientales. El resultado es una lista razonada de lotes incluidos y excluidos, con la justificación de cada decisión.',
          '**ICH Q9(R1)** define el riesgo como la combinación de la **probabilidad** de un daño y su **gravedad**, y pide que la **formalidad** del ejercicio sea proporcional a la incertidumbre, la importancia y la complejidad. La revisión de 2023 pone énfasis en que la **subjetividad** se gestione y minimice: criterios definidos de antemano, decisiones de un equipo multidisciplinario, supuestos escritos y datos que los respalden. Herramientas como el análisis modal de fallos y efectos (AMFE, o FMEA en inglés) ayudan a estructurar la evaluación cuando el caso lo amerita.',
        ],
      },
    ],
    caso: {
      titulo: 'El secado fuera de rango',
      contexto: 'El lote cumplió especificaciones. Los datos de validación solo cubren el rango aprobado. El mismo secador se usó para otros dos productos esa semana, sin alarmas.',
      pregunta: '¿Qué evaluación es adecuada?',
      opciones: [
        { texto: 'Liberar: cumplió especificaciones y la desviación duró poco.', correcta: false, retro: 'El cumplimiento en la liberación no responde por la estabilidad ni por el mecanismo de degradación fuera del rango conocido.' },
        { texto: 'Evaluar con datos el riesgo de degradación y humedad, hacer pruebas dirigidas (impurezas, disolución), considerar estabilidad, verificar si otros lotes del secador estuvieron expuestos y documentar la decisión del equipo.', correcta: true, retro: 'Correcto. La evaluación combina conocimiento del producto, datos del proceso, pruebas dirigidas y alcance a otros lotes.' },
        { texto: 'Rechazar automáticamente el lote para evitar riesgos.', correcta: false, retro: 'El rechazo puede ser la decisión final, pero debe surgir de la evaluación, no reemplazarla; además, no resuelve la pregunta sobre otros lotes.' },
      ],
    },
    errores: [
      { error: 'Concluir «sin impacto» porque el lote cumplió especificaciones.', correccion: 'Evalúa mecanismos, datos del proceso, estabilidad y estado validado.' },
      { error: 'Limitar la evaluación al lote del hallazgo.', correccion: 'Delimita otros lotes y productos por lo que comparten con el afectado.' },
      { error: 'Decidir con opiniones no escritas.', correccion: 'Documenta criterios, supuestos y datos para controlar la subjetividad (ICH Q9).' },
    ],
    comprueba: [
      { pregunta: '¿Cómo define ICH Q9 el riesgo?', respuesta: 'Como la combinación de la probabilidad de que ocurra un daño y la gravedad de ese daño.' },
      { pregunta: '¿Qué comparten los lotes que deben incluirse en la evaluación?', respuesta: 'Equipo, materiales, periodo, método, personal o condiciones con el lote afectado.' },
      { pregunta: '¿Por qué no basta con que el lote cumpla especificaciones?', respuesta: 'Porque el análisis evalúa una muestra y no demuestra el control del proceso ni el comportamiento en estabilidad.' },
    ],
    resumen: [
      'La evaluación de impacto analiza **producto, lote, otros lotes y cumplimiento**.',
      '**ICH Q9(R1)**: riesgo = probabilidad × gravedad; formalidad proporcional; **subjetividad** controlada.',
      'Las pruebas adicionales **complementan** el razonamiento; nunca se usa la estrategia de **probar hasta cumplir**.',
    ],
    referencias: [R.ichQ9, R.res1160, R.cfr211192, R.fdaOos],
    keywords: ['evaluación de impacto de desviaciones', 'ich q9 gestión de riesgos', 'análisis de riesgo desviación', 'impacto en otros lotes', 'fmea farmacéutico'],
  },
  {
    titulo: 'Disposición del lote y relación con la liberación',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: 'Liberar, rechazar o reprocesar',
      texto: 'Un lote de tabletas con una desviación mayor espera decisión. Producción propone triturarlas y volver a comprimirlas; comercial presiona porque hay pedidos; calidad duda. La **disposición del lote** es la decisión que cierra el ciclo inmediato de una desviación, y tiene reglas precisas: la Resolución 1160 define qué es reprocesar, qué es retrabajar, cuándo se permite y quién decide la **liberación**.',
    },
    objetivos: [
      'Describir las opciones de disposición de un lote con desviación.',
      'Diferenciar reprocesado, retrabajo y recuperación según la Resolución 1160.',
      'Relacionar la gestión de la desviación con la revisión de registros y la liberación.',
    ],
    conceptos: [
      { icono: 'RefreshCw', termino: 'Reprocesado', definicion: 'Según la Resolución 1160, someter total o parcialmente un lote a un paso previo del proceso de manufactura validado, debido a un incumplimiento de especificaciones predeterminadas.' },
      { icono: 'Shuffle', termino: 'Retrabajo o reelaboración', definicion: 'Someter un lote a un proceso alterno de manufactura por incumplir condiciones preestablecidas; es un suceso inesperado y no está preaprobado en la autorización de comercialización.' },
      { icono: 'BadgeCheck', termino: 'Liberación', definicion: 'Aprobación de un lote para su venta o distribución, que incluye la revisión de los registros de producción y control de calidad (Resolución 1160, 17.21).' },
    ],
    mapa: {
      centro: 'Disposición del lote',
      ramas: [
        { titulo: 'Liberar', icono: 'CheckCircle2', nodos: ['Impacto evaluado y documentado', 'Registros revisados', 'Decisión de la persona autorizada'] },
        { titulo: 'Rechazar', icono: 'XCircle', nodos: ['No cumple especificaciones', 'Identificar y segregar', 'Destino registrado'] },
        { titulo: 'Reprocesar o retrabajar', icono: 'RefreshCw', nodos: ['Excepcional', 'Procedimiento autorizado tras evaluar riesgos', 'Nuevo número si se retrabaja'] },
        { titulo: 'Mantener en cuarentena', icono: 'Lock', nodos: ['Investigación pendiente', 'Pruebas dirigidas', 'Decisión con datos'] },
      ],
    },
    secciones: [
      {
        titulo: 'Las opciones y sus reglas',
        parrafos: [
          'Los productos que no cumplen las especificaciones o cualquier otro criterio de calidad pertinente **deben rechazarse** (Resolución 1160, 17.20). Los materiales y productos rechazados se identifican, se almacenan separados en áreas restringidas y se devuelven, se reprocesan cuando es apropiado o se eliminan; cualquier acción debe ser **aprobada por personal autorizado y registrada** (14.28). El **retrabajo o la recuperación** de productos rechazados debe ser **excepcional**: solo se permite si la calidad no se ve afectada, se cumplen todas las especificaciones y se hace con un **procedimiento definido y autorizado** tras evaluar los riesgos, con registro y **nuevo número de lote** para el lote retrabajado (14.29). Incorporar lotes en otro lote del mismo producto requiere **autorización previa** (14.30).',
          'La diferencia entre **reprocesar** y **retrabajar** importa: el reprocesado devuelve el lote a un paso previo del proceso **validado**; el retrabajo usa un proceso **alterno** que no está preaprobado en la autorización de comercialización. Por eso, antes de retrabajar, hay que evaluar con asuntos regulatorios si la operación es compatible con lo autorizado en el registro sanitario.',
        ],
      },
      {
        titulo: 'La relación con la liberación',
        parrafos: [
          'La Resolución 1160 (17.21) establece que los registros de producción y de control de calidad se **revisan como parte de la aprobación de la liberación**, y que cualquier divergencia o falla debe estar **completamente investigada**, extendiendo la investigación a otros lotes cuando sea necesario. En su sección de garantía de calidad exige que, antes de liberar, los cambios o desviaciones hayan sido **notificados** según el sistema definido. La decisión corresponde a la **persona autorizada**, que no puede delegarla en la urgencia comercial.',
          'Cuando la desviación nace de un resultado fuera de especificación, la guía de la FDA es explícita: un OOS **confirmado** indica que el lote no cumple y debe **rechazarse**; si la investigación no encuentra la causa ni confirma el resultado, el OOS debe considerarse **plenamente** en la decisión, y la unidad de calidad debe **errar del lado de la precaución**. En todos los casos, la decisión se documenta con su justificación, para que cualquiera pueda reconstruir por qué se tomó.',
        ],
      },
    ],
    caso: {
      titulo: 'Triturar y volver a comprimir',
      contexto: 'Las tabletas del lote tienen dureza por debajo del límite. Producción propone triturarlas y volver a comprimirlas, una operación que no está descrita en el proceso validado ni en el registro sanitario.',
      pregunta: '¿Cómo debe tratarse la propuesta?',
      opciones: [
        { texto: 'Aprobarla de inmediato para cumplir con los pedidos.', correcta: false, retro: 'Es un retrabajo: debe ser excepcional y cumplir condiciones; la urgencia comercial no es un criterio de calidad.' },
        { texto: 'Tratarla como retrabajo excepcional: evaluar riesgos y compatibilidad con el registro, procedimiento definido y autorizado, cumplimiento de todas las especificaciones, registro y nuevo número de lote; si no se cumplen las condiciones, rechazar.', correcta: true, retro: 'Correcto. Es lo que exige la Resolución 1160 (14.29), más la evaluación regulatoria porque el proceso alterno no está preaprobado.' },
        { texto: 'Mezclar las tabletas con un lote conforme para diluir el problema.', correcta: false, retro: 'Mezclar para diluir un defecto es inaceptable; incorporar lotes en otro requiere autorización previa y condiciones de calidad.' },
      ],
    },
    errores: [
      { error: 'Usar el retrabajo como solución rutinaria.', correccion: 'El retrabajo es excepcional y exige procedimiento autorizado tras evaluar riesgos.' },
      { error: 'Liberar con desviaciones no notificadas o no evaluadas.', correccion: 'La desviación se gestiona según el sistema antes de liberar.' },
      { error: 'No registrar la justificación de la disposición.', correccion: 'Documenta la decisión, los datos y quién la aprobó.' },
    ],
    comprueba: [
      { pregunta: '¿Qué diferencia hay entre reprocesado y retrabajo según la Resolución 1160?', respuesta: 'El reprocesado lleva el lote a un paso previo del proceso validado; el retrabajo usa un proceso alterno, no preaprobado en la autorización de comercialización.' },
      { pregunta: '¿Qué condiciones exige la Resolución 1160 para retrabajar un producto rechazado?', respuesta: 'Que sea excepcional, que la calidad no se afecte, que se cumplan todas las especificaciones y que se haga con un procedimiento definido y autorizado tras evaluar riesgos, con registro y nuevo número de lote.' },
      { pregunta: '¿Qué indica la guía de la FDA sobre un OOS confirmado?', respuesta: 'Que el lote no cumple y debe rechazarse.' },
    ],
    resumen: [
      'Opciones: **liberar, rechazar, reprocesar o retrabajar** y mantener en **cuarentena** mientras se decide.',
      'El **retrabajo** es excepcional y exige procedimiento autorizado, especificaciones y **nuevo número de lote**.',
      'La **liberación** incluye revisar registros y que las desviaciones estén **investigadas y notificadas**.',
    ],
    referencias: [R.res1160, R.fdaOos, R.cfr211192],
    keywords: ['disposición de lote', 'reproceso y retrabajo', 'liberación de lotes', 'rechazo de lotes farmacéuticos', 'persona autorizada liberación'],
  },
];
