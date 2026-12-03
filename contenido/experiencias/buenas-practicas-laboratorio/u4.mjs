/**
 * Unidad 4. Reactivos, estándares, muestras e integridad de datos (7 clases).
 */
import { R } from './refs.mjs';

const UNIDAD = 'Unidad 4. Reactivos, estándares, muestras e integridad de datos';

export default [
  {
    titulo: 'Introducción a la unidad: materiales y datos confiables',
    unidad: UNIDAD,
    duracion: 20,
    gancho: {
      titulo: 'Un frasco sin fecha',
      texto: 'Una valoración cae al 93 %. El analista, los equipos y el método son correctos. Después de una hora, alguien mira el frasco de la solución volumétrica: no tiene fecha de estandarización. Nadie sabe si se preparó la semana pasada o hace dos meses. Un resultado bueno necesita **materiales confiables**, y un dato bueno necesita **registros que no se puedan discutir**. Esta unidad une las dos cosas.',
    },
    objetivos: [
      'Explicar cómo reactivos, estándares, muestras y registros sostienen el resultado.',
      'Reconocer los puntos donde se pierde la trazabilidad.',
      'Ubicar la ruta de la unidad.',
    ],
    conceptos: [
      { icono: 'Beaker', termino: 'Reactivo', definicion: 'Sustancia o solución usada en un ensayo; el agua también se considera un reactivo.' },
      { icono: 'Award', termino: 'Sustancia de referencia', definicion: 'Material con características conocidas que se usa para comparar una muestra o calibrar un equipo.' },
      { icono: 'Fingerprint', termino: 'Integridad de datos', definicion: 'Grado en que los datos son completos, coherentes, exactos, confiables y se mantienen así durante todo su ciclo de vida (PIC/S PI 041-1).' },
    ],
    mapa: {
      centro: 'Materiales y datos',
      ramas: [
        { titulo: 'Reactivos', icono: 'Beaker', nodos: ['Calidad y proveedor', 'Rótulo', 'Vida útil'] },
        { titulo: 'Estándares', icono: 'Award', nodos: ['Primarias y secundarias', 'Número y registro', 'Reanálisis'] },
        { titulo: 'Muestras', icono: 'Package', nodos: ['Registro y custodia', 'Almacenamiento', 'Retención'] },
        { titulo: 'Resultados y datos', icono: 'FileText', nodos: ['Revisión y certificado', 'ALCOA+', 'Sistemas electrónicos'] },
      ],
    },
    secciones: [
      {
        titulo: 'La cadena que sostiene el dato',
        parrafos: [
          'El manual de BPL arma una cadena: el **reactivo** es de calidad apropiada y está rotulado; la **sustancia de referencia** tiene número, registro y estado; la **muestra** recibe un número único al llegar y se puede seguir hasta el informe; la **hoja de trabajo** guarda lo que se hizo y con qué; y el **certificado** resume la conclusión. Si un eslabón falta, el resultado no se puede explicar.',
          'El mismo razonamiento vale para la información. La **integridad de datos** significa que los datos son completos, coherentes, exactos y confiables, y que siguen así desde que se generan hasta que se archivan. No es un tema de computación: un cuaderno con hojas arrancadas también es un problema de integridad.',
        ],
      },
      {
        titulo: 'La ruta de la unidad',
        parrafos: [
          'Primero, **reactivos y soluciones**: cómo prepararlos, rotularlos y controlar su vida útil. Luego, **sustancias de referencia** primarias y secundarias. Después, la **muestra**: recepción, custodia y retención. Siguen la **revisión de resultados** y el **certificado de análisis**, los principios **ALCOA+** y los **registros electrónicos**.',
          'La pregunta guía es la misma en cada clase: si dentro de dos años alguien pregunta por este resultado, ¿podemos mostrar **con qué** se hizo, **quién** lo hizo y **cómo** sabemos que es verdad?',
        ],
      },
    ],
    caso: {
      titulo: 'El frasco sin fecha',
      contexto: 'La solución volumétrica no tiene fecha ni firma de estandarización. El lote analizado tiene 93 %.',
      pregunta: '¿Qué haces?',
      opciones: [
        { texto: 'Repetir la valoración con la misma solución.', correcta: false, retro: 'Si la solución está en duda, repetir con ella no resuelve nada.' },
        { texto: 'No usar ese resultado, investigar la solución y el análisis, y documentar; si hay base, repetir con una solución estandarizada y rotulada.', correcta: true, retro: 'Correcto. La causa se investiga y se registra; la falta de rótulo impide demostrar que el dato es válido.' },
        { texto: 'Poner hoy la fecha de estandarización.', correcta: false, retro: 'Completar un registro después de los hechos falsea la información.' },
      ],
    },
    errores: [
      { error: 'Guardar soluciones sin rótulo completo.', correccion: 'Rotula nombre, fecha, iniciales, concentración y vencimiento.' },
      { error: 'Pensar que la integridad es solo de computadores.', correccion: 'Vale para papel y electrónico.' },
      { error: 'Completar registros después.', correccion: 'Anota en el momento; corrige con firma, fecha y motivo.' },
    ],
    comprueba: [
      { pregunta: '¿Cómo define PIC/S la integridad de datos?', respuesta: 'Como el grado en que los datos son completos, coherentes, exactos y confiables, y se mantienen así durante su ciclo de vida.' },
      { pregunta: '¿El agua se considera reactivo?', respuesta: 'Sí, según el manual de BPL.' },
      { pregunta: '¿Qué debe permitir la trazabilidad de una muestra?', respuesta: 'Seguirla desde que llega hasta el informe.' },
    ],
    resumen: [
      'Un resultado necesita **materiales confiables** y **registros confiables**.',
      'La cadena va del **reactivo** al **certificado**.',
      'La **integridad** vale para papel y electrónico.',
    ],
    referencias: [R.res3619, R.pi041],
    keywords: ['reactivos y estándares', 'integridad de datos laboratorio', 'trazabilidad de muestras', 'materiales de laboratorio bpl', 'control de reactivos'],
  },
  {
    titulo: 'Reactivos y soluciones: preparación, rotulado y vida útil',
    unidad: UNIDAD,
    duracion: 25,
    gancho: {
      titulo: '«HCl 0,1 N»',
      texto: 'Así decía, a mano, el rótulo de una botella. ¿De qué lote de reactivo, preparada por quién, cuándo, con qué factor? El rótulo tenía cuatro letras y tres preguntas sin respuesta. En un laboratorio, un reactivo sin historia vale lo mismo que uno que no existe. El rótulo es el primer registro de la calidad.',
    },
    objetivos: [
      'Aplicar los requisitos de calidad, compra y recepción de reactivos.',
      'Rotular reactivos, soluciones preparadas y soluciones volumétricas.',
      'Definir vida útil, almacenamiento y control del agua.',
    ],
    conceptos: [
      { icono: 'Beaker', termino: 'Solución preparada', definicion: 'Solución hecha en el laboratorio a partir de reactivos, según un procedimiento reconocido.' },
      { icono: 'Tag', termino: 'Rótulo', definicion: 'Información mínima que identifica un reactivo o solución y permite usarlo sin dudas.' },
      { icono: 'Droplets', termino: 'Agua como reactivo', definicion: 'El manual pide tratar el agua como reactivo, con grado apropiado y verificación regular.' },
    ],
    mapa: {
      centro: 'Reactivos y soluciones',
      ramas: [
        { titulo: 'Comprar y recibir', icono: 'Package', nodos: ['Proveedor reconocido', 'Certificado y ficha', 'Inspección de precintos'] },
        { titulo: 'Rotular', icono: 'Tag', nodos: ['Reactivo comercial', 'Solución preparada', 'Solución volumétrica'] },
        { titulo: 'Preparar', icono: 'FlaskConical', nodos: ['Procedimiento reconocido', 'Registro', 'Estandarización'] },
        { titulo: 'Conservar', icono: 'Warehouse', nodos: ['Temperatura', 'Vencimiento o reanálisis', 'Agua verificada'] },
      ],
    },
    secciones: [
      {
        titulo: 'De la compra al rótulo',
        parrafos: [
          'Los reactivos deben ser de **calidad apropiada**, comprarse a **proveedores reconocidos** y llegar con **certificado de análisis** y, si se requiere, **ficha de seguridad**. Al recibir y al distribuir, los envases se **inspeccionan** para ver que los precintos estén intactos; un reactivo con apariencia de haber sido adulterado se **rechaza**.',
          'Los rótulos son distintos según el caso. **Reactivo comercial**: contenido, fabricante, fecha de recepción y de apertura, concentración, condiciones de almacenamiento y fecha de vencimiento o reanálisis. **Solución preparada en el laboratorio**: nombre, fecha de preparación, iniciales de quien la hizo, vencimiento o reanálisis y concentración. **Solución volumétrica**: nombre, molaridad o concentración, fecha e iniciales de preparación, fecha e iniciales de **estandarización** y **factor**.',
        ],
      },
      {
        titulo: 'Preparar, conservar y controlar',
        parrafos: [
          'La tarea de preparar soluciones debe estar en la **descripción del cargo** de quien la hace, y los procedimientos deben seguir la **farmacopea** u otro texto reconocido. Se conservan los **registros** de preparación y estandarización de las volumétricas. La vida útil se define con criterio (información del fabricante, datos propios o la práctica reconocida) y se revisa cuando algo cambia. Una regla útil: si no puedes explicar de dónde salió la fecha, no es una vida útil, es una costumbre.',
          'El **agua** se trata como reactivo: se usa el **grado** apropiado para el ensayo, se evita su contaminación en almacenamiento y distribución, y se **verifica con regularidad**. El almacén de reactivos tiene condiciones adecuadas, y alguien responde por el inventario y las fechas.',
        ],
      },
    ],
    caso: {
      titulo: '¿Cuándo vence la solución?',
      contexto: 'Un analista abrió ayer una solución volumétrica preparada hace 25 días, sin fecha de vencimiento en el rótulo.',
      pregunta: '¿Qué procede?',
      opciones: [
        { texto: 'Usarla: la concentración se mantiene un mes.', correcta: false, retro: 'Sin un criterio definido y documentado no se puede afirmar eso.' },
        { texto: 'Aplicar la vida útil y la regla de reestandarización definidas en el procedimiento; si no existen, no usarla y definirlas.', correcta: true, retro: 'Correcto. La vida útil debe estar sustentada y escrita.' },
        { texto: 'Anotar hoy un vencimiento de seis meses.', correcta: false, retro: 'Inventar una fecha sin base técnica no es un control.' },
      ],
    },
    errores: [
      { error: 'Rótulos incompletos.', correccion: 'Usa una plantilla con los datos que exige el manual.' },
      { error: 'Vida útil «por costumbre».', correccion: 'Defínela con datos o fuentes reconocidas.' },
      { error: 'Olvidar el agua.', correccion: 'Trátala como reactivo: grado, control y verificación.' },
    ],
    comprueba: [
      { pregunta: '¿Qué datos lleva el rótulo de una solución volumétrica?', respuesta: 'Nombre, concentración, fecha e iniciales de preparación, fecha e iniciales de estandarización y factor.' },
      { pregunta: '¿Qué debe acompañar a un reactivo comprado?', respuesta: 'El certificado de análisis y, si se requiere, la ficha de seguridad.' },
      { pregunta: '¿Qué se hace con un reactivo que parece adulterado?', respuesta: 'Rechazarlo, salvo que se confirme su identidad y pureza por análisis.' },
    ],
    resumen: [
      'Compra a **proveedores reconocidos** e **inspecciona** al recibir.',
      'El **rótulo** es el primer registro: distinto para reactivo, solución y volumétrica.',
      'El **agua** es un reactivo; la **vida útil** se sustenta.',
    ],
    referencias: [R.res3619, R.trs957],
    keywords: ['rotulado de reactivos', 'soluciones volumétricas', 'vida útil de soluciones', 'preparación de soluciones laboratorio', 'control de reactivos bpl'],
  },
  {
    titulo: 'Sustancias de referencia primarias y secundarias',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: 'El estándar que todos comparten',
      texto: 'Dos analistas usan el mismo frasco de estándar. Uno lo toma recién abierto; el otro, tres meses después, tras muchas aperturas. El segundo obtiene siempre 1,5 % más. El estándar dejó de ser lo que dice el frasco, y con él cada resultado que se comparó con él. Saber qué es **primario**, qué es **secundario** y **cómo se cuida** un estándar evita que el error se multiplique en silencio.',
    },
    objetivos: [
      'Diferenciar sustancias de referencia primarias y secundarias.',
      'Aplicar los requisitos de registro, rotulado, almacenamiento y reanálisis.',
      'Actuar cuando un estándar falla su reanálisis.',
    ],
    conceptos: [
      { icono: 'Award', termino: 'Sustancia de referencia primaria', definicion: 'Sustancia reconocida como adecuada para un uso y cuyo contenido asignado se acepta sin compararla con otra; las farmacopeicas son el ejemplo más usado.' },
      { icono: 'GitBranch', termino: 'Sustancia de referencia secundaria', definicion: 'Sustancia cuyas características se asignan o calibran por comparación con una primaria; con frecuencia se usa como estándar de trabajo interno.' },
      { icono: 'Repeat', termino: 'Reanálisis', definicion: 'Repetir a intervalos el análisis de la sustancia para comprobar que no se ha deteriorado.' },
    ],
    mapa: {
      centro: 'Sustancias de referencia',
      ramas: [
        { titulo: 'Tipos', icono: 'Award', nodos: ['Primaria', 'Secundaria', 'Material de referencia'] },
        { titulo: 'Registro', icono: 'FileText', nodos: ['Número por lote', 'Responsable', 'Datos del registro'] },
        { titulo: 'Cuidado', icono: 'Snowflake', nodos: ['Almacenamiento', 'Frascos cerrados', 'Evitar humedad'] },
        { titulo: 'Control', icono: 'Repeat', nodos: ['Reanálisis', 'Revisión retrospectiva', 'Acciones'] },
      ],
    },
    secciones: [
      {
        titulo: 'Primarias, secundarias y su registro',
        parrafos: [
          'Las sustancias de referencia se usan para el **análisis de una muestra**; los materiales de referencia pueden hacer falta para calibrar o calificar equipos. El manual recomienda usar las **farmacopeicas** cuando existan y sirvan. Si una sustancia no es farmacopeica, el fabricante usa la suya y debe **garantizar su trazabilidad**. La **secundaria** se caracteriza por **comparación** con la primaria, con menor alcance de análisis, y suele ser el «estándar de trabajo» del laboratorio. La guía de la OMS para sustancias químicas de referencia (TRS 943, anexo 3) distingue ambas y trata su establecimiento.',
          'Toda sustancia de referencia lleva un **número de identificación** (las farmacopeicas, su lote); cada **lote** nuevo, un número nuevo; y el número se cita en la **hoja de trabajo** cada vez que se usa. El registro incluye, entre otros: identificación, descripción, origen, fecha de recepción, lote, uso previsto, ubicación y condiciones de almacenamiento, vencimiento o reanálisis, y certificado. Una persona **responde** por ellas y hay un archivo con su información y su ficha de seguridad.',
        ],
      },
      {
        titulo: 'Conservar y volver a analizar',
        parrafos: [
          'Las sustancias se guardan según su condición, y conviene dejar que el frasco llegue a **temperatura ambiente** antes de abrirlo: si está frío, la humedad del aire se condensa dentro. La guía de la OMS recomienda precauciones contra la humedad en el almacenamiento a baja temperatura. Para el uso rutinario se preparan porciones pequeñas, para no abrir muchas veces el frasco madre.',
          'Las preparadas en el laboratorio u obtenidas externamente se **reanalizan a intervalos** que dependen de su estabilidad, condiciones de almacenamiento, envase y **frecuencia de uso**. Si un reanálisis **no cumple**, se hace una **revisión retrospectiva** de los ensayos realizados desde la última evaluación correcta, con **análisis de riesgo** y acciones. Las farmacopeicas no requieren reanálisis del laboratorio si se almacenan como se indica, pero debe vigilarse su **estado vigente** en la farmacopea.',
        ],
      },
    ],
    caso: {
      titulo: 'El estándar que falló',
      contexto: 'Un estándar secundario muestra 97,0 % en el reanálisis, cuando su valor asignado es 99,8 %. Desde la última evaluación se usó en 60 análisis.',
      pregunta: '¿Qué haces?',
      opciones: [
        { texto: 'Corregir el valor asignado a 97,0 % y seguir.', correcta: false, retro: 'Cambiar el valor sin investigar ocultaría el efecto en los 60 análisis.' },
        { texto: 'Retirarlo, investigar la causa y revisar los 60 análisis con análisis de riesgo, documentando decisiones y acciones.', correcta: true, retro: 'Correcto. El manual pide la revisión retrospectiva con análisis de riesgo.' },
        { texto: 'Usar otro frasco y olvidarlo.', correcta: false, retro: 'Cambiar de frasco no evalúa el efecto en los resultados ya emitidos.' },
      ],
    },
    errores: [
      { error: 'Usar un estándar vencido «porque se ve bien».', correccion: 'Verifica su estado vigente y el reanálisis.' },
      { error: 'No citar el número del estándar en la hoja.', correccion: 'Cítalo cada vez que se use.' },
      { error: 'Abrir muchas veces el frasco madre.', correccion: 'Divide en porciones de uso.' },
    ],
    comprueba: [
      { pregunta: '¿Qué diferencia hay entre una sustancia primaria y una secundaria?', respuesta: 'La primaria se acepta por su caracterización; la secundaria se calibra por comparación con una primaria.' },
      { pregunta: '¿Qué se hace si el reanálisis no cumple?', respuesta: 'Una revisión retrospectiva de los ensayos desde la última evaluación, con análisis de riesgo y acciones.' },
      { pregunta: '¿Qué debe hacerse antes de abrir un frasco frío?', respuesta: 'Dejar que llegue a temperatura ambiente, para evitar la condensación de humedad.' },
    ],
    resumen: [
      '**Primaria**: caracterizada por sí misma; **secundaria**: calibrada contra una primaria.',
      'Número por lote, **registro**, responsable y citas en la hoja de trabajo.',
      'Si un reanálisis falla: **revisión retrospectiva** con análisis de riesgo.',
    ],
    referencias: [R.res3619, R.trs943],
    keywords: ['sustancias de referencia', 'estándares primarios y secundarios', 'estándar de trabajo', 'reanálisis de estándares', 'materiales de referencia certificados'],
  },
  {
    titulo: 'Recepción, registro, cadena de custodia y retención de muestras',
    unidad: UNIDAD,
    duracion: 25,
    gancho: {
      titulo: 'Una muestra y tres números',
      texto: 'La misma muestra entra como «M-114» en recepción, como «Lote 22» en fisicoquímica y como «caja azul» en microbiología. Al final del día, nadie puede asegurar que los tres resultados pertenecen a la misma muestra. La cadena se rompió el primer día. Un buen ingreso de muestras evita **semanas** de aclaraciones después.',
    },
    objetivos: [
      'Aplicar el flujo de recepción, registro y etiquetado de muestras.',
      'Mantener la cadena de custodia y el almacenamiento.',
      'Definir la retención de muestras.',
    ],
    conceptos: [
      { icono: 'Package', termino: 'Muestra', definicion: 'Porción de un material que representa un lote o un producto para analizarlo.' },
      { icono: 'Tag', termino: 'Número de registro', definicion: 'Identificador único que acompaña a la muestra y sus documentos en todas las etapas.' },
      { icono: 'Archive', termino: 'Muestra retenida', definicion: 'Muestra que se conserva en su envase original por si hay que repetir o comparar.' },
    ],
    mapa: {
      centro: 'La muestra',
      ramas: [
        { titulo: 'Recibir', icono: 'DoorOpen', nodos: ['Solicitud de análisis', 'Inspección', 'Discrepancias registradas'] },
        { titulo: 'Registrar', icono: 'Tag', nodos: ['Número único', 'Etiqueta por envase', 'Fecha y unidad'] },
        { titulo: 'Custodiar', icono: 'Lock', nodos: ['Almacenamiento seguro', 'Quién la tiene', 'Condiciones'] },
        { titulo: 'Retener', icono: 'Archive', nodos: ['Envase original', 'Al menos dos reanálisis', 'Tiempo definido'] },
      ],
    },
    secciones: [
      {
        titulo: 'Recibir y registrar',
        parrafos: [
          'Cada muestra llega con una **solicitud de análisis** completa (quién la envía, producto, lote, ensayo, condiciones). El laboratorio **revisa la solicitud** antes de empezar: si los requisitos están claros, si hay capacidad y si los métodos son adecuados. Al recibir, alguien **inspecciona** de inmediato: ¿coincide la etiqueta con la solicitud?, ¿está dañada? Cualquier **discrepancia** se registra y se consulta al remitente.',
          'Luego recibe un **número de registro único**, con una **etiqueta en cada envase** que no tape otras leyendas; se anota la fecha y la **unidad** a la que se envía. Las muestras con lotes, formas u orígenes distintos llevan números distintos. El ensayo **no empieza** antes de tener la solicitud; una solicitud verbal solo se acepta en **emergencia** y se registra de inmediato.',
        ],
      },
      {
        titulo: 'Custodiar y retener',
        parrafos: [
          'La **cadena de custodia** responde quién tuvo la muestra en cada momento. Se guarda en condiciones seguras y según sus **condiciones de almacenamiento**, también antes y después del análisis. El manual describe que es común **dividir** una muestra en tres porciones: una para análisis inmediato, otra para confirmar si se necesita y una tercera para **retener** en caso de disputa.',
          'La **muestra retenida** se conserva en su **envase original**, en cantidad suficiente para al menos **dos reanálisis**, y durante el tiempo que fije la legislación o el solicitante. Debe estar identificada y tener un responsable. Muestras sin etiqueta, abiertas o «por si acaso» son un riesgo, no un control.',
        ],
      },
    ],
    caso: {
      titulo: 'Una muestra golpeada',
      contexto: 'Llega una muestra con el envase abierto y una etiqueta borrosa. El cliente pide el resultado para mañana.',
      pregunta: '¿Qué haces?',
      opciones: [
        { texto: 'Analizarla rápido y explicar después.', correcta: false, retro: 'El daño y la etiqueta borrosa comprometen la identidad y la integridad de la muestra.' },
        { texto: 'Registrar la condición, avisar al remitente, decidir con él si se acepta y en qué términos, y documentarlo antes de empezar.', correcta: true, retro: 'Correcto. La discrepancia se resuelve antes del análisis.' },
        { texto: 'Rechazarla sin más.', correcta: false, retro: 'Puede ser una decisión final, pero primero se registra y se consulta al remitente.' },
      ],
    },
    errores: [
      { error: 'Empezar sin solicitud.', correccion: 'Espera la solicitud, salvo emergencia documentada.' },
      { error: 'Usar varios nombres para la misma muestra.', correccion: 'Un número único en todas las etapas.' },
      { error: 'No guardar suficiente muestra.', correccion: 'Retén para al menos dos reanálisis.' },
    ],
    comprueba: [
      { pregunta: '¿Qué se hace ante una discrepancia al recibir?', respuesta: 'Registrarla y consultar al remitente de inmediato.' },
      { pregunta: '¿Cuánto se retiene, como mínimo?', respuesta: 'Cantidad para al menos dos reanálisis, en el envase original.' },
      { pregunta: '¿Cuándo se acepta una solicitud verbal?', respuesta: 'Solo en emergencia, y se registra de inmediato.' },
    ],
    resumen: [
      'Solicitud revisada, **inspección** y **número único** desde el primer día.',
      'La **custodia** dice quién la tuvo y en qué condiciones.',
      'La **retención** asegura al menos **dos reanálisis**.',
    ],
    referencias: [R.res3619, R.trs957],
    keywords: ['recepción de muestras', 'cadena de custodia laboratorio', 'registro de muestras', 'muestras retenidas', 'manejo de muestras bpl'],
  },
  {
    titulo: 'Revisión, aprobación de resultados y certificado de análisis',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: 'Firmado y sin leer',
      texto: 'Un supervisor firma quince hojas de trabajo al final de la tarde. La siguiente mañana, un analista nota que una de ellas tiene un factor de dilución equivocado. La firma está. La revisión no. Revisar no es poner una firma: es comprobar que el dato se sostiene. Un **certificado de análisis** es la promesa de que alguien lo comprobó.',
    },
    objetivos: [
      'Describir qué se revisa antes de aprobar un resultado.',
      'Identificar el contenido de la hoja de trabajo, el informe y el certificado de análisis.',
      'Aplicar las correcciones y el manejo de resultados atípicos.',
    ],
    conceptos: [
      { icono: 'FileText', termino: 'Hoja de trabajo analítico', definicion: 'Documento interno donde el analista registra la muestra, los procedimientos, cálculos y resultados.' },
      { icono: 'Eye', termino: 'Revisión por segunda persona', definicion: 'Comprobación independiente de los datos, los cálculos y las conclusiones antes de aprobar.' },
      { icono: 'FileCheck', termino: 'Certificado de análisis', definicion: 'Lista de ensayos aplicados a una muestra con sus resultados, límites y conclusión.' },
    ],
    mapa: {
      centro: 'De los datos al certificado',
      ramas: [
        { titulo: 'Hoja de trabajo', icono: 'FileText', nodos: ['Muestra y método', 'Equipos y estándares', 'Resultados y desviaciones'] },
        { titulo: 'Revisar', icono: 'Eye', nodos: ['Cálculos', 'Aptitud del sistema', 'Atípicos'] },
        { titulo: 'Aprobar', icono: 'CheckCircle2', nodos: ['Firma del analista', 'Firma del supervisor', 'Conclusión'] },
        { titulo: 'Emitir', icono: 'FileCheck', nodos: ['Informe', 'Certificado', 'Firma del jefe'] },
      ],
    },
    secciones: [
      {
        titulo: 'Qué va en la hoja y cómo se corrige',
        parrafos: [
          'La hoja de trabajo registra, entre otros: número de muestra y página, fechas de inicio y fin, **nombre y firma** del analista, descripción de la muestra, especificaciones y métodos, **equipos**, **sustancia de referencia** usada, aptitud del sistema, reactivos, **resultados**, interpretación y conclusión **aprobada y firmada** por el supervisor. Los valores se anotan **en el momento**, incluidos los blancos, y los gráficos se adjuntan o quedan trazables.',
          'Un error se corrige con una **línea simple** que deja leer lo anterior, la nueva información al lado, **firma, fecha y motivo**. No se borra, no se tapa, no se escribe encima. Y las **desviaciones** del procedimiento se anotan y se aprueban.',
        ],
      },
      {
        titulo: 'Revisar, aprobar y certificar',
        parrafos: [
          'Los resultados se **revisan** y, cuando corresponde, se evalúan estadísticamente, considerando **todos** los datos. Cuando aparece un resultado **dudoso**, antes de permitir reanálisis se comprueba: que el procedimiento se siguió, que los datos y **cálculos** son correctos, que el **equipo** estaba calificado y la aptitud del sistema fue aceptable, que reactivos y referencias eran los correctos, y que las **preparaciones originales no se descartan** hasta terminar. Un resultado solo se invalida por un **error identificado**; y un procedimiento define cuántos **reanálisis** se permiten.',
          'El **informe** recopila resultados y conclusiones; cualquier cambio exige un documento **corregido**. El **certificado de análisis** incluye: registro de la muestra, fecha de recepción, laboratorio, solicitante, nombre y **lote**, fabricante, especificación, **resultados con límites**, conclusión, vencimiento o reanálisis si aplica, fecha de terminación y **firma** del jefe o persona autorizada. Quien firma responde por su contenido.',
        ],
      },
    ],
    caso: {
      titulo: 'El certificado que se «arregla»',
      contexto: 'El cliente pide cambiar el límite en el certificado porque la especificación fue actualizada después del análisis.',
      pregunta: '¿Qué haces?',
      opciones: [
        { texto: 'Cambiar el límite y volver a enviarlo.', correcta: false, retro: 'Cambiar un dato ya emitido sin trazabilidad altera el documento original.' },
        { texto: 'No modificar el certificado emitido; si procede, emitir un documento nuevo que deje claro qué especificación se aplicó y por qué.', correcta: true, retro: 'Correcto. Los cambios se documentan y lo original se conserva.' },
        { texto: 'Emitirlo sin fecha para evitar confusiones.', correcta: false, retro: 'Quitar fechas rompe la trazabilidad.' },
      ],
    },
    errores: [
      { error: 'Firmar sin revisar.', correccion: 'Comprueba datos, cálculos, equipos, estándares y conclusión.' },
      { error: 'Tachar hasta que no se lea.', correccion: 'Línea simple, nuevo dato, firma, fecha y motivo.' },
      { error: 'Repetir hasta que cumpla.', correccion: 'Define el número de reanálisis y solo invalida con error identificado.' },
    ],
    comprueba: [
      { pregunta: '¿Cómo se corrige un error en la hoja de trabajo?', respuesta: 'Con una línea simple, el nuevo dato, firma, fecha y motivo.' },
      { pregunta: '¿Qué se revisa antes de permitir un reanálisis?', respuesta: 'Procedimiento, datos, cálculos, equipo, aptitud del sistema, reactivos y estándares, y que no se descarten preparaciones.' },
      { pregunta: '¿Quién firma el certificado de análisis?', respuesta: 'El jefe del laboratorio o la persona autorizada.' },
    ],
    resumen: [
      'La **hoja de trabajo** guarda todo lo que se hizo.',
      'Corrige con **línea simple, firma, fecha y motivo**; no borres.',
      'El **certificado** resume y se firma con responsabilidad.',
    ],
    referencias: [R.res3619, R.trs957],
    keywords: ['certificado de análisis', 'hoja de trabajo analítico', 'revisión de resultados laboratorio', 'correcciones en registros', 'informe de análisis'],
  },
  {
    titulo: 'Principios ALCOA+ en el laboratorio',
    unidad: UNIDAD,
    duracion: 25,
    gancho: {
      titulo: 'El dato que se escribió el lunes',
      texto: 'Un inspector pregunta por un peso anotado a las 10:15 del viernes. El sistema de la balanza dice que se pesó a las 14:40. ¿Qué dato es el real? El registro no miente: dice a qué hora alguien quiso escribir. **ALCOA+** es la palabra que resume cómo debe ser un dato para que se pueda confiar en él, en papel o en computador.',
    },
    objetivos: [
      'Explicar cada principio ALCOA+ con ejemplos de laboratorio.',
      'Reconocer prácticas que lo violan.',
      'Aplicar ALCOA+ en registros en papel y electrónicos.',
    ],
    conceptos: [
      { icono: 'Fingerprint', termino: 'ALCOA', definicion: 'Atribuible, legible, contemporáneo, original y exacto: los cinco principios básicos de un dato confiable.' },
      { icono: 'Sparkles', termino: 'ALCOA+', definicion: 'Agrega: completo, coherente, duradero y disponible.' },
      { icono: 'Database', termino: 'Metadatos', definicion: 'Información que da sentido al dato: quién, cuándo, con qué equipo y qué cambios hubo.' },
    ],
    mapa: {
      centro: 'ALCOA+',
      ramas: [
        { titulo: 'ALCOA', icono: 'Fingerprint', nodos: ['Atribuible', 'Legible', 'Contemporáneo', 'Original', 'Exacto'] },
        { titulo: 'El «más»', icono: 'Sparkles', nodos: ['Completo', 'Coherente', 'Duradero', 'Disponible'] },
        { titulo: 'En papel', icono: 'FileText', nodos: ['Cuadernos foliados', 'Tinta', 'Correcciones visibles'] },
        { titulo: 'En electrónico', icono: 'Cpu', nodos: ['Usuario propio', 'Pista de auditoría', 'Copia de seguridad'] },
      ],
    },
    secciones: [
      {
        titulo: 'Nueve palabras, un solo objetivo',
        parrafos: [
          'La guía **PIC/S PI 041-1** pide que los datos sean **atribuibles** (se sabe quién los hizo), **legibles**, **contemporáneos** (anotados cuando ocurren), **originales** (o copias verificadas) y **exactos**; y agrega que sean **completos** (todos, no solo los que convienen), **coherentes** (el orden y las fechas tienen sentido), **duraderos** (resisten el tiempo) y **disponibles** (se pueden revisar cuando se necesitan). Juntas se llaman **ALCOA+**.',
          'Algunos ejemplos. **Atribuible**: usar la cuenta de otro rompe la regla. **Contemporáneo**: copiar los datos al final del turno es una invitación a equivocarse. **Original**: una captura no reemplaza el archivo del equipo. **Completo**: las inyecciones que no salieron bien también se guardan y se explican. **Disponible**: un dato que nadie puede abrir no sirve.',
        ],
      },
      {
        titulo: 'Papel y electrónico',
        parrafos: [
          'En papel: cuadernos **foliados**, tinta, sin hojas sueltas ni borrones, correcciones con línea simple, firma, fecha y motivo. Se evita usar **papelitos** de paso y copias no controladas, que se pierden sin dejar rastro. En electrónico: cada persona con su **propio usuario**, sin **compartir contraseñas**; la **hora** del sistema protegida; los **cambios** con motivo y registro; copias de seguridad **probadas**; y los administradores del sistema separados de quienes generan los datos.',
          'El principio vale igual para lo **tercerizado**: si un laboratorio externo produce tus datos, también debe garantizar su integridad y tú debes verificarlo. Y para la **revisión**: alguien mira los datos, incluidos los cambios, antes de aprobar.',
        ],
      },
    ],
    caso: {
      titulo: 'La cuenta compartida',
      contexto: 'Tres analistas usan la misma cuenta del HPLC para no perder tiempo. Aparece un resultado corregido y nadie recuerda quién lo hizo.',
      pregunta: '¿Qué principio se rompió y qué haces?',
      opciones: [
        { texto: 'Ninguno: el resultado está en el sistema.', correcta: false, retro: 'Sin cuentas propias no se sabe quién generó el dato.' },
        { texto: 'Atribuible: crear cuentas individuales, evaluar los resultados afectados y documentar la investigación.', correcta: true, retro: 'Correcto. La guía pide evitar contraseñas compartidas porque impiden saber quién actuó.' },
        { texto: 'Legible: imprimir en letra grande.', correcta: false, retro: 'El problema no es la legibilidad, sino la atribución.' },
      ],
    },
    errores: [
      { error: 'Anotar «después, con calma».', correccion: 'Registra en el momento; lo contemporáneo protege.' },
      { error: 'Guardar solo lo que sirve.', correccion: 'Conserva todo, incluso lo que falló, con su explicación.' },
      { error: 'Usar hojas sueltas.', correccion: 'Solo formatos controlados y foliados.' },
    ],
    comprueba: [
      { pregunta: '¿Qué significan las letras de ALCOA?', respuesta: 'Atribuible, legible, contemporáneo, original y exacto.' },
      { pregunta: '¿Qué agrega el «más»?', respuesta: 'Completo, coherente, duradero y disponible.' },
      { pregunta: '¿Por qué no se comparten las contraseñas?', respuesta: 'Porque impide saber quién realizó la actividad.' },
    ],
    resumen: [
      '**ALCOA+**: atribuible, legible, contemporáneo, original, exacto, **completo, coherente, duradero y disponible**.',
      'Vale para **papel y electrónico**, propio y tercerizado.',
      'Cuentas **propias**, datos **completos** y cambios **visibles**.',
    ],
    referencias: [R.pi041, R.res3619],
    keywords: ['alcoa', 'alcoa+ laboratorio', 'integridad de datos alcoa', 'principios alcoa', 'pics pi 041'],
  },
  {
    titulo: 'Registros electrónicos, pistas de auditoría y fallas típicas de integridad',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: 'La hora que cambió sola',
      texto: 'Al revisar un cromatograma, alguien nota que la fecha del archivo es posterior a la aprobación. El sistema no guardó nada más: la pista de auditoría estaba apagada «para que el equipo fuera más rápido». Apagar el registro de los cambios es como quitar las cámaras de un almacén: tal vez no pase nada, pero si pasa, nadie lo sabrá.',
    },
    objetivos: [
      'Describir los controles de un sistema computarizado en el laboratorio.',
      'Explicar qué es una pista de auditoría y cómo se revisa.',
      'Reconocer fallas típicas de integridad y prevenirlas.',
    ],
    conceptos: [
      { icono: 'Cpu', termino: 'Sistema computarizado', definicion: 'Programa, equipo y personas que reúnen, procesan, guardan o informan datos del laboratorio.' },
      { icono: 'Eye', termino: 'Pista de auditoría', definicion: 'Registro que muestra quién hizo qué, cuándo y, si se cambió, qué valor había antes.' },
      { icono: 'Lock', termino: 'Control de acceso', definicion: 'Reglas que definen quién puede ver, crear, cambiar o aprobar datos.' },
    ],
    mapa: {
      centro: 'Datos electrónicos',
      ramas: [
        { titulo: 'Controlar', icono: 'Lock', nodos: ['Usuarios propios', 'Perfiles', 'Administradores separados'] },
        { titulo: 'Registrar', icono: 'Eye', nodos: ['Pista activa', 'Motivo del cambio', 'Revisión con riesgo'] },
        { titulo: 'Proteger', icono: 'Database', nodos: ['Copia de seguridad probada', 'Hora protegida', 'Validación'] },
        { titulo: 'Fallas', icono: 'AlertTriangle', nodos: ['Borrar o rehacer', 'Apagar la pista', 'Compartir claves'] },
      ],
    },
    secciones: [
      {
        titulo: 'Los controles mínimos',
        parrafos: [
          'El manual de BPL pide, para las computadoras y equipos que reúnen o procesan datos: **programas validados** o verificados para su uso; procedimientos que protejan la **integridad y la confidencialidad**; protección contra el **acceso no autorizado** y evidencia de cualquier **enmienda**; mantenimiento; control de los **cambios** de información, y **copias de seguridad** regulares y **recuperables**. La guía PIC/S agrega que los usuarios con permisos altos, como los administradores, no deberían hacer tareas rutinarias y deberían ser **independientes** de quienes generan los datos.',
          'Los cambios de resultados, como una **integración manual** o un reproceso, se hacen de forma **aprobada y controlada**. Y los programas no se usan con funciones que permitan **apagar** lo que protege el dato; si un control se puede apagar, alguien lo hará.',
        ],
      },
      {
        titulo: 'La pista de auditoría y las fallas más comunes',
        parrafos: [
          'Una pista de auditoría **activa** registra quién hizo qué, cuándo y por qué. Debe **revisarse** como parte de la revisión rutinaria de los datos, con una frecuencia y responsables definidos según el **riesgo**, mirando sobre todo cambios y modificaciones de datos. Los datos originales, con sus metadatos y la pista, se conservan con la misma protección.',
          'Fallas que se repiten en los laboratorios: **cuentas compartidas**; fechas del sistema modificables; pistas **apagadas**; datos **borrados** o ensayos «de prueba» que se repiten hasta que dan bien; solo se guarda el resultado final; copias de seguridad que **nunca se probaron**; registros en hojas sueltas. Casi todas se previenen con pocas reglas, entrenamiento y una cultura donde **reportar un error** es mejor que ocultarlo.',
        ],
      },
    ],
    caso: {
      titulo: 'El reproceso silencioso',
      contexto: 'Al comparar la pista, se ve que un pico se reintegró manualmente antes de aprobar el resultado, sin motivo escrito.',
      pregunta: '¿Qué corresponde?',
      opciones: [
        { texto: 'Aceptarlo si el resultado final cumple.', correcta: false, retro: 'El cumplimiento no justifica un cambio sin control ni registro.' },
        { texto: 'Investigar quién, cuándo y por qué, evaluar el impacto y revisar las reglas de integración, documentando todo.', correcta: true, retro: 'Correcto. Los cambios deben ser aprobados y registrados.' },
        { texto: 'Borrar la pista para evitar problemas.', correcta: false, retro: 'Sería destruir evidencia y agravar el hallazgo.' },
      ],
    },
    errores: [
      { error: 'Apagar la pista «para ganar velocidad».', correccion: 'Manténla activa y revisa según el riesgo.' },
      { error: 'Confiar en copias que nunca se probaron.', correccion: 'Prueba la recuperación de vez en cuando y regístrala.' },
      { error: 'Hacer de todo con permisos de administrador.', correccion: 'Separa administrador y usuario.' },
    ],
    comprueba: [
      { pregunta: '¿Qué registra una pista de auditoría?', respuesta: 'Quién hizo qué, cuándo y, si cambió algo, qué valor había antes.' },
      { pregunta: '¿Con qué criterio se define la frecuencia de revisión de la pista?', respuesta: 'Con una evaluación de riesgo según el valor del dato.' },
      { pregunta: '¿Por qué los administradores no deben hacer tareas rutinarias?', respuesta: 'Para que no tengan interés en el resultado ni la capacidad de alterar lo que generan.' },
    ],
    resumen: [
      'Controles: **accesos, validación, cambios y copias probadas**.',
      'La **pista de auditoría** se mantiene activa y se **revisa** según el riesgo.',
      'Las fallas típicas se previenen con **reglas simples** y cultura de reporte.',
    ],
    referencias: [R.pi041, R.res3619],
    keywords: ['pista de auditoría', 'audit trail', 'registros electrónicos laboratorio', 'integridad de datos', 'fallas de integridad de datos'],
  },
];
