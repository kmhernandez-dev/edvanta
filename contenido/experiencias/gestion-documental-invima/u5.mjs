/**
 * Unidad 5. Herramientas digitales, indicadores y derechos de petición
 * (7 clases).
 */
import { R } from './refs.mjs';

const UNIDAD = 'Unidad 5. Herramientas digitales, indicadores y derechos de petición';

export default [
  {
    titulo: 'Introducción a la unidad: gestión regulatoria basada en datos',
    unidad: UNIDAD,
    duracion: 20,
    gancho: {
      titulo: '«¿Cómo vamos?»',
      texto: 'La gerente general pregunta al área regulatoria cómo va el año. La respuesta habitual es una lista de trámites y anécdotas: «tuvimos dos autos difíciles, salió el registro nuevo». Con datos, la respuesta sería otra: «radicamos 18 trámites, ninguno rechazado; el tiempo medio de respuesta a autos bajó de 25 a 12 días; hay tres certificados BPM en rojo». Esta unidad convierte la gestión documental en un proceso **medible** y te da una herramienta legal para obtener información de la autoridad: el **derecho de petición**.',
    },
    objetivos: [
      'Explicar por qué medir la gestión documental mejora las decisiones del área regulatoria.',
      'Reconocer las herramientas de la unidad: sistemas RIM, gestores documentales, hojas de cálculo e indicadores.',
      'Ubicar el derecho de petición como complemento del seguimiento de los trámites.',
    ],
    conceptos: [
      { icono: 'BarChart3', termino: 'Gestión basada en datos', definicion: 'Tomar decisiones con información estructurada y actualizada del portafolio y de los trámites, en lugar de la memoria o las anécdotas.' },
      { icono: 'Database', termino: 'Fuente única', definicion: 'Un solo lugar donde viven los datos maestros del portafolio, del que se alimentan los reportes.' },
      { icono: 'Scale', termino: 'Derecho de petición', definicion: 'Derecho fundamental (art. 23 de la Constitución) regulado por la Ley 1755 de 2015, para pedir información, documentos, consultas o actuaciones a las autoridades.' },
    ],
    mapa: {
      centro: 'Regulatorio basado en datos',
      ramas: [
        { titulo: 'Herramientas', icono: 'Cpu', nodos: ['Sistemas RIM', 'Gestores documentales', 'Hojas de cálculo bien diseñadas'] },
        { titulo: 'Datos', icono: 'Database', nodos: ['Hoja maestra del portafolio', 'Trámites y pagos', 'Datos abiertos del INVIMA'] },
        { titulo: 'Indicadores', icono: 'LineChart', nodos: ['Rechazos y autos', 'Tiempos', 'Vencimientos en rojo'] },
        { titulo: 'Información pública', icono: 'Scale', nodos: ['Derecho de petición', 'Ley 1755 de 2015', 'Términos de respuesta'] },
      ],
    },
    secciones: [
      {
        titulo: 'Por qué medir',
        parrafos: [
          'Las unidades anteriores dejaron al área con un expediente ordenado, versiones controladas y una matriz de vencimientos. El siguiente paso es usar esos datos para **gestionar**: saber cuántos trámites se radican, cuántos se rechazan, cuánto tarda la respuesta a un auto, cuántos documentos están por vencer. Con esos números se priorizan recursos, se justifican herramientas ante la gerencia y se detectan problemas antes de que se conviertan en pérdidas.',
          'La herramienta depende del tamaño del portafolio: un **sistema RIM** en empresas grandes, un **gestor documental** con metadatos en las medianas o una **hoja de cálculo** bien diseñada en las pequeñas. Lo importante no es el software, sino que exista una **fuente única** de datos maestros, que se actualice con disciplina y que alimente indicadores definidos.',
        ],
      },
      {
        titulo: 'El derecho de petición en la gestión regulatoria',
        parrafos: [
          'Los datos propios no lo cuentan todo: a veces hace falta información que solo tiene la autoridad, como el estado de un trámite demorado, una copia de un expediente o un criterio sobre la clase de un cambio. Para eso existe el **derecho de petición**, regulado por la **Ley 1755 de 2015**, con términos de respuesta definidos. Las clases 5.5 y 5.6 lo estudian a fondo, y la 5.7 integra todo el curso en un caso completo.',
        ],
      },
    ],
    caso: {
      titulo: 'El informe anual',
      contexto: 'El área regulatoria debe presentar su informe anual a la junta. Tiene los expedientes organizados, pero ningún dato consolidado de trámites, rechazos o tiempos.',
      pregunta: '¿Qué le falta?',
      opciones: [
        { texto: 'Contratar más personal antes de medir.', correcta: false, retro: 'Sin datos no se puede saber si falta personal ni dónde.' },
        { texto: 'Una fuente única de datos de trámites y documentos y unos indicadores definidos que la alimenten.', correcta: true, retro: 'Correcto. Con datos estructurados el informe se produce en minutos y orienta decisiones.' },
        { texto: 'Un software costoso; sin él no se puede medir.', correcta: false, retro: 'Una hoja de cálculo bien diseñada basta para empezar a medir.' },
      ],
    },
    errores: [
      { error: 'Informar con anécdotas.', correccion: 'Informa con indicadores definidos y comparables en el tiempo.' },
      { error: 'Tener datos en varias hojas que no coinciden.', correccion: 'Mantén una fuente única de datos maestros.' },
      { error: 'Esperar a tener un RIM para empezar a medir.', correccion: 'Empieza con una hoja de cálculo bien estructurada.' },
    ],
    comprueba: [
      { pregunta: '¿Qué tres tipos de herramientas se usan para la gestión regulatoria?', respuesta: 'Sistemas RIM, gestores documentales y hojas de cálculo bien diseñadas.' },
      { pregunta: '¿Qué es una fuente única de datos?', respuesta: 'Un solo lugar con los datos maestros del portafolio que alimenta todos los reportes.' },
      { pregunta: '¿Qué ley regula el derecho de petición?', respuesta: 'La Ley 1755 de 2015.' },
    ],
    resumen: [
      'Medir convierte la gestión documental en un proceso **gestionable**.',
      'La herramienta varía (**RIM**, **gestor**, **hoja de cálculo**); la **fuente única** no.',
      'El **derecho de petición** obtiene de la autoridad la información que no tienes.',
    ],
    referencias: [R.rimFreyr, R.ley1755, R.tiemposTramites],
    keywords: ['gestión regulatoria', 'regulatory information management', 'indicadores asuntos regulatorios', 'datos en asuntos regulatorios', 'derecho de petición invima'],
  },
  {
    titulo: 'Sistemas RIM y gestores documentales',
    unidad: UNIDAD,
    duracion: 25,
    gancho: {
      titulo: 'Tres herramientas, tres preguntas',
      texto: 'Un laboratorio evalúa tres opciones para ordenar su área regulatoria: un sistema RIM internacional, el gestor documental que ya usa Calidad y seguir con Excel. Los proveedores prometen todo. La pregunta correcta no es «cuál es mejor», sino **qué necesita gestionar el área** y con qué volumen. Esta clase te da criterios para decidir.',
    },
    objetivos: [
      'Diferenciar un sistema RIM, un gestor documental y una hoja de cálculo para el control regulatorio.',
      'Definir requisitos según el tamaño y la complejidad del portafolio.',
      'Reconocer las condiciones de implementación que deciden el éxito de cualquier herramienta.',
    ],
    conceptos: [
      { icono: 'Cpu', termino: 'Sistema RIM', definicion: 'Regulatory Information Management: sistema que centraliza los datos regulatorios (registros, presentaciones, compromisos, correspondencia, cambios) de uno o varios países y los relaciona con los documentos.' },
      { icono: 'Archive', termino: 'Gestor documental', definicion: 'Sistema para almacenar documentos con metadatos, versiones, permisos, flujos de aprobación y trazabilidad de cambios.' },
      { icono: 'Database', termino: 'Datos maestros', definicion: 'Información estructurada y estable del portafolio: productos, registros, titulares, fabricantes, CUM, vigencias.' },
    ],
    mapa: {
      centro: 'Elegir herramienta',
      ramas: [
        { titulo: 'RIM', icono: 'Cpu', nodos: ['Datos regulatorios estructurados', 'Varios países', 'Alto costo e implementación'] },
        { titulo: 'Gestor documental', icono: 'Archive', nodos: ['Documentos con metadatos', 'Versiones y permisos', 'Flujos de aprobación'] },
        { titulo: 'Hoja de cálculo', icono: 'BarChart3', nodos: ['Barata y flexible', 'Riesgo de integridad', 'Ideal para empezar'] },
        { titulo: 'Criterios', icono: 'Scale', nodos: ['Volumen y países', 'Integración con calidad', 'Capacidad del equipo'] },
      ],
    },
    secciones: [
      {
        titulo: 'Qué hace cada herramienta',
        parrafos: [
          'Un **sistema RIM** gestiona **datos regulatorios** estructurados: qué registros tiene cada producto en cada país, qué presentaciones se hicieron, qué compromisos están pendientes, qué cambios afectan a qué registros. Su valor está en relacionar esos datos y en el reporte; empresas con portafolios grandes y multinacionales lo usan, y sus proveedores publican indicadores para medir su desempeño. Es costoso y su implementación toma meses.',
          'Un **gestor documental** se centra en los **documentos**: los guarda con metadatos, controla versiones y permisos, gestiona flujos de revisión y aprobación y deja trazabilidad de cada cambio. Muchas empresas ya tienen uno en Calidad. Una **hoja de cálculo** es barata y flexible, pero depende de la disciplina del equipo: sin validaciones ni permisos, su integridad se degrada.',
        ],
      },
      {
        titulo: 'Criterios para decidir',
        parrafos: [
          'Decide con estos criterios: **volumen** (decenas o cientos de registros), **países** (solo Colombia o varios), **integración** con el control de cambios de Calidad, **capacidad del equipo** para administrar la herramienta y **presupuesto**. Para un portafolio colombiano pequeño o mediano, una combinación de gestor documental (o carpetas bien estructuradas) y una hoja de cálculo maestra bien diseñada suele bastar; un RIM se justifica con volúmenes altos o varios países.',
          'Cualquiera sea la herramienta, el éxito depende de lo mismo: **reglas definidas antes** (estructura, nombres, versiones, TRD), **datos maestros limpios** al migrar, **responsables** de actualizar y una **rutina** de validación contra las fuentes públicas del INVIMA.',
        ],
      },
    ],
    caso: {
      titulo: 'El RIM que nadie actualiza',
      contexto: 'Una empresa compró un sistema RIM hace un año. Hoy los analistas siguen usando su Excel personal porque el RIM tiene datos desactualizados.',
      pregunta: '¿Qué falló?',
      opciones: [
        { texto: 'El sistema elegido era malo.', correcta: false, retro: 'Cualquier herramienta falla si los datos no se mantienen y las reglas no se definieron.' },
        { texto: 'La implementación: faltaron datos maestros limpios, responsables de actualizar y una rutina que haga del RIM la fuente única.', correcta: true, retro: 'Correcto. El RIM debe ser la fuente única; si coexiste con hojas personales, nadie confía en él.' },
        { texto: 'Faltó capacitar a la gerencia.', correcta: false, retro: 'La capacitación ayuda, pero el problema central es la gobernanza de los datos.' },
      ],
    },
    errores: [
      { error: 'Comprar la herramienta antes de definir las reglas.', correccion: 'Define estructura, nombres, versiones y TRD antes de elegir.' },
      { error: 'Permitir que convivan la herramienta oficial y hojas personales.', correccion: 'Declara una fuente única y retira las hojas paralelas.' },
      { error: 'Migrar datos sin depurarlos.', correccion: 'Valida los datos maestros contra el INVIMA antes de migrar.' },
    ],
    comprueba: [
      { pregunta: '¿En qué se diferencia un RIM de un gestor documental?', respuesta: 'El RIM gestiona datos regulatorios estructurados y sus relaciones; el gestor documental, los documentos con versiones, permisos y flujos.' },
      { pregunta: 'Nombra tres criterios para elegir herramienta.', respuesta: 'Volumen del portafolio, número de países, integración con calidad, capacidad del equipo y presupuesto.' },
      { pregunta: '¿Qué decide el éxito de cualquier herramienta?', respuesta: 'Reglas previas, datos maestros limpios, responsables y una rutina de validación.' },
    ],
    resumen: [
      '**RIM** para datos regulatorios; **gestor documental** para documentos; **hoja de cálculo** para empezar.',
      'Decide por **volumen, países, integración, equipo y presupuesto**.',
      'El éxito depende de la **fuente única** y de la **disciplina** de los datos.',
    ],
    referencias: [R.rimFreyr, R.rimVeeva],
    keywords: ['sistema rim regulatorio', 'regulatory information management system', 'gestor documental farmacéutico', 'software asuntos regulatorios', 'rim vs gestor documental'],
  },
  {
    titulo: 'Excel para el área regulatoria',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: 'Un Excel que no se rompe',
      texto: 'En muchas empresas farmacéuticas colombianas, el control regulatorio vive en Excel. El problema no es la herramienta, sino el diseño: celdas con texto libre, fórmulas sobrescritas, varias copias «finales». Bien diseñada, una hoja de cálculo puede ser una base de datos regulatoria confiable. Esta clase te enseña a construirla.',
    },
    objetivos: [
      'Estructurar una base de datos regulatoria en hojas relacionadas.',
      'Usar validación de datos, fórmulas de fecha, búsquedas y formato condicional para el semáforo.',
      'Proteger la integridad del archivo y cruzarlo con los datos abiertos del INVIMA.',
    ],
    conceptos: [
      { icono: 'Database', termino: 'Hoja maestra', definicion: 'Una fila por registro sanitario con una clave única (número de registro o expediente) de la que dependen las demás hojas.' },
      { icono: 'Filter', termino: 'Validación de datos', definicion: 'Listas desplegables y reglas que impiden texto libre en campos como estado, tipo de trámite o tipo de documento.' },
      { icono: 'Calculator', termino: 'Fórmulas de fecha', definicion: 'Funciones como HOY y FECHA.MES que calculan días restantes y fechas límite para el semáforo.' },
    ],
    mapa: {
      centro: 'Base regulatoria en Excel',
      ramas: [
        { titulo: 'Estructura', icono: 'Layers', nodos: ['Hoja maestra', 'Trámites', 'Documentos soporte', 'Pagos'] },
        { titulo: 'Calidad del dato', icono: 'Filter', nodos: ['Validación de datos', 'Clave única', 'Sin texto libre'] },
        { titulo: 'Cálculos', icono: 'Calculator', nodos: ['HOY y FECHA.MES', 'BUSCARX o INDICE/COINCIDIR', 'Formato condicional'] },
        { titulo: 'Integridad', icono: 'Lock', nodos: ['Celdas protegidas', 'Un archivo maestro', 'Cruce con datos abiertos'] },
      ],
    },
    secciones: [
      {
        titulo: 'La estructura',
        parrafos: [
          'Diseña el libro como una base de datos relacional. Una **hoja maestra** con una fila por registro sanitario y una **clave única** (número de registro o expediente), con producto, titular, fabricantes, modalidad, régimen de vigencia y responsable. Hojas relacionadas por esa clave: **trámites** (radicado, tipo, fecha, estado, autos con fecha y término, resolución), **documentos soporte** (tipo, emisor, fecha de expedición, vencimiento, apostilla, traducción, ruta del archivo) y **pagos** (código tarifario, valor en UVB y en pesos, fecha, referencia, radicado asociado).',
          'Usa **validación de datos** con listas desplegables para estados, tipos de trámite y tipos de documento: el texto libre es la principal fuente de errores en los reportes. Convierte cada hoja en una **tabla** con nombre, para que las fórmulas y los filtros crezcan con los datos.',
        ],
      },
      {
        titulo: 'Fórmulas y semáforo',
        parrafos: [
          'Las fórmulas de fecha sostienen el semáforo: **=HOY()** da la fecha actual; **=FECHA.MES(fecha;-n)** resta meses para calcular una fecha interna de inicio (por ejemplo, seis meses antes del vencimiento de un certificado); y **=fecha_límite-HOY()** da los días restantes. Con **formato condicional** pintas rojo, naranja, amarillo y verde según esos días. Con **BUSCARX** (o INDICE y COINCIDIR en versiones anteriores) traes a cada hoja los datos de la maestra, y con **tablas dinámicas** construyes los indicadores: trámites por estado, autos por producto, documentos en rojo por tipo.',
          'Para cruzar con el INVIMA, descarga en CSV los conjuntos del **CUM** de datos.gov.co e impórtalos (Power Query facilita actualizar la consulta cada mes). Un BUSCARX por número de expediente muestra qué presentaciones del CUM no están en tu maestra y qué estados no coinciden.',
        ],
      },
      {
        titulo: 'Integridad del archivo',
        parrafos: [
          '**Protege** las celdas con fórmulas; mantén **un único archivo maestro** en una ubicación compartida con control de acceso; registra en una columna la **fecha y el responsable** de cada actualización; guarda **copias periódicas**; y escribe un **instructivo** de uso de una página. El Excel no reemplaza el archivo de documentos: enlaza a la ruta del expediente y revísalo al menos una vez al mes contra las fuentes públicas del INVIMA.',
        ],
      },
    ],
    proceso: {
      titulo: 'Construir el semáforo de documentos soporte',
      pasos: [
        { titulo: 'Tabla de documentos', detalle: 'Crea la tabla con clave de registro, tipo, emisor, expedición y vencimiento.', icono: 'Layers' },
        { titulo: 'Fecha límite', detalle: 'Calcula la fecha en que debes pedir el reemplazo con FECHA.MES desde el vencimiento.', icono: 'Calculator' },
        { titulo: 'Días restantes', detalle: 'Resta HOY() a la fecha límite.', icono: 'Timer' },
        { titulo: 'Colores', detalle: 'Aplica formato condicional por rangos de días.', icono: 'AlertTriangle' },
        { titulo: 'Tabla dinámica', detalle: 'Resume documentos en rojo por tipo y responsable para el informe mensual.', icono: 'BarChart3', evidencia: 'Informe mensual de vencimientos.' },
      ],
    },
    caso: {
      titulo: 'Tres versiones del mismo Excel',
      contexto: 'Cada analista tiene su copia del Excel regulatorio y la actualiza por su cuenta. Al consolidar, aparecen tres fechas distintas para el mismo certificado BPM.',
      pregunta: '¿Qué corrige el problema de raíz?',
      opciones: [
        { texto: 'Consolidar las tres copias cada viernes.', correcta: false, retro: 'Consolidar copias mantiene el riesgo de error y consume tiempo cada semana.' },
        { texto: 'Un único archivo maestro compartido con control de acceso, validación de datos y registro de quién actualiza y cuándo.', correcta: true, retro: 'Correcto. La fuente única y las reglas de integridad eliminan las versiones paralelas.' },
        { texto: 'Imprimir el Excel cada mes como respaldo.', correcta: false, retro: 'El respaldo impreso no evita que existan datos contradictorios.' },
      ],
    },
    errores: [
      { error: 'Escribir estados y tipos con texto libre.', correccion: 'Usa listas desplegables con validación de datos.' },
      { error: 'Dejar fórmulas sin proteger.', correccion: 'Protege las celdas calculadas para evitar sobrescrituras.' },
      { error: 'Nunca cruzar el Excel con el INVIMA.', correccion: 'Importa cada mes los datos abiertos del CUM y compara.' },
    ],
    comprueba: [
      { pregunta: '¿Qué hojas componen una base regulatoria bien diseñada?', respuesta: 'Hoja maestra de registros y hojas relacionadas de trámites, documentos soporte y pagos.' },
      { pregunta: '¿Qué fórmulas sostienen el semáforo?', respuesta: 'HOY, FECHA.MES y la resta de la fecha límite menos HOY, con formato condicional.' },
      { pregunta: '¿Cómo se cruza el Excel con el INVIMA?', respuesta: 'Importando los conjuntos del CUM de datos.gov.co y buscando por expediente con BUSCARX o INDICE/COINCIDIR.' },
    ],
    resumen: [
      'Excel como **base relacional**: maestra + trámites + documentos + pagos.',
      '**Validación**, fórmulas de **fecha**, **búsquedas** y **formato condicional** para el semáforo.',
      '**Un archivo maestro**, celdas protegidas y **cruce mensual** con los datos abiertos.',
    ],
    referencias: [R.datosCum, R.tarifas],
    keywords: ['excel para asuntos regulatorios', 'base de datos regulatoria excel', 'semáforo de vencimientos en excel', 'formato condicional fechas de vencimiento', 'control de registros sanitarios excel'],
  },
  {
    titulo: 'Indicadores de gestión regulatoria',
    unidad: UNIDAD,
    duracion: 25,
    gancho: {
      titulo: 'Lo que no se mide',
      texto: 'Un área regulatoria tiene la sensación de que «todo sale rechazado». Cuando por fin mide, descubre que en el año tuvo 2 rechazos en 40 trámites, pero que **el 60 % de sus autos se respondieron en la última semana del término**. El problema no eran los rechazos: era la planeación de las respuestas. Los **indicadores** reemplazan sensaciones por hechos y muestran dónde actuar.',
    },
    objetivos: [
      'Definir indicadores de eficacia, eficiencia y riesgo para el área regulatoria.',
      'Calcularlos a partir de la base de datos de trámites y documentos.',
      'Interpretar los tiempos que publica el INVIMA para ajustar expectativas y detectar demoras.',
    ],
    conceptos: [
      { icono: 'Target', termino: 'Indicador', definicion: 'Medida con fórmula, fuente, frecuencia, meta y responsable definidos, que permite comparar el desempeño en el tiempo.' },
      { icono: 'CheckCircle2', termino: 'Tasa de radicación sin rechazo', definicion: 'Porcentaje de trámites radicados que no fueron rechazados en la verificación inicial del INVIMA.' },
      { icono: 'Timer', termino: 'Tiempo de respuesta a autos', definicion: 'Días entre la notificación de un auto y la radicación de su respuesta.' },
    ],
    mapa: {
      centro: 'Indicadores regulatorios',
      ramas: [
        { titulo: 'Eficacia', icono: 'CheckCircle2', nodos: ['Radicación sin rechazo', 'Autos por trámite', 'Trámites aprobados'] },
        { titulo: 'Eficiencia', icono: 'Timer', nodos: ['Tiempo de preparación', 'Respuesta a autos', 'Antigüedad de trámites'] },
        { titulo: 'Riesgo', icono: 'AlertTriangle', nodos: ['Documentos en rojo', 'Expedientes incompletos', 'Avisos fuera de plazo'] },
        { titulo: 'Contexto', icono: 'Globe', nodos: ['Tiempos del INVIMA', 'Metas realistas', 'Tendencias'] },
      ],
    },
    secciones: [
      {
        titulo: 'Qué medir',
        parrafos: [
          'Un tablero equilibrado mide tres cosas. **Eficacia**: porcentaje de trámites radicados **sin rechazo**, número de **autos por trámite** y porcentaje de trámites aprobados. **Eficiencia**: tiempo de **preparación** (desde la decisión de radicar hasta el radicado), tiempo de **respuesta a autos** y **antigüedad** de los trámites abiertos. **Riesgo**: número de **documentos en rojo** en la matriz, porcentaje de **expedientes completos** y avisos al INVIMA presentados fuera de plazo.',
          'Cada indicador necesita una **ficha**: nombre, fórmula, fuente de datos, frecuencia, meta y responsable. Por ejemplo, «radicación sin rechazo = trámites sin rechazo / trámites radicados en el periodo × 100; fuente: hoja de trámites; mensual; meta 100 %; responsable: coordinación regulatoria». Sin ficha, cada persona calcula distinto y el indicador pierde valor.',
        ],
      },
      {
        titulo: 'Los tiempos del INVIMA como contexto',
        parrafos: [
          'La Dirección de Medicamentos y Productos Biológicos publica en la página **Tiempos en los trámites de registros sanitarios** los tiempos asociados a sus trámites y los tiempos de ley. Úsalos como **contexto**: para fijar expectativas realistas con la gerencia, para detectar trámites propios que superan con creces los tiempos habituales y para decidir cuándo conviene un **derecho de petición** sobre el estado de un trámite. No confundas los tiempos del INVIMA, que no controlas, con tus indicadores, que miden lo que el área sí controla.',
          'Revisa los indicadores cada mes y analiza las **tendencias**, no solo el valor del mes: un tiempo de respuesta a autos que crece tres meses seguidos indica un problema de carga o de proceso, aunque todavía esté dentro de la meta.',
        ],
      },
    ],
    caso: {
      titulo: 'Una meta mal elegida',
      contexto: 'La gerencia fija como meta del área regulatoria «obtener las aprobaciones del INVIMA en menos de tres meses».',
      pregunta: '¿Qué le observas?',
      opciones: [
        { texto: 'Es una buena meta porque es ambiciosa.', correcta: false, retro: 'El tiempo de decisión depende del INVIMA; el área no lo controla.' },
        { texto: 'Mide algo que el área no controla; conviene medir lo controlable (preparación, rechazos, respuesta a autos) y usar los tiempos publicados por el INVIMA como contexto.', correcta: true, retro: 'Correcto. Los indicadores deben medir el desempeño del área; los tiempos de la autoridad son contexto y base para gestiones como el derecho de petición.' },
        { texto: 'Es mejor no fijar metas.', correcta: false, retro: 'Las metas son útiles si miden lo que el área puede mejorar.' },
      ],
    },
    errores: [
      { error: 'Medir solo los rechazos.', correccion: 'Combina eficacia, eficiencia y riesgo.' },
      { error: 'Calcular indicadores sin ficha.', correccion: 'Define fórmula, fuente, frecuencia, meta y responsable.' },
      { error: 'Fijar metas sobre los tiempos del INVIMA.', correccion: 'Mide lo controlable y usa los tiempos del INVIMA como contexto.' },
    ],
    comprueba: [
      { pregunta: 'Nombra un indicador de eficacia, uno de eficiencia y uno de riesgo.', respuesta: 'Por ejemplo: radicación sin rechazo; tiempo de respuesta a autos; documentos en rojo.' },
      { pregunta: '¿Qué contiene la ficha de un indicador?', respuesta: 'Nombre, fórmula, fuente, frecuencia, meta y responsable.' },
      { pregunta: '¿Para qué sirven los tiempos que publica el INVIMA?', respuesta: 'Como contexto para fijar expectativas, detectar demoras y decidir gestiones como un derecho de petición.' },
    ],
    resumen: [
      'Indicadores de **eficacia**, **eficiencia** y **riesgo**, cada uno con su **ficha**.',
      'Mide lo que el área **controla**; los tiempos del INVIMA son **contexto**.',
      'Analiza **tendencias** cada mes.',
    ],
    referencias: [R.tiemposTramites, R.rimVeeva, R.instructivoVerificacion],
    keywords: ['indicadores de gestión regulatoria', 'kpi asuntos regulatorios', 'indicadores área regulatoria farmacéutica', 'tiempos de trámites invima', 'tablero de indicadores regulatorios'],
  },
  {
    titulo: 'Derecho de petición y solicitudes de información (Ley 1755 de 2015)',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: 'Diez días para una copia',
      texto: 'Una empresa necesita la copia de una resolución antigua de un registro que adquirió en una compra de activos y no la encuentra en ningún archivo. La pide por correo informal y no obtiene respuesta. Si la hubiera pedido como **derecho de petición de documentos**, la Ley 1755 de 2015 le daría un término de **diez días** y, si no responden, la solicitud se entendería aceptada. Conocer las reglas del derecho de petición convierte una súplica en un derecho con plazos.',
    },
    objetivos: [
      'Describir las modalidades del derecho de petición y sus términos de respuesta.',
      'Aplicar las reglas sobre contenido, peticiones incompletas y prórrogas.',
      'Diferenciar el derecho de petición de los recursos y de las respuestas a autos.',
    ],
    conceptos: [
      { icono: 'Scale', termino: 'Derecho de petición', definicion: 'Derecho de toda persona a presentar peticiones respetuosas a las autoridades y obtener pronta resolución completa y de fondo; es gratuito y no requiere abogado.' },
      { icono: 'Clock', termino: 'Términos de respuesta', definicion: '15 días para las peticiones en general, 10 días para documentos e información y 30 días para consultas (art. 14).' },
      { icono: 'FileText', termino: 'Petición incompleta', definicion: 'La que no permite decidir; la autoridad requiere completarla dentro de los 10 días siguientes a la radicación, y el peticionario tiene hasta un mes para hacerlo (art. 17).' },
    ],
    mapa: {
      centro: 'Derecho de petición',
      ramas: [
        { titulo: 'Modalidades', icono: 'Layers', nodos: ['Interés general o particular', 'Información y copias', 'Consultas'] },
        { titulo: 'Términos', icono: 'Clock', nodos: ['15 días: general', '10 días: documentos e información', '30 días: consultas'] },
        { titulo: 'Reglas', icono: 'Scale', nodos: ['Contenido mínimo (art. 16)', 'Incompletas (art. 17)', 'Prórroga hasta el doble'] },
        { titulo: 'No confundir', icono: 'XCircle', nodos: ['Recursos', 'Respuesta a autos', 'Términos propios'] },
      ],
    },
    secciones: [
      {
        titulo: 'Modalidades y términos',
        parrafos: [
          'El **artículo 13** de la Ley 1755 de 2015 dice que toda persona puede presentar peticiones respetuosas a las autoridades, por motivos de interés general o particular, y obtener **pronta resolución completa y de fondo**. Toda actuación que alguien inicie ante una autoridad implica el ejercicio del derecho de petición **sin necesidad de invocarlo**. Por esa vía se puede pedir el reconocimiento de un derecho, la intervención de una entidad, la resolución de una situación jurídica, la prestación de un servicio, **información**, **examinar y obtener copias de documentos**, formular **consultas**, quejas, denuncias y reclamos, e interponer recursos. Es **gratuito** y no necesita abogado.',
          'El **artículo 14** fija los términos: toda petición se resuelve dentro de los **15 días** siguientes a su recepción; las peticiones de **documentos e información**, dentro de los **10 días**, y si no se responden en ese lapso **se entienden aceptadas**, de modo que la administración ya no puede negar los documentos y debe entregar las copias dentro de los **3 días** siguientes; y las **consultas** sobre materias a cargo de la autoridad, dentro de los **30 días**. Si excepcionalmente no puede responder a tiempo, la autoridad debe informarlo **antes del vencimiento**, con los motivos y el plazo, que **no puede exceder el doble** del inicial.',
        ],
      },
      {
        titulo: 'Contenido y peticiones incompletas',
        parrafos: [
          'El **artículo 16** exige como mínimo: la autoridad a la que se dirige; los nombres y apellidos del solicitante y de su representante o apoderado, con documento de identidad y dirección para correspondencia (si el peticionario es una persona privada inscrita en el registro mercantil, **debe indicar su dirección electrónica**); el **objeto**; las **razones**; la relación de los documentos que aporta; y la firma cuando corresponda. La autoridad no puede rechazar una petición por fundamentación inadecuada o incompleta.',
          'Según el **artículo 17**, si la petición radicada está incompleta y la actuación puede continuar, la autoridad requiere al peticionario **dentro de los 10 días siguientes** a la radicación para que la complete en un término **máximo de un mes**; el término para resolver se reactiva cuando el interesado aporta lo pedido. Si no lo hace ni pide prórroga antes de vencer el plazo, se entiende que **desistió**, y la autoridad archiva con acto motivado contra el que solo procede reposición.',
        ],
      },
      {
        titulo: 'Lo que no es un derecho de petición',
        parrafos: [
          'El derecho de petición **no reemplaza** los **recursos** contra un acto administrativo (la reposición se interpone dentro de los diez días siguientes a la notificación, según el CPACA) ni la **respuesta a un auto**, que tiene su propio término y entra con el radicado del trámite. En el área regulatoria se usa para pedir **copias** de expedientes o resoluciones, **información** sobre el estado de un trámite demorado, **consultas** sobre la interpretación de una norma o la clase de un cambio, y aclaraciones sobre una tarifa o un procedimiento. Las solicitudes de devolución de dinero del INVIMA, por ejemplo, se atienden en los términos de esta ley.',
        ],
      },
    ],
    caso: {
      titulo: 'La consulta con plazo de información',
      contexto: 'Un analista pide al INVIMA un concepto sobre si un cambio de proveedor de material de envase es de riesgo menor o moderado, y calcula diez días para la respuesta.',
      pregunta: '¿Calculó bien el término?',
      opciones: [
        { texto: 'Sí: toda solicitud al INVIMA tiene diez días.', correcta: false, retro: 'Los diez días son para documentos e información; una consulta sobre materias a cargo de la entidad tiene treinta días.' },
        { texto: 'No: es una consulta sobre materias a cargo del INVIMA, con término de 30 días, prorrogable hasta el doble si la autoridad lo informa antes del vencimiento.', correcta: true, retro: 'Correcto, según el artículo 14 de la Ley 1755 de 2015.' },
        { texto: 'No: las consultas no tienen término.', correcta: false, retro: 'Tienen término: 30 días desde su recepción.' },
      ],
    },
    errores: [
      { error: 'Pedir información por canales informales.', correccion: 'Radica un derecho de petición por los canales oficiales y guarda el radicado.' },
      { error: 'Usar un derecho de petición en lugar de un recurso.', correccion: 'Los recursos tienen su término (10 días) y su forma propios.' },
      { error: 'Omitir el correo electrónico de la empresa en la petición.', correccion: 'Las personas inscritas en el registro mercantil deben indicar su dirección electrónica.' },
    ],
    comprueba: [
      { pregunta: '¿Cuáles son los términos de respuesta del artículo 14?', respuesta: '15 días en general, 10 días para documentos e información y 30 días para consultas.' },
      { pregunta: '¿Qué pasa si no responden una petición de documentos en diez días?', respuesta: 'Se entiende aceptada; no se pueden negar los documentos y las copias se entregan dentro de los tres días siguientes.' },
      { pregunta: '¿Hasta cuánto puede prorrogarse el término?', respuesta: 'Hasta el doble del inicialmente previsto, informándolo antes del vencimiento con motivos y plazo.' },
    ],
    resumen: [
      'Términos: **15** (general), **10** (documentos e información) y **30** días (consultas); prórroga hasta el **doble**.',
      'Contenido mínimo del **art. 16** y peticiones incompletas del **art. 17**.',
      'No reemplaza **recursos** ni **respuestas a autos**.',
    ],
    referencias: [R.ley1755, R.cpaca, R.circularPago],
    keywords: ['derecho de petición', 'ley 1755 de 2015', 'términos derecho de petición', 'derecho de petición de información 10 días', 'derecho de petición invima', 'qué es el derecho de petición'],
  },
  {
    titulo: 'Caso: redactar un derecho de petición de información ante el INVIMA',
    unidad: UNIDAD,
    duracion: 40,
    gancho: {
      titulo: 'Nueve meses sin pronunciamiento',
      texto: 'Tu empresa radicó una modificación hace nueve meses, muy por encima de los tiempos que publica la Dirección de Medicamentos. La consulta en Trámites en Línea no muestra actuaciones nuevas y la gerencia necesita saber si el producto podrá lanzarse en el segundo semestre. Vas a redactar, radicar y seguir un **derecho de petición de información** ante el INVIMA.',
    },
    objetivos: [
      'Redactar un derecho de petición de información con el contenido mínimo del artículo 16 de la Ley 1755 de 2015.',
      'Radicarlo por un canal oficial y registrar su seguimiento.',
      'Calcular el término de respuesta y prever las acciones si no se cumple.',
    ],
    conceptos: [
      { icono: 'FileText', termino: 'Petición de información', definicion: 'Solicitud a una autoridad de datos o documentos en su poder; debe resolverse dentro de los 10 días siguientes a su recepción.' },
      { icono: 'ClipboardCheck', termino: 'Objeto numerado', definicion: 'Lista de preguntas o solicitudes concretas que facilita una respuesta completa y verificable.' },
      { icono: 'ClipboardList', termino: 'Seguimiento', definicion: 'Registro del radicado, la fecha de recepción, el término y la respuesta en el control del área.' },
    ],
    mapa: {
      centro: 'Petición de información',
      ramas: [
        { titulo: 'Redactar', icono: 'FileText', nodos: ['Autoridad y dependencia', 'Peticionario y correo', 'Objeto numerado y razones'] },
        { titulo: 'Radicar', icono: 'Stamp', nodos: ['Canal oficial PQRSD', 'Firma', 'Radicado'] },
        { titulo: 'Seguir', icono: 'CalendarClock', nodos: ['10 días hábiles', 'Prórroga informada', 'Registro en el control'] },
        { titulo: 'Usar', icono: 'Target', nodos: ['Informe a la gerencia', 'Decisiones de lanzamiento', 'Evidencia'] },
      ],
    },
    secciones: [
      {
        titulo: 'La estructura de la petición',
        parrafos: [
          'Siguiendo el **artículo 16** de la Ley 1755 de 2015, la petición tiene: **1. Destinatario**: INVIMA, Dirección de Medicamentos y Productos Biológicos. **2. Peticionario**: razón social, NIT, nombre del representante legal o apoderado con su documento, dirección y **correo electrónico** (obligatorio para personas inscritas en el registro mercantil). **3. Referencia**: número de radicado, fecha de radicación, producto y número de registro. **4. Objeto numerado**, por ejemplo: «1. Informar el estado actual del trámite con radicado XXXX. 2. Indicar si se han emitido autos o requerimientos y, en caso afirmativo, su fecha y forma de notificación. 3. Informar la etapa de evaluación en que se encuentra y la dependencia a cargo». **5. Razones**: el tiempo transcurrido frente a los tiempos publicados por el INVIMA y la necesidad de planear el abastecimiento. **6. Anexos**: poder si actúa un apoderado. **7. Firma**.',
          'Escribe en tono respetuoso, concreto y sin adjetivos: una petición clara obtiene respuestas claras. Evita mezclar en el mismo escrito una consulta jurídica compleja, que tendría un término distinto, con la solicitud de información.',
        ],
      },
      {
        titulo: 'Radicación y seguimiento',
        parrafos: [
          'Radica por el canal oficial de **PQRSD** del portal del INVIMA (o el que indique el instituto para cada caso) y conserva el **número de radicado** y la constancia de recepción. Registra la petición en el control del área: fecha de recepción, tipo (información), término de **10 días**, fecha de vencimiento y responsable. Si la autoridad informa una **prórroga** antes del vencimiento, anota el nuevo plazo, que no puede exceder el doble del inicial.',
          'Cuando llegue la respuesta, archívala en la carpeta de correspondencia del expediente y actualiza el control del trámite. Si no llega en el término, documenta el vencimiento y escala con el área legal las acciones que correspondan. En cualquier caso, presenta a la gerencia un resumen con los hechos, no con suposiciones.',
        ],
      },
    ],
    proceso: {
      titulo: 'Del borrador al archivo',
      pasos: [
        { titulo: 'Reúne los datos', detalle: 'Radicado, fechas, producto, registro y consultas previas en Trámites en Línea.', icono: 'Search' },
        { titulo: 'Redacta', detalle: 'Destinatario, peticionario con correo, referencia, objeto numerado, razones, anexos y firma.', icono: 'FileText' },
        { titulo: 'Revisa', detalle: 'Que sea una petición de información y no una consulta jurídica mezclada.', icono: 'CheckCircle2' },
        { titulo: 'Radica', detalle: 'Por el canal oficial; guarda el radicado y la constancia.', icono: 'Stamp' },
        { titulo: 'Sigue y archiva', detalle: 'Controla el término de 10 días, registra prórrogas y archiva la respuesta en el expediente.', icono: 'Archive', evidencia: 'Petición, radicado y respuesta en correspondencia.' },
      ],
    },
    caso: {
      titulo: 'El objeto mal planteado',
      contexto: 'Un primer borrador dice: «Solicitamos se agilice nuestro trámite, pues lleva demasiado tiempo y nos está causando graves perjuicios».',
      pregunta: '¿Cómo lo mejoras?',
      opciones: [
        { texto: 'Agregar más argumentos sobre los perjuicios.', correcta: false, retro: 'Los argumentos no reemplazan un objeto concreto; la autoridad necesita saber qué responder.' },
        { texto: 'Identificar el radicado y plantear preguntas numeradas y verificables: estado, autos emitidos y etapa de evaluación, con las razones en un párrafo aparte.', correcta: true, retro: 'Correcto. Un objeto numerado y concreto permite una respuesta completa y medible.' },
        { texto: 'Enviarlo como queja anónima para no afectar la relación con el INVIMA.', correcta: false, retro: 'La petición debe identificar al peticionario y el trámite para que la autoridad pueda responder sobre él.' },
      ],
    },
    errores: [
      { error: 'Redactar peticiones genéricas o emocionales.', correccion: 'Usa un objeto numerado, concreto y verificable.' },
      { error: 'No guardar el radicado de la petición.', correccion: 'Archiva radicado y constancia y registra el término.' },
      { error: 'Mezclar información y consulta jurídica en un solo escrito.', correccion: 'Sepáralas: tienen términos distintos (10 y 30 días).' },
    ],
    comprueba: [
      { pregunta: '¿Qué elementos mínimos tiene la petición según el artículo 16?', respuesta: 'Autoridad, peticionario con documento, dirección y correo, objeto, razones, relación de documentos y firma.' },
      { pregunta: '¿Cuál es el término para una petición de información?', respuesta: 'Diez días siguientes a su recepción.' },
      { pregunta: '¿Dónde se archiva la respuesta?', respuesta: 'En la carpeta de correspondencia del expediente, actualizando el control del trámite.' },
    ],
    resumen: [
      'Petición con **destinatario, peticionario, referencia, objeto numerado, razones, anexos y firma**.',
      'Radicación por **canal oficial** y control del término de **10 días**.',
      'Respuesta **archivada** y **reportada** a la gerencia con hechos.',
    ],
    referencias: [R.ley1755, R.tiemposTramites, R.consultasRegistros],
    keywords: ['modelo derecho de petición invima', 'cómo redactar un derecho de petición', 'derecho de petición de información', 'pqrsd invima', 'estado de trámite invima derecho de petición'],
  },
  {
    titulo: 'Caso integrador: gestión documental completa de una renovación con modificación',
    unidad: UNIDAD,
    duracion: 60,
    gancho: {
      titulo: 'Ocho meses para dos trámites',
      texto: 'Laboratorio Andino S.A.S. importa un **producto fitoterapéutico tradicional** fabricado en España, del que es apoderada en Colombia. El registro sanitario, de diez años según el Decreto 1156 de 2018, **vence en ocho meses**, y al mismo tiempo el fabricante cambiará el material de envase primario, lo que exige una **modificación**. Tú coordinas la gestión documental completa de los dos trámites. Este caso integra todo el curso.',
    },
    objetivos: [
      'Integrar consulta de bases públicas, documentos legales, legalización, tarifas, radicación, seguimiento, archivo e indicadores en un caso completo.',
      'Planear dos trámites relacionados (renovación y modificación) con sus requisitos y tiempos.',
      'Entregar los productos del caso: cronograma, checklist, matriz actualizada y memorando a la gerencia.',
    ],
    conceptos: [
      { icono: 'Leaf', termino: 'Renovación de fitoterapéuticos', definicion: 'El registro de los fitoterapéuticos dura 10 años renovables; la renovación automática exige mantener lo aprobado, estabilidad de 2 lotes industriales, BPM vigente y, en importados, certificado de venta libre vigente (Decreto 1156 de 2018, arts. 14 y 27).' },
      { icono: 'Split', termino: 'Trámites separados', definicion: 'Renovación y modificación se presentan como solicitudes distintas, cada una con su formulario, tarifa, pago y radicado.' },
      { icono: 'Route', termino: 'Gestión integral', definicion: 'Coordinación de todos los eslabones documentales, desde la consulta inicial hasta el archivo y el informe.' },
    ],
    mapa: {
      centro: 'Caso integrador',
      ramas: [
        { titulo: 'Diagnóstico', icono: 'Search', nodos: ['Consulta de registros e InvimÁgil', 'Resolución descargada', 'Régimen de vigencia'] },
        { titulo: 'Documentos', icono: 'Files', nodos: ['CVL y BPM vigentes', 'Poder y existencia', 'Apostilla y traducción'] },
        { titulo: 'Radicación', icono: 'Stamp', nodos: ['Dos solicitudes separadas', 'Tarifas del manual vigente', 'Checklist del instructivo'] },
        { titulo: 'Cierre', icono: 'Archive', nodos: ['Seguimiento y notificación', 'Versiones y archivo', 'Indicadores y memorando'] },
      ],
    },
    secciones: [
      {
        titulo: 'Tareas 1 a 4: diagnóstico, lista documental, legalización y cronograma',
        parrafos: [
          '**1. Diagnóstico.** Confirma en la consulta de registros (o InvimÁgil) el titular, el estado, la modalidad y la fecha de vencimiento, y descarga la última resolución del servicio de documentos del INVIMA, verificando su firma digital. Confirma el régimen: es un **fitoterapéutico**, con registro de **10 años renovables**; no aplica la vigencia indefinida de los medicamentos del Decreto 1474 de 2023.',
          '**2. Lista documental.** Para la renovación automática (Decreto 1156 de 2018, art. 27): mantener la información aprobada, **estudios de estabilidad de dos lotes industriales** con su historial de lote, **certificado BPM vigente** para fitoterapéuticos y **certificado de venta libre vigente** por ser importado. Para la modificación: los soportes del cambio de envase según la norma y las guías aplicables. Para ambos: formulario firmado, **poder** del titular con facultades completas y **certificado de existencia** del solicitante. Verifica los requisitos de cada trámite en la página oficial del INVIMA.',
          '**3. Legalización.** España es parte de la Convención de La Haya: el CVL, el poder y cualquier certificado del fabricante se **apostillan en España** y se **traducen oficialmente** en Colombia si no están en castellano. **4. Cronograma.** Planea hacia atrás desde una fecha interna de radicación de la renovación con varios meses de margen frente al vencimiento (el INVIMA verifica en las renovaciones que estén dentro del término legal; confirma ese término en los requisitos del trámite), pide todos los documentos en paralelo y presenta la **modificación como una solicitud separada**: el Decreto 334 de 2022 lo exige así para los medicamentos que regula y es la práctica prudente para no mezclar requisitos ni pagos.',
        ],
      },
      {
        titulo: 'Tareas 5 a 9: tarifa, radicación, seguimiento, archivo e indicadores',
        parrafos: [
          '**5. Tarifa y pago.** Identifica en el **manual tarifario vigente** el código de la renovación automática de fitoterapéuticos y el de la modificación; recuerda que hay dos pagos, cada uno atado a su radicado, y coordina el pago dentro de las 24 horas del enlace. **6. Radicación.** Aplica el checklist del instructivo de verificación: formulario completo y firmado, tarifa exacta, PDF por requisito, sin hipervínculos, coherencia entre formulario, pago y soportes.',
          '**7. Seguimiento.** Registra los dos radicados y sus llaves en el control; vigila autos, resoluciones pendientes por notificar y avisos; asegúrate de que el poder incluya la facultad de notificarse; ten listo un modelo de derecho de petición por si los tiempos se exceden. Recuerda que, según el INVIMA, una renovación presentada a tiempo sigue en curso mientras no haya pronunciamiento. **8. Archivo.** Congela las versiones radicadas, actualiza el control de versiones del envase y clasifica todo según la estructura del expediente y la TRD interna. **9. Indicadores.** Reporta tiempo de preparación, rechazos, autos recibidos y tiempo de respuesta.',
        ],
      },
      {
        titulo: 'Entregables',
        parrafos: [
          'Entrega cuatro productos: un **cronograma** hacia atrás con la ruta crítica (normalmente el CVL apostillado y la estabilidad); el **checklist** diligenciado para cada solicitud; la **matriz de vencimientos** actualizada con la nueva fecha del registro renovado y los documentos soporte; y un **memorando de una página** a la gerencia con el estado, los riesgos y las decisiones que necesitas de ella. La lección final del curso es que la gestión documental es una **cadena**: un poder sin la facultad de notificarse, un PDF con un enlace o una tarifa equivocada pueden costar un trámite que técnicamente estaba perfecto.',
        ],
      },
    ],
    caso: {
      titulo: 'Un solo radicado para todo',
      contexto: 'Para ahorrar un pago, el jefe propone incluir el cambio de envase dentro de la solicitud de renovación, en un solo formulario y un solo radicado.',
      pregunta: '¿Qué le respondes?',
      opciones: [
        { texto: 'Que es buena idea porque simplifica el trámite.', correcta: false, retro: 'Mezclar trámites expone la renovación a rechazo o retrasos por requisitos ajenos, y la tarifa no correspondería exactamente al trámite.' },
        { texto: 'Que son trámites distintos: cada uno con su formulario, tarifa, pago y radicado; mezclarlos arriesga la renovación, que tiene un vencimiento que no se puede perder.', correcta: true, retro: 'Correcto. El Decreto 334 de 2022 lo exige así para los medicamentos que regula y es la práctica prudente; el instructivo verifica que la tarifa corresponda exactamente al trámite radicado.' },
        { texto: 'Que se haga la modificación primero y la renovación después del vencimiento.', correcta: false, retro: 'La renovación debe presentarse dentro del término legal; esperar arriesga el registro.' },
      ],
    },
    errores: [
      { error: 'Aplicar a un fitoterapéutico la vigencia indefinida de los medicamentos.', correccion: 'Los fitoterapéuticos mantienen registro de 10 años renovables (Decreto 1156 de 2018).' },
      { error: 'Radicar renovación y modificación en una sola solicitud.', correccion: 'Preséntalas por separado, con su propio formulario, tarifa y pago.' },
      { error: 'Iniciar la cadena de apostilla y traducción tarde.', correccion: 'Pide los documentos en paralelo desde el inicio, con margen sobre la ruta crítica.' },
    ],
    comprueba: [
      { pregunta: '¿Qué exige el artículo 27 del Decreto 1156 de 2018 para la renovación automática?', respuesta: 'Mantener lo aprobado, estabilidad de dos lotes industriales con historial, BPM vigente y, en importados, CVL vigente.' },
      { pregunta: '¿Por qué se separan la renovación y la modificación?', respuesta: 'Porque son trámites con requisitos, tarifas y pagos propios; mezclarlos arriesga la renovación y la tarifa no correspondería exactamente.' },
      { pregunta: '¿Qué cuatro entregables cierra el caso?', respuesta: 'Cronograma, checklist diligenciado, matriz de vencimientos actualizada y memorando a la gerencia.' },
    ],
    resumen: [
      'Diagnóstico con **fuentes públicas** y **régimen de vigencia** correcto (fitoterapéutico: 10 años).',
      'Documentos **legalizados**, **dos trámites separados** y **checklist** antes de pagar.',
      'Seguimiento, **archivo**, **indicadores** y **memorando**: la gestión documental es una **cadena**.',
    ],
    referencias: [R.decreto1156, R.decreto334, R.guiaOficinaVirtual, R.instructivoVerificacion, R.tarifas, R.res1959],
    keywords: ['renovación registro sanitario fitoterapéutico', 'renovación y modificación registro sanitario', 'caso práctico trámite invima', 'gestión documental trámite invima', 'decreto 1156 de 2018 renovación'],
  },
];
