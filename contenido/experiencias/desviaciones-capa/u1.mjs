/**
 * Unidad 1. Fundamentos de las desviaciones y marco regulatorio (6 clases).
 */
import { R } from './refs.mjs';

const UNIDAD = 'Unidad 1. Fundamentos de las desviaciones y marco regulatorio';

export default [
  {
    titulo: 'Introducción al curso: por qué las desviaciones y el CAPA son el corazón del sistema de calidad',
    unidad: UNIDAD,
    duracion: 20,
    gancho: {
      titulo: 'Cuarenta desviaciones abiertas',
      texto: 'Un laboratorio nunca ha tenido un lote fuera de especificaciones y está orgulloso de ello. Pero en su sistema hay cuarenta desviaciones abiertas, la mitad sin causa raíz y varias repetidas. En la siguiente inspección, ese número dice más que cualquier certificado: el sistema detecta los problemas, pero no aprende de ellos. Las **desviaciones** y el sistema **CAPA** son el lugar donde un sistema de calidad demuestra si funciona, y por eso son lo primero que revisa un inspector.',
    },
    objetivos: [
      'Explicar por qué la gestión de desviaciones y el sistema CAPA son centrales en un sistema de calidad farmacéutico.',
      'Describir el ciclo completo: detectar, contener, evaluar, investigar, corregir, prevenir y verificar.',
      'Reconocer la ruta del curso y las fuentes que lo sustentan.',
    ],
    conceptos: [
      { icono: 'AlertTriangle', termino: 'Desviación', definicion: 'Apartamiento de una instrucción aprobada, un procedimiento, una especificación o un estándar establecido.' },
      { icono: 'RefreshCw', termino: 'CAPA', definicion: 'Acciones correctivas y preventivas: las primeras eliminan la causa de un problema detectado para evitar que se repita; las segundas, la causa de un problema potencial para evitar que ocurra (ICH Q10).' },
      { icono: 'Network', termino: 'Sistema de calidad farmacéutico', definicion: 'Modelo de gestión de la calidad durante el ciclo de vida del producto; ICH Q10 incluye el sistema CAPA entre sus elementos.' },
    ],
    mapa: {
      centro: 'Desviaciones y CAPA',
      ramas: [
        { titulo: 'Detectar y contener', icono: 'Eye', nodos: ['Reporte oportuno', 'Contención inmediata', 'Evaluación de impacto'] },
        { titulo: 'Investigar', icono: 'Search', nodos: ['Causa raíz', 'Herramientas', 'Factores humanos'] },
        { titulo: 'Actuar', icono: 'Wrench', nodos: ['Corrección', 'Acción correctiva', 'Acción preventiva'] },
        { titulo: 'Verificar y aprender', icono: 'CheckCircle2', nodos: ['Efectividad', 'Tendencias', 'Preparación para inspección'] },
      ],
    },
    secciones: [
      {
        titulo: 'Por qué son el corazón del sistema',
        parrafos: [
          'Ningún proceso es perfecto: las desviaciones van a ocurrir. Lo que distingue a un sistema de calidad maduro no es tener pocas desviaciones, sino **detectarlas pronto, investigarlas bien y evitar que se repitan**. La guía **ICH Q10** lo pone en el centro del sistema de calidad farmacéutico: la empresa debe tener un sistema para implementar acciones correctivas y preventivas a partir de la investigación de **quejas, rechazos, no conformidades, retiros, desviaciones, auditorías, inspecciones** y de las **tendencias** del desempeño del proceso y de la calidad del producto, con un enfoque estructurado para encontrar la **causa raíz**.',
          'En Colombia, la **Resolución 1160 de 2016**, que adopta los manuales de buenas prácticas de manufactura, exige que las desviaciones sean **reportadas, investigadas y registradas**, y que ningún lote se libere sin que los cambios o desviaciones hayan sido notificados por el sistema definido. Un sistema que no gestiona bien sus desviaciones arriesga lotes, registros y certificados.',
        ],
      },
      {
        titulo: 'La ruta del curso',
        parrafos: [
          'La **unidad 1** define los conceptos (desviación, no conformidad, resultado fuera de especificación, queja), la clasificación por criticidad y el marco normativo colombiano e internacional. La **unidad 2** cubre las primeras 24 horas: detección, reporte, contención, evaluación de impacto y disposición del lote. La **unidad 3** enseña a investigar la causa raíz con herramientas (5 porqués, Ishikawa, árbol de causas, Kepner-Tregoe, análisis de cambios) y a tratar el error humano. La **unidad 4** aborda los resultados fuera de especificación y las quejas. La **unidad 5** cierra con el sistema CAPA: plan de acción, verificación de efectividad, indicadores, relación con el control de cambios y preparación para inspecciones.',
        ],
      },
    ],
    caso: {
      titulo: 'Pocas desviaciones, mal investigadas',
      contexto: 'Una planta reporta solo cinco desviaciones al año y la gerencia lo presenta como un logro. En la última auditoría se encontró que varios eventos no se reportaron porque «no afectaron el producto».',
      pregunta: '¿Cómo interpretas el indicador?',
      opciones: [
        { texto: 'Es un excelente resultado: pocas desviaciones significan alta calidad.', correcta: false, retro: 'Un número bajo puede reflejar subreporte. Un sistema sano detecta y reporta, y su madurez se mide por la calidad de las investigaciones y la eficacia de las CAPA.' },
        { texto: 'Es una señal de alerta: puede haber subreporte; hay que fortalecer la cultura de reporte y medir la calidad de las investigaciones, no solo el número.', correcta: true, retro: 'Correcto. Lo que no se reporta no se investiga ni se corrige.' },
        { texto: 'Es irrelevante si los lotes cumplen especificaciones.', correcta: false, retro: 'Cumplir especificaciones no demuestra control del proceso; las desviaciones no reportadas son riesgos ocultos.' },
      ],
    },
    errores: [
      { error: 'Medir el sistema solo por el número de desviaciones.', correccion: 'Mide también oportunidad del reporte, calidad de la investigación y eficacia de las CAPA.' },
      { error: 'Ver las desviaciones como fallas personales.', correccion: 'Trátalas como información para mejorar el proceso.' },
      { error: 'Cerrar desviaciones sin causa raíz.', correccion: 'La causa raíz es la base de una CAPA eficaz.' },
    ],
    comprueba: [
      { pregunta: '¿De qué fuentes surgen las CAPA según ICH Q10?', respuesta: 'De quejas, rechazos, no conformidades, retiros, desviaciones, auditorías, inspecciones y tendencias del proceso y del producto.' },
      { pregunta: '¿Qué exige la Resolución 1160 de 2016 sobre las desviaciones?', respuesta: 'Que sean reportadas, investigadas y registradas, y notificadas antes de liberar un lote.' },
      { pregunta: '¿Qué distingue a un sistema maduro?', respuesta: 'Detectar pronto, investigar bien y evitar la repetición, no tener pocas desviaciones.' },
    ],
    resumen: [
      'Las **desviaciones** van a ocurrir; lo que importa es **detectar, investigar y prevenir**.',
      '**ICH Q10** pone el sistema **CAPA** en el centro del sistema de calidad.',
      'La **Resolución 1160 de 2016** exige **reportar, investigar y registrar** las desviaciones.',
    ],
    referencias: [R.ichQ10, R.res1160],
    keywords: ['gestión de desviaciones', 'capa farmacéutica', 'acciones correctivas y preventivas', 'curso de desviaciones y capa', 'sistema capa ich q10'],
  },
  {
    titulo: 'Desviación, no conformidad, OOS y queja: definiciones y diferencias',
    unidad: UNIDAD,
    duracion: 25,
    gancho: {
      titulo: 'Cuatro palabras, cuatro procedimientos',
      texto: 'Un operario encuentra la temperatura de un cuarto de almacenamiento fuera de rango; el laboratorio obtiene un resultado de valoración por debajo de la especificación; un proveedor entrega un material con el certificado incompleto; una farmacia reporta tabletas partidas en un blíster. Las cuatro son «problemas», pero cada una se gestiona con un procedimiento distinto. Nombrarlas bien es el primer paso para investigarlas bien.',
    },
    objetivos: [
      'Diferenciar desviación, no conformidad, resultado fuera de especificación (OOS) y queja.',
      'Relacionar cada evento con su procedimiento y sus responsables.',
      'Reconocer cuándo un evento de un tipo se convierte en otro.',
    ],
    conceptos: [
      { icono: 'AlertTriangle', termino: 'Desviación', definicion: 'Apartamiento de una instrucción aprobada, procedimiento, especificación o estándar durante la fabricación, el análisis o el almacenamiento.' },
      { icono: 'XCircle', termino: 'No conformidad', definicion: 'Incumplimiento de un requisito; en la terminología de ISO 9000, base de las definiciones de acción correctiva y preventiva de ICH Q10.' },
      { icono: 'FlaskConical', termino: 'Resultado fuera de especificación (OOS)', definicion: 'Resultado analítico que no cumple la especificación o los criterios de aceptación establecidos; se investiga con un procedimiento específico.' },
      { icono: 'FileText', termino: 'Queja', definicion: 'Comunicación de un cliente, paciente o profesional sobre un posible defecto de calidad o problema con el producto.' },
    ],
    mapa: {
      centro: 'Eventos de calidad',
      ramas: [
        { titulo: 'Desviación', icono: 'AlertTriangle', nodos: ['Proceso, análisis o almacenamiento', 'Apartamiento de lo aprobado', 'Procedimiento de desviaciones'] },
        { titulo: 'No conformidad', icono: 'XCircle', nodos: ['Incumplimiento de un requisito', 'Proveedores, auditorías', 'Lenguaje ISO'] },
        { titulo: 'OOS', icono: 'FlaskConical', nodos: ['Resultado fuera de especificación', 'Fase I y fase II', 'Procedimiento OOS'] },
        { titulo: 'Queja', icono: 'FileText', nodos: ['Fuente externa', 'Posible defecto', 'Puede llevar a retiro'] },
      ],
    },
    secciones: [
      {
        titulo: 'Las definiciones en la práctica',
        parrafos: [
          'Una **desviación** es un apartamiento de lo aprobado: una instrucción del registro de lote que no se siguió, un parámetro fuera del rango validado, una condición ambiental fuera de límite. Una **no conformidad** es el incumplimiento de un requisito; es el término que usa la familia ISO y del que ICH Q10 toma sus definiciones: la **acción correctiva** elimina la causa de una no conformidad detectada para evitar que se repita, y la **preventiva**, la de una no conformidad potencial para evitar que ocurra. Muchas empresas usan «no conformidad» para materiales de proveedores o hallazgos de auditoría.',
          'Un **resultado fuera de especificación (OOS)** es un resultado analítico que no cumple la especificación; tiene su propio procedimiento de investigación en dos fases, que verás en la unidad 4, basado en guías como la de la FDA de 2022. Una **queja** es información externa sobre un posible defecto; la Resolución 1160 de 2016 exige revisarla según procedimientos, con una persona responsable y considerando la necesidad de un **retiro** del mercado.',
        ],
      },
      {
        titulo: 'Cuando un evento se convierte en otro',
        parrafos: [
          'Los eventos se conectan. Un OOS confirmado como no atribuible al laboratorio se convierte en una **investigación de producción** y, a menudo, en una desviación del proceso. Una queja que revela un defecto de fabricación abre una **desviación** sobre el lote y puede llevar a un **retiro**. Una no conformidad de un proveedor puede originar una desviación si el material ya se usó. Por eso los procedimientos deben estar **vinculados** y cada evento debe referenciar a los demás: así la investigación no se fragmenta y las tendencias se ven completas.',
        ],
      },
    ],
    caso: {
      titulo: 'El blíster con tabletas partidas',
      contexto: 'Una farmacia reporta tabletas partidas dentro de blísteres sellados. El laboratorio revisa el registro de lote y encuentra que la dureza estuvo en el límite inferior durante dos horas de la compresión.',
      pregunta: '¿Cómo se gestiona?',
      opciones: [
        { texto: 'Solo como queja: se responde a la farmacia y se cierra.', correcta: false, retro: 'La queja revela un posible problema de proceso que debe investigarse como desviación y evaluarse para otros lotes.' },
        { texto: 'Como queja vinculada a una desviación del proceso de compresión, con evaluación de impacto en el lote y otros lotes y valoración de un posible retiro.', correcta: true, retro: 'Correcto. Los eventos se vinculan para que la investigación cubra la causa y todo el impacto.' },
        { texto: 'Como OOS, porque la dureza es un parámetro analítico.', correcta: false, retro: 'Los resultados estuvieron dentro de la especificación; el problema se manifestó en el mercado como queja y apunta al proceso.' },
      ],
    },
    errores: [
      { error: 'Usar los términos como sinónimos.', correccion: 'Cada evento tiene su procedimiento, responsables y plazos.' },
      { error: 'Gestionar una queja sin revisar el proceso.', correccion: 'Vincula la queja con la investigación del lote y del proceso.' },
      { error: 'Tratar cada evento aislado.', correccion: 'Referencia los eventos relacionados para ver la causa completa.' },
    ],
    comprueba: [
      { pregunta: '¿Qué es una desviación?', respuesta: 'Un apartamiento de una instrucción, procedimiento, especificación o estándar aprobado.' },
      { pregunta: '¿Qué diferencia hay entre acción correctiva y preventiva según ICH Q10?', respuesta: 'La correctiva elimina la causa de una no conformidad detectada para evitar que se repita; la preventiva, la de una potencial para evitar que ocurra.' },
      { pregunta: '¿Qué exige la Resolución 1160 de 2016 para las quejas?', respuesta: 'Revisarlas según procedimientos, con una persona responsable, tomando acciones correctivas y considerando la necesidad de un retiro.' },
    ],
    resumen: [
      '**Desviación**, **no conformidad**, **OOS** y **queja** son eventos distintos con procedimientos propios.',
      'ICH Q10 toma de ISO las definiciones de acción **correctiva** y **preventiva**.',
      'Los eventos se **vinculan** para investigar la causa completa.',
    ],
    referencias: [R.ichQ10, R.res1160, R.fdaOos],
    keywords: ['qué es una desviación farmacéutica', 'diferencia entre desviación y no conformidad', 'qué es un oos', 'queja de calidad medicamentos', 'eventos de calidad farmacéutica'],
  },
  {
    titulo: 'Desviaciones planeadas y no planeadas',
    unidad: UNIDAD,
    duracion: 25,
    gancho: {
      titulo: 'El permiso para hacerlo distinto',
      texto: 'Un equipo de llenado se daña y producción propone usar, por un solo lote, un equipo equivalente de otra línea. ¿Es una desviación? Si se decide antes, se evalúa el riesgo y se aprueba, muchas empresas lo gestionan como **desviación planeada**. Si ocurre sin aprobación previa, es una **desviación no planeada**. La diferencia no es de nombre: es de **control**. Y cuando lo «planeado» se repite, ya no es una desviación: es un cambio que debe pasar por **control de cambios**.',
    },
    objetivos: [
      'Diferenciar desviaciones planeadas y no planeadas.',
      'Aplicar los requisitos de aprobación previa de una desviación planeada.',
      'Reconocer cuándo una desviación planeada debe tramitarse como control de cambios.',
    ],
    conceptos: [
      { icono: 'CalendarClock', termino: 'Desviación planeada', definicion: 'Apartamiento temporal y puntual de lo aprobado, evaluado y autorizado por calidad antes de ejecutarlo, con justificación y evaluación de riesgo.' },
      { icono: 'AlertTriangle', termino: 'Desviación no planeada', definicion: 'Apartamiento que ocurre sin aprobación previa y que se detecta durante o después de la operación.' },
      { icono: 'GitBranch', termino: 'Control de cambios', definicion: 'Proceso para evaluar y aprobar cambios permanentes que pueden afectar la calidad; la Resolución 1160 exige un sistema para aprobarlos.' },
    ],
    mapa: {
      centro: 'Planeada vs. no planeada',
      ramas: [
        { titulo: 'Planeada', icono: 'CalendarClock', nodos: ['Antes de ejecutar', 'Evaluación de riesgo', 'Aprobación de calidad'] },
        { titulo: 'No planeada', icono: 'AlertTriangle', nodos: ['Ocurre sin aprobación', 'Contención', 'Investigación'] },
        { titulo: 'Límites', icono: 'Lock', nodos: ['Temporal y puntual', 'Nunca para evadir el registro', 'Sin afectar lo autorizado'] },
        { titulo: 'Si se repite', icono: 'GitBranch', nodos: ['Es un cambio', 'Control de cambios', 'Evaluación regulatoria'] },
      ],
    },
    secciones: [
      {
        titulo: 'Qué distingue a cada una',
        parrafos: [
          'Una **desviación no planeada** ocurre sin autorización previa: alguien omitió un paso, un equipo falló, un parámetro salió de rango. Se gestiona con el ciclo completo: contención, evaluación de impacto, investigación de causa raíz y CAPA. Una **desviación planeada** es una decisión previa: ante una situación puntual (un equipo dañado, un material alterno disponible), se evalúa el riesgo, se justifica, se define el alcance (un lote, un periodo) y **calidad la aprueba antes** de ejecutarla.',
          'La desviación planeada es una herramienta de gestión aceptada en muchos sistemas de calidad, pero tiene límites estrictos: debe ser **temporal y puntual**, no puede usarse para hacer algo que contradiga lo **autorizado en el registro sanitario** ni para evitar un trámite, y debe evaluarse con los principios de **gestión de riesgos de calidad** de ICH Q9.',
        ],
      },
      {
        titulo: 'Cuándo es un cambio',
        parrafos: [
          'Si la misma «desviación planeada» se repite lote tras lote, ya no es puntual: es un **cambio** que debe pasar por el **control de cambios**. La Resolución 1160 de 2016 exige un sistema para aprobar los cambios que pueden afectar la calidad, e ICH Q10 integra la gestión de cambios en el sistema de calidad farmacéutico. Además, si el cambio afecta información del registro sanitario, puede requerir un **trámite de modificación** ante el INVIMA según su clase de riesgo. Usar desviaciones planeadas en serie para evitar ese trámite es uno de los hallazgos que más preocupan en una inspección.',
        ],
      },
    ],
    caso: {
      titulo: 'Tres lotes con el equipo alterno',
      contexto: 'La desviación planeada que autorizó usar un equipo alterno para un lote se ha renovado para los tres lotes siguientes porque el equipo original sigue esperando un repuesto.',
      pregunta: '¿Qué corresponde?',
      opciones: [
        { texto: 'Seguir renovando la desviación planeada hasta que llegue el repuesto.', correcta: false, retro: 'Las renovaciones sucesivas convierten la excepción en práctica; eso es un cambio que debe evaluarse como tal.' },
        { texto: 'Evaluar la situación como un cambio en el control de cambios, incluida su posible implicación regulatoria, y mientras tanto documentar el riesgo de cada lote.', correcta: true, retro: 'Correcto. Cuando lo planeado se repite, el control de cambios es el proceso que corresponde.' },
        { texto: 'Dejar de documentarlo porque ya está aprobado.', correcta: false, retro: 'Cada uso debe quedar documentado y evaluado; la aprobación inicial era para un lote.' },
      ],
    },
    errores: [
      { error: 'Aprobar una desviación planeada después de ejecutarla.', correccion: 'La aprobación es previa; si no, es una desviación no planeada.' },
      { error: 'Usar desviaciones planeadas para evitar trámites regulatorios.', correccion: 'Si el cambio afecta lo autorizado, requiere control de cambios y, si aplica, modificación del registro.' },
      { error: 'Renovar indefinidamente una desviación planeada.', correccion: 'Si se repite, gestiónala como cambio.' },
    ],
    comprueba: [
      { pregunta: '¿Qué caracteriza a una desviación planeada?', respuesta: 'Es temporal y puntual, y se evalúa y aprueba por calidad antes de ejecutarse.' },
      { pregunta: '¿Cuándo debe una desviación planeada pasar a control de cambios?', respuesta: 'Cuando se repite o deja de ser puntual.' },
      { pregunta: '¿Qué guía orienta la evaluación de riesgo?', respuesta: 'ICH Q9, gestión de riesgos de calidad.' },
    ],
    resumen: [
      '**Planeada**: aprobada **antes**, temporal y puntual; **no planeada**: ocurre sin aprobación.',
      'Ninguna desviación puede contradecir lo **autorizado** en el registro.',
      'Si se **repite**, es un **cambio**: control de cambios y evaluación regulatoria.',
    ],
    referencias: [R.res1160, R.ichQ10, R.ichQ9],
    keywords: ['desviación planeada', 'desviación no planeada', 'desviaciones planeadas y no planeadas', 'control de cambios farmacéutico', 'planned deviation'],
  },
  {
    titulo: 'Clasificación por criticidad: crítica, mayor y menor',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: 'No todas pesan igual',
      texto: 'Un error de formato en una etiqueta interna de un área y una contaminación cruzada entre dos productos no pueden recibir el mismo tratamiento. Si todas las desviaciones se investigan igual, las graves no reciben la profundidad que merecen y las menores consumen recursos que no necesitan. La **clasificación por criticidad** (crítica, mayor y menor) asigna a cada evento el nivel de investigación, los plazos y la escala de decisión que le corresponden.',
    },
    objetivos: [
      'Aplicar criterios de riesgo para clasificar desviaciones como críticas, mayores o menores.',
      'Relacionar la clasificación con el nivel de investigación y los plazos.',
      'Comparar la clasificación interna con la clasificación de deficiencias de PIC/S.',
    ],
    conceptos: [
      { icono: 'AlertTriangle', termino: 'Desviación crítica', definicion: 'La que tiene o puede tener un impacto significativo en la calidad, la seguridad del paciente o la integridad de los datos.' },
      { icono: 'Gauge', termino: 'Desviación mayor', definicion: 'La que puede afectar la calidad del producto o el cumplimiento de lo autorizado, sin llegar al nivel crítico.' },
      { icono: 'CheckCircle2', termino: 'Desviación menor', definicion: 'La que no tiene impacto esperado en la calidad del producto, aunque es un apartamiento de lo aprobado.' },
    ],
    mapa: {
      centro: 'Criticidad',
      ramas: [
        { titulo: 'Crítica', icono: 'AlertTriangle', nodos: ['Riesgo para el paciente', 'Integridad de datos', 'Investigación completa y rápida'] },
        { titulo: 'Mayor', icono: 'Gauge', nodos: ['Posible impacto en calidad', 'Cumplimiento del registro', 'Investigación de causa raíz'] },
        { titulo: 'Menor', icono: 'CheckCircle2', nodos: ['Sin impacto esperado', 'Investigación proporcional', 'Vigilar tendencias'] },
        { titulo: 'Referencias', icono: 'BookOpen', nodos: ['ICH Q9: esfuerzo proporcional al riesgo', 'PIC/S PI 040-1', 'Procedimiento interno'] },
      ],
    },
    secciones: [
      {
        titulo: 'Por qué clasificar',
        parrafos: [
          'ICH Q10 establece que el **nivel de esfuerzo, formalidad y documentación** de una investigación debe ser **proporcional al riesgo**, en línea con **ICH Q9**. La clasificación por criticidad es la herramienta práctica para lograrlo: define la profundidad de la investigación, quién debe ser informado, en qué plazo se cierra y quién aprueba. La empresa la define en su procedimiento, con criterios claros y ejemplos, y la aplica en el momento del reporte, con posibilidad de reclasificar cuando aparezca nueva información.',
          'Criterios usuales: el **impacto potencial en el paciente** (seguridad, eficacia), en la **calidad del producto** (identidad, pureza, potencia, estabilidad), en el **cumplimiento** de lo autorizado y de las buenas prácticas, en la **integridad de los datos** y el **alcance** (un lote, varios lotes, varios productos). Por ejemplo: una mezcla de productos o una falla de esterilidad son críticas; un parámetro de proceso fuera de rango con posible efecto en una especificación, mayor; un error documental corregido sin impacto en el producto, menor.',
        ],
      },
      {
        titulo: 'La analogía con PIC/S y la guía colombiana',
        parrafos: [
          'Para clasificar **deficiencias de inspección**, la guía **PIC/S PI 040-1** (2019) usa tres niveles. Una deficiencia **crítica** es la que ha producido, o lleva a un riesgo significativo de producir, un producto dañino para el paciente, o la que revela fraude o falsificación. Una **mayor** no es crítica, pero ha producido o puede producir un producto que no cumple su autorización o sus especificaciones, o indica que los controles de buenas prácticas no se aplican de forma eficaz. Las **otras** son desviaciones de buenas prácticas que no alcanzan esos niveles.',
          'En Colombia, la guía de inspección de la **Resolución 1160** usa una escala parecida para cada numeral: **crítico (C)**, si el incumplimiento tiene alto impacto en la calidad y puede poner en peligro la seguridad de los consumidores; **mayor (M)**, impacto medio; **menor (m)**, impacto bajo sin afectar la seguridad, e **informativo (I)**. Aunque estas escalas califican hallazgos de inspección, su lógica sirve para calibrar la clasificación interna: si un evento, visto por un inspector, sería una deficiencia mayor o crítica, la desviación interna no debería clasificarse como menor.',
        ],
      },
    ],
    caso: {
      titulo: 'Un registro con datos reconstruidos',
      contexto: 'En la revisión de un registro de lote se encuentra que las lecturas de un control en proceso fueron escritas al final del turno, con la misma letra y sin variación, aunque el equipo no guardó los datos.',
      pregunta: '¿Cómo la clasificas?',
      opciones: [
        { texto: 'Menor: es un problema de documentación.', correcta: false, retro: 'Datos reconstruidos comprometen la integridad de los datos y la confianza en el lote: no es un asunto menor.' },
        { texto: 'Crítica o al menos mayor, por el riesgo para la integridad de los datos y para la decisión sobre el lote; investigación profunda y evaluación de otros registros.', correcta: true, retro: 'Correcto. La integridad de los datos es un criterio de alta criticidad; PIC/S considera crítico el fraude o la falsificación.' },
        { texto: 'No es desviación si el producto cumple especificaciones.', correcta: false, retro: 'El cumplimiento de especificaciones no compensa la pérdida de confianza en los datos.' },
      ],
    },
    errores: [
      { error: 'Clasificar todas las desviaciones como menores para cerrar rápido.', correccion: 'Aplica criterios de riesgo; la subclasificación es un hallazgo frecuente de inspección.' },
      { error: 'No reclasificar cuando aparece información nueva.', correccion: 'Revisa la clasificación durante la investigación.' },
      { error: 'Ignorar la integridad de los datos como criterio.', correccion: 'Inclúyela explícitamente en los criterios de criticidad.' },
    ],
    comprueba: [
      { pregunta: '¿Qué dice ICH Q10 sobre el esfuerzo de investigación?', respuesta: 'Que su nivel de esfuerzo, formalidad y documentación debe ser proporcional al riesgo, en línea con ICH Q9.' },
      { pregunta: '¿Cuáles son los niveles de deficiencia de PIC/S PI 040-1?', respuesta: 'Crítica, mayor y otra.' },
      { pregunta: 'Nombra tres criterios de criticidad.', respuesta: 'Por ejemplo: impacto en el paciente, en la calidad del producto, en el cumplimiento, en la integridad de los datos y alcance.' },
    ],
    resumen: [
      'La criticidad hace la investigación **proporcional al riesgo** (ICH Q9 y Q10).',
      '**Crítica, mayor y menor** según paciente, calidad, cumplimiento, datos y alcance.',
      'La lógica de **PIC/S PI 040-1** ayuda a calibrar la clasificación interna.',
    ],
    referencias: [R.ichQ10, R.ichQ9, R.picsPi040, R.res1160],
    keywords: ['clasificación de desviaciones', 'desviación crítica mayor menor', 'criticidad de desviaciones', 'pic/s clasificación de deficiencias', 'evaluación de riesgo desviaciones'],
  },
  {
    titulo: 'Normativa colombiana: Resolución 1160 de 2016, Decreto 677 de 1995 e INVIMA',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: 'Lo que pregunta el inspector',
      texto: 'En una visita de certificación de buenas prácticas, el inspector del INVIMA pide el procedimiento de desviaciones, la lista del último año, tres investigaciones al azar y la evidencia de que las CAPA se verificaron. Todo eso tiene base en la **Resolución 1160 de 2016**, que adopta en Colombia los manuales de buenas prácticas de manufactura. Conocer qué exige la norma colombiana es la diferencia entre un sistema que se defiende solo y uno que se defiende con explicaciones.',
    },
    objetivos: [
      'Identificar los requisitos de la Resolución 1160 de 2016 sobre desviaciones, cambios, quejas y retiros.',
      'Relacionar la gestión de desviaciones con el Decreto 677 de 1995 y el registro sanitario.',
      'Reconocer el papel del INVIMA en la certificación y la inspección.',
    ],
    conceptos: [
      { icono: 'Landmark', termino: 'Resolución 1160 de 2016', definicion: 'Norma del Ministerio de Salud que establece los manuales de buenas prácticas de manufactura y las guías de inspección para obtener el certificado de BPM de medicamentos.' },
      { icono: 'BookOpen', termino: 'Informes 37 y 45 de la OMS', definicion: 'Documentos técnicos de la OMS (TRS 908 y TRS 961) en los que se basan los manuales adoptados por la Resolución 1160, que reemplazaron al Informe 32.' },
      { icono: 'ShieldCheck', termino: 'Persona autorizada', definicion: 'Responsable de la liberación de los lotes y de la ejecución y coordinación de los retiros, según el manual de BPM.' },
    ],
    mapa: {
      centro: 'Marco colombiano',
      ramas: [
        { titulo: 'Resolución 1160 de 2016', icono: 'Landmark', nodos: ['Manuales de BPM', 'Guías de inspección', 'Informes 37 y 45 de la OMS'] },
        { titulo: 'Desviaciones y cambios', icono: 'AlertTriangle', nodos: ['Reportadas, investigadas y registradas', 'Sistema de aprobación de cambios', 'Notificadas antes de liberar'] },
        { titulo: 'Quejas y retiros', icono: 'FileText', nodos: ['Persona responsable de quejas', 'Sistema de retiro oportuno', 'Informar a las autoridades'] },
        { titulo: 'Registro e INVIMA', icono: 'Building2', nodos: ['Decreto 677 de 1995', 'Certificación y visitas', 'Modificaciones del registro'] },
      ],
    },
    secciones: [
      {
        titulo: 'Lo que exige la Resolución 1160 de 2016',
        parrafos: [
          'La **Resolución 1160 de 2016** del Ministerio de Salud establece los **manuales de buenas prácticas de manufactura** y las **guías de inspección** de los laboratorios fabricantes de medicamentos para obtener el certificado de BPM. Según sus considerandos, se basa en los **informes 37 y 45 de la OMS** (TRS 908 y TRS 961) y reemplazó el modelo del **Informe 32**, adoptado en 1995.',
          'En su sección de **garantía de calidad**, el manual exige, entre otros, que **las desviaciones sean reportadas, investigadas y registradas** y que exista **un sistema para aprobar cambios** que puedan afectar la calidad. Para la **liberación**, exige verificar que, si hubo **cambios o desviaciones** en la manufactura o el control de calidad, **hayan sido notificados** según el sistema definido antes de liberar cualquier producto. Las secciones 5 y 6 regulan las **quejas** (revisarlas por procedimiento, persona responsable, acciones correctivas y consideración de retiro) y los **retiros** (sistema eficiente y oportuno, a cargo de la persona autorizada, con procedimientos escritos e información a las autoridades de todos los países donde se distribuyó el producto).',
        ],
      },
      {
        titulo: 'Registro sanitario e INVIMA',
        parrafos: [
          'El **Decreto 677 de 1995** es la base del registro sanitario de los medicamentos. La gestión de desviaciones se conecta con él en dos puntos: ninguna desviación puede llevar a comercializar algo distinto de lo **autorizado**, y los cambios permanentes que afecten la información del registro deben tramitarse como **modificaciones** ante el INVIMA según su clase de riesgo (Decreto 334 de 2022).',
          'El **INVIMA** certifica las buenas prácticas y vigila a los fabricantes. En sus visitas, las guías de inspección de la Resolución 1160 incluyen preguntas sobre el sistema de calidad, las desviaciones, los cambios, las quejas y los retiros, cada una con su nivel de criticidad. Un sistema de desviaciones y CAPA sólido es la mejor preparación para una visita.',
        ],
      },
    ],
    caso: {
      titulo: 'El lote liberado con una desviación abierta',
      contexto: 'Un lote se liberó mientras una desviación de su proceso seguía abierta, porque «la investigación tomaría semanas y el cliente necesitaba el producto».',
      pregunta: '¿Qué dice el manual de BPM?',
      opciones: [
        { texto: 'Que es aceptable si calidad confía en el lote.', correcta: false, retro: 'El manual exige que los cambios o desviaciones estén notificados según el sistema definido antes de liberar; la evaluación de impacto debe sustentar la decisión.' },
        { texto: 'Que antes de liberar, las desviaciones deben estar notificadas y evaluadas según el sistema definido; la decisión debe documentar el impacto y quién la aprobó.', correcta: true, retro: 'Correcto. Liberar sin la evaluación que exige el sistema es un hallazgo serio de inspección.' },
        { texto: 'Que la liberación no tiene relación con las desviaciones.', correcta: false, retro: 'La liberación depende de que las desviaciones del lote se hayan gestionado conforme al sistema.' },
      ],
    },
    errores: [
      { error: 'Citar el Informe 32 como referencia vigente.', correccion: 'La Resolución 1160 de 2016 adoptó manuales basados en los informes 37 y 45 de la OMS.' },
      { error: 'Liberar lotes con desviaciones sin evaluar.', correccion: 'Evalúa y documenta el impacto antes de liberar.' },
      { error: 'Resolver con desviaciones lo que es una modificación del registro.', correccion: 'Tramita las modificaciones ante el INVIMA según su clase.' },
    ],
    comprueba: [
      { pregunta: '¿Qué establece la Resolución 1160 de 2016?', respuesta: 'Los manuales de BPM y las guías de inspección para obtener el certificado de BPM de medicamentos.' },
      { pregunta: '¿En qué informes de la OMS se basa?', respuesta: 'En los informes 37 y 45 (TRS 908 y TRS 961).' },
      { pregunta: '¿Quién coordina un retiro según el manual?', respuesta: 'La persona autorizada.' },
    ],
    resumen: [
      'La **Resolución 1160 de 2016** adopta los manuales de **BPM** basados en los informes **37 y 45** de la OMS.',
      'Exige **reportar, investigar y registrar** desviaciones, **aprobar cambios** y gestionar **quejas** y **retiros**.',
      'Lo **autorizado** en el registro (Decreto 677) es el límite de cualquier decisión.',
    ],
    referencias: [R.res1160, R.decreto677],
    keywords: ['resolución 1160 de 2016', 'bpm colombia desviaciones', 'buenas prácticas de manufactura invima', 'informe 37 oms', 'certificado bpm invima'],
  },
  {
    titulo: 'Referentes internacionales: ICH Q10, OMS, PIC/S y EU GMP',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: 'Más allá de la norma local',
      texto: 'Un laboratorio colombiano que exporta a Europa recibe una auditoría de su cliente basada en las GMP de la Unión Europea. El auditor pregunta por qué, en tres investigaciones, la causa raíz es «error humano» sin más análisis. La norma colombiana no lo dice con esas palabras, pero las referencias internacionales sí, y los clientes y autoridades de referencia las usan. Conocer **ICH Q10, la OMS, PIC/S y las EU GMP** permite construir un sistema que resiste cualquier auditoría.',
    },
    objetivos: [
      'Identificar los referentes internacionales sobre desviaciones y CAPA.',
      'Explicar los requisitos clave de ICH Q10 y del capítulo 1 de las EU GMP sobre investigaciones.',
      'Usar los referentes para fortalecer el sistema local.',
    ],
    conceptos: [
      { icono: 'BookOpen', termino: 'ICH Q10', definicion: 'Modelo de sistema de calidad farmacéutico; su sección 3.2.2 describe el sistema CAPA y su aplicación en el ciclo de vida.' },
      { icono: 'Globe', termino: 'EU GMP', definicion: 'Guía de buenas prácticas de la Unión Europea (EudraLex, volumen 4); su capítulo 1 trata el sistema de calidad y su capítulo 8, quejas, defectos de calidad y retiros.' },
      { icono: 'Factory', termino: 'PIC/S', definicion: 'Esquema de cooperación entre inspectorados que publica guías de BPM y documentos de orientación, como la clasificación de deficiencias.' },
    ],
    mapa: {
      centro: 'Referentes internacionales',
      ramas: [
        { titulo: 'ICH Q10', icono: 'BookOpen', nodos: ['Sistema CAPA (3.2.2)', 'Esfuerzo proporcional al riesgo', 'Ciclo de vida'] },
        { titulo: 'EU GMP', icono: 'Globe', nodos: ['Cap. 1 (xiv): causa raíz y error humano', 'Cap. 8: quejas y retiros', 'Efectividad de las CAPA'] },
        { titulo: 'OMS', icono: 'Award', nodos: ['Principios de BPM (TRS 986)', 'Base de la norma colombiana', 'Lenguaje común'] },
        { titulo: 'PIC/S', icono: 'Factory', nodos: ['Clasificación de deficiencias', 'Gestión de cambios y PQS', 'Referencia de inspectores'] },
      ],
    },
    secciones: [
      {
        titulo: 'ICH Q10 y EU GMP',
        parrafos: [
          'La sección **3.2.2 de ICH Q10** pide un sistema de acciones correctivas y preventivas alimentado por quejas, rechazos, no conformidades, retiros, desviaciones, auditorías, inspecciones y tendencias, con un **enfoque estructurado** para determinar la **causa raíz** y un esfuerzo **proporcional al riesgo**. Su tabla de aplicación en el ciclo de vida recuerda que el CAPA sirve desde el desarrollo hasta después de discontinuar un producto, cuando debe considerarse el impacto sobre el producto que sigue en el mercado.',
          'El **capítulo 1 de las EU GMP** (2013), en su apartado 1.4 (xiv), es especialmente útil: exige un **nivel apropiado de análisis de causa raíz**, determinado con gestión de riesgos; cuando la causa verdadera no puede determinarse, considerar las **causas más probables** y abordarlas; cuando se sospecha o identifica **error humano**, **justificarlo** habiendo descartado errores o problemas de **proceso, procedimiento o sistema**; identificar y tomar CAPA adecuadas, y **monitorear y evaluar su efectividad**. El **capítulo 8** (2015) aplica la gestión de riesgos a las quejas, los defectos de calidad y los retiros.',
        ],
      },
      {
        titulo: 'OMS y PIC/S',
        parrafos: [
          'Los **principios de BPM de la OMS** (TRS 986, anexo 2) son la familia de documentos en la que se basa la norma colombiana, por lo que comparten estructura y lenguaje. **PIC/S** publica guías de BPM y documentos de orientación para inspectores, como la **clasificación de deficiencias (PI 040-1)** y la evaluación de la **efectividad del sistema de calidad en la gestión de cambios (PI 054-1)**. Aunque Colombia no es miembro de PIC/S, sus documentos muestran cómo piensan los inspectores de referencia.',
          'La recomendación práctica: diseña el procedimiento de desviaciones y CAPA para **cumplir la Resolución 1160** y **alinearlo** con estos referentes. Así el sistema resiste una inspección del INVIMA, una auditoría de un cliente internacional o una inspección de otra autoridad.',
        ],
      },
    ],
    caso: {
      titulo: '«Error humano» como causa raíz',
      contexto: 'Volviendo al caso inicial: tres investigaciones concluyen «error humano» y la CAPA es «reentrenar al operario».',
      pregunta: '¿Qué espera el auditor según las EU GMP?',
      opciones: [
        { texto: 'Que se acepte: el error humano es una causa válida.', correcta: false, retro: 'Puede serlo, pero debe justificarse descartando fallas de proceso, procedimiento o sistema.' },
        { texto: 'Que la conclusión se justifique tras descartar fallas de proceso, procedimiento o sistema, y que la CAPA ataque las condiciones que hicieron posible el error, con verificación de efectividad.', correcta: true, retro: 'Correcto. Es lo que exige el capítulo 1 (xiv) de las EU GMP; lo verás a fondo en la unidad 3.' },
        { texto: 'Que se sancione al operario.', correcta: false, retro: 'Sancionar no corrige las condiciones que generan el error y desalienta el reporte.' },
      ],
    },
    errores: [
      { error: 'Ignorar los referentes internacionales porque «no son obligatorios».', correccion: 'Úsalos para fortalecer el sistema: clientes y autoridades de referencia los aplican.' },
      { error: 'Aceptar «error humano» sin justificación.', correccion: 'Descarta fallas de proceso, procedimiento y sistema.' },
      { error: 'Cerrar CAPA sin evaluar su efectividad.', correccion: 'Monitorea y evalúa la efectividad con gestión de riesgos.' },
    ],
    comprueba: [
      { pregunta: '¿Qué sección de ICH Q10 trata el sistema CAPA?', respuesta: 'La sección 3.2.2.' },
      { pregunta: '¿Qué exige el capítulo 1 (xiv) de las EU GMP sobre el error humano?', respuesta: 'Justificarlo habiendo descartado errores o problemas de proceso, procedimiento o sistema.' },
      { pregunta: '¿Qué trata el capítulo 8 de las EU GMP?', respuesta: 'Quejas, defectos de calidad y retiros de producto, con gestión de riesgos.' },
    ],
    resumen: [
      '**ICH Q10 (3.2.2)**: sistema CAPA con causa raíz y esfuerzo proporcional al riesgo.',
      '**EU GMP cap. 1 (xiv)**: causa raíz apropiada, **error humano justificado**, **efectividad** monitoreada.',
      '**OMS** y **PIC/S** completan el mapa: cumple la norma local y **alinéate** con ellos.',
    ],
    referencias: [R.ichQ10, R.euGmp1, R.euGmp8, R.oms986, R.picsPi040, R.picsPi054],
    keywords: ['ich q10 capa', 'eu gmp chapter 1 root cause', 'pic/s capa', 'referentes internacionales bpm', 'gmp desviaciones internacional'],
  },
];
