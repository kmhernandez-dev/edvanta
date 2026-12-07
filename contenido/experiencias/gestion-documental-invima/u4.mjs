/**
 * Unidad 4. Organización del expediente regulatorio, archivo y control de
 * vencimientos (6 clases).
 */
import { R } from './refs.mjs';

const UNIDAD = 'Unidad 4. Organización del expediente regulatorio, archivo y control de vencimientos';

export default [
  {
    titulo: 'Introducción a la unidad: del archivo de papel al expediente regulatorio gestionado',
    unidad: UNIDAD,
    duracion: 20,
    gancho: {
      titulo: 'La auditoría del viernes',
      texto: 'Un cliente internacional anuncia una auditoría de calidad para el viernes y pide ver el expediente regulatorio de tres productos: la resolución vigente, las modificaciones aprobadas, los poderes y los certificados que soportaron cada trámite. El área regulatoria tiene todo, pero repartido en correos, carpetas personales y cajas. Reunirlo toma dos días y deja dudas sobre cuál versión se radicó. Un **expediente gestionado** habría respondido en una hora. Esta unidad te enseña a construirlo.',
    },
    objetivos: [
      'Explicar qué distingue un expediente regulatorio gestionado de un archivo acumulado.',
      'Relacionar los principios archivísticos con la trazabilidad que exigen el INVIMA, los auditores y los clientes.',
      'Reconocer las herramientas de la unidad: Ley 594 de 2000, tablas de retención, control de versiones y matriz de vencimientos.',
    ],
    conceptos: [
      { icono: 'Archive', termino: 'Archivo acumulado', definicion: 'Documentos guardados sin orden, sin criterios de conservación y sin relación clara con los trámites; difícil de consultar y de auditar.' },
      { icono: 'Layers', termino: 'Expediente gestionado', definicion: 'Conjunto de documentos de un producto organizado con una estructura fija, versiones controladas, tiempos de conservación definidos y un control de vencimientos.' },
      { icono: 'Route', termino: 'Trazabilidad documental', definicion: 'Capacidad de demostrar qué se presentó, cuándo, con qué soportes y qué decidió la autoridad.' },
    ],
    mapa: {
      centro: 'Expediente gestionado',
      ramas: [
        { titulo: 'Estructura', icono: 'Layers', nodos: ['Carpetas fijas por producto', 'Nombres estandarizados', 'Un solo repositorio'] },
        { titulo: 'Conservación', icono: 'Archive', nodos: ['Ciclo vital del documento', 'Tablas de retención', 'Disposición final'] },
        { titulo: 'Versiones', icono: 'GitBranch', nodos: ['Código y versión', 'Copia congelada de lo radicado', 'Historial'] },
        { titulo: 'Vencimientos', icono: 'CalendarClock', nodos: ['Documentos soporte', 'Renovaciones que subsisten', 'Avisos obligatorios'] },
      ],
    },
    secciones: [
      {
        titulo: 'Del archivo al expediente',
        parrafos: [
          'Un **archivo acumulado** responde a la pregunta «¿dónde está?» con búsquedas largas e inciertas. Un **expediente gestionado** responde en minutos porque cada documento tiene un lugar fijo, un nombre estandarizado, una versión y un tiempo de conservación definido. La diferencia no es tecnológica: se puede tener un expediente gestionado en carpetas compartidas bien organizadas o un archivo caótico dentro de un software costoso.',
          'El estándar lo marcan quienes revisan: el INVIMA, que puede verificar en cualquier momento la información cargada en la Oficina Virtual; los auditores de calidad; y los clientes institucionales. Todos esperan que la empresa demuestre qué presentó y qué tiene aprobado, sin contradicciones.',
        ],
      },
      {
        titulo: 'La ruta de la unidad',
        parrafos: [
          'La clase 4.2 toma los conceptos de la **Ley 594 de 2000**, Ley General de Archivos, y los aplica como buena práctica en una empresa privada. La 4.3 enseña a construir una **tabla de retención documental** para las series regulatorias. La 4.4 implanta el **control de versiones** de dossiers y expedientes. La 4.5 diseña la **matriz y semáforo de vencimientos**, actualizada al régimen vigente: registros de medicamentos con vigencia indefinida desde 2023, renovaciones que subsisten y documentos soporte que sí vencen. La 4.6 integra todo en un portafolio de 25 registros.',
        ],
      },
    ],
    caso: {
      titulo: 'El software como solución',
      contexto: 'Ante el caos documental, la gerencia propone comprar un sistema de gestión documental y migrar todo tal como está.',
      pregunta: '¿Qué le recomiendas antes de migrar?',
      opciones: [
        { texto: 'Migrar ya: el software ordenará los documentos.', correcta: false, retro: 'Un software no define series, nombres, versiones ni tiempos de conservación; migrar el desorden lo traslada a otro lugar.' },
        { texto: 'Definir primero la estructura del expediente, la convención de nombres, el control de versiones y la tabla de retención, y migrar después con esas reglas.', correcta: true, retro: 'Correcto. Las reglas de gestión documental van antes que la herramienta.' },
        { texto: 'Imprimir todo para tener respaldo físico.', correcta: false, retro: 'El papel duplica el problema; lo que falta es organización y control.' },
      ],
    },
    errores: [
      { error: 'Confundir guardar con gestionar.', correccion: 'Gestionar implica estructura, versiones, conservación y control de vencimientos.' },
      { error: 'Esperar a una auditoría para organizar el archivo.', correccion: 'Organiza el expediente como rutina, no como emergencia.' },
      { error: 'Creer que la herramienta resuelve el método.', correccion: 'Define las reglas antes de elegir o migrar un sistema.' },
    ],
    comprueba: [
      { pregunta: '¿Qué distingue un expediente gestionado de un archivo acumulado?', respuesta: 'Estructura fija, nombres estandarizados, versiones controladas, tiempos de conservación y control de vencimientos.' },
      { pregunta: '¿Quiénes exigen trazabilidad documental al área regulatoria?', respuesta: 'El INVIMA, los auditores de calidad y los clientes institucionales.' },
      { pregunta: '¿Qué va primero, la herramienta o las reglas?', respuesta: 'Las reglas de gestión documental; la herramienta las implementa.' },
    ],
    resumen: [
      'Un **expediente gestionado** responde en minutos qué se presentó y qué está aprobado.',
      'Sus pilares: **estructura**, **conservación**, **versiones** y **vencimientos**.',
      'Las **reglas** van antes que el software.',
    ],
    referencias: [R.ley594, R.guiaOficinaVirtual, R.decreto1474],
    keywords: ['expediente regulatorio', 'gestión documental farmacéutica', 'archivo regulatorio', 'organización de expedientes registro sanitario', 'trazabilidad documental'],
  },
  {
    titulo: 'Ley 594 de 2000 aplicada al área regulatoria',
    unidad: UNIDAD,
    duracion: 25,
    gancho: {
      titulo: '¿Nos aplica la Ley de Archivos?',
      texto: 'En una reunión, alguien afirma que la Ley 594 de 2000 «obliga a todas las empresas a tener tablas de retención documental». Otro responde que solo aplica al Estado. Los dos tienen parte de razón. La ley comprende a la administración pública y a las entidades privadas que cumplen funciones públicas; para una empresa farmacéutica privada no es una obligación directa, pero sus conceptos son la mejor guía disponible para organizar un archivo regulatorio auditable.',
    },
    objetivos: [
      'Identificar el ámbito de aplicación de la Ley 594 de 2000 y su relación con las empresas privadas.',
      'Aplicar los conceptos de ciclo vital del documento y archivos de gestión, central e histórico al área regulatoria.',
      'Usar los principios de conservación y soporte documental como buena práctica.',
    ],
    conceptos: [
      { icono: 'Landmark', termino: 'Ámbito de la Ley 594 de 2000', definicion: 'La administración pública en sus distintos niveles, las entidades privadas que cumplen funciones públicas y los demás organismos regulados por la ley (art. 2).' },
      { icono: 'RefreshCw', termino: 'Ciclo vital del documento', definicion: 'Etapas por las que pasa un documento desde su producción hasta su disposición final; según la ley, los archivos se clasifican en de gestión, central e histórico (art. 23).' },
      { icono: 'Archive', termino: 'Archivo privado', definicion: 'Conjunto de documentos de personas naturales o jurídicas de derecho privado y los que se derivan de la prestación de sus servicios (art. 36).' },
    ],
    mapa: {
      centro: 'Ley 594 de 2000',
      ramas: [
        { titulo: 'Ámbito', icono: 'Landmark', nodos: ['Administración pública', 'Privados con funciones públicas', 'Privados: buena práctica'] },
        { titulo: 'Ciclo vital', icono: 'RefreshCw', nodos: ['Archivo de gestión', 'Archivo central', 'Archivo histórico'] },
        { titulo: 'Conservación', icono: 'ShieldCheck', nodos: ['Soportes durables', 'Tecnologías con organización', 'Sistema integrado de conservación'] },
        { titulo: 'En regulatorio', icono: 'Pill', nodos: ['Trámites en curso: gestión', 'Registros activos: central', 'Productos retirados: disposición'] },
      ],
    },
    secciones: [
      {
        titulo: 'A quién aplica',
        parrafos: [
          'El **artículo 2** de la Ley 594 de 2000 dice que la ley comprende a la **administración pública** en sus diferentes niveles, a las **entidades privadas que cumplen funciones públicas** y a los demás organismos regulados por ella. El **artículo 24** hace obligatorias las **tablas de retención documental** para las **entidades del Estado**. Para una empresa farmacéutica privada que no cumple funciones públicas, la ley no es una obligación directa; el **artículo 36** define el **archivo privado** y el 37 prevé que el Estado estimule la organización de los archivos privados de interés.',
          'Eso no le quita valor: la ley define un lenguaje y unos principios que cualquier auditor reconoce. Adoptarlos como **buena práctica** da al archivo regulatorio una estructura defendible, y facilita cumplir otras obligaciones de conservación que sí aplican a la empresa por otras normas (por ejemplo, las de buenas prácticas o las comerciales), que tu área de calidad o legal debe identificar.',
        ],
      },
      {
        titulo: 'El ciclo vital aplicado al expediente',
        parrafos: [
          'El **artículo 23** clasifica los archivos según el ciclo vital: el **archivo de gestión**, con la documentación de uso continuo por la oficina productora; el **archivo central**, que agrupa los documentos transferidos desde los archivos de gestión, de consulta menos frecuente pero todavía vigentes; y el **archivo histórico**, al que pasan los documentos de conservación permanente.',
          'Traducido al área regulatoria: los **trámites en curso** (borradores, radicados, autos pendientes) viven en el **archivo de gestión**; los **registros activos** con sus resoluciones, modificaciones aprobadas y certificados vigentes pasan a un **archivo central** ordenado por producto; y los expedientes de **productos retirados** o registros cancelados se conservan según la tabla de retención interna hasta su disposición final.',
        ],
      },
      {
        titulo: 'Soportes y conservación',
        parrafos: [
          'La ley pide que los documentos de archivo se elaboren en **soportes de comprobada durabilidad y calidad** (art. 47) y que la administración pública implemente un **sistema integrado de conservación** en cada fase del ciclo vital (art. 46). Para los soportes electrónicos, el **artículo 19** exige a las entidades del Estado que la incorporación de tecnologías respete la **organización archivística** y se apoye en estudios técnicos sobre conservación, seguridad, perdurabilidad y reproducción. Como buena práctica, aplica lo mismo: PDF de preservación para lo radicado, copias de seguridad y permisos de edición controlados.',
        ],
      },
    ],
    caso: {
      titulo: 'Borrar para ahorrar espacio',
      contexto: 'Para liberar espacio en el servidor, un analista propone borrar los expedientes de productos retirados del mercado hace un año.',
      pregunta: '¿Qué conviene hacer?',
      opciones: [
        { texto: 'Borrarlos: si el producto ya no se vende, no se necesitan.', correcta: false, retro: 'Pueden necesitarse para responder a la autoridad, a auditorías o a reclamaciones; su eliminación debe seguir un criterio definido.' },
        { texto: 'Aplicar la tabla de retención interna: conservarlos el tiempo definido para esa serie y decidir su disposición final de forma documentada.', correcta: true, retro: 'Correcto. La disposición final se decide con criterios previos y queda registrada.' },
        { texto: 'Imprimirlos antes de borrarlos.', correcta: false, retro: 'Cambiar de soporte no resuelve la falta de criterio de conservación.' },
      ],
    },
    errores: [
      { error: 'Afirmar que la Ley 594 obliga directamente a toda empresa privada.', correccion: 'Aplica a la administración pública y a privados con funciones públicas; para los demás es una buena práctica.' },
      { error: 'Mezclar trámites en curso con registros activos.', correccion: 'Separa archivo de gestión y archivo central según el ciclo vital.' },
      { error: 'Eliminar documentos sin criterio documentado.', correccion: 'Define tiempos y disposición final en una tabla de retención interna.' },
    ],
    comprueba: [
      { pregunta: '¿A quiénes comprende la Ley 594 de 2000?', respuesta: 'A la administración pública, a las entidades privadas que cumplen funciones públicas y a los demás organismos regulados por la ley.' },
      { pregunta: '¿Cuáles son los tres tipos de archivo según el ciclo vital?', respuesta: 'Archivo de gestión, archivo central y archivo histórico.' },
      { pregunta: '¿Para quién son obligatorias las tablas de retención según el artículo 24?', respuesta: 'Para las entidades del Estado.' },
    ],
    resumen: [
      'La **Ley 594 de 2000** obliga al **Estado** y a privados con **funciones públicas**; para los demás es **buena práctica**.',
      'El **ciclo vital**: archivo de **gestión**, **central** e **histórico**.',
      'Soportes **durables** y organización archivística también en lo **electrónico**.',
    ],
    referencias: [R.ley594, R.cursoTrd],
    keywords: ['ley 594 de 2000', 'ley general de archivos', 'ciclo vital del documento', 'archivo de gestión central e histórico', 'ley 594 empresas privadas'],
  },
  {
    titulo: 'Tablas de retención documental (TRD) para series regulatorias',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: '¿Cuánto tiempo guardamos esto?',
      texto: 'Nadie en el área regulatoria sabe cuánto tiempo guardar los borradores de un dossier, los comprobantes de pago o los expedientes de registros cancelados. Unos guardan todo para siempre; otros borran por intuición. Una **tabla de retención documental** responde esa pregunta una sola vez, por escrito y con criterio, para cada serie de documentos.',
    },
    objetivos: [
      'Explicar qué es una tabla de retención documental y sus componentes.',
      'Definir series y subseries documentales propias del área regulatoria.',
      'Asignar tiempos de retención y disposición final con criterios documentados.',
    ],
    conceptos: [
      { icono: 'Layers', termino: 'Serie documental', definicion: 'Conjunto de documentos homogéneos producidos por una misma función; por ejemplo, «expedientes de registros sanitarios» o «poderes y autorizaciones».' },
      { icono: 'Clock', termino: 'Tiempo de retención', definicion: 'Periodo que una serie permanece en el archivo de gestión y en el central antes de su disposición final.' },
      { icono: 'Trash2', termino: 'Disposición final', definicion: 'Decisión al terminar la retención: conservación total, eliminación, selección o reproducción en otro soporte.' },
    ],
    mapa: {
      centro: 'TRD regulatoria',
      ramas: [
        { titulo: 'Series', icono: 'Layers', nodos: ['Expedientes de registro', 'Documentos legales', 'Comunicaciones con el INVIMA'] },
        { titulo: 'Retención', icono: 'Clock', nodos: ['Archivo de gestión', 'Archivo central', 'Evento que inicia el conteo'] },
        { titulo: 'Disposición', icono: 'Trash2', nodos: ['Conservación total', 'Eliminación documentada', 'Selección o digitalización'] },
        { titulo: 'Aprobación', icono: 'BadgeCheck', nodos: ['Regulatorio, calidad y legal', 'Revisión periódica', 'Registro de eliminaciones'] },
      ],
    },
    secciones: [
      {
        titulo: 'Qué es una TRD',
        parrafos: [
          'Una **tabla de retención documental** es el listado de las **series** y **subseries** documentales de una dependencia, con el **tiempo de retención** en cada fase del archivo y la **disposición final** de cada una. Para las entidades del Estado es obligatoria (art. 24 de la Ley 594 de 2000) y el Archivo General de la Nación tiene una metodología para construirla, que la Función Pública enseña en un curso abierto. Para una empresa privada, adoptarla es una buena práctica que vuelve auditable el archivo regulatorio.',
          'El método general es: **identificar las funciones** del área; **definir las series** que cada función produce; **valorar** cada serie (para qué sirve, quién la necesita, qué norma obliga a conservarla); **asignar tiempos** en archivo de gestión y central; y **definir la disposición final**. El resultado se aprueba formalmente y se revisa periódicamente.',
        ],
      },
      {
        titulo: 'Series del área regulatoria',
        parrafos: [
          'Un punto de partida razonable: **expedientes de registros sanitarios** (resoluciones, modificaciones aprobadas, dossier vigente), con conservación durante toda la vida del registro y un periodo posterior definido por la empresa; **trámites** (radicados, autos, respuestas, comprobantes de pago); **documentos legales** (poderes, certificados de existencia, autorizaciones), ligados a la vigencia de los trámites que soportan; **certificados** (CPP, CVL, BPM) con su apostilla y traducción; **etiquetas e insertos aprobados**; y **comunicaciones con el INVIMA** (derechos de petición, consultas, correos institucionales).',
          'El tiempo de retención se cuenta desde un **evento** definido, no desde la fecha del documento: por ejemplo, «desde la cancelación o pérdida de fuerza ejecutoria del registro» para el expediente, o «desde la resolución que decide el trámite» para los borradores. Los plazos concretos dependen de las obligaciones legales y contractuales de cada empresa: defínelos con las áreas de calidad y legal y documenta la justificación de cada uno.',
        ],
      },
    ],
    proceso: {
      titulo: 'Construir la TRD del área regulatoria',
      pasos: [
        { titulo: 'Funciones', detalle: 'Lista las funciones del área: registrar, modificar, renovar, notificarse, responder, archivar.', icono: 'Workflow' },
        { titulo: 'Series', detalle: 'Define las series y subseries que produce cada función, con ejemplos de documentos.', icono: 'Layers' },
        { titulo: 'Valoración', detalle: 'Para cada serie: para qué sirve, quién la consulta y qué norma u obligación exige conservarla.', icono: 'Scale' },
        { titulo: 'Tiempos y evento', detalle: 'Asigna retención en gestión y central, contada desde un evento definido.', icono: 'Clock' },
        { titulo: 'Disposición y aprobación', detalle: 'Define la disposición final, aprueba con calidad y legal, y registra cada eliminación.', icono: 'BadgeCheck', evidencia: 'TRD aprobada y registro de eliminaciones.' },
      ],
    },
    caso: {
      titulo: 'Los borradores de 2019',
      contexto: 'El servidor guarda miles de borradores de dossiers de 2019 cuyos trámites ya se resolvieron. Las versiones radicadas y aprobadas están archivadas aparte.',
      pregunta: '¿Qué indica una buena TRD para esos borradores?',
      opciones: [
        { texto: 'Conservarlos para siempre por si acaso.', correcta: false, retro: 'Conservar todo indefinidamente encarece y dificulta encontrar lo importante.' },
        { texto: 'Definir un tiempo de retención contado desde la resolución del trámite y, cumplido, eliminarlos de forma documentada, conservando siempre lo radicado y aprobado.', correcta: true, retro: 'Correcto. La TRD distingue entre borradores y versiones radicadas, y documenta la eliminación.' },
        { texto: 'Eliminarlos hoy mismo sin registro.', correcta: false, retro: 'Eliminar sin criterio aprobado ni registro deja a la empresa sin forma de demostrar qué se hizo.' },
      ],
    },
    errores: [
      { error: 'Contar los tiempos desde la fecha del documento.', correccion: 'Cuéntalos desde un evento definido, como la decisión del trámite o la cancelación del registro.' },
      { error: 'Eliminar documentos sin registro.', correccion: 'Cada eliminación se documenta con serie, fechas y responsable.' },
      { error: 'Construir la TRD solo desde regulatorio.', correccion: 'Valídala con calidad y legal, que conocen otras obligaciones de conservación.' },
    ],
    comprueba: [
      { pregunta: '¿Qué contiene una tabla de retención documental?', respuesta: 'Las series y subseries documentales, su tiempo de retención en cada fase del archivo y su disposición final.' },
      { pregunta: 'Nombra tres series documentales del área regulatoria.', respuesta: 'Por ejemplo: expedientes de registros, trámites, documentos legales, certificados, etiquetas e insertos aprobados, comunicaciones con el INVIMA.' },
      { pregunta: '¿Desde cuándo conviene contar el tiempo de retención?', respuesta: 'Desde un evento definido, como la decisión del trámite o la cancelación del registro.' },
    ],
    resumen: [
      'La **TRD** fija para cada **serie** su **retención** y su **disposición final**.',
      'Se construye con **funciones, series, valoración, tiempos y aprobación**.',
      'Los tiempos se cuentan desde un **evento** y cada eliminación se **documenta**.',
    ],
    referencias: [R.ley594, R.cursoTrd],
    keywords: ['tablas de retención documental', 'qué es una trd', 'tabla de retención documental ejemplo', 'series documentales', 'disposición final de documentos'],
  },
  {
    titulo: 'Control de versiones de dossiers y expedientes',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: 'La especificación que ya había cambiado',
      texto: 'El INVIMA emite un auto sobre una especificación de un producto en modificación. El analista responde con el archivo de especificaciones de la carpeta compartida, sin notar que Calidad lo actualizó la semana anterior por un cambio interno que no se ha presentado. La respuesta mezcla dos versiones y genera un nuevo requerimiento. Con un **control de versiones**, el analista habría sabido cuál era la versión radicada y cuál la vigente.',
    },
    objetivos: [
      'Aplicar un sistema de codificación, versión, estado e historial a los documentos del dossier.',
      'Congelar como evidencia lo radicado ante el INVIMA.',
      'Sincronizar el control de versiones regulatorio con el control de cambios de calidad.',
    ],
    conceptos: [
      { icono: 'GitBranch', termino: 'Versión', definicion: 'Estado identificado de un documento (por ejemplo, 1.0 aprobada, 1.1 borrador de cambio, 2.0 nueva aprobada).' },
      { icono: 'Lock', termino: 'Copia congelada', definicion: 'Copia inalterable del paquete radicado, guardada con fecha y radicado, que demuestra qué se presentó.' },
      { icono: 'RefreshCw', termino: 'Control de cambios', definicion: 'Proceso de calidad que evalúa y aprueba cambios; su estado debe coincidir con el estado regulatorio de los documentos.' },
    ],
    mapa: {
      centro: 'Control de versiones',
      ramas: [
        { titulo: 'Identificar', icono: 'Tag', nodos: ['Código único', 'Versión mayor y menor', 'Convención de nombres'] },
        { titulo: 'Estados', icono: 'Workflow', nodos: ['Borrador y revisión', 'Radicado', 'Aprobado por el INVIMA', 'Obsoleto'] },
        { titulo: 'Evidencia', icono: 'Lock', nodos: ['Copia congelada de lo radicado', 'Historial con radicado', 'Nunca sobrescribir'] },
        { titulo: 'Sincronía', icono: 'RefreshCw', nodos: ['Control de cambios de calidad', 'Clase de modificación', 'Versión maestra vigente'] },
      ],
    },
    secciones: [
      {
        titulo: 'Los elementos de un buen control de versiones',
        parrafos: [
          'Cada documento del dossier lleva un **código único** (por ejemplo, producto, módulo, tipo y consecutivo: RLX-M3-ESP-001), un **número de versión** mayor y menor (1.0 aprobado, 1.1 borrador de cambio, 2.0 nueva versión aprobada), un **estado** (borrador, en revisión, aprobado internamente, radicado, aprobado por el INVIMA, obsoleto) y un **historial** con fecha, autor, motivo y el radicado o la resolución asociados. Los archivos siguen una **convención fija**, como CODIGO_vX.Y_AAAAMMDD_estado.pdf.',
          'Tres reglas no se negocian: **nunca sobrescribir** un archivo aprobado; mantener **una sola versión maestra vigente** por documento; y **congelar** el paquete radicado como copia inalterable (PDF fechado, idealmente con firma digital o un código de integridad) en la carpeta del trámite. Con la radicación automática, esa copia es tu única prueba de lo que cargaste.',
        ],
      },
      {
        titulo: 'Versiones y modificaciones al registro',
        parrafos: [
          'El dossier cambia durante toda la vida del producto, sobre todo por **modificaciones**. El **Decreto 334 de 2022** clasifica los cambios por nivel de riesgo y remite a **guías del INVIMA** para identificar la clase de modificación; el **Decreto 1474 de 2023** hizo obligatoria la aplicación de esas guías desde el **8 de noviembre de 2023** y permitió **agrupar bajo un mismo radicado** varios cambios de riesgo moderado o mayor, distinguiendo cada uno. Cada cambio agrupado debe ser trazable en el historial de versiones.',
          'Por eso el control de versiones regulatorio debe estar **sincronizado con el control de cambios de calidad**: un cambio aprobado internamente no está aprobado por el INVIMA hasta que la autoridad lo decida, cuando el cambio lo requiere. Los documentos deben mostrar ambos estados sin ambigüedad.',
        ],
      },
    ],
    proceso: {
      titulo: 'Responder un auto con control de versiones',
      pasos: [
        { titulo: 'Ubica lo radicado', detalle: 'Abre la copia congelada del trámite y la versión radicada del documento (por ejemplo, 2.1).', icono: 'Lock' },
        { titulo: 'Crea la nueva versión', detalle: 'Prepara la 2.2 con el ajuste pedido; nunca edites la 2.1.', icono: 'GitBranch' },
        { titulo: 'Registra el historial', detalle: 'Anota «respuesta al auto», el radicado, la fecha y el autor.', icono: 'ClipboardList' },
        { titulo: 'Aprueba y radica', detalle: 'Aprueba con Calidad y radica con el radicado existente; congela la respuesta.', icono: 'Stamp' },
        { titulo: 'Actualiza estados', detalle: 'Con la resolución, la 2.2 pasa a aprobada por el INVIMA y las anteriores a obsoletas, conservadas según la TRD.', icono: 'RefreshCw', evidencia: 'Historial con radicado y resolución.' },
      ],
    },
    caso: {
      titulo: 'Dos especificaciones vigentes',
      contexto: 'En la carpeta de un producto hay dos archivos llamados «especificaciones_final.pdf» y «especificaciones_final_v2.pdf». Nadie sabe cuál es la aprobada por el INVIMA.',
      pregunta: '¿Cómo se resuelve?',
      opciones: [
        { texto: 'Usar el más reciente.', correcta: false, retro: 'El más reciente puede ser un cambio interno no presentado o no aprobado.' },
        { texto: 'Contrastarlos con la resolución y la copia congelada del último trámite, asignar código, versión y estado a cada uno, y dejar una sola versión maestra vigente.', correcta: true, retro: 'Correcto. La resolución y lo radicado definen qué está aprobado; luego se normalizan nombres y estados.' },
        { texto: 'Borrar el más antiguo.', correcta: false, retro: 'Borrar sin verificar puede eliminar justo la versión aprobada.' },
      ],
    },
    errores: [
      { error: 'Nombrar archivos como «final», «final2» o «definitivo».', correccion: 'Usa código, versión, fecha y estado en el nombre.' },
      { error: 'Editar la versión radicada para responder un auto.', correccion: 'Crea una versión nueva y conserva intacta la radicada.' },
      { error: 'Tratar como aprobado un cambio que solo aprobó Calidad.', correccion: 'Distingue el estado interno del estado ante el INVIMA.' },
    ],
    comprueba: [
      { pregunta: '¿Qué elementos identifican un documento bajo control de versiones?', respuesta: 'Código único, número de versión, estado e historial con radicado o resolución.' },
      { pregunta: '¿Qué permitió el Decreto 1474 de 2023 sobre las modificaciones?', respuesta: 'Agrupar bajo un mismo radicado varios cambios de riesgo moderado o mayor, distinguiendo cada uno.' },
      { pregunta: '¿Por qué congelar lo radicado?', respuesta: 'Porque es la prueba inalterable de lo que se presentó, sobre todo con la radicación automática.' },
    ],
    resumen: [
      'Cada documento con **código, versión, estado e historial**.',
      '**Nunca sobrescribir** y **congelar** lo radicado.',
      'Versiones sincronizadas con el **control de cambios** y la **clase de modificación**.',
    ],
    referencias: [R.decreto334, R.decreto1474, R.guiaOficinaVirtual],
    keywords: ['control de versiones de documentos', 'control de versiones dossier', 'gestión de versiones regulatorio', 'agrupación de modificaciones decreto 1474', 'control de cambios regulatorio'],
  },
  {
    titulo: 'Matriz y semáforo de vencimientos del portafolio',
    unidad: UNIDAD,
    duracion: 35,
    gancho: {
      titulo: 'La matriz que miraba la fecha equivocada',
      texto: 'Una empresa mantenía una matriz con la fecha de vencimiento de cada registro de medicamento, todas pintadas en verde o amarillo. Desde el Decreto 1474 de 2023 esos registros tienen vigencia indefinida, pero la matriz seguía igual, mientras vencían sin control los certificados BPM de dos fabricantes y un poder del titular extranjero. La **matriz de vencimientos** tiene que mirar lo que hoy realmente vence.',
    },
    objetivos: [
      'Diseñar una matriz de vencimientos adaptada al régimen vigente de registros sanitarios.',
      'Incluir los vencimientos de los documentos soporte y las obligaciones con plazo, como los avisos de no comercialización y retiro.',
      'Implementar un semáforo con reglas claras y validarlo contra las fuentes públicas.',
    ],
    conceptos: [
      { icono: 'CalendarClock', termino: 'Matriz de vencimientos', definicion: 'Tabla que reúne, por producto, todas las fechas que obligan a actuar: documentos soporte, renovaciones que subsisten, avisos y términos de trámites.' },
      { icono: 'AlertTriangle', termino: 'Semáforo', definicion: 'Regla de colores según los días que faltan para la fecha límite de actuar, no para la fecha de vencimiento.' },
      { icono: 'Flag', termino: 'Avisos obligatorios', definicion: 'Notificaciones al INVIMA con plazo: no comercialización temporal (máximo 30 días calendario) y retiro definitivo (al menos 6 meses de antelación).' },
    ],
    mapa: {
      centro: 'Qué vence hoy',
      ramas: [
        { titulo: 'Registros', icono: 'Pill', nodos: ['Medicamentos: vigencia indefinida', 'Fitoterapéuticos: 10 años renovables', 'Otros productos con vigencia'] },
        { titulo: 'Documentos soporte', icono: 'Files', nodos: ['Certificados BPM', 'CPP y CVL', 'Poderes y certificados de existencia'] },
        { titulo: 'Avisos', icono: 'Flag', nodos: ['No comercialización: 30 días', 'Retiro: 6 meses antes', 'Pérdida de fuerza ejecutoria'] },
        { titulo: 'Semáforo', icono: 'AlertTriangle', nodos: ['Fecha límite de actuar', 'Rojo, naranja, amarillo, verde', 'Validación con datos abiertos'] },
      ],
    },
    secciones: [
      {
        titulo: 'Lo que vence desde 2023',
        parrafos: [
          'El **Decreto 1474 del 8 de septiembre de 2023** estableció que **la vigencia de los registros sanitarios de medicamentos será indefinida**, incluso para los que estaban vigentes, siempre que mantengan las condiciones aprobadas, sin perjuicio de las medidas que adopte el INVIMA en su función de inspección, vigilancia y control. La renovación automática del **Decreto 334 de 2022** (radicada con al menos un mes de antelación, art. 4) perdió su papel central para esos productos.',
          'La renovación **subsiste** para otros productos: el registro de los **fitoterapéuticos** tiene una vigencia de **10 años renovables** (Decreto 1156 de 2018, art. 14), con renovación automática sujeta a las condiciones del artículo 27. Para esos productos, la matriz debe controlar la fecha de vencimiento y una **fecha interna de inicio** con meses de margen; confirma el término de radicación aplicable en los requisitos del trámite, y recuerda que el INVIMA verifica en las renovaciones que la solicitud esté dentro del término legal.',
        ],
      },
      {
        titulo: 'Documentos soporte y avisos',
        parrafos: [
          'Lo que más vence hoy son los **documentos soporte**: los **certificados BPM** (el titular debe tener vigentes los de todos los establecimientos del proceso, art. 10 del Decreto 335 de 2022; los extranjeros sin fecha valen un año), los **CPP y CVL**, los **poderes** con término y los **certificados de existencia** que se usarán en trámites. Cada uno va en la matriz con fecha de expedición, vencimiento y la fecha en que debe pedirse el reemplazo.',
          'También van las **obligaciones con plazo** del artículo 18 del Decreto 334 de 2022, modificado por el Decreto 1474 de 2023: la **no comercialización temporal** se notifica al INVIMA en un plazo **no mayor a 30 días calendario** desde la situación que la causa; y el **retiro definitivo** del mercado se informa por escrito con **al menos seis meses de antelación**, al cabo de los cuales el titular solicita la **pérdida de fuerza ejecutoria** del acto que concedió el registro.',
        ],
      },
      {
        titulo: 'Columnas y semáforo',
        parrafos: [
          'Columnas mínimas: producto, número de registro, titular, fabricante, expediente y CUM, tipo de producto y régimen de vigencia, documento o evento que vence, fecha de expedición, fecha de vencimiento, **fecha límite de actuar**, **fecha interna de inicio**, estado y radicado, responsable y observaciones. El semáforo se calcula sobre la **fecha límite de actuar**: por ejemplo, **rojo** con menos de 3 meses y sin acción iniciada, **naranja** entre 3 y 6 meses, **amarillo** entre 6 y 12, y **verde** con más de 12 meses o con la acción ya radicada.',
          'Valida la matriz cada mes contra la consulta de registros y los conjuntos del CUM, y guarda los radicados como evidencia. Las preguntas frecuentes del INVIMA recuerdan que una renovación presentada a tiempo sigue en curso aunque el registro venza, mientras el instituto no se pronuncie: el radicado es la prueba.',
        ],
      },
    ],
    caso: {
      titulo: 'Rojo en dos certificados',
      contexto: 'Al actualizar la matriz encuentras: los registros de medicamentos de síntesis química en verde por vigencia indefinida; un fitoterapéutico importado cuyo registro vence en 14 meses; y dos certificados BPM extranjeros, sin fecha de vencimiento, expedidos hace once meses.',
      pregunta: '¿Qué priorizas?',
      opciones: [
        { texto: 'El fitoterapéutico, porque es el único registro que vence.', correcta: false, retro: 'Tiene 14 meses de margen; los certificados BPM vencen en un mes según la regla de un año del Decreto 335.' },
        { texto: 'Los dos certificados BPM, que vencen en un mes, y en paralelo programar la renovación del fitoterapéutico con su CVL vigente.', correcta: true, retro: 'Correcto. El semáforo se rige por la fecha límite de actuar; los certificados están en rojo.' },
        { texto: 'Nada: los registros de medicamentos ya no vencen.', correcta: false, retro: 'Que el registro no venza no significa que sus documentos soporte no venzan.' },
      ],
    },
    errores: [
      { error: 'Mantener vencimientos de registros de medicamentos como si siguieran venciendo.', correccion: 'Actualiza la matriz al régimen de vigencia indefinida del Decreto 1474 de 2023.' },
      { error: 'Controlar solo los registros y no los documentos soporte.', correccion: 'Incluye certificados BPM, CPP, CVL, poderes y certificados de existencia.' },
      { error: 'Calcular el semáforo sobre la fecha de vencimiento.', correccion: 'Calcúlalo sobre la fecha límite de actuar.' },
    ],
    comprueba: [
      { pregunta: '¿Qué productos siguen renovando su registro, según lo visto?', respuesta: 'Por ejemplo, los fitoterapéuticos, con registro de 10 años renovables según el Decreto 1156 de 2018.' },
      { pregunta: '¿En qué plazo se notifica la no comercialización temporal?', respuesta: 'En un plazo no mayor a 30 días calendario desde la situación que la causa.' },
      { pregunta: '¿Con cuánta antelación se informa el retiro definitivo?', respuesta: 'Con al menos seis meses de antelación.' },
    ],
    resumen: [
      'Medicamentos con **vigencia indefinida** (Decreto 1474 de 2023); **fitoterapéuticos**, **10 años** renovables.',
      'Lo que más vence: **certificados BPM, CPP, CVL, poderes** y certificados de existencia.',
      'Avisos con plazo: **no comercialización (30 días)** y **retiro (6 meses antes)**; semáforo sobre la **fecha límite de actuar**.',
    ],
    referencias: [R.decreto1474, R.decreto334, R.decreto1156, R.decreto335, R.preguntasFrecuentes],
    keywords: ['matriz de vencimientos registros sanitarios', 'semáforo de vencimientos excel', 'vigencia registro sanitario medicamentos', 'renovación registro sanitario fitoterapéuticos', 'no comercialización temporal invima', 'retiro definitivo medicamento invima'],
  },
  {
    titulo: 'Caso: organizar el expediente y el tablero de control de un portafolio de 25 registros',
    unidad: UNIDAD,
    duracion: 45,
    gancho: {
      titulo: 'Veinticinco registros y un correo lleno',
      texto: 'Asumes la coordinación regulatoria de una empresa con **25 registros sanitarios**: medicamentos de síntesis química nacionales e importados y dos fitoterapéuticos. Recibes PDF sin nombre en el correo, carpetas personales y un Excel con fechas de vencimiento de 2021. En un mes debes entregar a la gerencia un expediente organizado y un tablero de control. Este caso integra la unidad.',
    },
    objetivos: [
      'Construir paso a paso el expediente y el tablero de control de un portafolio real.',
      'Aplicar estructura de carpetas, TRD interna, control de versiones y matriz de vencimientos.',
      'Presentar a la gerencia hallazgos e indicadores en un informe de una página.',
    ],
    conceptos: [
      { icono: 'Layers', termino: 'Estructura de expediente', definicion: 'Carpetas fijas por producto que todos usan igual: legal, certificados, técnico, actos administrativos, etiquetas e insertos, correspondencia.' },
      { icono: 'LineChart', termino: 'Tablero de control', definicion: 'Vista que resume el estado del portafolio: expedientes completos, vencimientos en rojo, trámites abiertos y autos pendientes.' },
      { icono: 'Flag', termino: 'Plan de acción', definicion: 'Lista de acciones con responsable y fecha que resuelve los hallazgos del diagnóstico.' },
    ],
    mapa: {
      centro: 'Portafolio de 25 registros',
      ramas: [
        { titulo: 'Inventario', icono: 'Boxes', nodos: ['Datos abiertos del CUM', 'Consulta de registros', 'Resoluciones descargadas'] },
        { titulo: 'Expediente', icono: 'Layers', nodos: ['Seis carpetas fijas', 'Convención de nombres', 'Versiones y copias congeladas'] },
        { titulo: 'Control', icono: 'CalendarClock', nodos: ['TRD interna', 'Matriz de vencimientos', 'Semáforo'] },
        { titulo: 'Gerencia', icono: 'LineChart', nodos: ['Indicadores', 'Hallazgos priorizados', 'Plan con responsables'] },
      ],
    },
    secciones: [
      {
        titulo: 'Pasos 1 a 3: inventario, estructura y retención',
        parrafos: [
          '**Paso 1, inventario.** Filtra por el titular los conjuntos del CUM en datos.gov.co, confirma cada registro en la consulta del INVIMA y descarga las resoluciones y modificaciones del servicio de documentos, verificando la firma digital. Identifica el **régimen de vigencia** de cada registro: indefinida para los medicamentos, 10 años para los fitoterapéuticos.',
          '**Paso 2, estructura.** Crea por producto seis carpetas fijas: **01 Legal** (poderes, certificados de existencia, autorizaciones); **02 Certificados** (CPP, CVL, BPM, con apostilla y traducción); **03 Técnico** (dossier por módulos); **04 Actos administrativos** (resoluciones, autos, respuestas, radicados y copias congeladas); **05 Etiquetas e insertos aprobados**; **06 Correspondencia** (derechos de petición, consultas). Renombra los archivos con la convención de la clase 4.4. **Paso 3, retención.** Asigna a cada serie su tiempo y disposición según la TRD interna de la clase 4.3.',
        ],
      },
      {
        titulo: 'Pasos 4 a 6: matriz, indicadores e informe',
        parrafos: [
          '**Paso 4, matriz.** Construye la matriz de la clase 4.5: sin fechas de vencimiento ficticias para los medicamentos, con las renovaciones de los dos fitoterapéuticos y con todos los documentos soporte (BPM de cada sitio, CPP o CVL, poderes, certificados de existencia). **Paso 5, indicadores.** Calcula el porcentaje de registros con expediente completo, el número de documentos en rojo, los trámites abiertos y los autos pendientes con su antigüedad.',
          '**Paso 6, informe.** Una página para la gerencia: el inventario oficial, el estado de los expedientes, los hallazgos priorizados por riesgo (por ejemplo, «tres certificados BPM vencen en 60 días», «un poder del titular extranjero vencido», «dos registros sin la última resolución archivada») y el plan con responsables y fechas. Cierra con la rutina mensual de actualización.',
        ],
      },
    ],
    caso: {
      titulo: 'El Excel de 2021',
      contexto: 'El Excel heredado marca en rojo 10 registros de medicamentos «por vencer en 2026», según fechas de 2021. La gerencia se alarma y pide radicar diez renovaciones.',
      pregunta: '¿Qué respondes?',
      opciones: [
        { texto: 'Radicar las diez renovaciones para estar tranquilos.', correcta: false, retro: 'Desde el Decreto 1474 de 2023 los registros de medicamentos tienen vigencia indefinida; las renovaciones no proceden y el pago se perdería en devoluciones.' },
        { texto: 'Explicar que esos registros tienen vigencia indefinida, corregir la matriz y concentrar la atención en lo que sí vence: documentos soporte y los fitoterapéuticos.', correcta: true, retro: 'Correcto. El tablero debe reflejar el régimen vigente; el riesgo real está en otros vencimientos.' },
        { texto: 'Esperar a que el INVIMA avise.', correcta: false, retro: 'El problema es la matriz desactualizada; hay que corregirla y redirigir la atención.' },
      ],
    },
    errores: [
      { error: 'Copiar las fechas del archivo heredado sin validarlas.', correccion: 'Valida contra la consulta del INVIMA, los datos abiertos y el régimen de vigencia vigente.' },
      { error: 'Organizar las carpetas a gusto de cada analista.', correccion: 'Usa una estructura fija para todos los productos.' },
      { error: 'Entregar a la gerencia una lista sin prioridades.', correccion: 'Presenta hallazgos priorizados por riesgo con plan y responsables.' },
    ],
    comprueba: [
      { pregunta: '¿Cuáles son las seis carpetas fijas propuestas por producto?', respuesta: 'Legal, certificados, técnico, actos administrativos, etiquetas e insertos aprobados, y correspondencia.' },
      { pregunta: '¿Por qué no se deben radicar renovaciones de medicamentos con base en fechas antiguas?', respuesta: 'Porque desde el Decreto 1474 de 2023 la vigencia de esos registros es indefinida.' },
      { pregunta: 'Nombra dos indicadores del tablero.', respuesta: 'Por ejemplo: porcentaje de expedientes completos, documentos en rojo, trámites abiertos o autos pendientes con antigüedad.' },
    ],
    resumen: [
      'Inventario desde **fuentes oficiales** y **régimen de vigencia** de cada registro.',
      'Expediente con **seis carpetas fijas**, nombres estandarizados, **TRD** y **matriz** actualizada.',
      'Informe de **una página** con hallazgos priorizados, plan e **indicadores**.',
    ],
    referencias: [R.datosCum, R.descargaDocumentos, R.decreto1474, R.decreto1156, R.ley594],
    keywords: ['organizar expediente regulatorio', 'tablero de control regulatorio', 'portafolio de registros sanitarios', 'matriz regulatoria excel', 'caso práctico gestión documental invima'],
  },
];
