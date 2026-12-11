/**
 * Unidad 2. Seguimiento de trámites, notificaciones y bases de datos
 * públicas del INVIMA (7 clases).
 */
import { R } from './refs.mjs';

const UNIDAD = 'Unidad 2. Seguimiento de trámites, notificaciones y bases de datos públicas del INVIMA';

export default [
  {
    titulo: 'Introducción a la unidad: información pública del INVIMA para la gestión regulatoria',
    unidad: UNIDAD,
    duracion: 20,
    gancho: {
      titulo: 'El aviso que nadie leyó',
      texto: 'Una resolución que negaba una modificación se publicó en la lista de **notificación por aviso** del INVIMA. La empresa no revisaba esa lista, el término para interponer el recurso de reposición corrió y la decisión quedó en firme. Toda la información estaba ahí, pública y gratuita. Esta unidad te enseña a convertir las consultas públicas del INVIMA en una rutina de vigilancia del portafolio: qué publica el instituto, dónde y con qué frecuencia revisarlo.',
    },
    objetivos: [
      'Describir la información pública que el INVIMA ofrece sobre trámites, actos administrativos y productos.',
      'Relacionar cada fuente pública con una decisión de la gestión regulatoria diaria.',
      'Diseñar una rutina periódica de consulta para el portafolio de la empresa.',
    ],
    conceptos: [
      { icono: 'Eye', termino: 'Vigilancia del portafolio', definicion: 'Revisión periódica de las fuentes públicas del INVIMA para detectar a tiempo decisiones, notificaciones, cambios de estado y vencimientos de los productos propios.' },
      { icono: 'Database', termino: 'Fuente de verdad', definicion: 'La información oficial publicada por la autoridad, contra la que se valida el archivo interno de la empresa.' },
      { icono: 'CalendarClock', termino: 'Rutina de consulta', definicion: 'Calendario fijo de revisiones (diarias, semanales, mensuales) con responsable y registro de lo encontrado.' },
    ],
    mapa: {
      centro: 'Información pública del INVIMA',
      ramas: [
        { titulo: 'Trámites', icono: 'Search', nodos: ['Estado con llave en Trámites en Línea', 'Radicaciones y certificaciones por entregar', 'Tiempos de los trámites'] },
        { titulo: 'Actos administrativos', icono: 'Gavel', nodos: ['Resoluciones pendientes por notificar', 'Notificación por aviso', 'Registros concedidos, negados y cancelados'] },
        { titulo: 'Productos', icono: 'Pill', nodos: ['Consulta de registros sanitarios', 'InvimÁgil', 'CUM en datos abiertos'] },
        { titulo: 'Documentos', icono: 'FileCheck', nodos: ['Descarga de documentos emitidos', 'Verificación de firma digital', 'Apostilla'] },
      ],
    },
    secciones: [
      {
        titulo: 'Qué publica el INVIMA',
        parrafos: [
          'En la página **Consultas, registros y documentos asociados**, el INVIMA publica para medicamentos y productos biológicos listas de **certificaciones por entregar**, **resoluciones de registros sanitarios por periodo**, **registros concedidos, negados y cancelados por periodo**, **registros o renovaciones por periodo**, **resoluciones pendientes por notificar** y **notificaciones por aviso**. Además ofrece la **consulta de registros sanitarios** (básica, avanzada e InvimÁgil), la **descarga y verificación** de documentos que emite, y publica los conjuntos de datos del **Código Único de Medicamentos** en datos.gov.co. La Dirección de Medicamentos publica también los **tiempos** de los trámites de registros sanitarios.',
          'Ninguna de esas fuentes reemplaza la notificación formal ni la comunicación con el INVIMA, pero todas sirven para **anticiparse**: saber que una resolución está lista antes de que llegue el aviso, detectar que un registro cambió de estado o confirmar la información de un competidor o de un proveedor.',
        ],
      },
      {
        titulo: 'Una rutina de vigilancia',
        parrafos: [
          'Una rutina razonable para un área regulatoria mediana es: **a diario**, revisar el correo registrado en la Oficina Virtual y el estado de los trámites abiertos; **dos veces por semana**, las listas de resoluciones pendientes por notificar y de notificación por aviso; **cada mes**, cruzar el portafolio con la consulta de registros y con los conjuntos del CUM; y **cada trimestre**, revisar los tiempos publicados para ajustar las expectativas de la gerencia. Lo encontrado se registra con fecha y responsable, porque una consulta que no deja rastro no sirve como evidencia.',
          'Las clases de esta unidad recorren cada fuente: el estado de los trámites, las modalidades de notificación, la consulta de registros, el CUM y el IUM, y la descarga y verificación de documentos, y terminan con un caso de auditoría del portafolio usando solo información pública.',
        ],
      },
    ],
    caso: {
      titulo: 'Quién revisa los avisos',
      contexto: 'En una empresa con 30 registros, nadie tiene asignada la revisión de las listas de notificación por aviso del INVIMA; se asume que todo llega al correo.',
      pregunta: '¿Qué conviene hacer?',
      opciones: [
        { texto: 'Nada: si es importante, el INVIMA lo enviará al correo.', correcta: false, retro: 'La notificación por aviso existe precisamente cuando no se pudo notificar personalmente; si no la revisas, los términos corren igual.' },
        { texto: 'Asignar un responsable y una frecuencia para revisar las listas públicas, y registrar cada revisión.', correcta: true, retro: 'Correcto. Una rutina con responsable y registro convierte la información pública en vigilancia efectiva.' },
        { texto: 'Revisar las listas solo cuando se espera una decisión.', correcta: false, retro: 'Las decisiones pueden llegar en trámites que la empresa no tiene presentes, como cancelaciones o actuaciones de oficio.' },
      ],
    },
    errores: [
      { error: 'Asumir que toda decisión del INVIMA llega por correo.', correccion: 'Revisa también las listas de resoluciones pendientes por notificar y de notificación por aviso.' },
      { error: 'Consultar sin dejar registro.', correccion: 'Anota fecha, fuente, hallazgo y responsable de cada consulta.' },
      { error: 'Usar el archivo interno como única fuente.', correccion: 'Valida periódicamente el archivo interno contra las fuentes oficiales.' },
    ],
    comprueba: [
      { pregunta: 'Nombra tres listas que el INVIMA publica sobre medicamentos.', respuesta: 'Por ejemplo: resoluciones pendientes por notificar, notificación por aviso, registros concedidos, negados o cancelados por periodo y certificaciones por entregar.' },
      { pregunta: '¿Para qué sirve una rutina de consulta?', respuesta: 'Para detectar a tiempo decisiones, notificaciones y cambios de estado del portafolio y dejar evidencia de la vigilancia.' },
      { pregunta: '¿Dónde publica el INVIMA los datos del CUM?', respuesta: 'En datos.gov.co, en conjuntos de vigentes, vencidos, en trámite de renovación y otros estados.' },
    ],
    resumen: [
      'El INVIMA publica **listas de actos administrativos**, **consultas de registros**, **documentos verificables** y **datos abiertos**.',
      'Esas fuentes sirven para **anticiparse**, no para reemplazar la notificación.',
      'Una **rutina con responsable y registro** convierte la información pública en vigilancia.',
    ],
    referencias: [R.consultasRegistros, R.consultaRegistrosSanitarios, R.datosCum, R.tiemposTramites],
    keywords: ['consultas invima', 'información pública invima', 'resoluciones pendientes por notificar invima', 'notificación por aviso invima', 'vigilancia regulatoria portafolio'],
  },
  {
    titulo: 'Consulta de estado de trámites, radicaciones y resoluciones por notificar',
    unidad: UNIDAD,
    duracion: 25,
    gancho: {
      titulo: 'Seis meses en silencio',
      texto: 'Un gerente pregunta cada semana en qué va la modificación que se radicó hace seis meses. El analista responde «en estudio», porque es lo que recuerda. Cuando por fin entra a consultar, descubre que hace tres semanas se emitió un auto con requerimientos y que el término para responder ya está corriendo. Consultar el estado de los trámites con método, y no de memoria, es la diferencia entre responder a tiempo y perder un trámite.',
    },
    objetivos: [
      'Consultar el estado de un trámite en Trámites en Línea con la llave asignada.',
      'Usar las listas públicas de radicaciones, certificaciones por entregar y resoluciones pendientes por notificar.',
      'Registrar el seguimiento en un control interno con fechas y términos.',
    ],
    conceptos: [
      { icono: 'Lock', termino: 'Llave de consulta', definicion: 'Código que la Oficina de Atención al Ciudadano envía al correo registrado tras el radicado, para consultar el trámite en Trámites en Línea.' },
      { icono: 'FileText', termino: 'Auto', definicion: 'Acto de trámite con el que el INVIMA requiere información o documentos dentro de una actuación; tiene un término para responder.' },
      { icono: 'Clock', termino: 'Término', definicion: 'Plazo legal o fijado por la autoridad para actuar: responder un auto, interponer un recurso, notificarse.' },
    ],
    mapa: {
      centro: 'Seguimiento de trámites',
      ramas: [
        { titulo: 'Consultar', icono: 'Search', nodos: ['Trámites en Línea con la llave', 'Correo registrado', 'Listas públicas'] },
        { titulo: 'Interpretar', icono: 'Eye', nodos: ['En estudio', 'Auto o requerimiento', 'Resolución emitida'] },
        { titulo: 'Actuar', icono: 'Timer', nodos: ['Calcular términos', 'Preparar respuesta', 'Notificarse a tiempo'] },
        { titulo: 'Registrar', icono: 'ClipboardList', nodos: ['Fecha de consulta', 'Estado encontrado', 'Próxima acción'] },
      ],
    },
    secciones: [
      {
        titulo: 'Dónde consultar el estado',
        parrafos: [
          'Con la radicación automática, el usuario recibe al pagar el **radicado con su código de consulta**, y la Oficina de Atención al Ciudadano envía después, al correo registrado, la **llave** para consultar el trámite en **Trámites en Línea**. Esa consulta muestra las actuaciones del expediente. Archiva la llave junto con el radicado: sin ella, la consulta se complica.',
          'Las **listas públicas** complementan la consulta: en la página de consultas y documentos asociados, el INVIMA publica para medicamentos las **certificaciones por entregar** y las **resoluciones pendientes por notificar**, además de los registros concedidos, negados y cancelados por periodo. Una resolución que aparece como pendiente por notificar es una señal para prepararse: revisar quién se notificará, si el apoderado tiene la facultad y qué recursos podrían proceder.',
        ],
      },
      {
        titulo: 'Del estado a la acción',
        parrafos: [
          'Cada estado exige una acción distinta. **En estudio** significa esperar, pero también vigilar los tiempos publicados por la Dirección de Medicamentos para detectar demoras. Un **auto** obliga a calcular el término de respuesta, asignar responsables y preparar los documentos; la respuesta **ingresa con el radicado existente**, como indica el instructivo de la Oficina Virtual. Una **resolución emitida** abre la etapa de notificación y, desde ella, el plazo de los recursos.',
          'Un dato útil de las preguntas frecuentes del INVIMA: si una **renovación** se presentó dentro de los tiempos establecidos y el registro vence mientras está en trámite, el trámite **continúa en curso** mientras no haya pronunciamiento del instituto. Conserva el radicado como evidencia de la oportunidad de la solicitud.',
        ],
      },
      {
        titulo: 'Un control interno de seguimiento',
        parrafos: [
          'El seguimiento se documenta en una hoja o sistema con una fila por trámite: producto, tipo de trámite, radicado, fecha de radicación, llave, fecha de la última consulta, estado, actuaciones (autos con fecha y término), responsable y próxima acción. Con esa estructura, la pregunta del gerente se responde en segundos y los términos no dependen de la memoria de nadie. En la unidad 5 convertirás este control en indicadores.',
        ],
      },
    ],
    caso: {
      titulo: 'La resolución en la lista',
      contexto: 'En la revisión semanal encuentras en la lista de resoluciones pendientes por notificar una resolución sobre un registro de tu empresa. Tu apoderado externo tiene un poder solo para radicar.',
      pregunta: '¿Qué haces?',
      opciones: [
        { texto: 'Esperar a que llegue la citación o el aviso.', correcta: false, retro: 'Esperar retrasa la notificación y, si el acto es desfavorable, reduce el tiempo útil para preparar un recurso.' },
        { texto: 'Verificar quién puede notificarse: el representante legal, un apoderado con esa facultad o una persona autorizada con carta firmada que indique el radicado; y gestionar la notificación.', correcta: true, retro: 'Correcto. Un poder solo para radicar no incluye notificarse; la carta de autorización es una alternativa sencilla.' },
        { texto: 'Pedir al apoderado que se notifique con su poder actual.', correcta: false, retro: 'Si el poder no incluye la facultad de notificarse, la diligencia puede no surtirse.' },
      ],
    },
    errores: [
      { error: 'Responder de memoria en qué va un trámite.', correccion: 'Consulta con la llave y registra la fecha y el estado encontrado.' },
      { error: 'Radicar la respuesta a un auto como un trámite nuevo.', correccion: 'Las respuestas a autos ingresan con el radicado existente.' },
      { error: 'No revisar las resoluciones pendientes por notificar.', correccion: 'Revísalas con frecuencia fija y prepara la notificación.' },
    ],
    comprueba: [
      { pregunta: '¿Qué envía Atención al Ciudadano después del radicado para consultar el trámite?', respuesta: 'Una llave de consulta al correo registrado, para usar en Trámites en Línea.' },
      { pregunta: '¿Qué pasa si una renovación presentada a tiempo no se resuelve antes del vencimiento?', respuesta: 'El trámite continúa en curso mientras el INVIMA no se pronuncie, según sus preguntas frecuentes.' },
      { pregunta: '¿Qué columnas mínimas tiene un control de seguimiento?', respuesta: 'Producto, trámite, radicado, fechas, llave, estado, autos y términos, responsable y próxima acción.' },
    ],
    resumen: [
      'El estado se consulta en **Trámites en Línea** con la **llave**, y se complementa con las **listas públicas**.',
      'Cada estado exige una acción: **esperar y vigilar**, **responder el auto** o **notificarse**.',
      'Un **control de seguimiento** con fechas y términos reemplaza la memoria.',
    ],
    referencias: [R.consultasRegistros, R.guiaOficinaVirtual, R.instructivoVerificacion, R.preguntasFrecuentes, R.tiemposTramites],
    keywords: ['consultar estado de trámite invima', 'trámites en línea invima consulta', 'resoluciones pendientes por notificar', 'radicado invima consulta', 'seguimiento de trámites invima'],
  },
  {
    titulo: 'Notificación de actos administrativos: electrónica, personal, por autorizado y por aviso',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: 'Diez días que empiezan sin avisar',
      texto: 'El INVIMA niega una modificación. La empresa no comparece a la notificación personal y el acto se notifica **por aviso**. Según el Código de Procedimiento Administrativo, esa notificación se entiende surtida al finalizar el día siguiente a la entrega del aviso, y desde ahí corren **diez días** para el recurso de reposición. Si nadie estaba mirando, el plazo se va. Conocer las modalidades de notificación es conocer cuándo empiezan a correr tus términos.',
    },
    objetivos: [
      'Diferenciar la notificación electrónica, personal, por persona autorizada y por aviso según el CPACA.',
      'Calcular desde cuándo corren los términos de los recursos después de cada modalidad.',
      'Preparar una carta de autorización para notificarse ante el INVIMA.',
    ],
    conceptos: [
      { icono: 'Zap', termino: 'Notificación electrónica', definicion: 'La que se hace por medios electrónicos cuando el administrado aceptó ese medio (art. 56 del CPACA).' },
      { icono: 'UserCheck', termino: 'Notificación personal', definicion: 'Entrega del acto al interesado, su representante, su apoderado o la persona autorizada, con copia íntegra, recursos, autoridad y plazos (art. 67).' },
      { icono: 'Truck', termino: 'Notificación por aviso', definicion: 'La que procede si la personal no se logra al cabo de cinco días del envío de la citación; se considera surtida al finalizar el día siguiente a la entrega del aviso (art. 69).' },
    ],
    mapa: {
      centro: 'Notificación (CPACA)',
      ramas: [
        { titulo: 'Electrónica', icono: 'Zap', nodos: ['Art. 56', 'Requiere aceptación', 'Puede pedirse otro medio'] },
        { titulo: 'Personal', icono: 'UserCheck', nodos: ['Art. 67', 'Interesado, apoderado o autorizado', 'Citación en 5 días (art. 68)'] },
        { titulo: 'Por aviso', icono: 'Truck', nodos: ['Art. 69', 'Si no se logra la personal en 5 días', 'Surtida al día siguiente de la entrega'] },
        { titulo: 'Recursos', icono: 'Gavel', nodos: ['Art. 76', 'Reposición y apelación', '10 días siguientes a la notificación'] },
      ],
    },
    secciones: [
      {
        titulo: 'Electrónica y personal',
        parrafos: [
          'El **artículo 56 del CPACA** (Ley 1437 de 2011) permite a las autoridades notificar por **medios electrónicos** siempre que el administrado **haya aceptado** ese medio; durante la actuación, el interesado puede pedir que las notificaciones siguientes no se hagan electrónicamente, salvo que el uso de medios electrónicos sea obligatorio. Por eso el correo registrado y la autorización de notificación electrónica son decisiones de gestión, no detalles de formulario.',
          'El **artículo 67** regula la **notificación personal**: las decisiones que ponen término a una actuación se notifican al interesado, a su representante o apoderado, o a la **persona debidamente autorizada** por el interesado. En la diligencia se entrega **copia íntegra, auténtica y gratuita** del acto, con la fecha y la hora, los recursos que proceden, la autoridad ante quien se interponen y los plazos; si falta alguno de esos requisitos, la notificación es inválida. Según el **artículo 68**, si no hay un medio más eficaz, la autoridad envía una **citación** dentro de los **cinco días** siguientes a la expedición del acto, a la dirección, fax o correo del expediente o del registro mercantil.',
        ],
      },
      {
        titulo: 'Por persona autorizada y por aviso',
        parrafos: [
          'Las preguntas frecuentes del INVIMA explican qué hacer si el titular del registro no puede acercarse a notificarse: puede **delegar a un tercero mediante una carta** que lo autorice a reclamar el acto administrativo, **indicando el número del radicado y el nombre de la persona autorizada**, firmada por el titular del registro; esa carta **no requiere autenticación ante notaría**. La otra opción es **esperar la notificación por aviso**.',
          'El **artículo 69** establece que, si la notificación personal no se logra **al cabo de cinco días del envío de la citación**, se hace por **aviso**, remitido a la dirección, fax o correo del expediente o del registro mercantil, con copia íntegra del acto. El aviso indica la fecha del acto, la autoridad, los recursos, las autoridades ante quienes se interponen, los plazos y la advertencia de que la notificación **se considera surtida al finalizar el día siguiente al de la entrega del aviso** en el lugar de destino. El INVIMA publica, además, listas de notificación por aviso de la Dirección de Medicamentos.',
        ],
      },
      {
        titulo: 'Desde cuándo corren los recursos',
        parrafos: [
          'El **artículo 76** dice que los recursos de **reposición y apelación** se interponen por escrito en la diligencia de notificación personal o **dentro de los diez días siguientes** a ella, a la notificación por aviso o al vencimiento del término de publicación, según el caso. En la práctica: anota en tu control la fecha exacta en que quedó surtida la notificación y calcula los diez días desde allí. Un recurso es una actuación jurídica: coordina con el área legal la decisión de interponerlo.',
        ],
      },
    ],
    proceso: {
      titulo: 'Carta de autorización para notificarse',
      pasos: [
        { titulo: 'Identifica el acto', detalle: 'Incluye el número del radicado del trámite y, si lo conoces, el número de la resolución.', icono: 'Search' },
        { titulo: 'Identifica al autorizado', detalle: 'Nombre completo y documento de identidad de la persona que se notificará.', icono: 'UserCheck' },
        { titulo: 'Define el alcance', detalle: 'Autoriza a notificarse y recibir el acto administrativo indicado.', icono: 'FileText' },
        { titulo: 'Firma el titular', detalle: 'La firma el titular del registro o su representante legal; no requiere autenticación notarial según el INVIMA.', icono: 'Signature' },
        { titulo: 'Registra la notificación', detalle: 'Anota la fecha en que quedó surtida y calcula el término de los recursos.', icono: 'CalendarClock', evidencia: 'Copia de la carta y constancia de notificación en el expediente.' },
      ],
    },
    caso: {
      titulo: 'El aviso del jueves',
      contexto: 'El aviso de una resolución que niega una modificación se entregó en la dirección de la empresa un jueves. El viernes fue hábil. El área regulatoria se entera el martes siguiente.',
      pregunta: '¿Desde cuándo se cuentan los diez días del recurso?',
      opciones: [
        { texto: 'Desde el martes, cuando el área se enteró.', correcta: false, retro: 'El término no depende de cuándo se enteró el área: la notificación por aviso se surte por ley.' },
        { texto: 'La notificación se considera surtida al finalizar el viernes (día siguiente a la entrega), y los diez días se cuentan desde allí.', correcta: true, retro: 'Correcto, según el artículo 69 del CPACA. Por eso la rutina de vigilancia debe incluir el correo y la dirección registrados.' },
        { texto: 'Desde la fecha de expedición de la resolución.', correcta: false, retro: 'Los recursos se cuentan desde la notificación, no desde la expedición del acto.' },
      ],
    },
    errores: [
      { error: 'Enviar a notificarse a alguien sin poder ni carta de autorización.', correccion: 'Usa un apoderado con la facultad de notificarse o una carta firmada con radicado y nombre del autorizado.' },
      { error: 'Contar los términos desde que el área se enteró.', correccion: 'Cuéntalos desde la notificación surtida según la modalidad del CPACA.' },
      { error: 'Desatender el correo y la dirección registrados.', correccion: 'Allí llegan citaciones y avisos: inclúyelos en la rutina diaria.' },
    ],
    comprueba: [
      { pregunta: '¿Qué exige el artículo 56 del CPACA para notificar electrónicamente?', respuesta: 'Que el administrado haya aceptado ese medio de notificación.' },
      { pregunta: '¿Cuándo procede la notificación por aviso?', respuesta: 'Cuando la notificación personal no se logra al cabo de cinco días del envío de la citación (art. 69).' },
      { pregunta: '¿Qué debe indicar la carta de autorización para notificarse ante el INVIMA?', respuesta: 'El número del radicado y el nombre de la persona autorizada, firmada por el titular; no requiere autenticación notarial.' },
    ],
    resumen: [
      'La notificación puede ser **electrónica** (con aceptación), **personal**, **por autorizado** o **por aviso**.',
      'El aviso se entiende surtido **al finalizar el día siguiente a su entrega**.',
      'Los recursos se interponen dentro de los **10 días** siguientes a la notificación (art. 76).',
    ],
    referencias: [R.cpaca, R.preguntasFrecuentes, R.consultasRegistros],
    keywords: ['notificación por aviso', 'notificación personal cpaca', 'notificación electrónica artículo 56 cpaca', 'carta de autorización notificación invima', 'recurso de reposición 10 días', 'notificación de actos administrativos invima'],
  },
  {
    titulo: 'Consulta de registros sanitarios: básica, avanzada e InvimÁgil',
    unidad: UNIDAD,
    duracion: 25,
    gancho: {
      titulo: 'El proveedor con registro «en trámite»',
      texto: 'Un hospital va a comprar un medicamento a un distribuidor nuevo. El distribuidor jura que el producto tiene registro sanitario vigente. La regente de farmacia hace en dos minutos lo que cualquier área regulatoria debería hacer siempre: consulta el registro en la página del INVIMA, verifica el titular, el estado y las presentaciones, y guarda la evidencia. La **consulta de registros sanitarios** es la herramienta más usada del sector, y también la más subutilizada.',
    },
    objetivos: [
      'Diferenciar la consulta básica, la consulta avanzada y la consulta InvimÁgil del INVIMA.',
      'Interpretar el número, el estado y los datos principales de un registro sanitario.',
      'Documentar una consulta como evidencia para el expediente o para una compra.',
    ],
    conceptos: [
      { icono: 'Search', termino: 'Consulta básica', definicion: 'Búsqueda rápida de registros sanitarios en la consulta de registros del INVIMA, por datos como el número o el nombre del producto.' },
      { icono: 'Database', termino: 'Consulta avanzada', definicion: 'Búsqueda con más criterios, que incluye la información de los códigos CUM de las presentaciones comerciales.' },
      { icono: 'Scan', termino: 'Consulta InvimÁgil', definicion: 'Buscador de autorizaciones de comercialización y certificados por grupo de producto, con búsqueda por nombre, número de autorización, marca, titular, fabricante o importador.' },
    ],
    mapa: {
      centro: 'Consulta de registros',
      ramas: [
        { titulo: 'Básica', icono: 'Search', nodos: ['Rápida', 'Número o nombre', 'Estado del registro'] },
        { titulo: 'Avanzada', icono: 'Database', nodos: ['Más criterios', 'Presentaciones y CUM', 'Titular y fabricante'] },
        { titulo: 'InvimÁgil', icono: 'Scan', nodos: ['Autorizaciones y certificados', 'Por grupo de producto', 'Marca, titular, fabricante, importador'] },
        { titulo: 'Evidencia', icono: 'FileCheck', nodos: ['Captura con fecha', 'Resolución descargada', 'Registro en el expediente'] },
      ],
    },
    secciones: [
      {
        titulo: 'Tres puertas para la misma pregunta',
        parrafos: [
          'La página **Consulta de registros sanitarios** del INVIMA, presentada como la forma de consultar la validez y el estado de los registros que emite, ofrece tres pestañas. La **consulta básica** es la más rápida para confirmar si un número o un producto tiene registro y en qué estado está. La **consulta avanzada** permite más criterios y muestra la información de las presentaciones comerciales con su **CUM**. La **consulta InvimÁgil** lleva al sistema de consulta de autorizaciones de comercialización y certificados: se elige el grupo de producto y el tipo de proceso, y se busca por nombre del producto, número de autorización, marca, titular, fabricante o importador. Las consultas tienen caracteres de verificación (captcha), así que no se automatizan con facilidad: para cruces masivos sirven los datos abiertos del CUM.',
        ],
      },
      {
        titulo: 'Cómo leer un registro',
        parrafos: [
          'Un número de registro de medicamento sigue un patrón como **INVIMA 2023M-0012345-R2**: el año de expedición del acto, una letra que indica el tipo de producto, un consecutivo y, cuando el registro se ha renovado, un sufijo como **-R1** o **-R2**. Los productos fitoterapéuticos usan otras codificaciones definidas en el Decreto 1156 de 2018 (por ejemplo, PFM o PFT antepuesto al año). Además del número, revisa el **titular**, el **estado** (vigente, vencido, en trámite de renovación, cancelado u otros), la **modalidad** (fabricar y vender, importar y vender, entre otras), los **roles** (fabricante, importador, acondicionador) y las **presentaciones comerciales** aprobadas.',
          'Recuerda el cambio de 2023: el Decreto 1474 de 2023 dio **vigencia indefinida** a los registros de medicamentos, incluidos los vigentes a esa fecha que mantengan sus condiciones. Una fecha de vencimiento antigua en un registro de medicamento no significa necesariamente que esté vencido; si hay dudas, la resolución y la consulta oficial mandan, y en caso de discrepancia se consulta al INVIMA.',
        ],
      },
      {
        titulo: 'La consulta como evidencia',
        parrafos: [
          'Una consulta vale como evidencia si queda **documentada**: captura o PDF de la pantalla con la **fecha**, el criterio de búsqueda y el resultado; y, para los productos propios, la **resolución descargada** del servicio de documentos del INVIMA. En compras institucionales, esa evidencia protege al comprador; en el área regulatoria, permite demostrar que el archivo interno coincide con lo que la autoridad publica.',
        ],
      },
    ],
    caso: {
      titulo: 'Una sola presentación',
      contexto: 'Un distribuidor ofrece al hospital una presentación por 100 tabletas de un medicamento. En la consulta avanzada, el registro aparece vigente, pero solo con presentaciones por 10 y 30 tabletas.',
      pregunta: '¿Qué concluye la regente?',
      opciones: [
        { texto: 'Si el registro está vigente, cualquier presentación sirve.', correcta: false, retro: 'Las presentaciones comerciales se aprueban en el registro; una presentación no aprobada no está amparada.' },
        { texto: 'La presentación ofrecida no aparece aprobada; pide aclaración y soporte (resolución de modificación) antes de comprar, y documenta la consulta.', correcta: true, retro: 'Correcto. La consulta avanzada muestra las presentaciones con su CUM; la diferencia exige verificación.' },
        { texto: 'Basta con que el distribuidor envíe una carta afirmando que está aprobada.', correcta: false, retro: 'La evidencia válida es el acto administrativo del INVIMA, no una declaración del vendedor.' },
      ],
    },
    errores: [
      { error: 'Confirmar el registro sin revisar titular, modalidad y presentaciones.', correccion: 'Revisa todos los datos: un registro vigente puede no amparar lo que te ofrecen.' },
      { error: 'Concluir que un medicamento está vencido solo por una fecha antigua.', correccion: 'Considera la vigencia indefinida del Decreto 1474 de 2023 y verifica la resolución y el estado oficial.' },
      { error: 'Consultar sin guardar evidencia.', correccion: 'Guarda captura o PDF con fecha y criterio de búsqueda.' },
    ],
    comprueba: [
      { pregunta: '¿Qué agrega la consulta avanzada frente a la básica?', respuesta: 'Más criterios de búsqueda y la información de las presentaciones comerciales con su CUM.' },
      { pregunta: '¿Qué permite buscar InvimÁgil?', respuesta: 'Autorizaciones de comercialización y certificados, por producto, número, marca, titular, fabricante o importador.' },
      { pregunta: '¿Qué indica el sufijo -R2 en un número de registro?', respuesta: 'Que el registro ha sido renovado (segunda renovación).' },
    ],
    resumen: [
      '**Básica** para confirmar, **avanzada** para presentaciones y CUM, **InvimÁgil** para autorizaciones y certificados.',
      'Lee **número, titular, estado, modalidad, roles y presentaciones**.',
      'Una consulta sirve si queda **documentada** con fecha y resultado.',
    ],
    referencias: [R.consultaRegistrosSanitarios, R.decreto1474, R.decreto1156, R.descargaDocumentos],
    keywords: ['consulta registro sanitario invima', 'consultar registro invima', 'invimágil consulta', 'cómo verificar registro sanitario', 'consulta avanzada invima', 'registro sanitario vigente invima'],
  },
  {
    titulo: 'CUM, IUM y datos abiertos del INVIMA',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: 'Tres códigos para la misma caja',
      texto: 'Una caja de tabletas en una farmacia colombiana tiene un **registro sanitario**, un **CUM** por su presentación comercial y, en el estándar de datos del Ministerio, un **IUM**. Los tres conviven: el primero autoriza la comercialización, el segundo identifica la presentación en el sistema de salud y el tercero estandariza los datos del medicamento. Confundirlos produce errores en facturación, reportes y licitaciones. Y casi todo lo que necesitas para cruzarlos está en datos abiertos.',
    },
    objetivos: [
      'Explicar qué es el Código Único de Medicamentos (CUM) y qué información lo acompaña.',
      'Describir el Identificador Único de Medicamentos (IUM), sus tres niveles y dónde se solicita.',
      'Usar los conjuntos de datos abiertos del CUM para cruzar el portafolio de la empresa.',
    ],
    conceptos: [
      { icono: 'Tag', termino: 'CUM', definicion: 'Código Único de Medicamentos creado por el INVIMA (Circular 420 de 2006) para cada presentación comercial; se compone del expediente y un consecutivo de la presentación.' },
      { icono: 'Layers', termino: 'IUM', definicion: 'Identificador Único de Medicamentos del estándar de datos de medicamentos de uso humano (Resolución 3311 de 2018), con tres niveles: denominación común, medicamento comercial y presentación comercial.' },
      { icono: 'Database', termino: 'Datos abiertos del CUM', definicion: 'Conjuntos publicados por el INVIMA en datos.gov.co: CUM vigentes, vencidos, en trámite de renovación y otros estados.' },
    ],
    mapa: {
      centro: 'Identificación del medicamento',
      ramas: [
        { titulo: 'CUM', icono: 'Tag', nodos: ['Circular 420 de 2006', 'Por presentación comercial', 'Expediente + consecutivo'] },
        { titulo: 'IUM', icono: 'Layers', nodos: ['Resolución 3311 de 2018', 'SIDAM en SISPRO', 'Niveles I, II y III'] },
        { titulo: 'Datos abiertos', icono: 'Database', nodos: ['Vigentes', 'Vencidos y en trámite de renovación', 'Otros estados'] },
        { titulo: 'Usos', icono: 'Wrench', nodos: ['Cruce de portafolio', 'Facturación y reportes', 'Licitaciones'] },
      ],
    },
    secciones: [
      {
        titulo: 'El CUM',
        parrafos: [
          'La **Circular 420 del 28 de noviembre de 2006** del INVIMA explica que el instituto desarrolló el **Código Único de Medicamentos (CUM)** para tener un número único de reporte útil para todos los actores del sistema de salud, facilitar la trazabilidad y apoyar la toma de decisiones, incluida la de la Comisión Nacional de Precios. El CUM se otorga a los medicamentos **con base en sus presentaciones comerciales**, de forma secuencial, y se relaciona con la clasificación **ATC** de la OMS, la **forma farmacéutica**, la **vía de administración** y las **unidades de medida** según los listados ICH M5, las **presentaciones comerciales** autorizadas y el **principio activo**.',
          'En los datos publicados, cada presentación aparece con su **expediente** y su **consecutivo CUM** (por ejemplo, expediente 20012345 y consecutivo 01), junto con el estado del registro y el **estado del CUM** (activo o inactivo), la indicación de si es muestra médica, la ATC, la vía, el principio activo, la forma farmacéutica, los roles (fabricante, importador) y la modalidad. Mantener el CUM correcto es parte de la gestión del registro: una presentación nueva aprobada por modificación genera su propio consecutivo.',
        ],
      },
      {
        titulo: 'El IUM',
        parrafos: [
          'La **Resolución 3311 de 2018** del Ministerio de Salud definió el **estándar de datos de medicamentos de uso humano** en Colombia, y la Resolución 1113 de 2020 amplió uno de sus plazos. El estándar asigna un **Identificador Único de Medicamentos (IUM)** que se solicita en el aplicativo **SIDAM**, dentro de **SISPRO**, en tres niveles: el **IUM de primer nivel** para el medicamento en su denominación común (MDC), el **de segundo nivel** para el medicamento comercial (MC) y el **de tercer nivel** para la presentación comercial (MPC).',
          'El instructivo del SIDAM advierte dos cosas útiles para la gestión documental: antes de pedir un IUM de primer nivel hay que **buscar si ya existe** por el principio activo, y cualquier cambio en los **atributos básicos** del medicamento origina un **nuevo IUM**. Por eso los IUM deben estar en la matriz del portafolio junto al registro y al CUM.',
        ],
      },
      {
        titulo: 'Datos abiertos para cruzar el portafolio',
        parrafos: [
          'En **datos.gov.co** el INVIMA publica cuatro conjuntos: **Código Único de Medicamentos vigentes**, **vencidos**, **en trámite de renovación** y **otros estados**. Se pueden descargar en CSV o consultar por API y cruzar con la hoja maestra de la empresa por número de expediente o de registro. Ese cruce detecta diferencias que la consulta uno a uno no ve: presentaciones inactivas que la empresa cree activas, titulares desactualizados o roles que cambiaron. El caso de esta unidad lo pone en práctica.',
        ],
      },
    ],
    caso: {
      titulo: 'La licitación rechazada',
      contexto: 'Un hospital rechaza la oferta de un laboratorio porque el CUM informado no corresponde a la presentación ofertada: el laboratorio usó el consecutivo de la caja por 10 tabletas para ofertar la caja por 30.',
      pregunta: '¿Qué faltó en la gestión documental?',
      opciones: [
        { texto: 'Nada: el CUM es el mismo para todas las presentaciones de un registro.', correcta: false, retro: 'El CUM se asigna por presentación comercial: cada una tiene su consecutivo.' },
        { texto: 'Una matriz que relacione cada presentación con su CUM (expediente y consecutivo), validada contra los datos abiertos del INVIMA.', correcta: true, retro: 'Correcto. El cruce periódico con datos.gov.co evita ofertar con códigos equivocados.' },
        { texto: 'Usar el IUM de primer nivel en lugar del CUM.', correcta: false, retro: 'El IUM de primer nivel corresponde a la denominación común, no a una presentación comercial específica.' },
      ],
    },
    errores: [
      { error: 'Usar el mismo CUM para todas las presentaciones.', correccion: 'Cada presentación comercial tiene su consecutivo CUM.' },
      { error: 'Crear un IUM de primer nivel sin buscar si ya existe.', correccion: 'Busca primero por principio activo en el SIDAM.' },
      { error: 'Cruzar el portafolio consultando producto por producto.', correccion: 'Descarga los conjuntos del CUM en datos.gov.co y crúzalos con tu hoja maestra.' },
    ],
    comprueba: [
      { pregunta: '¿Qué norma creó el CUM y con qué base se asigna?', respuesta: 'La Circular 420 de 2006 del INVIMA; se asigna con base en las presentaciones comerciales.' },
      { pregunta: '¿Cuáles son los tres niveles del IUM?', respuesta: 'Primer nivel, denominación común (MDC); segundo, medicamento comercial (MC); tercero, presentación comercial (MPC).' },
      { pregunta: '¿Qué conjuntos del CUM publica el INVIMA en datos.gov.co?', respuesta: 'Vigentes, vencidos, en trámite de renovación y otros estados.' },
    ],
    resumen: [
      'El **CUM** identifica cada **presentación comercial** (expediente + consecutivo).',
      'El **IUM** estandariza los datos del medicamento en **tres niveles** y se solicita en **SIDAM**.',
      'Los **datos abiertos del CUM** permiten cruzar el portafolio completo.',
    ],
    referencias: [R.circular420, R.instructivoIum, R.datosCum],
    keywords: ['cum invima', 'código único de medicamentos', 'qué es el cum', 'ium medicamentos', 'identificador único de medicamentos sidam', 'datos abiertos cum invima', 'resolución 3311 de 2018'],
  },
  {
    titulo: 'Verificación y descarga de documentos emitidos por el INVIMA y firma digital',
    unidad: UNIDAD,
    duracion: 25,
    gancho: {
      titulo: 'La resolución escaneada',
      texto: 'Un distribuidor envía, para soportar una compra, la «resolución del INVIMA» de un producto: un escaneo torcido, sin firma visible. ¿Es auténtica? El INVIMA emite sus resoluciones y certificaciones con **firma digital** y ofrece servicios para **descargarlas** por número de documento y **verificar** su firma. En cinco minutos puedes pasar de la sospecha a la certeza, y guardar en tu expediente el documento original en lugar de una copia dudosa.',
    },
    objetivos: [
      'Descargar resoluciones, certificaciones y oficios emitidos por el INVIMA con el servicio oficial.',
      'Verificar la firma digital de un documento del INVIMA y la apostilla de la Cancillería.',
      'Incorporar al expediente el documento verificado como fuente de verdad.',
    ],
    conceptos: [
      { icono: 'Fingerprint', termino: 'Firma digital', definicion: 'Mecanismo criptográfico que permite verificar quién firmó un documento electrónico y que no fue alterado. La Ley 527 de 1999 reconoce efectos jurídicos a los mensajes de datos y a la firma digital.' },
      { icono: 'FileSearch', termino: 'Consulta de documentos emitidos', definicion: 'Servicio del INVIMA para descargar certificaciones, resoluciones y oficios indicando el tipo y el número de documento.' },
      { icono: 'Stamp', termino: 'Consulta de documentos de apostilla', definicion: 'Servicio para consultar las certificaciones del INVIMA apostilladas por la Cancillería.' },
    ],
    mapa: {
      centro: 'Documentos verificables',
      ramas: [
        { titulo: 'Descargar', icono: 'FileSearch', nodos: ['Tipo: certificación, resolución u oficio', 'Número del documento', 'PDF original'] },
        { titulo: 'Verificar', icono: 'Fingerprint', nodos: ['Firma digital en el lector de PDF', 'Instructivo del INVIMA', 'Documento sin alteraciones'] },
        { titulo: 'Apostilla y CIS', icono: 'Stamp', nodos: ['Consulta de apostilla', 'Certificados de inspección sanitaria', 'Número y radicado'] },
        { titulo: 'Archivar', icono: 'Archive', nodos: ['Original verificado', 'Fecha de descarga', 'Vínculo con el radicado'] },
      ],
    },
    secciones: [
      {
        titulo: 'Descargar el documento original',
        parrafos: [
          'En la página **Consulta y descarga de documentos emitidos por el Invima**, el instituto explica el procedimiento: en el servicio de consulta de documentos se elige el **tipo de documento** (certificación, resolución u oficio) y se digita el **número de documento**. Para las certificaciones apostilladas existe la **consulta de documentos de apostille de la Cancillería**, y para los **certificados de inspección sanitaria (CIS)** una consulta propia que pide el número del documento y el número de radicado del trámite. El resultado se descarga en **PDF**.',
          'Para el área regulatoria, esta descarga es la mejor fuente del expediente: en lugar de conservar el escaneo que alguien guardó, conserva el **PDF original firmado** descargado del servicio oficial, con la fecha de descarga anotada.',
        ],
      },
      {
        titulo: 'Verificar la firma digital',
        parrafos: [
          'El INVIMA recomienda abrir el PDF con un lector que valide firmas, como **Adobe Reader**, para comprobar correctamente la **firma digital** del documento. La página **Consulta y verificación de documentos** reúne la verificación de documentos con firma digital, un **instructivo para validar la firma digital**, la consulta de documentos de apostille y la de certificados de inspección sanitaria en puerto.',
          'Una firma válida indica que el documento lo firmó el certificado del firmante y que **no ha sido modificado** desde la firma. Si el lector muestra la firma como no válida o el documento modificado, no lo uses como soporte: descárgalo de nuevo del servicio oficial. La **Ley 527 de 1999** establece que no se negarán efectos jurídicos a una información por la sola razón de estar en forma de mensaje de datos, y reconoce la firma digital: por eso el PDF firmado es tan válido como el papel.',
        ],
      },
    ],
    proceso: {
      titulo: 'Verificar una resolución recibida de un tercero',
      pasos: [
        { titulo: 'Identifica el número', detalle: 'Toma el número de la resolución o certificación del documento recibido.', icono: 'Search' },
        { titulo: 'Descarga el original', detalle: 'Usa la consulta de documentos emitidos del INVIMA con el tipo y el número.', icono: 'FileSearch' },
        { titulo: 'Valida la firma', detalle: 'Abre el PDF en un lector que valide firmas digitales y revisa que sea válida y sin cambios.', icono: 'Fingerprint' },
        { titulo: 'Compara', detalle: 'Contrasta el contenido con la copia recibida: titular, producto, presentaciones, fechas.', icono: 'Split' },
        { titulo: 'Archiva', detalle: 'Guarda el PDF original con la fecha de descarga en el expediente correspondiente.', icono: 'Archive', evidencia: 'PDF oficial verificado.' },
      ],
    },
    caso: {
      titulo: 'Dos versiones de la misma resolución',
      contexto: 'El PDF que envió el distribuidor y el que descargaste del servicio del INVIMA tienen el mismo número, pero el del distribuidor incluye una presentación que no aparece en el oficial.',
      pregunta: '¿Qué haces?',
      opciones: [
        { texto: 'Usar el del distribuidor porque es más completo.', correcta: false, retro: 'La fuente de verdad es el documento oficial descargado y con firma digital válida.' },
        { texto: 'Usar el documento oficial, no aceptar la presentación adicional sin soporte y escalar la diferencia al área de compras o calidad.', correcta: true, retro: 'Correcto. Una diferencia entre una copia y el original es una alerta de posible alteración.' },
        { texto: 'Pedir al distribuidor que reenvíe el archivo en mejor calidad.', correcta: false, retro: 'La calidad de la imagen no es el problema: el contenido no coincide con el documento oficial.' },
      ],
    },
    errores: [
      { error: 'Archivar escaneos de resoluciones en lugar del original electrónico.', correccion: 'Descarga el PDF firmado del servicio oficial del INVIMA.' },
      { error: 'Abrir el PDF en un visor que no valida firmas.', correccion: 'Usa un lector que valide la firma digital, como recomienda el INVIMA.' },
      { error: 'Aceptar copias de terceros sin compararlas con el original.', correccion: 'Verifica siempre por número de documento en el servicio oficial.' },
    ],
    comprueba: [
      { pregunta: '¿Qué datos pide la consulta de documentos emitidos por el INVIMA?', respuesta: 'El tipo de documento (certificación, resolución u oficio) y el número del documento.' },
      { pregunta: '¿Qué recomienda el INVIMA para validar la firma digital?', respuesta: 'Abrir el PDF con un lector que valide firmas, como Adobe Reader, siguiendo su instructivo.' },
      { pregunta: '¿Qué ley reconoce efectos jurídicos a los mensajes de datos y a la firma digital?', respuesta: 'La Ley 527 de 1999.' },
    ],
    resumen: [
      'Descarga el **PDF original** de resoluciones, certificaciones y oficios por **tipo y número**.',
      'Valida la **firma digital** y desconfía de las copias que no coinciden.',
      'El documento oficial verificado es la **fuente de verdad** del expediente.',
    ],
    referencias: [R.descargaDocumentos, R.verificacionDocumentos, R.ley527],
    keywords: ['descargar resolución invima', 'consulta de documentos emitidos por el invima', 'verificar firma digital invima', 'validar documento invima', 'apostilla certificado invima'],
  },
  {
    titulo: 'Caso: auditoría documental de un portafolio con bases públicas del INVIMA',
    unidad: UNIDAD,
    duracion: 45,
    gancho: {
      titulo: 'Doce registros, cero certezas',
      texto: 'Asumes la coordinación regulatoria de una empresa con doce registros sanitarios de medicamentos. La persona anterior dejó un Excel sin fecha de actualización y una carpeta con resoluciones escaneadas. Tu primera tarea es responder a la gerencia: ¿qué tenemos realmente, en qué estado y con qué documentos? Lo vas a hacer solo con las **bases públicas del INVIMA**, sin pedir nada a nadie.',
    },
    objetivos: [
      'Ejecutar un diagnóstico del estado de un portafolio usando consultas públicas y datos abiertos del INVIMA.',
      'Detectar diferencias entre el archivo interno y la información oficial.',
      'Presentar hallazgos y un plan de acción priorizado.',
    ],
    conceptos: [
      { icono: 'ClipboardCheck', termino: 'Auditoría documental', definicion: 'Revisión sistemática que compara lo que la empresa cree tener con lo que la autoridad tiene registrado y con los documentos que lo soportan.' },
      { icono: 'Split', termino: 'Hallazgo', definicion: 'Diferencia concreta y verificable entre el archivo interno y la fuente oficial, con su impacto y su responsable.' },
      { icono: 'Flag', termino: 'Priorización', definicion: 'Orden de atención de los hallazgos según el riesgo: lo que puede afectar la comercialización primero.' },
    ],
    mapa: {
      centro: 'Auditoría del portafolio',
      ramas: [
        { titulo: 'Inventario', icono: 'Boxes', nodos: ['Lista de registros', 'Datos abiertos del CUM', 'Consulta de registros'] },
        { titulo: 'Documentos', icono: 'FileSearch', nodos: ['Resoluciones descargadas', 'Firma digital verificada', 'Modificaciones aprobadas'] },
        { titulo: 'Comparación', icono: 'Split', nodos: ['Titular y modalidad', 'Presentaciones y CUM', 'Estado'] },
        { titulo: 'Plan', icono: 'Flag', nodos: ['Hallazgos priorizados', 'Responsables y fechas', 'Informe a la gerencia'] },
      ],
    },
    secciones: [
      {
        titulo: 'Paso a paso',
        parrafos: [
          '**Paso 1, inventario oficial.** Descarga de datos.gov.co los conjuntos del CUM (vigentes, vencidos, en trámite de renovación y otros estados) y filtra por el nombre del titular. Obtendrás todas las presentaciones registradas a nombre de la empresa, con expediente, consecutivo, estado del registro y del CUM, modalidad y roles. Complementa con la consulta de registros sanitarios del INVIMA para cada número.',
          '**Paso 2, documentos.** Para cada registro, descarga la última resolución y las modificaciones aprobadas desde el servicio de documentos emitidos, y verifica su firma digital. Reemplaza los escaneos del archivo por los originales. **Paso 3, comparación.** Cruza el Excel heredado con el inventario oficial: titular, modalidad, fabricante, presentaciones y CUM, estado. Anota cada diferencia como hallazgo.',
          '**Paso 4, priorización y plan.** Ordena los hallazgos por riesgo: primero lo que afecta la comercialización (una presentación que se vende y no aparece aprobada, un registro cancelado que se sigue ofertando), luego lo que afecta la trazabilidad (CUM desactualizados, roles distintos) y por último lo documental (resoluciones faltantes). Asigna responsable y fecha a cada acción.',
        ],
      },
      {
        titulo: 'El informe a la gerencia',
        parrafos: [
          'El informe cabe en una página: cuántos registros y presentaciones tiene la empresa según el INVIMA, cuántos coinciden con el archivo interno, los hallazgos priorizados (por ejemplo, «dos presentaciones con CUM inactivo que siguen en la lista de precios», «tres resoluciones de modificación sin archivar») y el plan con responsables y fechas. Cierra con la recomendación de una **rutina periódica** de cruce con los datos abiertos, para que la auditoría no se repita como emergencia.',
        ],
      },
    ],
    caso: {
      titulo: 'El hallazgo más urgente',
      contexto: 'Tu auditoría encuentra: una presentación que se vende en el mercado y aparece con CUM inactivo; tres resoluciones de modificación que no estaban en el archivo; y un registro cuyo titular en el Excel no coincide con el oficial porque hubo una fusión hace dos años.',
      pregunta: '¿Por cuál empiezas?',
      opciones: [
        { texto: 'Por las resoluciones faltantes, porque son las más fáciles.', correcta: false, retro: 'Son importantes para el archivo, pero no ponen en riesgo inmediato la comercialización.' },
        { texto: 'Por la presentación con CUM inactivo que se sigue vendiendo: hay que aclarar su estado con el INVIMA y decidir sobre su comercialización.', correcta: true, retro: 'Correcto. Es el hallazgo con mayor riesgo sanitario y comercial; luego el titular y después el archivo.' },
        { texto: 'Por el titular, porque es un dato legal.', correcta: false, retro: 'Es relevante y debe corregirse en el archivo, pero si el oficial ya refleja la fusión, el riesgo inmediato es menor que el de una presentación inactiva en venta.' },
      ],
    },
    errores: [
      { error: 'Auditar solo con el archivo interno.', correccion: 'Contrasta siempre con las fuentes oficiales del INVIMA.' },
      { error: 'Presentar una lista de hallazgos sin prioridad.', correccion: 'Ordénalos por riesgo y asigna responsable y fecha.' },
      { error: 'Hacer la auditoría una vez y olvidarla.', correccion: 'Programa una rutina periódica de cruce con los datos abiertos.' },
    ],
    comprueba: [
      { pregunta: '¿Qué fuente permite obtener todas las presentaciones registradas de una empresa?', respuesta: 'Los conjuntos de datos abiertos del CUM en datos.gov.co, filtrados por titular.' },
      { pregunta: '¿Con qué criterio se priorizan los hallazgos?', respuesta: 'Por riesgo: primero lo que afecta la comercialización, luego la trazabilidad y por último lo documental.' },
      { pregunta: '¿Qué debe contener el informe a la gerencia?', respuesta: 'Inventario oficial, coincidencias con el archivo, hallazgos priorizados y un plan con responsables y fechas.' },
    ],
    resumen: [
      'Las **bases públicas** del INVIMA bastan para auditar el estado de un portafolio.',
      'Los **hallazgos** se priorizan por **riesgo** y se convierten en un **plan** con responsables.',
      'La auditoría se vuelve **rutina** con cruces periódicos de datos abiertos.',
    ],
    referencias: [R.datosCum, R.consultaRegistrosSanitarios, R.descargaDocumentos, R.verificacionDocumentos],
    keywords: ['auditoría documental regulatoria', 'auditoría de registros sanitarios', 'portafolio de registros sanitarios', 'datos abiertos invima cum', 'diagnóstico regulatorio'],
  },
];
