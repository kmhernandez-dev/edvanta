/**
 * Unidad 3. Investigación de causa raíz y error humano (8 clases).
 */
import { R } from './refs.mjs';

const UNIDAD = 'Unidad 3. Investigación de causa raíz y error humano';

export default [
  {
    titulo: 'Introducción a la unidad: investigar para encontrar causas, no culpables',
    unidad: UNIDAD,
    duracion: 20,
    gancho: {
      titulo: 'La misma desviación, otro operario',
      texto: '«Causa raíz: el operario no siguió el procedimiento. Acción: llamado de atención y reentrenamiento.» Tres meses después, la misma desviación se repite en el mismo paso, con otra persona. La primera investigación encontró a alguien a quien señalar, pero no encontró la causa. Esta unidad enseña a investigar con método para llegar a lo que de verdad hay que cambiar: el proceso, el procedimiento, el equipo o el sistema que hicieron posible el error.',
    },
    objetivos: [
      'Diferenciar causa directa, causas contribuyentes y causa raíz.',
      'Explicar qué exigen ICH Q10 y las GMP europeas sobre el análisis de causa raíz.',
      'Reconocer por qué una investigación centrada en la persona se detiene demasiado pronto.',
    ],
    conceptos: [
      { icono: 'Crosshair', termino: 'Causa directa', definicion: 'El hecho inmediato que produjo el problema, por ejemplo, un paso omitido o un parámetro fuera de rango.' },
      { icono: 'Layers', termino: 'Causa contribuyente', definicion: 'Condición que favoreció el problema o aumentó su probabilidad sin producirlo por sí sola.' },
      { icono: 'Target', termino: 'Causa raíz', definicion: 'La causa más profunda, dentro del control de la organización, que al eliminarse evita que el problema se repita.' },
    ],
    mapa: {
      centro: 'Investigar causas',
      ramas: [
        { titulo: 'Definir el problema', icono: 'FileSearch', nodos: ['Hechos verificados', 'Alcance', 'Desde cuándo ocurre'] },
        { titulo: 'Buscar causas', icono: 'Search', nodos: ['Herramientas estructuradas', 'Equipo multidisciplinario', 'Evidencia'] },
        { titulo: 'Verificar', icono: 'FlaskConical', nodos: ['Probar hipótesis', 'Descartar con datos', 'Causa más probable si no hay certeza'] },
        { titulo: 'Actuar', icono: 'Wrench', nodos: ['CAPA sobre la causa', 'Verificar la efectividad'] },
      ],
    },
    secciones: [
      {
        titulo: 'De la causa directa a la causa raíz',
        parrafos: [
          'Toda desviación tiene una **causa directa** visible: un paso omitido, un parámetro fuera de rango, un material equivocado. Detrás suele haber **causas contribuyentes** (una instrucción ambigua, una alarma que nadie atiende, presión de tiempo) y una **causa raíz**: la condición más profunda, que la organización controla, cuya eliminación evita la repetición. Corregir solo la causa directa deja intacto lo que la produjo.',
          '**ICH Q10** pide un **enfoque estructurado** para determinar la causa raíz, con un esfuerzo proporcional al riesgo. El capítulo 1 de las **GMP europeas** (1.4, xiv) es más preciso: exige un nivel apropiado de análisis de causa raíz; si la causa verdadera no puede determinarse, se deben considerar y abordar las **causas más probables**; y cuando se sospecha **error humano**, debe **justificarse** después de descartar fallas de proceso, procedimiento o sistema.',
        ],
      },
      {
        titulo: 'Causas, no culpables',
        parrafos: [
          'La guía **HSG48** del Health and Safety Executive del Reino Unido lo dice sin rodeos: muchos accidentes se atribuyen a la acción u omisión de quien estaba haciendo el trabajo, una respuesta **miope** que ignora las fallas de fondo, usualmente arraigadas en el diseño, la gestión y la toma de decisiones de la organización. Distingue las **fallas activas**, que comete la persona en la operación y tienen efecto inmediato, de las **fallas latentes**, que vienen de decisiones lejanas en el tiempo: diseño deficiente, capacitación ineficaz, supervisión inadecuada, comunicación pobre o roles confusos.',
          'Una buena investigación reúne un **equipo multidisciplinario** (dueño del proceso, calidad, quienes estaban en el evento, mantenimiento o laboratorio según el caso), trabaja con **evidencia** y usa herramientas que verás en esta unidad: los 5 porqués, el diagrama de Ishikawa, el árbol de causas, el método Kepner-Tregoe, el análisis de cambios y el análisis de factores humanos. La pregunta que guía todo el trabajo no es «¿quién falló?», sino «¿qué permitió que esto pasara?».',
        ],
      },
    ],
    caso: {
      titulo: 'El procedimiento que no se siguió',
      contexto: 'Una investigación concluye que el operario omitió la verificación del tamiz antes de la molienda. El procedimiento lo pide en el paso 14 de 30, en una página aparte del registro de lote.',
      pregunta: '¿Cuál es la siguiente pregunta útil?',
      opciones: [
        { texto: '¿Qué sanción corresponde al operario?', correcta: false, retro: 'La sanción no cambia las condiciones que hicieron posible el error y desalienta el reporte.' },
        { texto: '¿Por qué el paso se omitió: el formato lo hace fácil de saltar, hubo interrupciones o presión de tiempo, y por qué el sistema no detectó la omisión?', correcta: true, retro: 'Correcto. Así se buscan causas de proceso, procedimiento y sistema, como exigen las GMP europeas antes de concluir error humano.' },
        { texto: '¿Cuántas veces debe reentrenarse al operario?', correcta: false, retro: 'El reentrenamiento no ataca el diseño del formato ni la falta de detección; lo verás en la última clase de la unidad.' },
      ],
    },
    errores: [
      { error: 'Detener la investigación en la persona.', correccion: 'Pregunta qué condiciones del trabajo, el procedimiento o el sistema hicieron posible el error.' },
      { error: 'Confundir la causa directa con la causa raíz.', correccion: 'Sigue la cadena hasta una causa controlable cuya eliminación evite la repetición.' },
      { error: 'Investigar en solitario y sin evidencia.', correccion: 'Forma un equipo multidisciplinario y verifica cada hipótesis con datos.' },
    ],
    comprueba: [
      { pregunta: '¿Qué exigen las GMP europeas cuando la causa verdadera no puede determinarse?', respuesta: 'Considerar y abordar las causas más probables.' },
      { pregunta: '¿Qué diferencia hay entre fallas activas y latentes según HSG48?', respuesta: 'Las activas las comete la persona en la operación con efecto inmediato; las latentes vienen de decisiones lejanas como diseño, capacitación o supervisión.' },
      { pregunta: '¿Qué pregunta guía una investigación?', respuesta: '¿Qué permitió que esto pasara?, en lugar de ¿quién falló?' },
    ],
    resumen: [
      'Distingue **causa directa**, **contribuyentes** y **causa raíz**.',
      '**ICH Q10** y las **GMP europeas** exigen un análisis estructurado y justificar el **error humano**.',
      'Busca **fallas latentes** del sistema: la pregunta es qué permitió el error, no quién falló.',
    ],
    referencias: [R.ichQ10, R.euGmp1, R.hseHsg48],
    keywords: ['análisis de causa raíz', 'investigación de desviaciones', 'causa raíz farmacéutica', 'causa directa y causa raíz', 'investigación sin culpables'],
  },
  {
    titulo: 'Los 5 porqués',
    unidad: UNIDAD,
    duracion: 25,
    gancho: {
      titulo: 'Cinco preguntas hasta el sistema',
      texto: 'Las tabletas de un lote salen con variación de peso. ¿Por qué? Porque la tolva alimentó de forma irregular. ¿Por qué? Porque el granulado tenía demasiados finos. ¿Por qué? Porque la malla del molino estaba rota. ¿Por qué? Porque nadie la revisó antes de usarla. ¿Por qué? Porque el procedimiento de armado del molino no incluye esa verificación. La última respuesta no señala a nadie: señala un **vacío del sistema** que se puede cerrar. Esa es la promesa de los **5 porqués**, si se usan bien.',
    },
    objetivos: [
      'Aplicar la técnica de los 5 porqués a una desviación.',
      'Reconocer cuándo detenerse y cómo comprobar la lógica de la cadena.',
      'Identificar los límites de la técnica y combinarla con otras herramientas.',
    ],
    conceptos: [
      { icono: 'Route', termino: 'Cadena causal', definicion: 'Secuencia de causas y efectos que une el problema observado con su causa raíz.' },
      { icono: 'FileCheck', termino: 'Respuesta verificada', definicion: 'Cada «porque» debe sostenerse con un hecho comprobado (registro, dato, observación), no con una suposición.' },
      { icono: 'Flag', termino: 'Punto de parada', definicion: 'Se llega cuando la causa está dentro del control de la organización y su eliminación evitaría que el problema se repita.' },
    ],
    mapa: {
      centro: 'Los 5 porqués',
      ramas: [
        { titulo: 'Cómo se usa', icono: 'Repeat', nodos: ['Problema concreto', 'Preguntar por qué', 'Responder con hechos'] },
        { titulo: 'Dónde parar', icono: 'Flag', nodos: ['Causa controlable', 'Falla del sistema', 'Prueba de la lógica inversa'] },
        { titulo: 'Límites', icono: 'AlertTriangle', nodos: ['Una sola cadena', 'Depende del conocimiento del equipo', 'Tiende a terminar en una persona'] },
        { titulo: 'Buenas prácticas', icono: 'CheckCircle2', nodos: ['Ramificar si hay varias causas', 'Verificar cada respuesta', 'Combinar con Ishikawa'] },
      ],
    },
    secciones: [
      {
        titulo: 'Cómo se usa',
        parrafos: [
          'La técnica, popularizada por el sistema de producción de Toyota, consiste en preguntar «¿por qué?» de forma sucesiva, a partir de un **enunciado concreto** del problema, hasta llegar a una causa sobre la que se pueda actuar. El número cinco es una guía, no una regla: a veces bastan tres preguntas y a veces se necesitan siete. Lo importante es que cada respuesta sea un **hecho verificado** con registros, datos u observación, y no la opinión más popular de la reunión.',
          'Dos comprobaciones ayudan. La primera es el **punto de parada**: la cadena termina cuando se llega a una causa que la organización controla (un procedimiento, un diseño, un sistema de verificación) y cuya eliminación evitaría la repetición. La segunda es la **lógica inversa**: se lee la cadena desde la causa hacia el problema usando «por lo tanto»; si algún eslabón no se sigue del anterior, falta una causa o sobra una suposición.',
        ],
      },
      {
        titulo: 'Límites y cómo superarlos',
        parrafos: [
          'Los 5 porqués siguen **una sola cadena**, pero muchos problemas tienen varias causas que actúan juntas. Dependen del **conocimiento** del equipo: si nadie sabe cómo se comporta el granulado, la cadena se desvía. Y tienden a detenerse en la respuesta más cómoda, casi siempre una persona («no revisó», «no se dio cuenta»). Por eso las GMP europeas exigen justificar el error humano tras descartar fallas de proceso, procedimiento o sistema: en los 5 porqués, eso significa preguntar **un porqué más** cada vez que aparece una persona.',
          'En la práctica: **ramifica** la cadena cuando una respuesta tiene dos causas posibles; usa el **diagrama de Ishikawa** para generar candidatos y los 5 porqués para profundizar en los que la evidencia respalda; y pasa a un **árbol de causas** cuando varias condiciones deben coincidir. Para desviaciones menores, los 5 porqués bien documentados pueden ser suficientes, en línea con el principio de ICH Q10 de un esfuerzo **proporcional al riesgo**.',
        ],
      },
    ],
    caso: {
      titulo: 'Los estuches de la versión anterior',
      contexto: 'Un lote se empacó con estuches de una versión anterior del arte. El análisis llega a: «el auxiliar de bodega despachó la versión vieja porque estaba en la misma ubicación que la nueva».',
      pregunta: '¿Dónde está el punto de parada?',
      opciones: [
        { texto: 'Ahí: el auxiliar debió verificar la versión.', correcta: false, retro: 'Termina en una persona; falta preguntar por qué la versión obsoleta seguía disponible.' },
        { texto: 'Un porqué más: la versión anterior seguía en bodega porque el control de cambios del arte no incluía retirar y destruir el inventario obsoleto.', correcta: true, retro: 'Correcto. La Resolución 1160 (14.22) exige destruir el material de envase impreso desactualizado y registrar su destino; el vacío estaba en el control de cambios.' },
        { texto: 'En el proveedor de estuches, por imprimir dos versiones.', correcta: false, retro: 'El proveedor imprimió lo que se le pidió en cada momento; la causa está en la gestión interna del cambio.' },
      ],
    },
    errores: [
      { error: 'Responder con suposiciones.', correccion: 'Sostén cada «porque» con un registro, un dato o una observación.' },
      { error: 'Detenerse en una persona.', correccion: 'Pregunta un porqué más hasta llegar a una causa del sistema.' },
      { error: 'Forzar una sola cadena cuando hay varias causas.', correccion: 'Ramifica o usa un árbol de causas.' },
    ],
    comprueba: [
      { pregunta: '¿Cuándo se detiene la cadena de porqués?', respuesta: 'Cuando se llega a una causa controlable por la organización cuya eliminación evitaría la repetición.' },
      { pregunta: '¿Qué es la prueba de la lógica inversa?', respuesta: 'Leer la cadena desde la causa hacia el problema con «por lo tanto» para comprobar que cada eslabón se sigue del anterior.' },
      { pregunta: '¿Cuál es el principal límite de la técnica?', respuesta: 'Sigue una sola cadena y depende del conocimiento del equipo; tiende a terminar en una persona.' },
    ],
    resumen: [
      'Pregunta **por qué** hasta una causa **controlable**; cada respuesta, con **evidencia**.',
      'Comprueba con la **lógica inversa** y pregunta un porqué más cuando aparezca una persona.',
      '**Ramifica** o combina con Ishikawa y árbol de causas cuando hay varias causas.',
    ],
    referencias: [R.euGmp1, R.ichQ10, R.res1160],
    keywords: ['5 porqués', 'técnica de los 5 porqués', 'cinco porqués ejemplo', 'análisis de causa raíz 5 porqués', '5 whys en español'],
  },
  {
    titulo: 'Diagrama de Ishikawa con las 6M',
    unidad: UNIDAD,
    duracion: 25,
    gancho: {
      titulo: 'Todos tienen una teoría',
      texto: 'Un jarabe no estéril sale con recuento microbiano por encima del límite. En la reunión, cada uno tiene su explicación: el agua, la materia prima, la limpieza, el operario nuevo. Si se discute así, gana quien habla más fuerte. El **diagrama de Ishikawa** ordena las teorías en categorías, para que ninguna se olvide y para que cada una se convierta en una hipótesis que se pueda comprobar.',
    },
    objetivos: [
      'Construir un diagrama de Ishikawa con las 6M.',
      'Usar el diagrama para generar y organizar hipótesis con el equipo.',
      'Convertir el diagrama en un plan de verificación.',
    ],
    conceptos: [
      { icono: 'GitBranch', termino: 'Diagrama de causa y efecto', definicion: 'También llamado de Ishikawa o espina de pescado; ICH Q9 lo incluye entre los métodos básicos para facilitar la gestión de riesgos.' },
      { icono: 'Layers', termino: '6M', definicion: 'Categorías de causas: mano de obra, método, máquina, material, medición y medio ambiente.' },
      { icono: 'Lightbulb', termino: 'Hipótesis', definicion: 'Causa candidata que se formula de manera que pueda comprobarse o descartarse con evidencia.' },
    ],
    mapa: {
      centro: 'Ishikawa con las 6M',
      ramas: [
        { titulo: 'Mano de obra', icono: 'Users', nodos: ['Competencia', 'Carga y turnos', 'Comunicación'] },
        { titulo: 'Método', icono: 'FileText', nodos: ['Procedimiento', 'Instrucciones de lote', 'Secuencia y tiempos'] },
        { titulo: 'Máquina', icono: 'Settings', nodos: ['Equipos', 'Mantenimiento', 'Calibración'] },
        { titulo: 'Material', icono: 'Package', nodos: ['Materias primas', 'Agua', 'Envases'] },
        { titulo: 'Medición', icono: 'Ruler', nodos: ['Método analítico', 'Muestreo', 'Instrumentos'] },
        { titulo: 'Medio ambiente', icono: 'Thermometer', nodos: ['Temperatura y humedad', 'Limpieza de áreas', 'Aire y presiones'] },
      ],
    },
    secciones: [
      {
        titulo: 'Cómo se construye',
        parrafos: [
          'El diagrama lleva el nombre de **Kaoru Ishikawa**, uno de los referentes del control total de calidad en Japón, y por su forma también se le llama **espina de pescado**. En la cabeza se escribe el **efecto**: un enunciado concreto del problema («recuento de aerobios mesófilos de 2.300 UFC/mL en el lote X, límite 100»), no una categoría vaga como «problema microbiológico». Las espinas principales son las **6M**: mano de obra, método, máquina, material, medición y medio ambiente.',
          'El equipo, con personas que conocen el proceso, propone causas posibles en cada categoría y las va desglosando en subcausas. Conviene evitar palabras vacías («mala limpieza») y escribir causas específicas («tiempo de espera del tanque limpio mayor al validado»). **ICH Q9** incluye los diagramas de causa y efecto entre los métodos básicos para facilitar la gestión de riesgos: son una herramienta para **ordenar el pensamiento**, no una prueba.',
        ],
      },
      {
        titulo: 'Del diagrama a la verificación',
        parrafos: [
          'Un Ishikawa terminado es una lista de **posibles** causas. El siguiente paso es convertirlo en un **plan de verificación**: para cada hipótesis plausible, qué evidencia la confirmaría o la descartaría, quién la busca y qué resultado se obtuvo. En el jarabe: resultados del sistema de agua en esas fechas, análisis de la materia prima y de su proveedor, registros de limpieza y tiempos de espera, monitoreo ambiental, técnica de muestreo y desempeño del método.',
          'Errores frecuentes: llenar todas las espinas solo para que el diagrama se vea completo; hacerlo una sola persona; mezclar síntomas con causas; y escribir «error humano» en mano de obra sin preguntar qué lo provocó. Las ramas que sobreviven a la verificación se profundizan con los **5 porqués** o con un **árbol de causas**. El informe debe mostrar las hipótesis **descartadas** y por qué: así se demuestra que la investigación fue amplia.',
        ],
      },
    ],
    caso: {
      titulo: 'El jarabe contaminado',
      contexto: 'El sistema de agua tuvo resultados dentro de límites ese mes. El lote de sacarosa es nuevo y de otro proveedor aprobado. El tanque de fabricación quedó limpio un viernes y se usó el martes.',
      pregunta: '¿Cómo avanzas?',
      opciones: [
        { texto: 'Concluir que fue el agua, porque es la causa más común.', correcta: false, retro: 'La frecuencia general no es evidencia del caso; los datos del agua de ese mes no la respaldan.' },
        { texto: 'Usar el Ishikawa para listar hipótesis y verificar con datos: análisis microbiológico de la sacarosa nueva, tiempo de espera del tanque frente a lo validado, monitoreo ambiental y muestreo.', correcta: true, retro: 'Correcto. Dos hipótesis tienen indicios (material nuevo y tiempo de espera del tanque) y deben comprobarse antes de concluir.' },
        { texto: 'Atribuirlo al operario nuevo y reentrenarlo.', correcta: false, retro: 'No hay evidencia que lo vincule y el reentrenamiento no atacaría las otras hipótesis.' },
      ],
    },
    errores: [
      { error: 'Escribir un efecto vago en la cabeza del diagrama.', correccion: 'Enuncia el problema con datos concretos: qué, cuánto, qué lote.' },
      { error: 'Tratar el diagrama como conclusión.', correccion: 'Conviértelo en un plan de verificación de hipótesis.' },
      { error: 'No documentar las hipótesis descartadas.', correccion: 'Registra qué se descartó y con qué evidencia.' },
    ],
    comprueba: [
      { pregunta: '¿Cuáles son las 6M?', respuesta: 'Mano de obra, método, máquina, material, medición y medio ambiente.' },
      { pregunta: '¿Qué dice ICH Q9 sobre los diagramas de causa y efecto?', respuesta: 'Que son uno de los métodos básicos para facilitar la gestión de riesgos.' },
      { pregunta: '¿Qué sigue después de construir el diagrama?', respuesta: 'Un plan de verificación: evidencia, responsable y resultado para cada hipótesis plausible.' },
    ],
    resumen: [
      'El **Ishikawa** ordena las causas posibles en las **6M** a partir de un efecto concreto.',
      'Es una herramienta para **pensar**, no una prueba: cada causa es una **hipótesis**.',
      'Conviértelo en un **plan de verificación** y documenta lo descartado.',
    ],
    referencias: [R.ichQ9, R.euGmp1, R.ichQ10],
    keywords: ['diagrama de ishikawa', 'ishikawa 6m', 'espina de pescado', 'diagrama causa efecto ejemplo', 'ishikawa industria farmacéutica'],
  },
  {
    titulo: 'Árbol de causas y verificación de hipótesis',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: 'Dos causas que solo juntas fallan',
      texto: 'Un llenado de viales tuvo una tasa de rechazo por partículas tres veces mayor que la habitual. Se cambió el lote de tapones y el problema siguió; se ajustó el vibrador de la tolva y siguió. Solo cuando el equipo dibujó un **árbol de causas** vio que el problema aparecía cuando coincidían las dos condiciones. Una cadena de porqués no lo habría mostrado. El árbol representa causas que actúan **juntas** o **por separado**, y obliga a **verificar** cada rama con evidencia.',
    },
    objetivos: [
      'Construir un árbol de causas con lógica Y / O.',
      'Formular hipótesis comprobables con una predicción explícita.',
      'Verificar y clasificar causas, y manejar las investigaciones sin causa confirmada.',
    ],
    conceptos: [
      { icono: 'Network', termino: 'Árbol de fallas (FTA)', definicion: 'Herramienta descrita en ICH Q9 que parte de la falla y combina sus causas en niveles con operadores lógicos (Y, O), representando cadenas causales.' },
      { icono: 'Lightbulb', termino: 'Hipótesis comprobable', definicion: 'Causa candidata acompañada de una predicción: si es la causa, deberíamos observar tal cosa en los datos o en una prueba.' },
      { icono: 'Scale', termino: 'Causa más probable', definicion: 'Conclusión aceptada por las GMP europeas cuando la causa verdadera no puede determinarse; debe abordarse con CAPA y vigilarse.' },
    ],
    mapa: {
      centro: 'Árbol de causas',
      ramas: [
        { titulo: 'Construir', icono: 'Network', nodos: ['Evento en la cima', 'Causas por niveles', 'Operadores Y / O'] },
        { titulo: 'Formular hipótesis', icono: 'Lightbulb', nodos: ['Comprobables', 'Con predicción', 'Con los datos necesarios'] },
        { titulo: 'Verificar', icono: 'FlaskConical', nodos: ['Datos históricos', 'Comparar afectados y no afectados', 'Pruebas controladas'] },
        { titulo: 'Concluir', icono: 'ClipboardCheck', nodos: ['Confirmada', 'Probable', 'Descartada'] },
      ],
    },
    secciones: [
      {
        titulo: 'Cómo se construye el árbol',
        parrafos: [
          '**ICH Q9** describe el análisis por árbol de fallas (FTA, por sus siglas en inglés, basado en la norma IEC 61025) como un enfoque que parte de la **falla** y combina sus causas identificando **cadenas causales**; los resultados se representan como un árbol en el que, en cada nivel, las combinaciones se describen con **operadores lógicos** (Y, O). Entre sus usos señala establecer el camino hacia la causa raíz, **investigar quejas o desviaciones** y asegurar que la mejora resuelva el problema **sin crear otro**.',
          'En la cima va el **evento**. Debajo, las condiciones que pueden producirlo. Si basta **una** de ellas, se unen con **O** y cada una debe atenderse. Si deben **coincidir**, se unen con **Y**, y eliminar cualquiera rompe la cadena (aunque conviene atender todas). Se baja nivel por nivel hasta causas sobre las que se pueda actuar. El árbol depende del conocimiento del proceso, por eso se construye en equipo y se revisa a medida que llegan datos.',
        ],
      },
      {
        titulo: 'Verificar hipótesis',
        parrafos: [
          'Cada rama del árbol es una **hipótesis**. Para que sea útil, se formula con una **predicción**: «si el tapón nuevo contribuye, los rechazos deberían concentrarse en los lotes llenados con ese lote de tapones». Luego se busca la evidencia: datos históricos, comparación entre lotes **afectados y no afectados**, revisión de registros, pruebas controladas o análisis del material. Conviene buscar también la evidencia que **refutaría** la hipótesis, para no caer en el sesgo de confirmación.',
          'Al final, cada causa se clasifica como **confirmada**, **probable** o **descartada**, y el informe muestra la evidencia de cada decisión. Si ninguna causa se confirma, las GMP europeas (capítulo 1, 1.4 xiv) piden considerar y abordar las **causas más probables**. Esa conclusión debe ir acompañada de CAPA proporcionales y de una vigilancia que permita confirmar o corregir la hipótesis con el tiempo.',
        ],
      },
    ],
    caso: {
      titulo: 'Partículas en los viales',
      contexto: 'Los datos muestran que los rechazos altos ocurrieron solo en lotes que combinaban el lote nuevo de tapones con el ajuste del vibrador. Con cada condición por separado, la tasa fue normal.',
      pregunta: '¿Qué concluyes y qué haces?',
      opciones: [
        { texto: 'La causa es el lote de tapones: rechazarlo resuelve el problema.', correcta: false, retro: 'Los datos muestran una combinación (Y); actuar solo sobre los tapones deja vigente el mecanismo con futuros lotes de tapones.' },
        { texto: 'Es una combinación (Y): confirmar el mecanismo, actuar sobre ambas condiciones y verificar la tasa de rechazo en los lotes siguientes.', correcta: true, retro: 'Correcto. El árbol muestra la lógica, la verificación la confirma y la CAPA ataca ambas ramas.' },
        { texto: 'Es error humano en la inspección visual.', correcta: false, retro: 'Los datos explican el aumento sin necesidad de suponer un error de inspección; concluirlo sin evidencia es justo lo que las GMP piden evitar.' },
      ],
    },
    errores: [
      { error: 'Representar como una sola cadena lo que son causas combinadas.', correccion: 'Usa operadores Y / O para reflejar cómo actúan las causas.' },
      { error: 'Formular hipótesis que no se pueden comprobar.', correccion: 'Escribe la predicción y los datos que la confirmarían o refutarían.' },
      { error: 'Cerrar sin causa y sin decirlo.', correccion: 'Declara la causa más probable, aplica CAPA proporcionales y vigila.' },
    ],
    comprueba: [
      { pregunta: '¿Qué operadores usa el árbol de fallas según ICH Q9?', respuesta: 'Operadores lógicos como Y y O.' },
      { pregunta: '¿Qué diferencia hay entre una unión Y y una unión O?', respuesta: 'Con Y las causas deben coincidir; con O basta cualquiera de ellas.' },
      { pregunta: '¿Qué hacer si ninguna causa se confirma?', respuesta: 'Considerar y abordar las causas más probables, con CAPA proporcionales y vigilancia (GMP europeas, 1.4 xiv).' },
    ],
    resumen: [
      'El **árbol de causas** representa causas que actúan **juntas (Y)** o **por separado (O)**.',
      'Cada rama es una **hipótesis con predicción**, verificada con evidencia.',
      'Clasifica en **confirmada, probable o descartada**; sin certeza, aborda la **más probable**.',
    ],
    referencias: [R.ichQ9, R.euGmp1, R.ichQ10],
    keywords: ['árbol de causas', 'análisis de árbol de fallas', 'fta análisis', 'verificación de hipótesis causa raíz', 'árbol de causas ejemplo'],
  },
  {
    titulo: 'Método Kepner-Tregoe de análisis de problemas',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: 'Los «solo» son pistas',
      texto: 'Aparecen puntos negros en las tabletas de un producto. Pero solo en los lotes de la línea 2, solo desde marzo, solo en el turno de la noche y solo en la cara superior de la tableta. Cada «solo» es una pista. El **método Kepner-Tregoe** convierte esas pistas en una especificación precisa del problema y obliga a que la causa propuesta explique a la vez dónde **está** el problema y dónde **no está**.',
    },
    objetivos: [
      'Describir los pasos del análisis de problemas de Kepner-Tregoe.',
      'Especificar un problema en sus cuatro dimensiones con la comparación es / no es.',
      'Probar causas posibles contra la especificación usando distinciones y cambios.',
    ],
    conceptos: [
      { icono: 'FileText', termino: 'Especificación del problema', definicion: 'Descripción del problema en cuatro dimensiones: qué, dónde, cuándo y magnitud, comparando lo que es con lo que podría ser y no es.' },
      { icono: 'Split', termino: 'Distinción', definicion: 'Lo que es propio o diferente del grupo afectado frente al grupo no afectado.' },
      { icono: 'Shuffle', termino: 'Cambio', definicion: 'Lo que se modificó en una distinción o alrededor de ella, y cuándo; suele ser la llave de la causa.' },
    ],
    mapa: {
      centro: 'Kepner-Tregoe',
      ramas: [
        { titulo: 'Enunciar', icono: 'FileText', nodos: ['Objeto y defecto', 'Un problema a la vez'] },
        { titulo: 'Especificar', icono: 'ClipboardList', nodos: ['Qué', 'Dónde', 'Cuándo', 'Magnitud'] },
        { titulo: 'Comparar', icono: 'Split', nodos: ['Es / No es', 'Distinciones', 'Cambios'] },
        { titulo: 'Probar', icono: 'FlaskConical', nodos: ['Causas posibles', 'Contra la especificación', 'Verificar la causa real'] },
      ],
    },
    secciones: [
      {
        titulo: 'Origen y pasos',
        parrafos: [
          'El método lo desarrollaron **Charles Kepner** y **Benjamin Tregoe**, que lo publicaron en el libro *The Rational Manager* (1965). Incluye varios procesos de pensamiento (evaluar situaciones, analizar problemas, tomar decisiones y anticipar problemas potenciales); para investigar desviaciones se usa el **análisis de problemas**, que parte de una idea simple: si algo funcionaba y dejó de funcionar, algo **cambió**.',
          'Los pasos: **enunciar** el problema (un objeto y su defecto: «tabletas del producto X con puntos negros»); **especificarlo** en cuatro dimensiones, **qué** (objeto y defecto), **dónde** (en la planta y en el objeto), **cuándo** (primera vez, patrón, momento del proceso) y **magnitud** (cuántos, cuánto, tendencia), registrando para cada una lo que **es** y lo que **no es** aunque podría serlo; identificar las **distinciones** de lo que es frente a lo que no es; identificar los **cambios** en esas distinciones; formular **causas posibles** a partir de distinciones y cambios; **probar** cada causa contra la especificación; y **verificar** la causa real en la práctica.',
        ],
      },
      {
        titulo: 'La prueba que lo hace poderoso',
        parrafos: [
          'La fortaleza del método está en la **prueba contra la especificación**: una causa candidata solo sobrevive si explica **todo** lo que es y **todo** lo que no es. «La grasa de los punzones» explica puntos negros, pero ¿explica que solo ocurra en la línea 2, solo de noche y solo en la cara superior? Si no, se descarta o se refina. Así se evita saltar a la causa favorita del equipo.',
          'Funciona mejor cuando el problema tiene un **inicio identificable** y hay un grupo de comparación sin el problema; en problemas crónicos, presentes desde siempre, las distinciones son menos claras. Necesita **datos** reales (genealogía de lotes, registros de turnos, mantenimiento) y no recuerdos. Kepner-Tregoe es una metodología comercial con su propia formación, pero su lógica de comparación es/no es se ha vuelto de uso general y responde a lo que piden ICH Q10 y las GMP europeas: un **enfoque estructurado** de análisis de causa raíz.',
        ],
      },
    ],
    caso: {
      titulo: 'Puntos negros solo de noche',
      contexto: 'La especificación muestra: es en la línea 2, no en la línea 1; es desde marzo, no antes; es en el turno de la noche, no en el del día; es en la cara superior, no en la inferior. En marzo se instaló en la línea 2 un juego nuevo de punzones superiores, y la lubricación de rutina se hace al inicio del turno de la noche.',
      pregunta: '¿Qué causa posible resiste la prueba?',
      opciones: [
        { texto: 'Un lote contaminado de materia prima.', correcta: false, retro: 'No explica por qué la línea 1, con la misma materia prima, no tiene el problema, ni por qué solo la cara superior.' },
        { texto: 'Exceso de lubricante en los punzones superiores nuevos de la línea 2 tras la lubricación del turno de la noche.', correcta: true, retro: 'Correcto. Explica la línea, la fecha, el turno y la cara; ahora hay que verificarla en la práctica.' },
        { texto: 'Error del operario del turno de la noche.', correcta: false, retro: 'No explica la cara superior ni el inicio en marzo, y no se apoya en ninguna distinción concreta.' },
      ],
    },
    errores: [
      { error: 'Especificar solo lo que es.', correccion: 'Registra también lo que no es: la comparación es la que revela las distinciones.' },
      { error: 'Aceptar una causa que explica solo parte de la especificación.', correccion: 'Exige que explique todo lo que es y todo lo que no es.' },
      { error: 'Llenar la especificación con recuerdos.', correccion: 'Usa datos: genealogía de lotes, turnos, mantenimiento y cambios.' },
    ],
    comprueba: [
      { pregunta: '¿Cuáles son las cuatro dimensiones de la especificación?', respuesta: 'Qué, dónde, cuándo y magnitud.' },
      { pregunta: '¿Qué condición debe cumplir una causa posible para sobrevivir?', respuesta: 'Explicar todo lo que es y todo lo que no es en la especificación.' },
      { pregunta: '¿Cuándo funciona mejor el método?', respuesta: 'Cuando el problema tiene un inicio identificable y existe un grupo de comparación sin el problema.' },
    ],
    resumen: [
      '**Kepner-Tregoe**: enunciar, especificar (**qué, dónde, cuándo, magnitud**), comparar, probar y verificar.',
      'La comparación **es / no es** revela **distinciones** y **cambios**.',
      'Una causa sobrevive solo si explica **todo** lo que es y lo que no es.',
    ],
    referencias: [R.euGmp1, R.ichQ10, R.ichQ9],
    keywords: ['método kepner tregoe', 'kepner tregoe análisis de problemas', 'kepner tregoe ejemplo', 'es no es análisis', 'análisis de problemas kt'],
  },
  {
    titulo: 'Análisis de cambios y matriz Es / No es',
    unidad: UNIDAD,
    duracion: 25,
    gancho: {
      titulo: '«Aquí no ha cambiado nada»',
      texto: 'La disolución de un producto empezó a bajar en los lotes de junio. El supervisor insiste en que «no ha cambiado nada». Pero al revisar los registros aparecen un lote de excipiente de otra planta del proveedor, un mantenimiento mayor de la tableteadora y una versión nueva del procedimiento de granulación. Siempre cambia algo. El **análisis de cambios** busca de manera sistemática lo que la memoria olvida, y la **matriz es / no es** dice cuál de esos cambios explica el problema.',
    },
    objetivos: [
      'Construir una línea de tiempo de cambios a partir de los registros.',
      'Aplicar la matriz es / no es con datos de genealogía de lotes.',
      'Conectar el análisis con el control de cambios y la verificación de hipótesis.',
    ],
    conceptos: [
      { icono: 'CalendarClock', termino: 'Línea de tiempo de cambios', definicion: 'Ordenamiento cronológico de los cambios en materiales, equipos, métodos, personas y documentos, alineado con los resultados de los lotes.' },
      { icono: 'ClipboardList', termino: 'Matriz es / no es', definicion: 'Tabla que compara, en qué, dónde, cuándo y cuánto, la situación con el problema y una situación similar sin él.' },
      { icono: 'Split', termino: 'Situación de comparación', definicion: 'Lotes, líneas o periodos parecidos donde el problema no ocurre y que sirven de contraste.' },
    ],
    mapa: {
      centro: 'Análisis de cambios',
      ramas: [
        { titulo: 'Fuentes de cambios', icono: 'Database', nodos: ['Control de cambios', 'Mantenimiento y calibración', 'Lotes de materiales', 'Personal y turnos', 'Versiones de documentos y métodos'] },
        { titulo: 'Matriz es / no es', icono: 'ClipboardList', nodos: ['Qué', 'Dónde', 'Cuándo', 'Cuánto'] },
        { titulo: 'Comparar', icono: 'Split', nodos: ['Lotes afectados y no afectados', 'Antes y después', 'Línea A y línea B'] },
        { titulo: 'Concluir', icono: 'CheckCircle2', nodos: ['Cambio candidato', 'Prueba dirigida', 'Confirmación'] },
      ],
    },
    secciones: [
      {
        titulo: 'Buscar los cambios en los registros',
        parrafos: [
          'Si un problema aparece en un momento dado, algo cambió antes. Los cambios no siempre están en la memoria del equipo, pero casi siempre están en algún **registro**: el sistema de **control de cambios** (la Resolución 1160 exige un sistema para aprobar los cambios que pueden afectar la calidad, e ICH Q10 integra la gestión de cambios en el sistema de calidad), las órdenes de **mantenimiento y calibración**, la **genealogía** de materiales (proveedor, planta de fabricación, lote), los cambios de **personal** y turnos, las **versiones** de procedimientos y métodos analíticos, y factores **estacionales** como la humedad.',
          'Con esa información se arma una **línea de tiempo** alineada con los resultados de los lotes. Un cambio que precede al inicio del problema es un candidato; uno posterior, no. También vale la pena buscar **cambios no autorizados**: la guía de la FDA sobre resultados fuera de especificación advierte que un OOS puede ser consecuencia de cambios no autorizados o no validados en el proceso de fabricación.',
        ],
      },
      {
        titulo: 'La matriz en la práctica',
        parrafos: [
          'La matriz tiene filas para **qué, dónde, cuándo y cuánto**, y columnas para **es**, **no es**, la **distinción** entre ambos y el **cambio** asociado. En el ejemplo de la disolución: qué es, tabletas del producto X; qué no es, el producto Y, que usa el mismo excipiente de la planta habitual. Dónde es, en las dos tableteadoras; no es solo en la que tuvo mantenimiento. Cuándo es, lotes desde junio; no es antes. Cuánto: todos los lotes fabricados con el excipiente de la planta nueva, y ninguno con el de la planta habitual.',
          'Leída así, la matriz descarta el mantenimiento (el problema está en ambas máquinas) y apunta al **excipiente de la planta nueva**, que es la única distinción que coincide con todo lo que es y lo que no es. El siguiente paso es la **verificación**: pruebas comparativas del excipiente de ambas plantas, revisión del certificado y de las características del material, y consulta al proveedor. Si se confirma, la CAPA incluye revisar cómo se evaluó ese cambio de proveedor; la guía **PIC/S PI 054-1** trata justamente la efectividad del sistema de calidad en la gestión de cambios basada en riesgo.',
        ],
      },
    ],
    caso: {
      titulo: 'La disolución de junio',
      contexto: 'Tres cambios precedieron al problema: excipiente de otra planta del proveedor (aprobado en mayo), mantenimiento mayor de la tableteadora 1 y una versión nueva del procedimiento de granulación que solo corrigió la redacción.',
      pregunta: '¿Cuál es el siguiente paso?',
      opciones: [
        { texto: 'Atribuirlo al mantenimiento, porque fue el cambio más grande.', correcta: false, retro: 'El tamaño del cambio no es evidencia; el problema aparece también en la tableteadora 2.' },
        { texto: 'Completar la matriz con la genealogía de lotes, ver qué cambio explica todo lo que es y lo que no es, y verificarlo con pruebas comparativas del excipiente.', correcta: true, retro: 'Correcto. La matriz basada en datos señala el excipiente; la verificación lo confirma antes de definir la CAPA.' },
        { texto: 'Revertir los tres cambios a la vez.', correcta: false, retro: 'Revertir todo no permite saber cuál era la causa y puede generar otros riesgos; primero se identifica y verifica.' },
      ],
    },
    errores: [
      { error: 'Confiar en la memoria para listar cambios.', correccion: 'Revisa control de cambios, mantenimiento, genealogía de materiales y versiones de documentos.' },
      { error: 'Elegir el cambio más llamativo.', correccion: 'Elige el que explica todo lo que es y lo que no es, y verifícalo.' },
      { error: 'Llenar la matriz sin grupo de comparación.', correccion: 'Busca lotes, líneas o periodos similares sin el problema.' },
    ],
    comprueba: [
      { pregunta: '¿Dónde se buscan los cambios?', respuesta: 'En control de cambios, mantenimiento y calibración, genealogía de materiales, personal y turnos, versiones de documentos y métodos y factores estacionales.' },
      { pregunta: '¿Qué columnas tiene la matriz es / no es?', respuesta: 'Es, no es, distinción y cambio, para las filas qué, dónde, cuándo y cuánto.' },
      { pregunta: '¿Qué advierte la guía OOS de la FDA sobre los cambios?', respuesta: 'Que un OOS puede deberse a cambios no autorizados o no validados en el proceso de fabricación.' },
    ],
    resumen: [
      'Siempre cambia algo: búscalo en los **registros**, no en la memoria.',
      'La **línea de tiempo** filtra los cambios que preceden al problema.',
      'La matriz **es / no es** señala el cambio que lo explica todo; luego se **verifica**.',
    ],
    referencias: [R.ichQ10, R.res1160, R.fdaOos, R.picsPi054],
    keywords: ['análisis de cambios', 'matriz es no es', 'es no es ejemplo', 'análisis de cambios causa raíz', 'is is not analysis en español'],
  },
  {
    titulo: 'Factores humanos: tipos de error y condiciones que los provocan',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: '1,2 kg en lugar de 12 kg',
      texto: 'Una operaria con quince años de experiencia pesa 1,2 kg de un excipiente en lugar de 12 kg. En ese registro de lote, un paso expresa las cantidades en gramos y el siguiente en kilogramos, y la balanza muestra la coma decimal en un punto pequeño. ¿Error humano? Sí. Pero decir «error humano» no explica nada: hay que saber **qué tipo** de error fue y **qué condiciones** lo hicieron probable. Solo así la CAPA puede cambiar algo.',
    },
    objetivos: [
      'Clasificar las fallas humanas según la guía HSG48: deslices, lapsus, equivocaciones y violaciones.',
      'Identificar las condiciones del trabajo, la persona y la organización que influyen en el error.',
      'Diferenciar fallas activas y latentes en una investigación.',
    ],
    conceptos: [
      { icono: 'Hand', termino: 'Error humano', definicion: 'Según HSG48, acción o decisión no intencional que se aparta de un estándar aceptado y produce un resultado indeseado.' },
      { icono: 'AlertTriangle', termino: 'Violación', definicion: 'Apartamiento deliberado de una regla o procedimiento; puede ser rutinaria, situacional o excepcional.' },
      { icono: 'Layers', termino: 'Falla latente', definicion: 'Falla cometida por personas alejadas en tiempo y espacio de la operación (diseñadores, directivos), como un diseño deficiente o una capacitación ineficaz.' },
    ],
    mapa: {
      centro: 'Fallas humanas',
      ramas: [
        { titulo: 'Deslices y lapsus', icono: 'Hand', nodos: ['Acciones no planeadas', 'Olvidos y omisiones', 'Tareas muy familiares'] },
        { titulo: 'Equivocaciones', icono: 'Lightbulb', nodos: ['Basadas en reglas', 'Basadas en conocimiento', 'Se cree que se hace bien'] },
        { titulo: 'Violaciones', icono: 'AlertTriangle', nodos: ['Rutinarias', 'Situacionales', 'Excepcionales'] },
        { titulo: 'Condiciones', icono: 'Users', nodos: ['El trabajo', 'La persona', 'La organización'] },
      ],
    },
    secciones: [
      {
        titulo: 'Tipos de falla humana',
        parrafos: [
          'La guía **HSG48** divide las fallas humanas en **errores** y **violaciones**. Los errores son de tres tipos. Los **deslices** (acciones que no salen como se planearon, como tomar el recipiente equivocado entre dos parecidos) y los **lapsus** (olvidos, como omitir un paso o un registro) ocurren en tareas **muy familiares**, que hacemos casi sin atención consciente; la guía subraya que los cometen incluso las personas **más experimentadas, mejor entrenadas y más motivadas**, y que a menudo producen pasos omitidos en mantenimiento, calibración o pruebas. Las **equivocaciones** son distintas: se hace lo incorrecto creyendo que es lo correcto, ya sea aplicando una regla conocida donde no sirve (basadas en reglas) o razonando en una situación nueva sin reglas (basadas en conocimiento).',
          'Las **violaciones** son apartamientos **deliberados**, casi nunca malintencionados. Las **rutinarias** se vuelven la forma normal de trabajar porque la regla parece innecesaria o nadie la hace cumplir. Las **situacionales** nacen de la presión del trabajo: falta de tiempo, de personal o del equipo correcto. Las **excepcionales** ocurren rara vez, ante algo que salió mal, cuando alguien cree que romper la regla es la única salida.',
        ],
      },
      {
        titulo: 'Las condiciones que provocan el error',
        parrafos: [
          'Para el HSE, los **factores humanos** son las condiciones del entorno, de la organización y del trabajo, junto con las características individuales, que influyen en el comportamiento. Se resumen en tres aspectos: **el trabajo** (diseño de la tarea, claridad del procedimiento, pantallas e indicadores, interrupciones, ambiente), **la persona** (competencia, fatiga, estrés, salud) y **la organización** (cultura, cantidad de personal, supervisión, comunicación, prioridades). La guía distingue además las **fallas activas** de quien opera y las **fallas latentes**: diseño deficiente de equipos, capacitación ineficaz, supervisión inadecuada, comunicaciones pobres o roles confusos.',
          'En el caso de la pesada, el error es un **desliz** en una tarea familiar, y las condiciones están a la vista: unidades que cambian entre pasos, una pantalla difícil de leer y ninguna barrera que detecte el error a tiempo. La guía de inspección de la **Resolución 1160** pregunta, con calificación **crítica**, si el peso o volumen de cada material dispensado se **controla y registra de forma independiente**. Una investigación de factores humanos clasifica el error, identifica las condiciones y propone cambios sobre ellas, que es lo que piden las GMP europeas antes de aceptar el error humano como causa.',
        ],
      },
    ],
    caso: {
      titulo: 'La pesada equivocada',
      contexto: 'La verificación independiente de pesadas se eliminó hace un año para ahorrar tiempo. Las unidades del registro de lote cambian entre gramos y kilogramos. La operaria nunca había tenido una desviación.',
      pregunta: '¿Cómo clasificas y qué condiciones atiendes?',
      opciones: [
        { texto: 'Equivocación por falta de conocimiento: reentrenar en el uso de la balanza.', correcta: false, retro: 'La operaria sabe pesar; fue un desliz en una tarea familiar, y el reentrenamiento no cambia las condiciones.' },
        { texto: 'Desliz favorecido por condiciones latentes: unificar unidades en el registro, mejorar la lectura de la pantalla y restablecer una verificación independiente o automática de la pesada.', correcta: true, retro: 'Correcto. Se atacan las condiciones del trabajo y del sistema que hicieron probable el error y que no lo detectaron.' },
        { texto: 'Violación: la operaria debe ser sancionada.', correcta: false, retro: 'No hubo un apartamiento deliberado de una regla; sancionar confunde un desliz con una violación y desalienta el reporte.' },
      ],
    },
    errores: [
      { error: 'Escribir «error humano» como causa sin clasificarlo.', correccion: 'Identifica si fue desliz, lapsus, equivocación o violación.' },
      { error: 'Suponer que la experiencia evita los deslices.', correccion: 'Los deslices y lapsus los cometen incluso las personas más experimentadas.' },
      { error: 'Ignorar las fallas latentes.', correccion: 'Revisa diseño de la tarea, procedimientos, supervisión, carga de trabajo y barreras de detección.' },
    ],
    comprueba: [
      { pregunta: '¿Cuáles son los tipos de error según HSG48?', respuesta: 'Deslices y lapsus, basados en habilidades, y equivocaciones, basadas en reglas o en conocimiento.' },
      { pregunta: '¿Qué tipos de violación describe la guía?', respuesta: 'Rutinarias, situacionales y excepcionales.' },
      { pregunta: '¿Cuáles son los tres aspectos de los factores humanos?', respuesta: 'El trabajo, la persona y la organización.' },
    ],
    resumen: [
      'Errores: **deslices**, **lapsus** y **equivocaciones**; además, **violaciones** deliberadas.',
      'Las condiciones del **trabajo**, la **persona** y la **organización** hacen probable el error.',
      'Busca las **fallas latentes**: son las que la CAPA puede cambiar.',
    ],
    referencias: [R.hseHsg48, R.euGmp1, R.res1160],
    keywords: ['factores humanos', 'error humano en la industria farmacéutica', 'tipos de error humano', 'deslices lapsus equivocaciones violaciones', 'hsg48 factores humanos'],
  },
  {
    titulo: "Por qué 'reentrenar' no es una CAPA",
    unidad: UNIDAD,
    duracion: 25,
    gancho: {
      titulo: 'Tres años reentrenando',
      texto: 'En el registro de CAPA de una empresa, seis de cada diez acciones dicen «reentrenamiento del personal». En tres años, la tasa de desviaciones repetidas no ha cambiado. No es casualidad: el reentrenamiento cambia lo que la persona sabe, y la mayoría de los errores no vienen de no saber. Esta clase explica por qué el **reentrenamiento** rara vez elimina la causa y qué acciones sí lo hacen.',
    },
    objetivos: [
      'Explicar por qué el reentrenamiento no ataca la causa de la mayoría de los errores.',
      'Aplicar una jerarquía de acciones más eficaces frente a las fallas humanas.',
      'Reconocer cuándo la capacitación sí es la acción adecuada y cómo verificar su efecto.',
    ],
    conceptos: [
      { icono: 'Layers', termino: 'Jerarquía de acciones', definicion: 'Orden de preferencia: eliminar la oportunidad de error, diseñar para detectarlo, simplificar y estandarizar y, al final, capacitar.' },
      { icono: 'Lock', termino: 'Diseño a prueba de errores', definicion: 'Diseño que impide el error o lo hace evidente de inmediato, por ejemplo, la lectura de códigos de barras al dispensar.' },
      { icono: 'GraduationCap', termino: 'Capacitación efectiva', definicion: 'Formación con un objetivo definido, evaluación de la competencia y verificación del desempeño en el puesto.' },
    ],
    mapa: {
      centro: 'Más allá del reentrenamiento',
      ramas: [
        { titulo: 'Por qué no basta', icono: 'XCircle', nodos: ['Deslices y lapsus no son falta de conocimiento', 'No cambia las condiciones', 'El error se repite con otra persona'] },
        { titulo: 'Acciones más fuertes', icono: 'ShieldCheck', nodos: ['Eliminar el paso propenso', 'Diseño a prueba de errores', 'Verificación independiente o automática'] },
        { titulo: 'Acciones intermedias', icono: 'ClipboardCheck', nodos: ['Procedimientos claros', 'Listas de chequeo y recordatorios', 'Unidades y formatos estandarizados'] },
        { titulo: 'Cuándo capacitar', icono: 'GraduationCap', nodos: ['Falta real de conocimiento', 'Método o equipo nuevo', 'Con evaluación de competencia'] },
      ],
    },
    secciones: [
      {
        titulo: 'Por qué el reentrenamiento falla',
        parrafos: [
          'El capítulo 1 de las **GMP europeas** exige que el error humano se **justifique** después de descartar fallas de proceso, procedimiento o sistema. Una CAPA de «reentrenamiento» suele delatar lo contrario: la investigación se detuvo en la persona. La guía **HSG48** explica por qué no funciona: los **deslices y lapsus** los cometen incluso las personas más experimentadas y mejor entrenadas, así que enseñarles de nuevo lo que ya saben no los evita. Las **violaciones** responden a condiciones como la presión de tiempo o reglas poco prácticas, que el curso no cambia. Y entre las **fallas latentes** que la guía enumera está, precisamente, la **capacitación ineficaz**.',
          'Por eso el patrón se repite: se reentrena a quien cometió el error, las condiciones siguen iguales y el error vuelve a aparecer, con otra persona. La misma guía advierte que **contar las horas de capacitación no es suficiente**. Un inspector o un auditor que encuentra muchas CAPA de reentrenamiento y desviaciones repetidas concluye que el sistema CAPA no está funcionando.',
        ],
      },
      {
        titulo: 'Qué hacer en su lugar',
        parrafos: [
          'HSG48 propone pasos para reducir los errores: atender las **condiciones** y reducir los factores de estrés que aumentan su frecuencia; **diseñar** equipos y tareas para **prevenir** deslices y lapsus o aumentar la posibilidad de **detectarlos** y corregirlos; asegurarse de que la capacitación sea **efectiva**, y diseñar los trabajos para evitar decisiones, diagnósticos o cálculos muy complejos. Traducido a una jerarquía: primero, **eliminar** la oportunidad de error (cálculos automáticos, lectura de códigos de barras, enclavamientos); después, **detectar** el error a tiempo (verificación independiente, alarmas del sistema); luego, **simplificar** y estandarizar (formatos, unidades, listas de chequeo, rotulado, distribución del área) y, al final, **capacitar**.',
          'La capacitación es la acción correcta cuando la causa es una **falta real de conocimiento**: un método nuevo, un equipo nuevo, una equivocación basada en conocimiento. Aun así, debe tener un objetivo concreto, una **evaluación de competencia** y una **verificación de efectividad** (observación en el puesto, tasa de error después de la capacitación). El reentrenamiento puede acompañar otras acciones como **corrección**, pero rara vez debería ser, por sí solo, la acción correctiva.',
        ],
      },
    ],
    caso: {
      titulo: 'El registro de CAPA',
      contexto: 'La revisión anual muestra que el 60 % de las CAPA son reentrenamientos y que las desviaciones por omisión de pasos en el registro de lote se repiten en distintas personas y turnos.',
      pregunta: '¿Qué propones?',
      opciones: [
        { texto: 'Aumentar la frecuencia de los reentrenamientos.', correcta: false, retro: 'Más de lo mismo no cambia el resultado: las omisiones son lapsus que la capacitación no evita.' },
        { texto: 'Reabrir el análisis de las omisiones repetidas con factores humanos, rediseñar el registro de lote (secuencia, campos obligatorios, verificaciones) y medir la efectividad con la tasa de repetición.', correcta: true, retro: 'Correcto. Se atacan las condiciones comunes a todas las personas y se mide si la acción funcionó.' },
        { texto: 'Sancionar a quienes reincidan.', correcta: false, retro: 'La repetición en distintas personas señala una causa del sistema; la sanción solo reduce el reporte.' },
      ],
    },
    errores: [
      { error: 'Usar el reentrenamiento como CAPA por defecto.', correccion: 'Justifica el error humano y actúa sobre las condiciones que lo provocan.' },
      { error: 'Medir la capacitación por horas.', correccion: 'Mide competencia y desempeño en el puesto.' },
      { error: 'Confiar solo en la memoria y la atención.', correccion: 'Diseña barreras que eliminen o detecten el error.' },
    ],
    comprueba: [
      { pregunta: '¿Por qué el reentrenamiento no evita los deslices y lapsus?', respuesta: 'Porque los cometen incluso las personas más experimentadas y entrenadas; no son falta de conocimiento.' },
      { pregunta: '¿Cuál es el orden de la jerarquía de acciones?', respuesta: 'Eliminar la oportunidad de error, detectarlo a tiempo, simplificar y estandarizar y, al final, capacitar.' },
      { pregunta: '¿Cuándo es adecuada la capacitación?', respuesta: 'Cuando la causa es una falta real de conocimiento, con evaluación de competencia y verificación de efectividad.' },
    ],
    resumen: [
      'El **reentrenamiento** no evita **deslices y lapsus** ni cambia las condiciones.',
      'Prefiere **eliminar**, **detectar** y **simplificar** antes de **capacitar**.',
      'Capacita cuando falta **conocimiento**, y verifica la **efectividad**.',
    ],
    referencias: [R.euGmp1, R.hseHsg48, R.ichQ10],
    keywords: ['reentrenamiento capa', 'error humano capa', 'acciones correctivas error humano', 'capa efectivas', 'retraining no es capa'],
  },
];
