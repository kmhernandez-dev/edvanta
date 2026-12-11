/**
 * Unidad 1. El área regulatoria como gestor documental y la plataforma de
 * trámites del INVIMA (6 clases).
 */
import { R } from './refs.mjs';

const UNIDAD = 'Unidad 1. El área regulatoria como gestor documental y la plataforma de trámites del INVIMA';

export default [
  {
    titulo: 'Introducción al curso: el área regulatoria como gestor documental',
    unidad: UNIDAD,
    duracion: 20,
    gancho: {
      titulo: 'El trámite que se cayó por un PDF',
      texto: 'Un laboratorio radica en la Oficina Virtual del INVIMA una modificación que preparó durante tres meses. El dossier técnico es impecable. Dos semanas después llega el rechazo: el formulario no estaba firmado por el apoderado y uno de los soportes tenía un enlace a una carpeta de Drive. El pago no se puede usar en otro trámite, hay que pedir la devolución y volver a empezar. Nadie se equivocó en la química; se equivocaron en la **gestión documental**. Desde julio de 2026, con la radicación automática, el INVIMA ya no revisa antes de generar el radicado: la responsabilidad de que todo llegue completo y coherente es del usuario.',
    },
    objetivos: [
      'Explicar por qué el área regulatoria es la custodia del ciclo documental de los registros sanitarios.',
      'Describir las etapas del ciclo documental: preparación, radicación, seguimiento, notificación, archivo y control del portafolio.',
      'Reconocer los dos cambios recientes que más afectan la gestión documental: la vigencia indefinida de los registros de medicamentos (2023) y la radicación automática en la Oficina Virtual (2026).',
    ],
    conceptos: [
      { icono: 'Files', termino: 'Ciclo documental regulatorio', definicion: 'Recorrido de los documentos de un trámite sanitario: se obtienen y legalizan, se ordenan en un expediente, se radican, se siguen hasta la decisión, se notifican, se archivan y se mantienen vigentes durante la vida del producto.' },
      { icono: 'Stamp', termino: 'Radicado', definicion: 'Número que identifica una solicitud ante el INVIMA desde que entra. Con él se consulta el estado, se responden autos y se pide información.' },
      { icono: 'Gavel', termino: 'Acto administrativo', definicion: 'Decisión del INVIMA (resolución, auto, certificación) que crea, modifica o niega un derecho, y que debe notificarse para producir efectos.' },
      { icono: 'Archive', termino: 'Expediente regulatorio', definicion: 'Conjunto ordenado de documentos legales, técnicos y actos administrativos de un producto, que debe coincidir con lo aprobado por la autoridad.' },
    ],
    mapa: {
      centro: 'Gestión documental regulatoria',
      ramas: [
        { titulo: 'Preparar', icono: 'FileCheck', nodos: ['Documentos legales vigentes', 'Apostilla y traducción', 'Tarifa correcta'] },
        { titulo: 'Radicar', icono: 'Stamp', nodos: ['Oficina Virtual', 'PDF sin hipervínculos', 'Pago vinculado al radicado'] },
        { titulo: 'Seguir', icono: 'Search', nodos: ['Estado del trámite', 'Autos y notificaciones', 'Bases públicas del INVIMA'] },
        { titulo: 'Controlar', icono: 'BarChart3', nodos: ['Expediente y versiones', 'Matriz de vencimientos', 'Indicadores'] },
      ],
    },
    secciones: [
      {
        titulo: 'Por qué el área regulatoria es un gestor documental',
        parrafos: [
          'Un registro sanitario es, ante todo, un expediente: un acto administrativo del INVIMA que se apoya en documentos legales, técnicos y de calidad, y que se mantiene vivo con modificaciones, avisos y soportes vigentes. El área regulatoria prepara esos documentos, los radica, responde los requerimientos, recibe las notificaciones y conserva la evidencia de todo lo presentado. Cuando un documento falla (un poder sin facultades, un certificado vencido, una traducción sin el reconocimiento de firma), el trámite se retrasa o se pierde, aunque la ciencia del producto sea impecable.',
          'Por eso este curso no trata de química ni de farmacología: trata de **trazabilidad**. Que siempre puedas responder qué se radicó, cuándo, con qué soportes, qué decidió la autoridad y qué está por vencer. Esa trazabilidad es la que protege el portafolio de la empresa y la que revisa un auditor o un inspector.',
        ],
      },
      {
        titulo: 'Dos cambios que reordenaron el trabajo',
        parrafos: [
          'El primero llegó con el **Decreto 1474 del 8 de septiembre de 2023**: la vigencia de los registros sanitarios de medicamentos pasó a ser **indefinida**, incluso para los registros que ya estaban vigentes, siempre que mantengan las condiciones aprobadas. La renovación periódica dejó de ser el centro del calendario de un medicamento de síntesis química o biológico; ganaron peso las modificaciones, los avisos de no comercialización y el control de los documentos soporte. La renovación sigue existiendo para otros productos, como los **fitoterapéuticos**, cuyo registro dura 10 años renovables según el Decreto 1156 de 2018.',
          'El segundo llegó en **julio de 2026**: el INVIMA eliminó la **Intención de Solicitud** en la Oficina Virtual. Ahora el radicado se genera automáticamente cuando se cargan los documentos y se paga, y el instituto **no hace una verificación previa**. El pago queda atado a ese radicado: si el trámite se rechaza, no sirve para otro. Un error documental, que antes se detectaba en la Intención de Solicitud, hoy cuesta un rechazo, una devolución y un nuevo pago.',
        ],
      },
      {
        titulo: 'La ruta del curso',
        parrafos: [
          'La **unidad 1** recorre la plataforma de trámites: la Oficina Virtual, la radicación automática, las tarifas en UVB y el pago. La **unidad 2** enseña a seguir los trámites y a usar la información pública del INVIMA: estado de radicados, notificaciones, consultas de registros, CUM, IUM y datos abiertos. La **unidad 3** trata los documentos legales: certificado de existencia y representación, poderes, CPP, certificados BPM extranjeros, apostilla y traducción oficial. La **unidad 4** organiza el archivo: Ley 594 de 2000, tablas de retención, control de versiones y matriz de vencimientos. La **unidad 5** cierra con herramientas digitales, indicadores y derechos de petición, y un caso integrador.',
        ],
      },
    ],
    caso: {
      titulo: 'Una carpeta compartida para todo',
      contexto: 'En una empresa importadora, cada analista guarda los documentos de sus trámites en su propio correo y en una carpeta compartida sin estructura. Cuando el INVIMA emite un auto, nadie encuentra la versión del inserto que se radicó.',
      pregunta: '¿Cuál es el problema de fondo?',
      opciones: [
        { texto: 'Falta un analista más para responder los autos a tiempo.', correcta: false, retro: 'Más personas no resuelven la falta de trazabilidad: seguirían sin saber qué versión se radicó.' },
        { texto: 'No hay gestión documental: el expediente no tiene estructura, versiones controladas ni copia congelada de lo radicado.', correcta: true, retro: 'Exacto. La solución es un expediente por producto, control de versiones y conservar inalterable lo que se radica. Lo verás en la unidad 4.' },
        { texto: 'El INVIMA debería enviar copia de lo radicado.', correcta: false, retro: 'La evidencia de lo presentado es responsabilidad del titular o su apoderado, más aún con la radicación automática.' },
      ],
    },
    errores: [
      { error: 'Pensar que la gestión documental es un trámite administrativo menor.', correccion: 'Un documento defectuoso puede costar el trámite y el pago; la gestión documental protege el registro.' },
      { error: 'Seguir planeando renovaciones quinquenales para todos los medicamentos.', correccion: 'Desde el Decreto 1474 de 2023 la vigencia de los registros de medicamentos es indefinida; la renovación aplica a otros productos, como los fitoterapéuticos.' },
      { error: 'Radicar confiando en que el INVIMA revisará antes de generar el radicado.', correccion: 'Desde julio de 2026 no hay verificación previa: verifica tú antes de cargar y pagar.' },
    ],
    comprueba: [
      { pregunta: '¿Qué cambió el Decreto 1474 de 2023 en la vigencia de los registros sanitarios de medicamentos?', respuesta: 'La volvió indefinida, incluidos los registros vigentes a esa fecha, siempre que mantengan las condiciones aprobadas.' },
      { pregunta: '¿Qué paso eliminó el INVIMA en la Oficina Virtual en julio de 2026?', respuesta: 'La Intención de Solicitud: ahora el radicado se genera automáticamente al cargar los documentos y pagar.' },
      { pregunta: 'Nombra las etapas del ciclo documental regulatorio.', respuesta: 'Preparar, radicar, seguir, notificarse, archivar y controlar el portafolio.' },
    ],
    resumen: [
      'El área regulatoria es la **custodia del ciclo documental** de los registros sanitarios.',
      'Desde 2023 los registros de medicamentos tienen **vigencia indefinida**; los fitoterapéuticos siguen renovándose cada **10 años**.',
      'Desde julio de 2026 la radicación es **automática** y la verificación previa es **responsabilidad del usuario**.',
    ],
    referencias: [R.guiaOficinaVirtual, R.decreto1474, R.decreto1156, R.oficinaVirtual],
    keywords: ['gestión documental regulatoria', 'asuntos regulatorios invima', 'trámites ante el invima', 'curso de gestión documental de trámites ante el invima', 'vigencia indefinida registro sanitario medicamentos'],
  },
  {
    titulo: 'Ecosistema digital del INVIMA: Oficina Virtual, Sistema de Trámites en Línea e InvimÁgil',
    unidad: UNIDAD,
    duracion: 20,
    gancho: {
      titulo: 'Cuatro portales y una sola pregunta',
      texto: 'Una analista nueva recibe tres tareas el mismo día: radicar una modificación, descargar el comprobante de un pago del mes pasado y confirmar si un competidor tiene registro vigente. Abre el portal del INVIMA y encuentra Oficina Virtual, Trámites en Línea, Consulta de Registros e InvimÁgil. Cada uno sirve para algo distinto, y usar el equivocado le hace perder la mañana. Esta clase es el mapa de ese **ecosistema digital**.',
    },
    objetivos: [
      'Identificar para qué sirve cada canal digital del INVIMA: Oficina Virtual, Trámites en Línea, consultas públicas e InvimÁgil.',
      'Ubicar dónde se radica, dónde se paga, dónde se consulta el estado y dónde se verifican documentos.',
      'Reconocer los horarios y canales de atención para resolver problemas de la plataforma.',
    ],
    conceptos: [
      { icono: 'Building2', termino: 'Oficina Virtual', definicion: 'Canal para radicar los trámites, cargar los documentos de cada requisito y gestionar el pago; desde julio de 2026 genera el radicado automáticamente tras el pago.' },
      { icono: 'Search', termino: 'Trámites en Línea', definicion: 'Portal con usuario y contraseña donde se consulta el trámite con la llave que envía Atención al Ciudadano y se descargan los comprobantes de pago.' },
      { icono: 'Scan', termino: 'InvimÁgil', definicion: 'Sistema de consulta de autorizaciones de comercialización y certificados emitidos por el INVIMA, con búsqueda por producto, número, marca, titular, fabricante o importador.' },
    ],
    mapa: {
      centro: 'Canales digitales del INVIMA',
      ramas: [
        { titulo: 'Radicar', icono: 'Building2', nodos: ['Oficina Virtual', 'Un campo por requisito', 'Enlace de pago al correo'] },
        { titulo: 'Seguir y pagar', icono: 'Search', nodos: ['Trámites en Línea con llave', 'Comprobantes de pago', 'Listas de radicaciones y notificaciones'] },
        { titulo: 'Consultar', icono: 'Database', nodos: ['Registros: básica y avanzada', 'InvimÁgil', 'Datos abiertos del CUM'] },
        { titulo: 'Verificar', icono: 'ShieldCheck', nodos: ['Descarga de documentos emitidos', 'Firma digital', 'Apostilla de Cancillería'] },
      ],
    },
    secciones: [
      {
        titulo: 'Dónde se radica y dónde se sigue',
        parrafos: [
          'La **Oficina Virtual** es la puerta de entrada de los trámites. Se elige la categoría (medicamentos y productos biológicos, cosméticos, alimentos y bebidas, bebidas alcohólicas, dispositivos médicos y reactivos, publicidad, BPM y certificados, entre otros), se diligencia el formulario, se carga cada documento en su campo y se paga con el enlace que llega al correo registrado. Según la guía del INVIMA de 2026, la plataforma está disponible en todo momento para cargar documentos, pero la atención y el procesamiento de radicados operan de **7:30 a. m. a 3:30 p. m. en días hábiles**.',
          'Después de radicar, la Oficina de Atención al Ciudadano envía al correo registrado una **llave** para consultar el trámite en **Trámites en Línea**. En ese mismo portal, en la opción de pago electrónico de tarifas, se revisan los pagos por año y mes y se descargan los comprobantes. Guardar la llave, el radicado y el comprobante en el expediente es la primera regla de trazabilidad.',
        ],
      },
      {
        titulo: 'Dónde se consulta y dónde se verifica',
        parrafos: [
          'La página **Consulta de registros sanitarios** ofrece tres vías: la **consulta básica**, la **consulta avanzada** (que incluye la información del CUM) y la **consulta InvimÁgil**, que permite buscar autorizaciones de comercialización y certificados por grupo de producto y por nombre, número de autorización, marca, titular, fabricante o importador. En la página **Consultas, registros y documentos asociados** el INVIMA publica listas de registros concedidos, negados y cancelados por periodo, certificaciones por entregar, resoluciones pendientes por notificar y notificaciones por aviso.',
          'Para obtener y validar documentos, el INVIMA tiene el servicio de **consulta y descarga de documentos emitidos** (certificaciones, resoluciones y oficios, por número de documento) y la página de **consulta y verificación de documentos**, con la verificación de firma digital y de los documentos apostillados por la Cancillería. Los datos estructurados del CUM están, además, en **datos.gov.co**. Todo eso lo trabajarás en la unidad 2.',
        ],
      },
      {
        titulo: 'Cuando la plataforma falla',
        parrafos: [
          'Ante dudas antes de radicar, sobre todo con dossiers de gran volumen, la guía recomienda consultar con **Atención al Ciudadano**: hay orientación virtual con cita, orientación telefónica en el (601) 242 50 00 (extensiones 1300, 1321, 1322, 1301 y 1302) y atención presencial con turno en la sede de la Carrera 10 n.º 64-28 de Bogotá. Las peticiones, quejas, reclamos, sugerencias y denuncias se radican por el canal **PQRSD** del portal. Documenta cada contacto con fecha y número de caso: es evidencia si el problema afecta un plazo.',
        ],
      },
    ],
    caso: {
      titulo: 'Tres tareas, tres canales',
      contexto: 'La analista del ejemplo debe radicar una modificación, descargar el comprobante de un pago de octubre y confirmar si un producto de la competencia tiene autorización vigente.',
      pregunta: '¿Qué canal corresponde a cada tarea?',
      opciones: [
        { texto: 'Todo se hace en la Oficina Virtual.', correcta: false, retro: 'La Oficina Virtual radica y gestiona el pago, pero la consulta de registros de terceros está en las consultas públicas.' },
        { texto: 'Radicar en la Oficina Virtual; el comprobante en Trámites en Línea (pago electrónico de tarifas, revisar pagos); la competencia en la consulta de registros sanitarios o en InvimÁgil.', correcta: true, retro: 'Correcto. Cada canal tiene su función; conocerlos evita perder tiempo y errores de radicación.' },
        { texto: 'Radicar y consultar en InvimÁgil; el comprobante se pide por PQRSD.', correcta: false, retro: 'InvimÁgil es de consulta, no de radicación, y el comprobante se descarga directamente en Trámites en Línea.' },
      ],
    },
    errores: [
      { error: 'Usar un correo personal como correo registrado de la empresa.', correccion: 'Registra un correo institucional que el área controle: allí llegan el enlace de pago, la confirmación del radicado y la llave de consulta.' },
      { error: 'Confiar en la memoria para saber qué portal sirve para qué.', correccion: 'Mantén una ficha interna con los canales oficiales, su uso y sus horarios.' },
      { error: 'No documentar los contactos con Atención al Ciudadano.', correccion: 'Registra fecha, canal y número de caso de cada consulta.' },
    ],
    comprueba: [
      { pregunta: '¿Dónde se descargan los comprobantes de pago de tarifas?', respuesta: 'En Trámites en Línea, opción de pago electrónico de tarifas, pestaña revisar pagos.' },
      { pregunta: '¿Qué permite buscar InvimÁgil?', respuesta: 'Autorizaciones de comercialización y certificados emitidos por el INVIMA, por producto, número, marca, titular, fabricante o importador.' },
      { pregunta: '¿En qué horario se procesan los radicados de la Oficina Virtual?', respuesta: 'De 7:30 a. m. a 3:30 p. m. en días hábiles; la plataforma permite cargar documentos en todo momento.' },
    ],
    resumen: [
      '**Oficina Virtual** para radicar y pagar; **Trámites en Línea** para seguir el trámite y descargar comprobantes.',
      '**Consulta de registros** (básica, avanzada e **InvimÁgil**) y listas públicas para vigilar el portafolio.',
      '**Descarga y verificación** de documentos con firma digital y apostilla.',
    ],
    referencias: [R.oficinaVirtual, R.guiaOficinaVirtual, R.consultaRegistrosSanitarios, R.consultasRegistros, R.descargaDocumentos],
    keywords: ['oficina virtual invima', 'trámites en línea invima', 'invimágil', 'invima trámites en línea', 'consulta registro sanitario invima', 'invima oficina virtual radicación'],
  },
  {
    titulo: 'Registro de usuario y radicación automática (cambios de julio de 2026)',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: 'Seiscientas intenciones al día',
      texto: 'Hasta junio de 2026, cada trámite en la Oficina Virtual empezaba con una **Intención de Solicitud**: el INVIMA verificaba los documentos antes de dar el radicado, con tiempos de hasta tres meses, y recibía entre 600 y 1.000 intenciones diarias. En julio de 2026 ese paso desapareció. Ahora, al cargar los documentos y pagar, el sistema genera el radicado al instante. Es más rápido, pero cambió quién responde por los errores: el INVIMA ya no revisa antes, y un trámite rechazado deja el pago atado a ese radicado.',
    },
    objetivos: [
      'Describir el proceso de radicación automática de la Oficina Virtual paso a paso.',
      'Aplicar las reglas de cargue de documentos: PDF, un documento por campo, tamaño y prohibición de hipervínculos.',
      'Explicar qué pasó con las intenciones de solicitud y los saldos de pago anteriores a julio de 2026.',
    ],
    conceptos: [
      { icono: 'Zap', termino: 'Radicación automática', definicion: 'Generación inmediata del número de radicado, con código de consulta, cuando el usuario carga los documentos y el pago es exitoso, sin verificación previa del INVIMA.' },
      { icono: 'XCircle', termino: 'Intención de Solicitud (ID)', definicion: 'Paso previo de verificación que existía antes de julio de 2026; las solicitudes con ID anteriores siguen su curso normal.' },
      { icono: 'Lock', termino: 'Pago vinculado al radicado', definicion: 'Desde julio de 2026 el pago queda asociado a un radicado específico; si el trámite se rechaza, no puede aplicarse a otro y debe pedirse la devolución.' },
    ],
    mapa: {
      centro: 'Radicación automática',
      ramas: [
        { titulo: 'Antes', icono: 'Clock', nodos: ['Intención de Solicitud', 'Verificación de hasta 3 meses', 'Pago reutilizable'] },
        { titulo: 'Ahora', icono: 'Zap', nodos: ['Radicado al instante tras pagar', 'Pago atado al radicado', 'Sin verificación previa'] },
        { titulo: 'Documentos', icono: 'FileText', nodos: ['Solo PDF', 'Un documento por campo', '10 MB ampliables a 20 MB', 'Sin hipervínculos'] },
        { titulo: 'Transición', icono: 'Shuffle', nodos: ['ID anteriores siguen su curso', 'Saldos no migran', 'Aplicar o pedir devolución'] },
      ],
    },
    secciones: [
      {
        titulo: 'Qué cambió y desde cuándo',
        parrafos: [
          'La **guía orientadora** del INVIMA anuncia que, **a partir del 1 de julio de 2026**, los usuarios ya no deben hacer la Intención de Solicitud: una vez cargan los documentos y pagan, el sistema genera automáticamente el radicado. El **instructivo de verificación** de la Oficina de Atención al Ciudadano fija la entrada en operación el **10 de julio de 2026**; en la práctica, la nueva funcionalidad rige desde julio de 2026 para todos los tipos de trámite de la Oficina Virtual. La guía aclara que no aplica a las notificaciones sanitarias obligatorias de cosméticos y de productos de aseo y limpieza, ni al permiso de comercialización de equipos biomédicos de tecnología controlada.',
          'Antes, el pago no quedaba vinculado al radicado y podía reutilizarse; ahora queda asociado directamente al radicado. Antes los documentos podían incluir hipervínculos; ahora **no pueden contener hipervínculos, enlaces web ni URL activas** que lleven a repositorios como Drive, OneDrive, SharePoint o Dropbox. Las solicitudes con Intención de Solicitud anteriores siguen su curso habitual sin que el usuario haga nada.',
        ],
      },
      {
        titulo: 'El proceso paso a paso',
        parrafos: [
          'Primero se ingresa a la **Oficina Virtual** con el usuario de la empresa (el correo registrado es clave: allí llegan el enlace de pago, la confirmación y la llave de consulta) y se elige la categoría y el tipo de trámite. Luego se diligencia el **formulario** completo, salvo la información del pago. La guía insiste en que el formulario corresponda exactamente al trámite (registro nuevo, modificación, renovación), que esté **firmado por el representante legal o el apoderado, y por el director técnico cuando aplique**, antes de cargarlo, y que su información coincida con los soportes. Si actúa un apoderado, el poder se adjunta en su campo.',
          'Después se **cargan los documentos**: cada requisito tiene su propio campo, todos en **PDF**, **un documento por campo**, con un máximo de **10 MB por campo** que puede ampliarse hasta 20 MB por requisito. En medicamentos y dispositivos de riesgo alto, si el expediente supera ese tamaño, se divide si la plataforma lo permite o se informa para que Atención al Ciudadano amplíe el campo. Al enviar, la plataforma manda un **enlace de pago al correo**, válido **máximo 24 horas**; si no se paga a tiempo, hay que reiniciar el cargue. Con el pago exitoso, el sistema genera el **radicado con su código de consulta** y envía la confirmación.',
        ],
      },
      {
        titulo: 'Lo que el usuario declara y los saldos anteriores',
        parrafos: [
          'Al usar la Oficina Virtual, el usuario acepta términos y condiciones que conviene conocer: declara **bajo juramento** que la información es veraz, completa y actualizada; acepta que el INVIMA puede verificarla **en cualquier momento**; y sabe que presentar información falsa o manipulada puede constituir conducta punible y dar lugar a sanciones, incluida la pérdida de la autorización. La guía lo resume así: con la radicación automática, la responsabilidad de presentar documentación correcta, completa y coherente **recae directamente en el usuario**.',
          'Para la transición, la guía advirtió que los **saldos en inventario** (dinero pagado al INVIMA sin aplicar a ningún trámite) **no migran** al nuevo sistema: había que aplicarlos a un trámite antes del 1 de julio o pedir su devolución. Si tu empresa todavía tiene consignaciones antiguas sin usar, el camino es la solicitud de devolución que verás en la clase 1.5.',
        ],
      },
    ],
    proceso: {
      titulo: 'Radicar en la Oficina Virtual desde julio de 2026',
      pasos: [
        { titulo: 'Ingresar y elegir el trámite', detalle: 'Entra a la Oficina Virtual con el usuario de la empresa y selecciona la categoría y el tipo exacto de trámite.', icono: 'Building2' },
        { titulo: 'Diligenciar y firmar', detalle: 'Completa el formulario (sin el pago) y verifica las firmas del representante legal o apoderado y del director técnico si aplica.', icono: 'Signature' },
        { titulo: 'Cargar cada requisito', detalle: 'Un PDF por campo, sin hipervínculos, dentro del tamaño permitido; adjunta el poder si actúa un apoderado.', icono: 'FileCheck' },
        { titulo: 'Pagar en 24 horas', detalle: 'Usa el enlace que llega al correo registrado; puede pagarlo un tercero si se le reenvía.', icono: 'Timer' },
        { titulo: 'Guardar la evidencia', detalle: 'Conserva el correo de confirmación, el radicado, el código de consulta y el comprobante en el expediente.', icono: 'Archive', evidencia: 'Radicado y comprobante archivados.' },
      ],
    },
    caso: {
      titulo: 'El enlace que venció',
      contexto: 'Un analista carga todos los documentos de una modificación un viernes a las 4 p. m. El enlace de pago llega al correo de la gerente financiera, que está de vacaciones. El lunes intenta pagar y el enlace ya no funciona.',
      pregunta: '¿Qué ocurrió y cómo se previene?',
      opciones: [
        { texto: 'Es una falla del INVIMA; hay que radicar una queja.', correcta: false, retro: 'No es una falla: el enlace de pago tiene vigencia máxima de 24 horas según la guía de la Oficina Virtual.' },
        { texto: 'El enlace venció a las 24 horas; hay que reiniciar el cargue. Se previene coordinando el pago antes de cargar y usando un correo registrado que el área controle.', correcta: true, retro: 'Correcto. El pago puede hacerlo un tercero si se le reenvía el enlace, pero debe hacerse dentro de las 24 horas.' },
        { texto: 'Basta con pagar el lunes con una consignación antigua.', correcta: false, retro: 'Los pagos ya no se reutilizan ni se ajustan sin radicado; el radicado solo se genera con el pago del enlace vigente.' },
      ],
    },
    errores: [
      { error: 'Incluir en el dossier enlaces a carpetas de Drive o SharePoint.', correccion: 'Los documentos no pueden tener hipervínculos ni URL activas a repositorios: carga cada soporte como PDF en su campo.' },
      { error: 'Cargar un formulario sin firma o con datos distintos a los soportes.', correccion: 'Firma antes de cargar y verifica la coherencia entre formulario, pago y soportes.' },
      { error: 'Cargar documentos sin tener coordinado el pago.', correccion: 'El enlace dura máximo 24 horas: coordina con quien paga antes de enviar.' },
    ],
    comprueba: [
      { pregunta: '¿Cuándo se genera el radicado en la Oficina Virtual desde julio de 2026?', respuesta: 'Automáticamente, cuando se cargan los documentos y el pago es exitoso.' },
      { pregunta: '¿Qué reglas tienen los documentos que se cargan?', respuesta: 'PDF, un documento por campo, máximo 10 MB por campo ampliable a 20 MB por requisito, y sin hipervínculos ni URL activas a repositorios.' },
      { pregunta: '¿Qué pasó con los saldos de pago no aplicados antes de julio de 2026?', respuesta: 'No migraron al nuevo sistema: había que aplicarlos antes del 1 de julio o pedir su devolución.' },
    ],
    resumen: [
      'Desde **julio de 2026** no hay Intención de Solicitud: el **radicado es automático** tras cargar y pagar.',
      '**PDF**, **un documento por campo**, **sin hipervínculos** y pago con enlace válido **24 horas**.',
      'El **pago queda atado** al radicado y la **responsabilidad** de la documentación es del usuario.',
    ],
    referencias: [R.guiaOficinaVirtual, R.instructivoVerificacion, R.oficinaVirtual],
    keywords: ['radicación automática invima', 'oficina virtual invima julio 2026', 'intención de solicitud invima', 'cómo radicar en la oficina virtual del invima', 'nuevas funcionalidades oficina virtual invima'],
  },
  {
    titulo: 'Tarifas vigentes del INVIMA: manual tarifario 2026 y UVB',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: 'Cuatro cambios en un año',
      texto: 'En 2026 las tarifas del INVIMA se fijaron con la Resolución 2025067543 de diciembre de 2025 y luego se modificaron en junio, septiembre y dos veces en noviembre. Un analista que liquidó un trámite con el archivo descargado en enero pudo pagar un valor que ya no correspondía. Y desde julio, una tarifa equivocada no se corrige con un ajuste: el instructivo del INVIMA verifica que el valor pagado corresponda **exactamente** al trámite, y si no, lo rechaza. Leer bien el **manual tarifario** es parte de la gestión documental.',
    },
    objetivos: [
      'Identificar las resoluciones que fijan y modifican las tarifas del INVIMA en 2026.',
      'Interpretar el manual tarifario: código, concepto, valor en UVB, valor en pesos e ítems adicionales.',
      'Calcular el valor en pesos de una tarifa a partir de las UVB y reconocer las tarifas diferenciadas de la Ley 2069 de 2020.',
    ],
    conceptos: [
      { icono: 'Calculator', termino: 'Manual tarifario', definicion: 'Documento del INVIMA que asigna a cada trámite o servicio un código, un concepto y un valor. El de 2026 se publica como hoja de cálculo con hojas por tipo de trámite.' },
      { icono: 'Percent', termino: 'UVB', definicion: 'Unidad de Valor Básico: la unidad en la que el manual 2026 expresa las tarifas. El valor en pesos resulta de multiplicar las UVB por el valor de la UVB del año.' },
      { icono: 'Tag', termino: 'Código tarifario', definicion: 'Identificador del trámite en el manual (por ejemplo, 0001-1). Debe coincidir con el trámite radicado y con el pago.' },
    ],
    mapa: {
      centro: 'Tarifas 2026',
      ramas: [
        { titulo: 'Norma', icono: 'Landmark', nodos: ['Decreto 1889 de 2021: manual de tarifas', 'Res. 2025067543 de 2025', 'Modificaciones de jun, sep y nov de 2026'] },
        { titulo: 'Manual', icono: 'FileText', nodos: ['Código y concepto', 'Valor en UVB y en pesos', 'Ítems adicionales'] },
        { titulo: 'Cálculo', icono: 'Calculator', nodos: ['UVB × valor de la UVB', 'Ejemplo: 533,37 UVB = $6.459.111', 'Redondeo del manual'] },
        { titulo: 'Diferenciales', icono: 'Percent', nodos: ['Ley 2069 de 2020', 'Códigos exentos para microempresas', 'Certificación de ingresos'] },
      ],
    },
    secciones: [
      {
        titulo: 'Las normas que fijan las tarifas',
        parrafos: [
          'El **Decreto 1889 de 2021** adoptó el manual de tarifas para el cobro de los servicios del INVIMA, y cada año una resolución del instituto actualiza los valores. Para 2026 la base es la **Resolución 2025067543 del 22 de diciembre de 2025**, modificada parcialmente por las resoluciones **2026033499 del 30 de junio**, **2026058314 del 23 de septiembre**, **2026072440 del 9 de noviembre** y **2026073764 del 12 de noviembre de 2026**. Todas se publican en la página de tarifas del INVIMA junto con el manual vigente.',
          'La lección práctica es sencilla: **antes de cada pago, descarga el manual vigente desde la página oficial**. Un archivo guardado en el computador puede estar desactualizado, y un valor que no coincide con el trámite es motivo de rechazo.',
        ],
      },
      {
        titulo: 'Cómo leer el manual 2026',
        parrafos: [
          'El manual 2026 es una hoja de cálculo con un menú y hojas por tipo de servicio: manual tarifario vigente, excepciones y tarifas diferenciadas de la Ley 2069, registro o notificación, modificaciones, análisis de laboratorio, certificaciones y autorizaciones, y plantas de beneficio animal. Cada fila trae el **código**, el **concepto**, las opciones, el valor en **UVB**, la **tarifa en pesos** y, cuando aplica, **ítems adicionales**.',
          'Un ejemplo real del manual: el código **0001-1**, registro sanitario nuevo para preparación farmacéutica con base en plantas medicinales, vale **533,37 UVB**, que el mismo manual traduce a **$6.459.111**. Esa relación corresponde a una UVB de **$12.110** para 2026. Algunos trámites suman UVB adicionales según la forma farmacéutica: en varios conceptos el manual agrega, por ejemplo, un valor para formas líquidas y otro mayor para líquidas estériles. Lee siempre la fila completa y sus notas.',
        ],
      },
      {
        titulo: 'Tarifas diferenciadas para microempresas',
        parrafos: [
          'La **Ley 2069 de 2020**, de emprendimiento, permite tarifas diferenciadas y exenciones para microempresas. La guía de la Oficina Virtual explica que, para aplicar la exención en el pago PSE, se digita el **código de la tarifa exenta** que trae el manual, y que la calidad de microempresa se acredita en la solicitud con una certificación de los ingresos por actividades ordinarias a 31 de diciembre del año anterior, en la forma del artículo 2.2.1.13.2.4 del Decreto 957 de 2019: expedida por la persona natural o, en personas jurídicas, por el representante legal, el contador o el revisor fiscal. Esa certificación es un documento más del expediente y debe estar vigente para el año del trámite.',
        ],
      },
    ],
    caso: {
      titulo: 'El valor del archivo viejo',
      contexto: 'En diciembre de 2026, un analista liquida una modificación con el manual que descargó en febrero. El valor no coincide con el que muestra la plataforma y decide pagar lo que dice su archivo para no retrasar el trámite.',
      pregunta: '¿Qué debió hacer?',
      opciones: [
        { texto: 'Pagar lo de su archivo y explicar la diferencia en observaciones.', correcta: false, retro: 'El instructivo verifica que el valor pagado corresponda exactamente al trámite. Una diferencia es causal de rechazo y el pago queda atado al radicado.' },
        { texto: 'Descargar el manual vigente de la página de tarifas, verificar el código y el valor del trámite y pagar exactamente ese valor.', correcta: true, retro: 'Correcto. En 2026 las tarifas se modificaron varias veces; el manual oficial vigente es la única referencia.' },
        { texto: 'Pagar un valor mayor para cubrir posibles cambios.', correcta: false, retro: 'No existe el pago «por si acaso»: debe ser exacto, y los ajustes sin radicado se deshabilitaron en marzo de 2026.' },
      ],
    },
    errores: [
      { error: 'Liquidar con un manual guardado meses atrás.', correccion: 'Descarga el manual vigente antes de cada pago; en 2026 hubo cuatro resoluciones modificatorias.' },
      { error: 'Ignorar los ítems adicionales de la fila.', correccion: 'Revisa si el concepto suma UVB por forma farmacéutica u otra condición.' },
      { error: 'Aplicar la exención de microempresa sin la certificación de ingresos.', correccion: 'Adjunta la certificación exigida por el Decreto 957 de 2019 en la solicitud.' },
    ],
    comprueba: [
      { pregunta: '¿Qué resolución fija las tarifas del INVIMA para 2026?', respuesta: 'La Resolución 2025067543 del 22 de diciembre de 2025, con sus modificaciones de 2026.' },
      { pregunta: '¿Cómo se pasa de UVB a pesos?', respuesta: 'Multiplicando las UVB del trámite por el valor de la UVB del año; el manual 2026 trae además el valor en pesos de cada fila.' },
      { pregunta: '¿Qué ley permite tarifas diferenciadas para microempresas?', respuesta: 'La Ley 2069 de 2020, de emprendimiento.' },
    ],
    resumen: [
      'Las tarifas 2026 salen de la **Res. 2025067543** y sus **modificaciones de 2026**; el manual se adoptó con el **Decreto 1889 de 2021**.',
      'El manual expresa los valores en **UVB** y en **pesos**: ejemplo, 533,37 UVB = **$6.459.111**.',
      'El valor pagado debe coincidir **exactamente** con el trámite; las **microempresas** pueden acceder a tarifas diferenciadas.',
    ],
    referencias: [R.tarifas, R.guiaOficinaVirtual, R.instructivoVerificacion],
    keywords: ['tarifas invima 2026', 'manual tarifario invima 2026', 'uvb invima', 'valor uvb 2026', 'resolución 2025067543', 'tarifa registro sanitario invima'],
  },
  {
    titulo: 'Pago de tarifas: PSE, recibo bancario, devoluciones y errores frecuentes',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: 'El pago que ya no sirve',
      texto: 'Una empresa pagó en mayo de 2026 la tarifa de un registro que nunca radicó. En agosto quiso usar ese dinero para otro trámite y descubrió que ya no era posible: desde marzo el INVIMA deshabilitó el «ajuste de pago sin radicado» y, desde julio, el pago queda atado al radicado. El dinero no se pierde, pero hay que recuperarlo con una **solicitud de devolución** que tiene requisitos propios. Pagar bien y saber pedir una devolución son parte del oficio.',
    },
    objetivos: [
      'Ejecutar el pago de un trámite con los medios habilitados por el INVIMA.',
      'Aplicar el procedimiento de devolución de dinero ante un pago errado o un trámite rechazado.',
      'Prevenir los errores de pago más frecuentes.',
    ],
    conceptos: [
      { icono: 'Package', termino: 'Medios de pago', definicion: 'PSE (que incluye la opción con código de barras) para personas naturales y jurídicas, pago en divisas y SIIF Nación para entidades públicas. La guía de 2026 anuncia el pago con tarjeta de crédito.' },
      { icono: 'RefreshCw', termino: 'Devolución de dinero', definicion: 'Solicitud para recuperar un pago no aplicado o asociado a un trámite rechazado, con formato oficial, comprobante y soportes.' },
      { icono: 'XCircle', termino: 'Ajuste de pago sin radicado', definicion: 'Opción deshabilitada por la Circular 1000-004-2026: desde el 17 de marzo de 2026 los pagos se hacen por el valor total y los ajustes solo se permiten para trámites con radicado.' },
    ],
    mapa: {
      centro: 'Pago y devoluciones',
      ramas: [
        { titulo: 'Pagar', icono: 'Package', nodos: ['Enlace al correo registrado', 'PSE, divisas o SIIF Nación', 'Valor exacto del trámite'] },
        { titulo: 'Comprobar', icono: 'FileCheck', nodos: ['Correo de PSE', 'Trámites en Línea: revisar pagos', 'Archivar con el radicado'] },
        { titulo: 'Devolver', icono: 'RefreshCw', nodos: ['Formato oficial firmado', 'Comprobante y soportes', 'Presencial o PQRSD con firma digital'] },
        { titulo: 'Evitar', icono: 'AlertTriangle', nodos: ['Tarifa equivocada', 'Enlace vencido', 'Pagos sueltos sin trámite'] },
      ],
    },
    secciones: [
      {
        titulo: 'Cómo se paga desde julio de 2026',
        parrafos: [
          'Con la radicación automática, el pago se hace con el **enlace** que la Oficina Virtual envía al correo registrado tras cargar los documentos. Los medios habilitados son **PSE** (pagos seguros en línea, que incluye la opción con código de barras) para personas naturales y jurídicas, el **pago en divisas**, que mantiene su funcionamiento, y **SIIF Nación**, exclusivo para entidades públicas. El enlace puede reenviarse para que pague un tercero, por ejemplo el área financiera, pero vence en **24 horas**.',
          'Antes de confirmar, verifica que el **monto corresponda exactamente** a la tarifa del trámite seleccionado. Tras el pago exitoso, PSE envía el comprobante por correo, y además puede descargarse en **Trámites en Línea**: opción de pago electrónico de tarifas, pestaña revisar pagos, año y mes, obtener pagos. Archiva el comprobante junto con el radicado.',
        ],
      },
      {
        titulo: 'Qué cambió con la Circular 1000-004-2026',
        parrafos: [
          'El **17 de marzo de 2026** el INVIMA expidió la **Circular 1000-004-2026**, que deshabilitó la opción **«Ajuste de pago sin radicado»** en su plataforma de pagos. Desde entonces los pagos se hacen **únicamente por el valor total** de la tarifa del manual vigente, y los ajustes de pago solo se permiten para trámites que ya cuentan con número de radicado, para facilitar su identificación, control y contabilización.',
          'La misma circular indica que quien tenga una **consignación original no usada** en ningún trámite debe pedir su devolución conforme a la **Resolución 2023054968 del 21 de noviembre de 2023** o la que la sustituya. Y la guía de julio de 2026 agrega que, si un trámite es **rechazado**, el pago asociado a ese radicado no puede aplicarse a otro: hay que pedir la devolución y hacer un nuevo pago para volver a radicar.',
        ],
      },
      {
        titulo: 'La solicitud de devolución',
        parrafos: [
          'El procedimiento oficial tiene cuatro pasos: diligenciar el **formato oficial de devolución** publicado por el INVIMA, **suscrito con firma original o con firma digital** de un certificador autorizado (requisito indispensable); adjuntar el **comprobante de pago**; anexar los **soportes** según la causal (certificación bancaria, documento de identidad, RUT o certificado de existencia y representación, y poder si actúa un apoderado); y **radicar** la solicitud. Con firma original se radica de forma presencial en la sede de la Carrera 10 n.º 64-28 de Bogotá; con firma digital puede radicarse virtualmente por el canal de PQRSD del portal.',
          'La circular indica que la solicitud se atiende en los términos de la **Ley 1755 de 2015**. Registra el radicado de la devolución en tu control de pagos: es dinero de la empresa en trámite.',
        ],
      },
    ],
    caso: {
      titulo: 'Rechazo por firma',
      contexto: 'Un trámite de modificación fue rechazado porque el formulario no tenía la firma del apoderado. El analista quiere corregir la firma y volver a radicar usando el mismo pago.',
      pregunta: '¿Qué debe hacer?',
      opciones: [
        { texto: 'Volver a radicar y escribir en observaciones el radicado anterior para que se aplique el pago.', correcta: false, retro: 'Desde julio de 2026 el pago queda vinculado al radicado rechazado y no puede aplicarse a otro trámite.' },
        { texto: 'Solicitar la devolución del pago con el formato oficial y sus soportes, y hacer un nuevo pago al radicar de nuevo con el formulario firmado.', correcta: true, retro: 'Correcto. Es el procedimiento que indican la guía y el instructivo del INVIMA ante un rechazo.' },
        { texto: 'Pedir un ajuste de pago sin radicado.', correcta: false, retro: 'Esa opción se deshabilitó con la Circular 1000-004-2026.' },
      ],
    },
    errores: [
      { error: 'Pagar «por adelantado» trámites que todavía no se van a radicar.', correccion: 'Paga solo con el enlace del trámite que estás radicando; los pagos sueltos terminan en devolución.' },
      { error: 'Firmar el formato de devolución con firma escaneada para radicarlo en línea.', correccion: 'La radicación virtual exige firma digital de un certificador; con firma original se radica presencialmente.' },
      { error: 'No archivar el comprobante con el radicado.', correccion: 'Descárgalo de Trámites en Línea y guárdalo en el expediente del trámite.' },
    ],
    comprueba: [
      { pregunta: '¿Qué medios de pago están habilitados en la Oficina Virtual?', respuesta: 'PSE (con opción de código de barras), pago en divisas y SIIF Nación para entidades públicas.' },
      { pregunta: '¿Qué deshabilitó la Circular 1000-004-2026?', respuesta: 'La opción «Ajuste de pago sin radicado»: los pagos se hacen por el valor total y los ajustes solo con radicado.' },
      { pregunta: '¿Qué documentos acompañan una solicitud de devolución?', respuesta: 'El formato oficial firmado, el comprobante de pago y los soportes: certificación bancaria, documento de identidad, RUT o certificado de existencia, y poder si aplica.' },
    ],
    resumen: [
      'Se paga con el **enlace de 24 horas** por **PSE**, divisas o SIIF Nación, por el **valor exacto**.',
      'Desde marzo de 2026 **no hay ajustes sin radicado**; desde julio el pago queda **atado al radicado**.',
      'Un pago no usado o rechazado se recupera con **devolución**: formato firmado, comprobante y soportes.',
    ],
    referencias: [R.circularPago, R.guiaOficinaVirtual, R.instructivoVerificacion, R.preguntasFrecuentes],
    keywords: ['pago tarifas invima', 'pago pse invima', 'devolución de dinero invima', 'circular 1000-004-2026', 'comprobante de pago invima'],
  },
  {
    titulo: 'Caso: preparar y radicar una solicitud en la Oficina Virtual sin rechazos',
    unidad: UNIDAD,
    duracion: 40,
    gancho: {
      titulo: 'La lista que revisa el INVIMA',
      texto: 'Con la radicación automática, la Oficina de Atención al Ciudadano revisa después del radicado un conjunto corto de elementos, definido en su **instructivo de verificación**. Si alguno falla, el trámite se rechaza y el pago queda atado a ese radicado. La buena noticia es que la lista es pública: si la conviertes en tu checklist antes de cargar, el rechazo administrativo prácticamente desaparece. En este caso vas a preparar una radicación con esa lógica.',
    },
    objetivos: [
      'Aplicar el instructivo de verificación del INVIMA como checklist previo a la radicación.',
      'Verificar la coherencia entre formulario, tarifa, pago y soportes de un trámite de medicamentos.',
      'Identificar qué actuaciones ingresan directamente con radicado sin la verificación inicial.',
    ],
    conceptos: [
      { icono: 'ClipboardCheck', termino: 'Instructivo de verificación', definicion: 'Documento de la Oficina de Atención al Ciudadano que define los únicos elementos que revisa en cada trámite radicado en la Oficina Virtual desde julio de 2026.' },
      { icono: 'XCircle', termino: 'Rechazo', definicion: 'Decisión ante el incumplimiento de un elemento del instructivo: el usuario debe pedir la devolución del pago y radicar de nuevo.' },
      { icono: 'CheckCircle2', termino: 'Coherencia documental', definicion: 'Concordancia plena entre el formulario, la tarifa pagada y los documentos de soporte: mismo trámite, mismos datos, mismas firmas.' },
    ],
    mapa: {
      centro: 'Radicar sin rechazos',
      ramas: [
        { titulo: 'Formulario', icono: 'FileText', nodos: ['Todos los campos obligatorios', 'Firmado por apoderado o representante', 'Director técnico si aplica'] },
        { titulo: 'Tarifa', icono: 'Calculator', nodos: ['Código del trámite exacto', 'Manual vigente', 'Valor exacto'] },
        { titulo: 'Soportes', icono: 'Files', nodos: ['PDF por requisito', 'Sin hipervínculos', 'Vigentes y legalizados'] },
        { titulo: 'Directo con radicado', icono: 'Stamp', nodos: ['Respuestas a autos', 'Recursos y desistimientos', 'Correcciones y revocatoria'] },
      ],
    },
    secciones: [
      {
        titulo: 'Lo que revisa el INVIMA en medicamentos',
        parrafos: [
          'El instructivo establece un principio general: Atención al Ciudadano revisa **únicamente** los elementos definidos para cada tipo de trámite; ante un incumplimiento, el trámite **se rechaza**, el usuario pide la devolución y radica de nuevo. Para la **Dirección de Medicamentos y Productos Biológicos**, los elementos a verificar en todos los trámites son tres: el **formulario diligenciado** con todos los campos obligatorios (salvo los del pago); el formulario **firmado por el apoderado o el representante legal debidamente acreditado**; y la **tarifa**, cuyo valor debe corresponder exactamente al tipo de trámite radicado.',
          'El instructivo también aclara que las **respuestas a autos o requerimientos, los recursos, los desistimientos, las correcciones, la revocatoria directa y el levantamiento de suspensión ingresan con radicado directamente**. Para otras direcciones agrega requisitos: en dispositivos médicos, por ejemplo, la tarifa debe corresponder además al riesgo del producto, y en las renovaciones se revisa que la solicitud esté dentro del término legal.',
        ],
      },
      {
        titulo: 'Las recomendaciones antes de abrir la plataforma',
        parrafos: [
          'Antes de iniciar, el instructivo recomienda verificar seis puntos: que la **tarifa** corresponda al trámite específico; que los documentos **no contengan hipervínculos**, enlaces ni URL activas a repositorios; que haya **plena concordancia** entre formulario, pago y soportes; que el formulario esté **firmado** por el representante legal o apoderado y el director técnico cuando el formulario lo disponga; que todo esté en **PDF** y corresponda a los requisitos normativos vigentes; y que las **renovaciones** se gestionen con anticipación al vencimiento.',
          'A esa lista conviene sumar tus propios controles documentales: vigencia del certificado de existencia y representación del solicitante, facultades del poder, vigencia del certificado BPM y del CPP cuando aplican, apostilla y traducción de los documentos extranjeros, y la versión del documento técnico que coincide con lo aprobado. Los verás en las unidades 3 y 4.',
        ],
      },
    ],
    proceso: {
      titulo: 'Checklist previo a la radicación',
      intro: 'Revísalo con una segunda persona antes de cargar el primer documento.',
      pasos: [
        { titulo: 'Trámite y formulario', detalle: 'El formulario corresponde exactamente al trámite y tiene todos los campos obligatorios completos, excepto los del pago.', icono: 'FileText' },
        { titulo: 'Firmas', detalle: 'Firma del representante legal o apoderado acreditado y del director técnico si aplica; el poder, cargado en su campo.', icono: 'Signature' },
        { titulo: 'Tarifa', detalle: 'Código y valor del manual vigente, iguales al trámite del formulario.', icono: 'Calculator' },
        { titulo: 'Soportes', detalle: 'Un PDF por requisito, sin hipervínculos, legibles, vigentes, apostillados y traducidos cuando aplica.', icono: 'Files' },
        { titulo: 'Coherencia', detalle: 'Nombre del producto, titular, número de registro y datos del solicitante idénticos en formulario y soportes.', icono: 'CheckCircle2' },
        { titulo: 'Pago y evidencia', detalle: 'Pago dentro de las 24 horas y archivo del radicado, el código de consulta y el comprobante.', icono: 'Archive', evidencia: 'Checklist firmado y archivado con el radicado.' },
      ],
    },
    caso: {
      titulo: 'Tres hallazgos antes de cargar',
      contexto: 'Preparas una modificación de un medicamento. Al revisar encuentras: el formulario tiene la firma del director técnico pero no la del apoderado; el certificado de existencia y representación del solicitante es de hace ocho meses; y uno de los soportes técnicos cita en el pie de página un enlace a la intranet de la empresa.',
      pregunta: '¿Qué haces antes de radicar?',
      opciones: [
        { texto: 'Radicar ya: el INVIMA pedirá lo que falte con un auto.', correcta: false, retro: 'La falta de firma del apoderado es causal de rechazo en la verificación inicial, no de auto; el pago quedaría atado al radicado rechazado.' },
        { texto: 'Obtener la firma del apoderado, descargar un certificado de existencia reciente y retirar el enlace del soporte, y luego radicar.', correcta: true, retro: 'Correcto. Corriges la causal de rechazo (firma), el riesgo documental (certificado antiguo) y la prohibición de hipervínculos.' },
        { texto: 'Radicar solo con la firma del director técnico porque es el responsable técnico.', correcta: false, retro: 'El instructivo exige la firma del apoderado o el representante legal debidamente acreditado.' },
      ],
    },
    errores: [
      { error: 'Usar el checklist solo cuando el trámite es complejo.', correccion: 'Úsalo siempre: los rechazos más comunes son administrativos y ocurren en trámites simples.' },
      { error: 'Radicar una respuesta a auto como trámite nuevo.', correccion: 'Las respuestas a autos ingresan con el radicado existente.' },
      { error: 'Confiar en que un auto corregirá un formulario sin firma.', correccion: 'La firma es un elemento de verificación inicial: su falta produce rechazo.' },
    ],
    comprueba: [
      { pregunta: '¿Qué tres elementos verifica Atención al Ciudadano en todos los trámites de medicamentos?', respuesta: 'Formulario diligenciado, formulario firmado por apoderado o representante legal acreditado, y tarifa exacta del trámite.' },
      { pregunta: '¿Qué actuaciones ingresan directamente con radicado?', respuesta: 'Respuestas a autos o requerimientos, recursos, desistimientos, correcciones, revocatoria directa y levantamiento de suspensión.' },
      { pregunta: '¿Qué pasa si se incumple un elemento del instructivo?', respuesta: 'El trámite se rechaza; el usuario debe pedir la devolución del pago y radicar de nuevo con un nuevo pago.' },
    ],
    resumen: [
      'El **instructivo de verificación** es público: conviértelo en tu **checklist**.',
      'En medicamentos se verifican **formulario completo**, **firma acreditada** y **tarifa exacta**.',
      'Un incumplimiento produce **rechazo**, **devolución** y **nuevo pago**.',
    ],
    referencias: [R.instructivoVerificacion, R.guiaOficinaVirtual, R.requisitosTramites],
    keywords: ['radicar trámite invima', 'rechazo de trámite invima', 'instructivo de verificación invima', 'requisitos trámites invima', 'cómo evitar rechazos invima'],
  },
];
