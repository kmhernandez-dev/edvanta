/**
 * Unidad 4. Investigación de resultados fuera de especificación (OOS) y quejas (6 clases).
 */
import { R } from './refs.mjs';

const UNIDAD = 'Unidad 4. Investigación de resultados fuera de especificación (OOS) y quejas';

export default [
  {
    titulo: 'Introducción a la unidad: OOS y quejas como fuentes de investigación',
    unidad: UNIDAD,
    duracion: 20,
    gancho: {
      titulo: 'Dos señales, un mismo deber',
      texto: 'Un martes, el laboratorio obtiene una valoración de 89,5 % en un lote cuya especificación es de 90,0 a 110,0 %. Ese mismo día, un hospital reporta que los comprimidos de otro producto no se disuelven en agua como dice el prospecto. Una señal nace dentro de la planta y la otra fuera, pero las dos exigen lo mismo: **investigar a fondo** antes de decidir sobre los lotes y el producto en el mercado. Esta unidad trata los dos procedimientos con reglas propias: los **resultados fuera de especificación (OOS)** y las **quejas**.',
    },
    objetivos: [
      'Explicar por qué los OOS y las quejas tienen procedimientos de investigación propios.',
      'Identificar las guías de referencia para cada uno.',
      'Reconocer cómo ambos pueden terminar en un rechazo, una investigación de producción o un retiro.',
    ],
    conceptos: [
      { icono: 'FlaskConical', termino: 'Resultado fuera de especificación (OOS)', definicion: 'Resultado analítico que no cumple la especificación o los criterios de aceptación establecidos.' },
      { icono: 'FileText', termino: 'Queja de calidad', definicion: 'Información de un cliente, paciente o profesional sobre un posible defecto de calidad del producto.' },
      { icono: 'AlertTriangle', termino: 'Defecto de calidad', definicion: 'Característica del producto que no corresponde a lo autorizado o a lo esperado y que puede afectar la seguridad, la eficacia o la calidad.' },
    ],
    mapa: {
      centro: 'OOS y quejas',
      ramas: [
        { titulo: 'OOS', icono: 'FlaskConical', nodos: ['Fase I: laboratorio', 'Fase II: escala completa', 'Confirmado o no confirmado'] },
        { titulo: 'OOT y atípicos', icono: 'LineChart', nodos: ['Dentro de especificación', 'Fuera de lo esperado', 'Señal temprana'] },
        { titulo: 'Quejas', icono: 'FileText', nodos: ['Registro completo', 'Investigación a fondo', 'Otros lotes'] },
        { titulo: 'Desenlaces', icono: 'Flag', nodos: ['Rechazo del lote', 'Investigación de producción', 'Retiro y reporte'] },
      ],
    },
    secciones: [
      {
        titulo: 'Por qué tienen reglas propias',
        parrafos: [
          'Un **OOS** pone en duda un lote, pero también puede deberse a un error del laboratorio. Por eso la investigación empieza por descartar o confirmar ese error antes de culpar al producto, y tiene reglas estrictas para evitar que se repita el análisis hasta obtener un resultado aprobatorio. La referencia más usada es la guía de la **FDA** de mayo de 2022 (revisión 1), que organiza la investigación en una **fase I** de laboratorio y una **fase II** de escala completa; la **MHRA** del Reino Unido publica una guía que la estructura en fases I, II y III.',
          'Una **queja** llega de fuera, con información incompleta y a menudo con producto ya distribuido. La **Resolución 1160 de 2016** dedica su sección 5 a las quejas: deben revisarse según procedimientos escritos, con una persona responsable, registrarse con todos los detalles originales e investigarse a fondo, considerando otros lotes y la necesidad de un **retiro**. El capítulo 8 de las **GMP europeas** agrega la gestión de riesgos a las quejas, los defectos de calidad y los retiros.',
        ],
      },
      {
        titulo: 'Hacia dónde puede llevar la investigación',
        parrafos: [
          'Los dos caminos se cruzan con el resto del sistema. Un OOS **confirmado** significa que el lote no cumple y debe rechazarse, y la investigación se convierte en una investigación de **falla del lote** que debe extenderse a otros lotes y productos asociados, como exige el 21 CFR 211.192. Una queja **confirmada** abre una desviación sobre el lote y puede terminar en un **retiro** y en un reporte a la autoridad. Y ambos alimentan las **tendencias** que el sistema CAPA debe vigilar.',
          'La unidad avanza así: la fase I de laboratorio; la fase II, con reanálisis, remuestreo y promedios; los resultados fuera de tendencia y atípicos; la gestión e investigación de quejas, y el camino de la queja al retiro y al reporte al INVIMA.',
        ],
      },
    ],
    caso: {
      titulo: 'La valoración de 89,5 %',
      contexto: 'El analista propone repetir la valoración dos veces más y reportar el promedio, porque «seguramente fue la preparación».',
      pregunta: '¿Qué corresponde?',
      opciones: [
        { texto: 'Repetir y promediar: si el promedio cumple, el lote cumple.', correcta: false, retro: 'Repetir sin una investigación que identifique un error de laboratorio y promediar para «diluir» el resultado es justo lo que la guía de la FDA califica como inaceptable.' },
        { texto: 'Conservar las preparaciones, iniciar la fase I con el supervisor para buscar un error de laboratorio demostrable y seguir el procedimiento OOS.', correcta: true, retro: 'Correcto. La hipótesis de error se prueba con evidencia, idealmente con las mismas preparaciones.' },
        { texto: 'Rechazar el lote de inmediato sin investigar.', correcta: false, retro: 'El rechazo puede ser el desenlace, pero primero hay que saber si el resultado es válido; además, la investigación debe buscar la causa.' },
      ],
    },
    errores: [
      { error: 'Tratar un OOS como una desviación cualquiera.', correccion: 'Sigue el procedimiento OOS, con sus fases y sus reglas sobre reanálisis y promedios.' },
      { error: 'Responder una queja sin investigar el lote.', correccion: 'Regístrala completa, investígala a fondo y considera otros lotes y un posible retiro.' },
      { error: 'Investigar OOS y quejas por separado del sistema CAPA.', correccion: 'Vincúlalos con desviaciones, tendencias y CAPA.' },
    ],
    comprueba: [
      { pregunta: '¿En qué fases organiza la FDA la investigación de un OOS?', respuesta: 'Fase I, de laboratorio, y fase II, de escala completa.' },
      { pregunta: '¿Qué sección de la Resolución 1160 regula las quejas?', respuesta: 'La sección 5.' },
      { pregunta: '¿Qué significa un OOS confirmado?', respuesta: 'Que el lote no cumple, debe rechazarse y la investigación se extiende a otros lotes y productos asociados.' },
    ],
    resumen: [
      '**OOS** y **quejas** tienen procedimientos propios porque sus riesgos son distintos.',
      'Referencias: guía **OOS de la FDA (2022)**, **MHRA**, **Resolución 1160 (sección 5)** y **GMP europeas, capítulo 8**.',
      'Pueden terminar en **rechazo**, investigación de **producción** o **retiro**.',
    ],
    referencias: [R.fdaOos, R.mhraOos, R.res1160, R.euGmp8],
    keywords: ['resultados fuera de especificación', 'investigación oos', 'quejas de calidad', 'oos farmacéutico', 'investigación de quejas medicamentos'],
  },
  {
    titulo: 'Fase I: investigación de laboratorio',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: 'Antes de culpar al lote',
      texto: 'Un pico extra aparece en el cromatograma de un estándar a mitad de la corrida y la impureza del lote sale fuera de límite. Si el sistema cromatográfico falló, el resultado no dice nada del lote; si no falló, el lote tiene un problema. La **fase I** existe para responder esa pregunta con evidencia y en el menor tiempo posible: ¿hay un **error de laboratorio demostrable** o el resultado debe tratarse como válido?',
    },
    objetivos: [
      'Describir las responsabilidades del analista y del supervisor en la fase I.',
      'Aplicar los puntos de revisión que permiten identificar un error de laboratorio.',
      'Decidir cuándo un resultado puede invalidarse y cuándo debe pasar a fase II.',
    ],
    conceptos: [
      { icono: 'Microscope', termino: 'Fase I', definicion: 'Evaluación inicial, en el laboratorio, de la exactitud de los datos para determinar si hay una causa asignable de laboratorio.' },
      { icono: 'Crosshair', termino: 'Causa asignable', definicion: 'Error identificado y documentado (de preparación, instrumento, cálculo o método) que explica el resultado y justifica invalidarlo.' },
      { icono: 'Gauge', termino: 'Aptitud del sistema', definicion: 'Requisitos que debe cumplir el sistema analítico durante la corrida; si no se cumplen, los datos del periodo sospechoso no deben usarse.' },
    ],
    mapa: {
      centro: 'Fase I',
      ramas: [
        { titulo: 'Analista', icono: 'UserCheck', nodos: ['Revisar los datos de inmediato', 'Conservar preparaciones', 'Documentar errores evidentes'] },
        { titulo: 'Supervisor', icono: 'Users', nodos: ['Evaluación objetiva y oportuna', 'Sin conclusiones previas', 'Revisión con el analista'] },
        { titulo: 'Qué revisar', icono: 'ClipboardCheck', nodos: ['Datos crudos y cálculos', 'Aptitud del sistema y estándares', 'Instrumentos y reactivos', 'Preparaciones de muestra'] },
        { titulo: 'Decisión', icono: 'Split', nodos: ['Error demostrado: invalidar', 'Sin error: fase II', 'Registro de todo'] },
      ],
    },
    secciones: [
      {
        titulo: 'Las responsabilidades del analista y del supervisor',
        parrafos: [
          'La guía de la FDA asigna la primera responsabilidad al **analista**: evaluar los datos de inmediato, antes de descartar las preparaciones, para detectar si el resultado puede deberse a un error de laboratorio. Si el error es **evidente** (se derramó la solución de la muestra, la transferencia fue incompleta), debe documentarlo de inmediato. Y no debe continuar a sabiendas un análisis que piensa invalidar después, solo para ver qué resultado se obtiene.',
          'El **supervisor** debe hacer una evaluación **objetiva y oportuna**, sin suposiciones previas sobre la causa. Revisa con el analista el método, los **datos crudos** y los cálculos, el desempeño de los **instrumentos**, los **estándares** y reactivos, y las preparaciones. Una ventaja clave: las hipótesis de error de laboratorio o de mal funcionamiento del instrumento pueden **probarse con las mismas preparaciones**, por eso no se descartan hasta terminar esta evaluación.',
        ],
      },
      {
        titulo: 'Invalidar o pasar a fase II',
        parrafos: [
          'Algunos métodos tienen requisitos de **aptitud del sistema**: en cromatografía se inyectan estándares a lo largo de la corrida para medir deriva, ruido y repetibilidad. Si los estándares indican que el sistema no funcionaba bien, la guía indica que **todos los datos** del periodo sospechoso deben identificarse y **no usarse**, y que la causa del mal funcionamiento debe identificarse y corregirse. Otros ejemplos de evidencia que invalida un resultado: una unidad de dosificación dañada durante la manipulación, una extracción incompleta demostrada o un error de cálculo verificado.',
          'Si la evaluación demuestra una **causa asignable** de laboratorio, el resultado se invalida, se documenta y se repite el análisis. Si **no** se identifica un error causante en el método, debe hacerse una **investigación de escala completa** (fase II). En laboratorios contratados, el laboratorio entrega sus datos y hallazgos a la unidad de calidad del fabricante, que inicia la fase II cuando no hay un error de laboratorio claramente causante. Invalidar un resultado sin un error demostrado es uno de los hallazgos más serios en un laboratorio.',
        ],
      },
    ],
    caso: {
      titulo: 'El pico extra',
      contexto: 'Las inyecciones de estándar intercaladas muestran que, desde la mitad de la corrida, la repetibilidad del sistema salió de los límites de aptitud. La impureza fuera de límite corresponde a una muestra inyectada en ese periodo.',
      pregunta: '¿Qué decides?',
      opciones: [
        { texto: 'Invalidar solo el resultado fuera de límite y conservar los demás de la corrida.', correcta: false, retro: 'Si el sistema no era apto en ese periodo, todos los datos del periodo sospechoso deben identificarse y no usarse, no solo el desfavorable.' },
        { texto: 'Documentar la falla de aptitud, no usar ningún dato del periodo sospechoso, identificar y corregir la causa del sistema y repetir el análisis.', correcta: true, retro: 'Correcto. Es una causa asignable demostrada y se trata igual para todos los resultados afectados.' },
        { texto: 'Pasar directo a fase II porque el resultado está fuera de límite.', correcta: false, retro: 'Hay un error de laboratorio demostrado; la fase II se requiere cuando no se identifica un error causante.' },
      ],
    },
    errores: [
      { error: 'Descartar las preparaciones antes de evaluar el resultado.', correccion: 'Consérvalas: permiten probar las hipótesis de error.' },
      { error: 'Invalidar un resultado por sospecha, sin error demostrado.', correccion: 'Invalida solo con una causa asignable documentada; si no, pasa a fase II.' },
      { error: 'Aplicar la invalidación solo al resultado desfavorable.', correccion: 'Si el sistema falló, no uses ningún dato del periodo sospechoso.' },
    ],
    comprueba: [
      { pregunta: '¿Qué debe hacer el analista ante un error evidente?', respuesta: 'Documentarlo de inmediato y no continuar a sabiendas un análisis que piensa invalidar.' },
      { pregunta: '¿Por qué conservar las preparaciones?', respuesta: 'Porque las hipótesis de error de laboratorio pueden probarse con las mismas preparaciones.' },
      { pregunta: '¿Cuándo se pasa a fase II?', respuesta: 'Cuando la evaluación inicial no identifica un error causante en el análisis.' },
    ],
    resumen: [
      'La **fase I** busca un **error de laboratorio demostrable**, de forma objetiva y oportuna.',
      'Si la **aptitud del sistema** falla, no se usa **ningún** dato del periodo sospechoso.',
      'Sin causa asignable, el resultado se trata como válido y se pasa a **fase II**.',
    ],
    referencias: [R.fdaOos, R.mhraOos, R.cfr211192],
    keywords: ['fase 1 oos', 'investigación de laboratorio oos', 'invalidar resultado oos', 'error de laboratorio', 'aptitud del sistema hplc'],
  },
  {
    titulo: 'Fase II: investigación de escala completa, reanálisis, remuestreo y promedios',
    unidad: UNIDAD,
    duracion: 35,
    gancho: {
      titulo: 'Siete reanálisis que cumplen',
      texto: 'La valoración inicial fue 89,5 % y no se encontró error de laboratorio. Siete reanálisis de la muestra original dieron entre 98,8 y 99,1 %. ¿Se libera el lote? Depende de cómo se planeó el reanálisis, de lo que encontró la revisión de producción y de si el resultado inicial quedó explicado. La **fase II** es donde se decide, con reglas precisas, si un lote cumple o no, y donde más fácil es caer en la práctica que la FDA llama **probar hasta cumplir**.',
    },
    objetivos: [
      'Describir el alcance de la fase II: revisión de producción y pruebas adicionales.',
      'Aplicar las reglas de reanálisis, remuestreo, promedios y pruebas de valores atípicos.',
      'Concluir la investigación: OOS confirmado, invalidado o no concluyente.',
    ],
    conceptos: [
      { icono: 'Repeat', termino: 'Reanálisis', definicion: 'Nueva prueba sobre una porción de la misma muestra homogénea que dio el OOS, según un plan definido de antemano.' },
      { icono: 'TestTube', termino: 'Remuestreo', definicion: 'Toma de una nueva muestra del lote; se justifica cuando la investigación muestra que la muestra original no era representativa o el muestreo fue inadecuado.' },
      { icono: 'Sigma', termino: 'Promedio', definicion: 'Combinación de resultados que es válida solo cuando el método lo prevé; puede ocultar variabilidad y no se usa para pruebas que miden uniformidad.' },
    ],
    mapa: {
      centro: 'Fase II',
      ramas: [
        { titulo: 'Revisión de producción', icono: 'Factory', nodos: ['Dirigida por calidad', 'Todos los departamentos implicados', 'Impacto en lotes distribuidos'] },
        { titulo: 'Reanálisis', icono: 'Repeat', nodos: ['Misma muestra homogénea', 'Número máximo fijado en un procedimiento', 'Segundo analista calificado'] },
        { titulo: 'Remuestreo', icono: 'TestTube', nodos: ['Solo con justificación', 'Método de muestreo original', 'Nuevo método aprobado por calidad'] },
        { titulo: 'Promedios y atípicos', icono: 'Sigma', nodos: ['Solo si el método lo prevé', 'Nunca en uniformidad', 'Las pruebas de atípicos no invalidan'] },
        { titulo: 'Conclusión', icono: 'Scale', nodos: ['Confirmado: rechazo', 'No concluyente: plena consideración', 'Errar del lado de la precaución'] },
      ],
    },
    secciones: [
      {
        titulo: 'Revisión de producción y pruebas adicionales',
        parrafos: [
          'Cuando la fase I no encuentra un error de laboratorio, la **unidad de calidad** dirige una investigación de escala completa con **todos los departamentos** que puedan estar implicados (producción, desarrollo, mantenimiento, ingeniería). Su objetivo es identificar la **causa raíz** del OOS y tomar acciones correctivas y preventivas; incluye la revisión de los procedimientos de **producción y muestreo**, a menudo pruebas adicionales, la evaluación del impacto en **lotes ya distribuidos**, y debe recibir la **máxima prioridad**.',
          'El **reanálisis** se hace sobre una porción de la **misma muestra homogénea** que dio el OOS. La guía de la FDA pide que el **número máximo** de reanálisis esté definido **de antemano** en un procedimiento escrito, que el plan suela incluir a un **segundo analista** al menos tan experimentado como el primero, y califica como **no científica e inaceptable** la estrategia de repetir hasta obtener un resultado aprobatorio y descartar los OOS sin justificación. El **remuestreo** se apoya en el método de muestreo original, salvo que la investigación demuestre que la muestra no era representativa o que el muestreo era inadecuado; en ese caso, el nuevo método debe desarrollarse, documentarse y ser aprobado por calidad.',
        ],
      },
      {
        titulo: 'Promedios, valores atípicos y conclusión',
        parrafos: [
          'Promediar puede ser válido cuando el método lo establece (por ejemplo, varias lecturas de rotación óptica), pero puede **ocultar variabilidad**: la guía lo considera inapropiado en la uniformidad de mezcla y de contenido. Si una serie de resultados que el método combina en un valor reportable incluye resultados OOS y otros dentro de especificación, la firma debe ser prudente y tratar el promedio como OOS aunque cumpla. Las **pruebas de valores atípicos** no deben usarse para invalidar un resultado de una prueba química validada con muestra homogénea, y no tienen aplicación cuando lo que se evalúa es la variabilidad del producto, como en uniformidad de contenido, disolución o liberación.',
          'La conclusión tiene tres salidas. Si la investigación halla un **error de laboratorio**, el resultado se invalida. Si el OOS se **confirma**, el lote no cumple, debe **rechazarse** y la investigación pasa a ser de **falla del lote**, extendida a otros lotes y productos asociados (21 CFR 211.192). Si es **no concluyente** (no hay causa ni confirmación), el resultado debe tenerse en **plena consideración** en la decisión; la guía muestra un caso en el que calidad podría liberar, pero solo tras una investigación completa y **errando del lado de la precaución**.',
        ],
      },
    ],
    caso: {
      titulo: 'Los reanálisis de la valoración',
      contexto: 'El procedimiento fija siete reanálisis por un segundo analista. Todos dieron entre 98,8 y 99,1 %. La revisión de producción no encontró anomalías y una investigación exhaustiva del laboratorio no halló error, aunque el resultado inicial no se pudo explicar.',
      pregunta: '¿Cómo se concluye?',
      opciones: [
        { texto: 'Promediar los ocho resultados y reportar el promedio como resultado del lote.', correcta: false, retro: 'Promediar el OOS con los reanálisis oculta el resultado; la decisión debe considerar el OOS de manera explícita.' },
        { texto: 'Como investigación no concluyente: documentar todo, dar plena consideración al resultado inicial y decidir con prudencia; la liberación es posible solo con esta base completa.', correcta: true, retro: 'Correcto. Es el escenario que la guía de la FDA describe para una posible liberación tras una investigación completa.' },
        { texto: 'Ignorar el resultado inicial porque los reanálisis son mayoría.', correcta: false, retro: 'Un OOS no se descarta por mayoría de resultados; solo un error demostrado lo invalida.' },
      ],
    },
    errores: [
      { error: 'Reanalizar sin límite hasta obtener un resultado aprobatorio.', correccion: 'Fija de antemano el número máximo de reanálisis en un procedimiento.' },
      { error: 'Promediar resultados de uniformidad de contenido.', correccion: 'En pruebas que miden variabilidad, reporta los resultados individuales.' },
      { error: 'Invalidar un resultado con una prueba de valores atípicos.', correccion: 'En pruebas químicas validadas, la prueba estadística no identifica la causa; no invalida.' },
    ],
    comprueba: [
      { pregunta: '¿Quién dirige la fase II?', respuesta: 'La unidad de calidad, con todos los departamentos que puedan estar implicados.' },
      { pregunta: '¿Dónde debe estar definido el número máximo de reanálisis?', respuesta: 'De antemano, en un procedimiento escrito.' },
      { pregunta: '¿Qué pasa con un OOS confirmado?', respuesta: 'El lote debe rechazarse y la investigación se extiende a otros lotes y productos asociados.' },
    ],
    resumen: [
      'La **fase II** revisa producción y muestreo, y evalúa el impacto en **lotes distribuidos**.',
      'Reanálisis con **plan previo** y **número máximo**; remuestreo solo con **justificación**.',
      'Los **promedios** y las **pruebas de atípicos** no sirven para esconder un OOS; ante la duda, **precaución**.',
    ],
    referencias: [R.fdaOos, R.mhraOos, R.cfr211192],
    keywords: ['fase 2 oos', 'reanálisis oos', 'remuestreo', 'testing into compliance', 'promedio de resultados oos'],
  },
  {
    titulo: 'Resultados fuera de tendencia (OOT) y atípicos',
    unidad: UNIDAD,
    duracion: 25,
    gancho: {
      titulo: 'Cumple, pero algo cambió',
      texto: 'En el estudio de estabilidad de un lote, la impureza principal pasa de 0,10 % a 0,35 % en el punto de 9 meses. El límite es 0,5 %, así que el resultado cumple. Pero en los últimos diez lotes, a los 9 meses, esa impureza nunca superó 0,15 %. Nadie está obligado a rechazar nada, y sin embargo este dato puede ser la primera señal de un problema que aparecerá como OOS a los 18 meses, con producto en el mercado. Los resultados **fuera de tendencia** son avisos tempranos.',
    },
    objetivos: [
      'Diferenciar resultados OOS, fuera de tendencia (OOT) y atípicos.',
      'Establecer criterios para detectar resultados fuera de tendencia.',
      'Definir una respuesta proporcional a un OOT dentro del sistema de calidad.',
    ],
    conceptos: [
      { icono: 'LineChart', termino: 'Fuera de tendencia (OOT)', definicion: 'Resultado dentro de especificación que no sigue el comportamiento esperado según los datos históricos o la tendencia del estudio.' },
      { icono: 'Activity', termino: 'Resultado atípico', definicion: 'Resultado inusual frente a lo esperado para ese lote o método, aunque cumpla la especificación; por ejemplo, un perfil cromatográfico diferente.' },
      { icono: 'Target', termino: 'Criterio de tendencia', definicion: 'Regla definida de antemano (límites históricos, regresión, gráficos de control) que dice cuándo un resultado se considera fuera de lo esperado.' },
    ],
    mapa: {
      centro: 'OOT y atípicos',
      ramas: [
        { titulo: 'Dónde aparecen', icono: 'Search', nodos: ['Estabilidad', 'Liberación lote a lote', 'Controles en proceso'] },
        { titulo: 'Cómo detectarlos', icono: 'LineChart', nodos: ['Datos históricos', 'Regresión de estabilidad', 'Gráficos de control'] },
        { titulo: 'Cómo responder', icono: 'ClipboardCheck', nodos: ['Verificar el dato', 'Investigar con proporción', 'Vigilar la tendencia'] },
        { titulo: 'Para qué sirven', icono: 'Lightbulb', nodos: ['Prevenir OOS', 'Revisión anual de producto', 'Acciones preventivas'] },
      ],
    },
    secciones: [
      {
        titulo: 'Qué son y por qué importan',
        parrafos: [
          'Un **OOS** incumple la especificación. Un resultado **fuera de tendencia (OOT)** cumple, pero se aparta del comportamiento esperado: en estabilidad, un punto que rompe la curva de degradación; en liberación, un lote que se aleja de la historia del producto. Un resultado **atípico** es inusual en otro sentido, como un pico que nunca había aparecido. Ninguno obliga por sí mismo a rechazar el lote, pero todos son **información** sobre el proceso o el método.',
          'La guía de la FDA sobre OOS aclara que, aunque su objeto son los resultados fuera de especificación, **buena parte de su contenido puede ser útil para examinar resultados fuera de tendencia**. Las GMP europeas, en la revisión periódica de calidad del producto, piden revisar los resultados del programa de estabilidad y **cualquier tendencia adversa**. Un sistema que ignora los OOT espera a que el problema sea un OOS, cuando ya puede haber producto en el mercado.',
        ],
      },
      {
        titulo: 'Detectar y responder con proporción',
        parrafos: [
          'Para detectar un OOT hacen falta **criterios definidos de antemano**, no la intuición de quien revisa: límites basados en datos históricos, intervalos de predicción de la regresión de estabilidad o gráficos de control para atributos de liberación. Esos criterios deben estar en un procedimiento, con los datos y el método estadístico que los sustentan, y revisarse cuando cambie el proceso o el método.',
          'La respuesta es **proporcional**. Primero se verifica el dato (cálculos, integración, estándares, preparación), con una lógica similar a la de la fase I. Si el dato es válido, se evalúa su significado: ¿afecta la vida útil?, ¿aparece en otros lotes?, ¿coincide con un cambio de materiales o del proceso? Según el riesgo, se abre una investigación formal, se agregan puntos de estabilidad o se intensifica la vigilancia. Los OOT son la materia prima natural de las **acciones preventivas**: permiten actuar antes de que exista una no conformidad.',
        ],
      },
    ],
    caso: {
      titulo: 'La impureza a los 9 meses',
      contexto: 'El resultado de 0,35 % se verificó: no hubo error de laboratorio. El lote se fabricó con un lote de material de envase primario de un proveedor nuevo, aprobado hace seis meses.',
      pregunta: '¿Qué respuesta es proporcional?',
      opciones: [
        { texto: 'Ninguna: el resultado cumple la especificación.', correcta: false, retro: 'Cumplir hoy no garantiza cumplir al final de la vida útil; ignorar la señal deja crecer el riesgo.' },
        { texto: 'Abrir una investigación de OOT: revisar otros lotes con ese material de envase, evaluar el impacto en la vida útil, agregar puntos de estabilidad si se justifica y definir acciones preventivas.', correcta: true, retro: 'Correcto. Es una señal temprana con una hipótesis concreta (el envase nuevo) que se puede comprobar.' },
        { texto: 'Rechazar el lote de inmediato.', correcta: false, retro: 'El resultado cumple; la decisión sobre el lote debe surgir de la evaluación, no reemplazarla.' },
      ],
    },
    errores: [
      { error: 'Revisar solo si el resultado cumple la especificación.', correccion: 'Compara también con la tendencia esperada y los datos históricos.' },
      { error: 'Definir los OOT a criterio de quien revisa.', correccion: 'Establece criterios estadísticos en un procedimiento.' },
      { error: 'Tratar cada OOT de forma aislada.', correccion: 'Búscalo en otros lotes y relaciónalo con cambios del proceso o los materiales.' },
    ],
    comprueba: [
      { pregunta: '¿Qué es un resultado fuera de tendencia?', respuesta: 'Un resultado dentro de especificación que no sigue el comportamiento esperado según los datos históricos o la tendencia.' },
      { pregunta: '¿Qué dice la guía de la FDA sobre los OOT?', respuesta: 'Que buena parte de su contenido sobre OOS puede ser útil para examinar resultados fuera de tendencia.' },
      { pregunta: '¿Qué pide la revisión periódica de producto de las GMP europeas sobre estabilidad?', respuesta: 'Revisar los resultados del programa de estabilidad y cualquier tendencia adversa.' },
    ],
    resumen: [
      'Un **OOT** cumple, pero se aparta de lo esperado: es una **señal temprana**.',
      'Se detecta con **criterios estadísticos** definidos de antemano.',
      'La respuesta es **proporcional** y alimenta las **acciones preventivas**.',
    ],
    referencias: [R.fdaOos, R.euGmp1, R.ichQ10],
    keywords: ['resultados fuera de tendencia', 'oot farmacéutico', 'out of trend', 'tendencias de estabilidad', 'resultados atípicos laboratorio'],
  },
  {
    titulo: 'Gestión e investigación de quejas de calidad',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: 'Una llamada al servicio al cliente',
      texto: 'Una paciente llama porque las cápsulas que compró «tienen un color diferente al de siempre». El agente de servicio al cliente le ofrece cambiar la caja y cierra el caso. Tres semanas después, otras dos llamadas reportan lo mismo con el mismo lote. Cada queja es una muestra del producto en condiciones reales de uso. La **Resolución 1160** exige registrarlas con todos sus detalles, investigarlas a fondo y preguntarse siempre si hay **otros lotes** afectados.',
    },
    objetivos: [
      'Aplicar los requisitos de la Resolución 1160 para la gestión de quejas.',
      'Investigar una queja de calidad: alcance, muestras de retención, registros y otros lotes.',
      'Relacionar las quejas con la farmacovigilancia y con la revisión de tendencias.',
    ],
    conceptos: [
      { icono: 'UserCheck', termino: 'Responsable de quejas', definicion: 'Persona designada para gestionar las quejas y decidir las medidas; si no es la persona autorizada, esta debe ser informada (Resolución 1160).' },
      { icono: 'Archive', termino: 'Muestras de retención', definicion: 'Muestras de cada lote de producto terminado que se conservan, según la Resolución 1160, por lo menos un año después del vencimiento; permiten comparar con la muestra de la queja.' },
      { icono: 'Activity', termino: 'Fallo terapéutico', definicion: 'Según la Resolución INVIMA 2024015321, falla inesperada de un medicamento en producir el efecto previsto.' },
    ],
    mapa: {
      centro: 'Quejas de calidad',
      ramas: [
        { titulo: 'Recibir', icono: 'FileText', nodos: ['Todos los detalles originales', 'Muestra del reclamante', 'Lote y fecha'] },
        { titulo: 'Investigar', icono: 'Search', nodos: ['Muestras de retención', 'Registros del lote', 'Posible falsificación'] },
        { titulo: 'Ampliar', icono: 'Boxes', nodos: ['Otros lotes', 'Lotes con producto reprocesado', 'Quejas similares'] },
        { titulo: 'Decidir', icono: 'Scale', nodos: ['Acciones correctivas', 'Posible retiro', 'Informar a la autoridad'] },
        { titulo: 'Conectar', icono: 'Network', nodos: ['Farmacovigilancia', 'Revisión periódica de quejas', 'Tendencias y CAPA'] },
      ],
    },
    secciones: [
      {
        titulo: 'Lo que exige la Resolución 1160',
        parrafos: [
          'La sección 5 del manual de buenas prácticas pide: revisar las quejas según **procedimientos escritos** y tomar acciones correctivas; designar una **persona responsable** de gestionarlas y decidir las medidas, informando a la persona autorizada si no es ella; prestar **especial atención** a si la queja pudo deberse a una **falsificación**; **registrar** toda queja sobre un producto defectuoso con **todos los detalles originales** e **investigarla a fondo**, normalmente con la participación del responsable de control de calidad; y, si se encuentra o presume un defecto en un lote, considerar **revisar otros lotes**, en particular los que contienen producto **reprocesado** del lote defectuoso.',
          'Agrega que las decisiones y medidas deben **documentarse** con referencia a los registros del lote, que los registros de quejas deben **revisarse periódicamente** para detectar problemas específicos o recurrentes que puedan justificar un retiro, y que debe **informarse a las autoridades** si el fabricante considera tomar medidas por una posible fabricación defectuosa, deterioro, falsificación u otro problema serio de calidad.',
        ],
      },
      {
        titulo: 'Cómo se investiga',
        parrafos: [
          'El capítulo 8 de las GMP europeas detalla lo que debe cubrir una investigación de defecto de calidad: la **descripción** del defecto y la determinación de su **alcance**, considerando el análisis de **muestras de referencia o de retención** y, en ciertos casos, la revisión del registro de producción y de certificación del lote. Pide además un nivel apropiado de **análisis de causa raíz**, que el error humano se **justifique formalmente** y que las CAPA se acompañen de una evaluación de su **efectividad**. Como la información inicial suele ser incompleta, las decisiones deben asegurar que se tomen **acciones para reducir el riesgo** en el momento oportuno, sin esperar a tenerlo todo.',
          'Algunas quejas tienen además componente clínico: un evento adverso o una falta de efecto. La Resolución INVIMA 2024015321 define el **fallo terapéutico** y fija plazos de reporte para los titulares: 15 días calendario para los eventos adversos serios y los fallos terapéuticos con desenlace serio, y 90 días para los no serios. Por eso la gestión de quejas y la **farmacovigilancia** deben estar conectadas: las GMP europeas piden procedimientos para investigar la calidad de un lote cuando así lo requiere el estudio de un evento adverso.',
        ],
      },
    ],
    caso: {
      titulo: 'Las cápsulas de otro color',
      contexto: 'Ya hay tres quejas del mismo lote. Las muestras de retención tienen el color correcto. El lote se encapsuló con cápsulas vacías de dos lotes del proveedor.',
      pregunta: '¿Cómo avanzas la investigación?',
      opciones: [
        { texto: 'Cerrar las quejas: las muestras de retención están bien.', correcta: false, retro: 'Las muestras de retención no representan necesariamente todo el lote; con dos lotes de cápsulas vacías, una parte pudo quedar afectada.' },
        { texto: 'Registrar las quejas con todos sus detalles, obtener y analizar las muestras de los reclamantes, revisar el registro del lote y la conciliación de cápsulas, descartar falsificación y evaluar otros lotes y la necesidad de un retiro.', correcta: true, retro: 'Correcto. Es la investigación a fondo que exige la Resolución 1160, con la ampliación del alcance y la evaluación de riesgo.' },
        { texto: 'Enviar cajas de reemplazo a las pacientes y esperar más casos.', correcta: false, retro: 'La reposición atiende a la paciente, pero no investiga el defecto ni protege a los demás usuarios.' },
      ],
    },
    errores: [
      { error: 'Gestionar las quejas solo desde servicio al cliente.', correccion: 'Toda queja de calidad se registra e investiga en el sistema de calidad.' },
      { error: 'Confiar solo en las muestras de retención.', correccion: 'Analiza también la muestra del reclamante y amplía a otros lotes.' },
      { error: 'Separar quejas y farmacovigilancia.', correccion: 'Conéctalas: un evento adverso puede revelar un defecto de calidad y viceversa.' },
    ],
    comprueba: [
      { pregunta: '¿Qué otros lotes deben investigarse en particular según la Resolución 1160?', respuesta: 'Los que contengan producto reprocesado del lote defectuoso.' },
      { pregunta: '¿Qué posibilidad debe evaluarse siempre en una queja?', respuesta: 'Que haya sido causada por una falsificación.' },
      { pregunta: '¿En qué plazo deben reportar los titulares los eventos adversos serios según la Resolución INVIMA 2024015321?', respuesta: 'En 15 días calendario a partir del día siguiente a su conocimiento.' },
    ],
    resumen: [
      'La **Resolución 1160 (sección 5)** exige registrar, investigar a fondo y revisar **otros lotes**.',
      'Evalúa siempre la **falsificación** y usa **muestras de retención** y del reclamante.',
      'Conecta quejas con **farmacovigilancia** y revisa los registros **periódicamente**.',
    ],
    referencias: [R.res1160, R.euGmp8, R.res15321],
    keywords: ['gestión de quejas farmacéuticas', 'investigación de quejas de calidad', 'reclamos de medicamentos', 'quejas resolución 1160', 'defecto de calidad medicamentos'],
  },
  {
    titulo: 'De la queja al retiro de producto y el reporte al INVIMA',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: 'La decisión más difícil',
      texto: 'La investigación confirma que una parte del lote de cápsulas se fabricó con un material que no corresponde a lo autorizado. El lote está en droguerías de cinco departamentos y se exportó a un país vecino. Ahora hay que decidir si se **retira**, hasta qué nivel de la cadena, cómo se informa a la autoridad y qué se hace con el producto recogido. Un **retiro** bien hecho protege a los pacientes; uno improvisado puede dejar producto defectuoso en el mercado.',
    },
    objetivos: [
      'Decidir cuándo una queja o un defecto justifica un retiro, con gestión de riesgos.',
      'Aplicar los requisitos de la Resolución 1160 y de las GMP europeas sobre el sistema de retiro.',
      'Reconocer las obligaciones de información a las autoridades y de evaluación de la efectividad.',
    ],
    conceptos: [
      { icono: 'Truck', termino: 'Retiro de producto', definicion: 'Acción de recoger del mercado un producto del que se sabe o se presume que está defectuoso; toda recuperación desde la red de distribución por un defecto de calidad se gestiona como retiro (EU GMP 8.21).' },
      { icono: 'Database', termino: 'Registros de distribución', definicion: 'Información sobre mayoristas y clientes que permite localizar el producto; debe estar rápidamente disponible para la persona autorizada (Resolución 1160, 6.6).' },
      { icono: 'Repeat', termino: 'Simulacro de retiro', definicion: 'Ejercicio para comprobar que el sistema de retiro funciona, también fuera del horario laboral (EU GMP 8.30).' },
    ],
    mapa: {
      centro: 'Retiro de producto',
      ramas: [
        { titulo: 'Decidir', icono: 'Scale', nodos: ['Riesgo para el paciente', 'Alcance de lotes y mercados', 'Riesgo de desabastecimiento'] },
        { titulo: 'Ejecutar', icono: 'Truck', nodos: ['Persona autorizada', 'Registros de distribución', 'Inicio inmediato'] },
        { titulo: 'Informar', icono: 'Landmark', nodos: ['INVIMA', 'Autoridades de los países de destino', 'Comunicaciones documentadas'] },
        { titulo: 'Cerrar', icono: 'ClipboardCheck', nodos: ['Almacenamiento segregado', 'Conciliación entregado y retirado', 'Informe final'] },
        { titulo: 'Probar el sistema', icono: 'Repeat', nodos: ['Evaluación periódica', 'Simulacros', 'Fuera del horario laboral'] },
      ],
    },
    secciones: [
      {
        titulo: 'Decidir y ejecutar el retiro',
        parrafos: [
          'La Resolución 1160 establece que debe existir un **sistema** para retirar de manera **eficiente y oportuna** el producto del que se sabe o se presume que está defectuoso (6.1); que la **persona autorizada** es responsable de ejecutar y coordinar los retiros (6.2); que debe haber **procedimientos escritos**, revisados con regularidad, y que el retiro se inicia de inmediato **al nivel requerido de la cadena de distribución** (6.3); que el producto retirado se almacena **segregado** (6.4), y que los **registros de distribución** deben permitir un retiro efectivo (6.6). Según su numeral 5.7, el retiro es una posible acción de seguimiento que se toma **después de investigar y evaluar** la queja.',
          'Las GMP europeas (capítulo 8) aportan la lógica de riesgo: la decisión considera el riesgo para el paciente, el alcance en **lotes y mercados**, y, para medicamentos **sin alternativa autorizada**, el riesgo de **desabastecimiento** antes de decidir la acción. Como la información inicial rara vez es completa, se deben tomar **acciones para reducir el riesgo** en el momento oportuno. Toda recuperación de producto desde la red de distribución por un defecto de calidad se gestiona **como un retiro**.',
        ],
      },
      {
        titulo: 'Informar, cerrar y probar el sistema',
        parrafos: [
          'La Resolución 1160 pide **informar a las autoridades competentes** cuando el fabricante considere actuar por una posible fabricación defectuosa, deterioro, falsificación u otro problema serio de calidad (5.10), e informar a las autoridades de **todos los países** a los que se distribuyó el producto (6.5). En Colombia, la autoridad es el **INVIMA**, que además publica alertas sanitarias. Las GMP europeas piden reportar oportunamente los defectos que puedan llevar a un retiro o a una restricción anormal del suministro, y que cualquier decisión de **reprocesar** producto retirado se documente y se discuta con la autoridad.',
          'El retiro se **monitorea y documenta** hasta un **informe final** que incluya la **conciliación** entre las cantidades entregadas y las recuperadas (Resolución 1160, 6.7), con una disposición formal de cada lote recogido. Y el sistema debe **probarse**: la resolución pide comprobar y evaluar periódicamente la eficacia de las disposiciones de retiro, y las GMP europeas sugieren **simulacros**, también **fuera del horario laboral**. Después del retiro vienen la causa raíz y las CAPA, que cierran el ciclo en la unidad 5.',
        ],
      },
    ],
    caso: {
      titulo: 'El lote en cinco departamentos y un país vecino',
      contexto: 'La investigación confirmó el defecto en parte del lote. Los registros de distribución identifican a 14 mayoristas en Colombia y a un importador en el país vecino. El producto tiene alternativas en el mercado.',
      pregunta: '¿Qué plan es adecuado?',
      opciones: [
        { texto: 'Retirar solo de los mayoristas que más vendieron.', correcta: false, retro: 'El retiro debe alcanzar a todo el producto afectado; la conciliación final mostraría el faltante.' },
        { texto: 'Iniciar el retiro coordinado por la persona autorizada en todos los destinos, informar al INVIMA y a la autoridad del país vecino, segregar lo recogido, conciliar y emitir un informe final.', correcta: true, retro: 'Correcto. Cumple las secciones 5 y 6 de la Resolución 1160 y la lógica de riesgo del capítulo 8 de las GMP europeas.' },
        { texto: 'Esperar a recibir más quejas antes de decidir.', correcta: false, retro: 'El defecto ya está confirmado; esperar expone a los pacientes y contradice el principio de retiro eficiente y oportuno.' },
      ],
    },
    errores: [
      { error: 'Decidir un retiro sin registros de distribución confiables.', correccion: 'Mantén registros rápidamente disponibles y pruébalos con simulacros.' },
      { error: 'Olvidar a las autoridades de los países de exportación.', correccion: 'Informa a las autoridades de todos los países donde se distribuyó el producto.' },
      { error: 'Cerrar el retiro sin conciliación.', correccion: 'Emite un informe final con la conciliación entre lo entregado y lo recuperado.' },
    ],
    comprueba: [
      { pregunta: '¿Quién ejecuta y coordina los retiros según la Resolución 1160?', respuesta: 'La persona autorizada.' },
      { pregunta: '¿Qué debe incluir el informe final de un retiro?', respuesta: 'La conciliación entre las cantidades de producto entregado y retirado, y la disposición del producto.' },
      { pregunta: '¿Qué riesgo deben considerar las GMP europeas antes de retirar un medicamento sin alternativa?', respuesta: 'El riesgo de desabastecimiento.' },
    ],
    resumen: [
      'El retiro se decide **tras investigar**, con **gestión de riesgos** y considerando el desabastecimiento.',
      'La **persona autorizada** coordina; se informa al **INVIMA** y a las autoridades de **todos los países** de destino.',
      'Se cierra con **conciliación** e informe final, y el sistema se prueba con **simulacros**.',
    ],
    referencias: [R.res1160, R.euGmp8, R.ichQ9],
    keywords: ['retiro de producto del mercado', 'recall de medicamentos', 'retiro de medicamentos invima', 'simulacro de retiro', 'quejas y retiros bpm'],
  },
];
