/**
 * Unidad 3. Documentos legales, apostilla, legalización y traducción
 * oficial (8 clases).
 */
import { R } from './refs.mjs';

const UNIDAD = 'Unidad 3. Documentos legales, apostilla, legalización y traducción oficial';

export default [
  {
    titulo: 'Introducción a la unidad: documentos legales en los trámites sanitarios',
    unidad: UNIDAD,
    duracion: 20,
    gancho: {
      titulo: 'El certificado que venció en el camino',
      texto: 'Un importador pide a su proveedor europeo el certificado de producto farmacéutico, el certificado de buenas prácticas y un poder. Llegan seis semanas después, en inglés y sin apostilla. Mientras los apostillan en origen y los traducen en Colombia, el certificado de buenas prácticas, que no indicaba vigencia, cumple un año desde su expedición. Los **documentos legales** no son anexos menores: tienen emisores, vigencias, cadenas de legalización y tiempos propios que deciden si un trámite sale o no.',
    },
    objetivos: [
      'Identificar los documentos legales y certificados que soportan los trámites sanitarios de medicamentos.',
      'Reconocer qué norma exige cada documento y cuál es su vigencia.',
      'Planear los tiempos de obtención, legalización y traducción dentro del cronograma del trámite.',
    ],
    conceptos: [
      { icono: 'Landmark', termino: 'Documento legal', definicion: 'Documento que acredita la existencia, la representación, las facultades o las autorizaciones de quienes intervienen en el trámite: certificados de existencia, poderes, autorizaciones del fabricante.' },
      { icono: 'BadgeCheck', termino: 'Certificado sanitario de origen', definicion: 'Documento de una autoridad extranjera sobre el producto o el fabricante: certificado de venta libre, certificado de producto farmacéutico o certificado de buenas prácticas.' },
      { icono: 'Stamp', termino: 'Cadena de legalización', definicion: 'Pasos para que un documento extranjero surta efectos en Colombia: apostilla o legalización en origen y traducción oficial cuando no está en castellano.' },
    ],
    mapa: {
      centro: 'Documentos legales',
      ramas: [
        { titulo: 'De las empresas', icono: 'Building2', nodos: ['Existencia y representación', 'Poderes', 'Autorización del fabricante al importador'] },
        { titulo: 'Del producto', icono: 'Pill', nodos: ['Certificado de venta libre', 'Certificado de producto farmacéutico', 'Vigentes al radicar'] },
        { titulo: 'Del fabricante', icono: 'Factory', nodos: ['Certificado BPM', 'Decreto 335 de 2022', 'Vigencia del documento o 1 año'] },
        { titulo: 'Legalización', icono: 'Stamp', nodos: ['Apostilla o legalización', 'Traducción oficial', 'Tiempos de la cadena'] },
      ],
    },
    secciones: [
      {
        titulo: 'Qué documentos y por qué',
        parrafos: [
          'Los trámites de medicamentos se apoyan en tres familias de documentos. Los de las **empresas**: el certificado de existencia y representación legal del solicitante (y del titular y el fabricante cuando corresponde), los **poderes** de quien actúa en nombre del titular y, en importados, la **autorización expresa del fabricante al importador**, que el Decreto 677 de 1995 exige junto con el **certificado de venta libre** del país de origen. Los del **producto**: el certificado de venta libre (CVL) o el certificado de producto farmacéutico (CPP). Y los del **fabricante**: el **certificado de buenas prácticas de manufactura**, regulado por el Decreto 335 de 2022.',
          'El Decreto 334 de 2022 muestra cómo se combinan: para la renovación automática de los medicamentos que regula, pedía el formato del INVIMA, el **certificado BPM vigente** y el **CVL o el CPP vigente**. Aunque desde el Decreto 1474 de 2023 los registros de medicamentos tienen vigencia indefinida, esos certificados siguen apareciendo en registros nuevos de importados, en modificaciones y en las renovaciones que subsisten, como las de los **fitoterapéuticos** importados, para las que el Decreto 1156 de 2018 exige el CVL vigente.',
        ],
      },
      {
        titulo: 'Vigencias y tiempos',
        parrafos: [
          'Cada documento tiene su vigencia. El Decreto 335 de 2022 dispone que los certificados BPM extranjeros aceptados tienen la vigencia que indique el documento y, si no la indica, **un año desde su expedición**. El CPP y el CVL deben estar **vigentes** al radicar. El certificado de existencia debe reflejar la situación actual de la empresa. Por eso el área regulatoria no solo archiva documentos: **controla vencimientos** y los pide con la anticipación suficiente.',
          'La cadena de un documento extranjero suma tiempos que se subestiman: emisión por la autoridad de origen, apostilla o legalización, envío, traducción oficial en Colombia y revisión interna. Planéala hacia atrás desde la fecha en que necesitas radicar. Las clases de esta unidad recorren cada documento y cierran con un caso de legalización completa.',
        ],
      },
    ],
    caso: {
      titulo: 'El orden de las solicitudes',
      contexto: 'Un importador necesita para un registro nuevo el CVL del país de origen, el certificado BPM del fabricante y la autorización del fabricante. Planea pedirlos uno tras otro, a medida que lleguen.',
      pregunta: '¿Qué le recomiendas?',
      opciones: [
        { texto: 'Pedirlos uno a uno para no saturar al proveedor.', correcta: false, retro: 'Pedirlos en serie alarga el cronograma y aumenta el riesgo de que el primero venza antes de reunir el último.' },
        { texto: 'Pedirlos en paralelo, con un cronograma hacia atrás que incluya apostilla y traducción, y controlar la vigencia de cada uno.', correcta: true, retro: 'Correcto. La planeación en paralelo y el control de vigencias evitan que un documento venza mientras llegan los demás.' },
        { texto: 'Radicar con lo que llegue primero y completar después.', correcta: false, retro: 'Con la radicación automática, un expediente incompleto puede terminar en rechazo o en requerimientos que retrasan el trámite.' },
      ],
    },
    errores: [
      { error: 'Tratar los documentos legales como anexos de último momento.', correccion: 'Planéalos desde el inicio: tienen emisores, vigencias y cadenas propias.' },
      { error: 'Suponer que un certificado BPM extranjero sin fecha de vencimiento no vence.', correccion: 'Si no indica vigencia, el Decreto 335 de 2022 le da un año desde su expedición.' },
      { error: 'Olvidar la autorización del fabricante en productos importados.', correccion: 'El Decreto 677 de 1995 la exige junto con el certificado de venta libre.' },
    ],
    comprueba: [
      { pregunta: '¿Qué certificados exigía el Decreto 334 de 2022 para la renovación automática?', respuesta: 'Formato del INVIMA, certificado BPM vigente y certificado de venta libre o de producto farmacéutico vigente.' },
      { pregunta: '¿Cuánto vale un certificado BPM extranjero que no indica vigencia?', respuesta: 'Un año desde su expedición, según el Decreto 335 de 2022.' },
      { pregunta: '¿Qué documentos adicionales pide el Decreto 677 de 1995 para importados?', respuesta: 'El certificado de venta libre del país de origen y la autorización expresa del fabricante al importador.' },
    ],
    resumen: [
      'Los trámites se apoyan en documentos de las **empresas**, del **producto** y del **fabricante**.',
      'Cada documento tiene **vigencia**: controlarla es parte de la gestión documental.',
      'Los documentos extranjeros suman **apostilla o legalización** y **traducción oficial** al cronograma.',
    ],
    referencias: [R.decreto334, R.decreto1474, R.decreto1156, R.decreto335],
    keywords: ['documentos legales registro sanitario', 'requisitos legales invima', 'certificado de venta libre invima', 'documentos para registro sanitario de medicamentos importados', 'certificados para trámites invima'],
  },
  {
    titulo: 'Certificado de existencia y representación legal: obtención electrónica y verificación en RUES',
    unidad: UNIDAD,
    duracion: 25,
    gancho: {
      titulo: 'El representante que ya no era',
      texto: 'Un laboratorio radica una modificación firmada por su representante legal. En la revisión aparece un problema: el certificado de existencia y representación adjunto, descargado meses atrás, muestra a una persona que fue reemplazada en una reforma reciente. El formulario lo firmó alguien que, según el registro mercantil vigente, ya no representa a la empresa. Un certificado reciente, verificado en el **RUES**, habría evitado el problema en cinco minutos.',
    },
    objetivos: [
      'Obtener el certificado de existencia y representación legal de forma electrónica.',
      'Verificar la autenticidad de un certificado con su código en el RUES.',
      'Revisar en el certificado las facultades y limitaciones del representante legal antes de firmar un trámite.',
    ],
    conceptos: [
      { icono: 'Building2', termino: 'Certificado de existencia y representación legal', definicion: 'Documento de la cámara de comercio que acredita que una sociedad existe, quién la representa y con qué facultades y limitaciones, según el registro mercantil.' },
      { icono: 'Database', termino: 'RUES', definicion: 'Registro Único Empresarial y Social: plataforma de las cámaras de comercio para consultar registros y verificar certificados con su código.' },
      { icono: 'Fingerprint', termino: 'Certificado electrónico', definicion: 'Certificado descargado en línea con código de verificación; tiene la misma validez jurídica que el expedido en ventanilla, conforme a la Ley 527 de 1999.' },
    ],
    mapa: {
      centro: 'Existencia y representación',
      ramas: [
        { titulo: 'Obtener', icono: 'FileSearch', nodos: ['Compra en línea en la cámara', 'Descarga con pin', 'PDF con código de verificación'] },
        { titulo: 'Verificar', icono: 'ShieldCheck', nodos: ['Código en el RUES', 'Gratuito', 'Imagen del certificado original'] },
        { titulo: 'Revisar', icono: 'Search', nodos: ['Representante y suplentes', 'Facultades y limitaciones', 'Reformas recientes'] },
        { titulo: 'Usar', icono: 'FileCheck', nodos: ['Coherencia con formulario y poder', 'Fecha reciente', 'Archivo en el expediente'] },
      ],
    },
    secciones: [
      {
        titulo: 'Obtenerlo y verificarlo',
        parrafos: [
          'Las cámaras de comercio venden el certificado de existencia y representación en línea: se descarga en PDF con un **código de verificación**. Según sus guías, el certificado impreso en papel conserva la **misma validez jurídica** que el expedido en ventanilla, de acuerdo con la **Ley 527 de 1999** sobre mensajes de datos y firmas digitales. Quien lo recibe puede **verificarlo gratis en el RUES** con ese código, que muestra la información del certificado expedido.',
          'Para el área regulatoria, esto significa dos prácticas: descargar el certificado **cerca de la fecha de radicación**, para que refleje la situación actual de la sociedad, y **verificar** en el RUES los certificados que envían terceros (titulares, fabricantes locales, distribuidores) antes de incorporarlos al expediente.',
        ],
      },
      {
        titulo: 'Leer el certificado antes de firmar',
        parrafos: [
          'El certificado no solo prueba que la empresa existe: dice **quién la representa**, quiénes son los **suplentes** y qué **limitaciones** tiene el representante (por ejemplo, montos o actos que requieren autorización de la junta directiva). Antes de que alguien firme un formulario o un poder ante el INVIMA, confirma en el certificado vigente que tiene esa calidad y que el acto no está limitado.',
          'El instructivo de verificación del INVIMA exige que el formulario esté firmado por el apoderado o el **representante legal debidamente acreditado**. La acreditación se demuestra con el certificado: si el nombre del firmante, el de la sociedad o el NIT no coinciden con el certificado, el trámite queda expuesto a rechazo o a requerimientos. Revisa también la razón social exacta: una sigla o un cambio de nombre reciente deben ser los mismos en el formulario, el poder y el certificado.',
        ],
      },
    ],
    caso: {
      titulo: 'El suplente que firma',
      contexto: 'El representante legal principal está de viaje y el suplente firma el formulario de un trámite. El certificado de existencia muestra al suplente con las mismas facultades del principal en sus faltas.',
      pregunta: '¿Es válida la firma del suplente?',
      opciones: [
        { texto: 'No: solo el principal puede firmar ante el INVIMA.', correcta: false, retro: 'El certificado define las facultades: si el suplente reemplaza al principal en sus faltas, puede firmar en ese supuesto.' },
        { texto: 'Sí, si el certificado vigente lo acredita como suplente con facultades en las faltas del principal; adjunta ese certificado y verifica que los datos coincidan.', correcta: true, retro: 'Correcto. La clave es que el certificado vigente acredite la calidad de quien firma.' },
        { texto: 'Sí, siempre que firme con su cédula, aunque no aparezca en el certificado.', correcta: false, retro: 'La calidad de representante se acredita con el certificado, no con la cédula.' },
      ],
    },
    errores: [
      { error: 'Adjuntar un certificado descargado hace muchos meses.', correccion: 'Descárgalo cerca de la radicación para que refleje la situación actual.' },
      { error: 'Aceptar certificados de terceros sin verificarlos.', correccion: 'Verifica el código en el RUES; es gratuito.' },
      { error: 'Ignorar las limitaciones del representante legal.', correccion: 'Lee las facultades y limitaciones antes de firmar formularios o poderes.' },
    ],
    comprueba: [
      { pregunta: '¿Qué ley respalda la validez del certificado electrónico de la cámara de comercio?', respuesta: 'La Ley 527 de 1999, sobre mensajes de datos, comercio electrónico y firmas digitales.' },
      { pregunta: '¿Dónde se verifica un certificado con su código?', respuesta: 'En el RUES, de forma gratuita.' },
      { pregunta: '¿Qué debes revisar en el certificado antes de firmar un trámite?', respuesta: 'Quién es el representante legal, sus suplentes y las facultades y limitaciones que tiene.' },
    ],
    resumen: [
      'El certificado electrónico tiene la **misma validez** que el de ventanilla (**Ley 527 de 1999**).',
      'Se **verifica gratis en el RUES** con su código.',
      'Antes de firmar, confirma **representante, suplentes, facultades y limitaciones**.',
    ],
    referencias: [R.rues, R.ley527, R.instructivoVerificacion],
    keywords: ['certificado de existencia y representación legal', 'verificar certificado cámara de comercio rues', 'certificado electrónico cámara de comercio', 'rues consulta', 'representante legal facultades certificado'],
  },
  {
    titulo: 'Poderes y cartas de autorización para trámites ante el INVIMA',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: 'El poder que solo servía para radicar',
      texto: 'Una consultora externa radicó la modificación de un cliente con un poder que decía «para radicar la solicitud de modificación». Meses después, el INVIMA emitió la resolución y la consultora intentó notificarse: el poder no incluía esa facultad. Tampoco servía para interponer un recurso ni para desistir. El cliente tuvo que firmar un nuevo poder mientras los términos corrían. Redactar bien un **poder** es pensar en todo el trámite, no solo en el primer paso.',
    },
    objetivos: [
      'Diferenciar las figuras de titular, representante legal, apoderado y persona autorizada.',
      'Redactar un poder especial con objeto y facultades suficientes para todo el trámite.',
      'Aplicar las reglas de la guía de la Oficina Virtual y del INVIMA sobre poderes y cartas de autorización.',
    ],
    conceptos: [
      { icono: 'UserCheck', termino: 'Apoderado', definicion: 'Persona que actúa ante el INVIMA en nombre del titular, con las facultades que le otorga un poder especial.' },
      { icono: 'FileText', termino: 'Poder especial', definicion: 'Documento en el que el titular, por medio de su representante legal, faculta a una persona para actos determinados. El Decreto Ley 019 de 2012 lo exceptúa de la presunción general de autenticidad de los documentos privados.' },
      { icono: 'Hand', termino: 'Carta de autorización', definicion: 'Documento sencillo del titular que autoriza a un tercero para un acto puntual, como notificarse de un acto o retirar un documento.' },
    ],
    mapa: {
      centro: 'Quién actúa ante el INVIMA',
      ramas: [
        { titulo: 'Titular', icono: 'Building2', nodos: ['A su nombre se expide el registro', 'Actúa por su representante legal', 'Otorga poderes y autorizaciones'] },
        { titulo: 'Apoderado', icono: 'UserCheck', nodos: ['Poder especial', 'Facultades expresas', 'Cargado en su campo en la Oficina Virtual'] },
        { titulo: 'Autorizado', icono: 'Hand', nodos: ['Carta para un acto puntual', 'Radicado y nombre', 'Sin autenticación notarial'] },
        { titulo: 'Exterior', icono: 'Globe', nodos: ['Apostilla o legalización', 'Traducción oficial', 'Tiempos en el cronograma'] },
      ],
    },
    secciones: [
      {
        titulo: 'Las figuras y lo que dice la norma',
        parrafos: [
          'El **titular** es la persona natural o jurídica a cuyo nombre se expide el registro; actúa por medio de su **representante legal** o de un **apoderado**. El Decreto 334 de 2022 prevé expresamente que las solicitudes las radique «el titular o su apoderado». La guía de la Oficina Virtual de 2026 precisa las condiciones para que un **apoderado o gestor externo** cargue la documentación y gestione el pago: adjuntar el **poder** en el campo habilitado, y que el poder esté **firmado por el representante legal del titular** del trámite. El pago puede hacerlo el apoderado o cualquier persona a quien el titular del correo registrado le reenvíe el enlace.',
          'Sobre la forma, el **artículo 25 del Decreto Ley 019 de 2012** establece que los documentos privados se presumen auténticos mientras no se demuestre lo contrario, **con excepción de los poderes especiales** y de ciertos actos que deben registrarse en las cámaras de comercio. Por eso, como práctica prudente, los poderes especiales se otorgan con **presentación personal o reconocimiento** ante notario, o con **firma digital**, salvo que el INVIMA indique otra cosa para un trámite específico.',
        ],
      },
      {
        titulo: 'Cómo redactar un poder que sirva para todo el trámite',
        parrafos: [
          'Un poder especial para trámites sanitarios debe contener: la **identificación del poderdante** (razón social, NIT y nombre del representante legal, cuya calidad consta en el certificado de existencia vigente); la **identificación del apoderado** (nombre y documento, y tarjeta profesional si es abogado); un **objeto preciso** (por ejemplo, «adelantar ante el INVIMA la solicitud de modificación del registro sanitario INVIMA XXXX»); las **facultades expresas** que el trámite puede necesitar: radicar, responder requerimientos, **notificarse**, **interponer recursos**, **desistir**, **recibir** documentos y **sustituir** el poder; y la **firma** con la forma que corresponda.',
          'Un buen hábito es incluir siempre la facultad de **notificarse**: el artículo 67 del CPACA permite notificar al apoderado, y un poder que la omite obliga a esperar la notificación por aviso o a conseguir otra autorización, con los términos corriendo. Registra cada poder en la matriz documental con su objeto, facultades y vigencia.',
        ],
      },
      {
        titulo: 'Cartas de autorización y poderes del exterior',
        parrafos: [
          'Para actos puntuales basta una **carta de autorización**. El INVIMA explica en sus preguntas frecuentes que el titular que no puede notificarse personalmente puede delegar en un tercero con una carta que lo autorice a reclamar el acto, **indicando el número del radicado y el nombre de la persona autorizada**, firmada por el titular, y que esa carta **no requiere autenticación ante notaría**.',
          'Si el titular está en el **exterior**, el poder otorgado allá debe **apostillarse** (si el país es parte de la Convención de La Haya) o **legalizarse**, y, si no está en castellano, acompañarse de **traducción oficial**. Esa cadena toma semanas: pide el poder al mismo tiempo que los certificados del producto y del fabricante.',
        ],
      },
    ],
    proceso: {
      titulo: 'Revisión de un poder antes de radicar',
      pasos: [
        { titulo: 'Poderdante', detalle: 'Razón social, NIT y representante legal coinciden con el certificado de existencia vigente.', icono: 'Building2' },
        { titulo: 'Apoderado', detalle: 'Nombre y documento completos; tarjeta profesional si es abogado.', icono: 'UserCheck' },
        { titulo: 'Objeto', detalle: 'Trámite y registro identificados con precisión.', icono: 'Target' },
        { titulo: 'Facultades', detalle: 'Radicar, responder autos, notificarse, recurrir, desistir, recibir y sustituir, según el caso.', icono: 'ClipboardList' },
        { titulo: 'Forma', detalle: 'Firma del representante legal con presentación personal o firma digital; apostilla y traducción si viene del exterior.', icono: 'Signature', evidencia: 'Poder registrado en la matriz con su vigencia.' },
      ],
    },
    caso: {
      titulo: 'La consultora y la resolución',
      contexto: 'Retomando el caso inicial: la consultora necesita notificarse de una resolución que niega la modificación y evaluar un recurso, pero su poder solo dice «para radicar».',
      pregunta: '¿Cuál es la salida más rápida y segura?',
      opciones: [
        { texto: 'Notificarse igual con el poder actual.', correcta: false, retro: 'El poder no incluye la facultad de notificarse; la diligencia podría no surtirse válidamente.' },
        { texto: 'Pedir al titular una carta de autorización para notificarse (radicado y nombre) y, en paralelo, un nuevo poder con facultades para recurrir, desistir y recibir.', correcta: true, retro: 'Correcto. La carta resuelve la notificación de inmediato y el nuevo poder habilita el recurso dentro del término.' },
        { texto: 'Esperar el aviso para ganar tiempo.', correcta: false, retro: 'Esperar no gana tiempo: el término del recurso corre desde que se surte la notificación por aviso.' },
      ],
    },
    errores: [
      { error: 'Otorgar poderes solo «para radicar».', correccion: 'Incluye las facultades que el trámite puede necesitar: notificarse, recurrir, desistir, recibir.' },
      { error: 'Dar por auténtico un poder especial sin presentación personal ni firma digital.', correccion: 'El Decreto Ley 019 de 2012 exceptúa los poderes especiales de la presunción de autenticidad: otórgalos con la forma adecuada.' },
      { error: 'Olvidar cargar el poder en su campo de la Oficina Virtual.', correccion: 'Si actúa un apoderado, el poder va en el campo habilitado y firmado por el representante legal del titular.' },
    ],
    comprueba: [
      { pregunta: '¿Qué exige la guía de la Oficina Virtual para que un apoderado radique?', respuesta: 'Adjuntar el poder en el campo habilitado, firmado por el representante legal del titular.' },
      { pregunta: '¿Qué dice el artículo 25 del Decreto Ley 019 de 2012 sobre los poderes especiales?', respuesta: 'Los exceptúa de la presunción de autenticidad de los documentos privados.' },
      { pregunta: '¿Qué debe tener la carta para notificarse ante el INVIMA?', respuesta: 'El número del radicado, el nombre de la persona autorizada y la firma del titular; no requiere autenticación notarial.' },
    ],
    resumen: [
      'El **apoderado** actúa con un **poder especial** firmado por el representante legal del titular y cargado en su campo.',
      'Un buen poder trae **objeto preciso** y **facultades expresas**, incluida la de **notificarse**.',
      'Las **cartas de autorización** sirven para actos puntuales y los poderes del exterior necesitan **apostilla y traducción**.',
    ],
    referencias: [R.guiaOficinaVirtual, R.decretoLey019, R.preguntasFrecuentes, R.cpaca, R.decreto334],
    keywords: ['poder para trámites invima', 'modelo de poder especial invima', 'carta de autorización invima', 'apoderado registro sanitario', 'poder especial presentación personal'],
  },
  {
    titulo: 'Certificado de Producto Farmacéutico (CPP) tipo OMS y Certificado de Venta Libre',
    unidad: UNIDAD,
    duracion: 25,
    gancho: {
      titulo: 'Dos certificados que se confunden',
      texto: 'Un proveedor asiático envía un «certificado de exportación» cuando el importador pidió el certificado de venta libre. Otro envía un CPP emitido para Perú cuando el trámite es en Colombia. Ambos documentos parecen correctos, pero no sirven. El **certificado de producto farmacéutico** y el **certificado de venta libre** cumplen funciones parecidas, tienen reglas distintas y se piden con datos precisos. Esta clase te enseña a pedirlos bien la primera vez.',
    },
    objetivos: [
      'Diferenciar el certificado de producto farmacéutico (CPP) del esquema de la OMS y el certificado de venta libre (CVL).',
      'Identificar en qué trámites colombianos se exigen y qué norma los pide.',
      'Revisar un CPP o un CVL antes de aceptarlo para el expediente.',
    ],
    conceptos: [
      { icono: 'Globe', termino: 'Certificado de producto farmacéutico (CPP)', definicion: 'Certificado que emite la autoridad del país exportador según las directrices de la OMS, para presentarlo ante la autoridad del país de destino; se usa solo en ese país.' },
      { icono: 'BadgeCheck', termino: 'Certificado de venta libre (CVL)', definicion: 'Certificado de la autoridad sanitaria del país de origen que acredita que el producto se comercializa legalmente allí. El Decreto 677 de 1995 lo exige para importados.' },
      { icono: 'CalendarClock', termino: 'Vigencia del certificado', definicion: 'Periodo durante el cual el certificado se acepta; las normas exigen que esté vigente al radicar.' },
    ],
    mapa: {
      centro: 'CPP y CVL',
      ramas: [
        { titulo: 'CPP', icono: 'Globe', nodos: ['Directrices de la OMS', 'Lo emite el país exportador', 'Para un país de destino'] },
        { titulo: 'CVL', icono: 'BadgeCheck', nodos: ['Autoridad del país de origen', 'Comercialización legal', 'Decreto 677 para importados'] },
        { titulo: 'Dónde se piden', icono: 'Landmark', nodos: ['Registro de importados', 'Renovación (Dec. 334 art. 3)', 'Fitoterapéuticos importados (Dec. 1156)'] },
        { titulo: 'Revisión', icono: 'Search', nodos: ['Producto y presentación', 'Titular y fabricante', 'Vigencia, apostilla y traducción'] },
      ],
    },
    secciones: [
      {
        titulo: 'Qué es cada uno',
        parrafos: [
          'El **CPP** es un certificado del esquema de la OMS para productos farmacéuticos en el comercio internacional. La Agencia Española de Medicamentos (AEMPS), por ejemplo, explica que sus CPP se emiten de acuerdo con las directrices de la OMS **para presentarlos ante las autoridades del país de destino y solo pueden usarse en ese país**, y que los solicita el titular de la autorización de comercialización (o terceros autorizados por él). Por eso un CPP emitido para Perú no sirve en Colombia.',
          'El **CVL** es un certificado de la autoridad sanitaria del país de origen que acredita que el producto se vende legalmente allí. El **Decreto 677 de 1995** pide, para productos importados, el **certificado de venta libre expedido por la autoridad sanitaria competente del país de origen** (o la certificación de que el producto no requiere registro allí por no ser de interés sanitario), junto con la autorización expresa del fabricante al importador.',
        ],
      },
      {
        titulo: 'En qué trámites aparecen',
        parrafos: [
          'El **Decreto 334 de 2022** (art. 3) exigía para la renovación automática de los medicamentos de síntesis química, gases medicinales, biológicos y homeopáticos el **certificado de venta libre o el certificado de producto farmacéutico vigente**, según la norma especial de cada tipo de medicamento. Desde el Decreto 1474 de 2023 esos registros tienen vigencia indefinida, pero los certificados siguen exigiéndose en los **registros nuevos de importados** y en las **renovaciones que subsisten**: el **Decreto 1156 de 2018** (art. 27) pide para la renovación automática de los fitoterapéuticos importados el **CVL vigente**.',
          'Cuando pidas un certificado, especifica: el **país de destino** (Colombia, en el caso del CPP), el **nombre exacto del producto**, la **concentración**, la **forma farmacéutica**, el **titular** y el **fabricante**, y solicita que la autoridad lo emita apostillable o legalizable según la cadena que necesitarás.',
        ],
      },
      {
        titulo: 'Revisarlo antes de aceptarlo',
        parrafos: [
          'Antes de incorporarlo al expediente, confirma que coincidan el **producto, la concentración y la forma farmacéutica** con el dossier; el **titular** y el **fabricante** con los del trámite; que el documento esté **vigente** a la fecha prevista de radicación; que esté **apostillado o legalizado** en origen; y que cuente con **traducción oficial** si no está en castellano. Un error en cualquiera de esos puntos se paga en meses: hay que volver a pedirlo al exterior.',
        ],
      },
    ],
    caso: {
      titulo: 'El CPP para otro país',
      contexto: 'Un fabricante europeo envía un CPP impecable, apostillado y vigente, pero emitido para presentarlo en Ecuador. El importador colombiano quiere usarlo «porque es el mismo producto».',
      pregunta: '¿Se puede usar?',
      opciones: [
        { texto: 'Sí: el producto es el mismo y el certificado es oficial.', correcta: false, retro: 'Según las directrices de la OMS, el CPP se emite para un país de destino y solo puede usarse en ese país.' },
        { texto: 'No: hay que pedir un CPP emitido para Colombia, con los datos exactos del producto, titular y fabricante.', correcta: true, retro: 'Correcto. El destino forma parte del certificado; pide uno nuevo con Colombia como destino.' },
        { texto: 'Sí, si se traduce al castellano.', correcta: false, retro: 'La traducción no cambia el país de destino del certificado.' },
      ],
    },
    errores: [
      { error: 'Usar un CPP emitido para otro país.', correccion: 'El CPP sirve solo para el país de destino indicado: pídelo para Colombia.' },
      { error: 'Aceptar un CVL sin revisar producto, titular y fabricante.', correccion: 'Compara cada dato con el dossier antes de archivarlo.' },
      { error: 'Pedir el certificado sin pensar en la apostilla.', correccion: 'Solicítalo apto para la cadena de apostilla o legalización que necesitarás.' },
    ],
    comprueba: [
      { pregunta: '¿Para qué país sirve un CPP?', respuesta: 'Para el país de destino indicado en el certificado; solo puede usarse allí.' },
      { pregunta: '¿Qué norma exige el CVL para productos importados?', respuesta: 'El Decreto 677 de 1995, junto con la autorización expresa del fabricante al importador.' },
      { pregunta: '¿Qué pide el Decreto 1156 de 2018 para renovar un fitoterapéutico importado?', respuesta: 'El certificado de venta libre vigente, entre otras condiciones del artículo 27.' },
    ],
    resumen: [
      'El **CPP** sigue las directrices de la **OMS** y sirve solo para el **país de destino**.',
      'El **CVL** acredita la venta legal en el **país de origen** y lo exige el **Decreto 677** para importados.',
      'Revisa **producto, titular, fabricante, vigencia, apostilla y traducción** antes de aceptarlo.',
    ],
    referencias: [R.aempsCpp, R.decreto334, R.decreto1156, R.decreto1474],
    keywords: ['certificado de producto farmacéutico', 'cpp oms', 'certificado de venta libre', 'cvl invima', 'certificado de venta libre medicamentos importados', 'qué es el cpp'],
  },
  {
    titulo: 'Certificados BPM y aceptación de certificados extranjeros (Decreto 335 de 2022)',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: 'Un certificado sin fecha',
      texto: 'Un importador recibe del fabricante coreano un certificado de buenas prácticas de manufactura sin fecha de vencimiento y lo archiva como «vigente indefinidamente». Un año y dos meses después lo usa en un trámite. El **Decreto 335 de 2022** es claro: si el certificado extranjero no establece su vigencia, se entiende de **un año** desde su expedición. El documento estaba vencido desde hacía dos meses.',
    },
    objetivos: [
      'Explicar el alcance del Decreto 335 de 2022 sobre certificados de buenas prácticas.',
      'Aplicar las reglas del artículo 7 para la aceptación de certificados BPM de otros países.',
      'Controlar la vigencia de los certificados BPM de todos los sitios que intervienen en el producto.',
    ],
    conceptos: [
      { icono: 'Factory', termino: 'Certificado BPM', definicion: 'Acto que acredita que un establecimiento cumple las buenas prácticas de manufactura. El Decreto 335 de 2022 regula su obtención ante el INVIMA y la aceptación de los extranjeros.' },
      { icono: 'Globe', termino: 'Aceptación de certificados extranjeros', definicion: 'Reconocimiento por el INVIMA de los certificados BPM emitidos por las autoridades que enumera el artículo 7 del Decreto 335 de 2022.' },
      { icono: 'CalendarClock', termino: 'Vigencia', definicion: 'La que indique el certificado extranjero; si no la indica, un año desde su expedición.' },
    ],
    mapa: {
      centro: 'BPM extranjeras',
      ramas: [
        { titulo: 'Autoridades', icono: 'Landmark', nodos: ['EE. UU., Canadá, Suiza, Reino Unido', 'Japón, Corea del Sur, Australia', 'Miembros de la EMA y acuerdos de reconocimiento'] },
        { titulo: 'Contenido', icono: 'FileText', nodos: ['Áreas o procesos', 'Formas farmacéuticas o productos', 'También OMS y OPS'] },
        { titulo: 'Vigencia', icono: 'CalendarClock', nodos: ['La del documento', 'Si no la tiene: 1 año', 'El INVIMA puede revisar las páginas web'] },
        { titulo: 'Forma', icono: 'Stamp', nodos: ['Traducción si no está en español', 'Enlace oficial si está publicado', 'Sitios de todo el proceso'] },
      ],
    },
    secciones: [
      {
        titulo: 'Qué regula el Decreto 335 de 2022',
        parrafos: [
          'El **Decreto 335 de 2022** del Ministerio de Salud establece el procedimiento para obtener ante el INVIMA los certificados de cumplimiento de **buenas prácticas de elaboración, de laboratorio y de manufactura**: requisitos generales de la solicitud (art. 3), revisión y cronograma de visitas, visitas y resultados, el acto de certificación, su **vigencia** (art. 10), renovación, ampliaciones y cancelación. El artículo 10 agrega una obligación clave para la gestión documental: el **titular del registro sanitario**, durante su vigencia, debe contar con el **certificado BPM vigente de los establecimientos** que intervienen en las etapas del proceso productivo.',
          'Para la gestión documental del importador, el artículo más importante es el **7**: la **aceptación de certificados BPM de otros países para medicamentos importados**.',
        ],
      },
      {
        titulo: 'El artículo 7 en detalle',
        parrafos: [
          'El INVIMA acepta el certificado BPM o su equivalente, siempre que especifique las **áreas de manufactura, los procesos de producción, las formas farmacéuticas o el tipo de producto**, otorgado por la autoridad competente de **Estados Unidos, Canadá, Suiza, Reino Unido, Alemania, Francia, Dinamarca, Holanda, Suecia, Noruega, Japón, Corea del Sur, Australia y los demás países miembros de la EMA**, a laboratorios dentro y fuera de su territorio, o por quienes hayan suscrito **acuerdos de reconocimiento mutuo** con esos países. También acepta los otorgados por la **OMS** y la **OPS**.',
          'Esos certificados tienen la **vigencia que el documento especifique**; si no la establece, se entiende de **un año desde su expedición**, y el INVIMA puede revisar periódicamente las páginas web de las agencias para verificar su estado. Cuando el certificado está publicado en la página oficial de la autoridad, el interesado puede **indicar el enlace** para que el INVIMA lo verifique (el Decreto 334 de 2022 repite esa posibilidad para renovaciones, modificaciones y registros). Si el certificado no está en español, **se requiere su traducción**.',
          'Un apunte práctico desde julio de 2026: la Oficina Virtual prohíbe que los documentos cargados tengan **hipervínculos o URL activas**. Para no tropezar con esa regla, carga el certificado en **PDF**, descargado de la fuente oficial, y, si quieres señalar dónde verificarlo, escribe la dirección como **texto plano**; ante dudas, consulta antes con Atención al Ciudadano.',
        ],
      },
    ],
    caso: {
      titulo: 'Un fabricante en un país no listado',
      contexto: 'El principio activo de un medicamento importado se fabrica en un país que no aparece en la lista del artículo 7 ni tiene acuerdo de reconocimiento mutuo con esos países, y su certificado BPM lo emitió la autoridad local.',
      pregunta: '¿Qué debe hacer el área regulatoria?',
      opciones: [
        { texto: 'Presentarlo igual: cualquier certificado oficial es aceptado.', correcta: false, retro: 'El artículo 7 acepta los certificados de las autoridades enumeradas, de quienes tienen acuerdos de reconocimiento con ellas, de la OMS y de la OPS.' },
        { texto: 'Revisar si existe un certificado aceptable (por ejemplo, de la OMS o de una autoridad listada) o prever el procedimiento de certificación ante el INVIMA, y planear sus tiempos.', correcta: true, retro: 'Correcto. Si el certificado no cabe en el artículo 7, hay que buscar una vía aceptada, lo que afecta el cronograma.' },
        { texto: 'Traducirlo para que sea aceptado.', correcta: false, retro: 'La traducción es un requisito de forma; no cambia la autoridad emisora.' },
      ],
    },
    errores: [
      { error: 'Archivar como indefinido un certificado BPM extranjero sin fecha de vencimiento.', correccion: 'Regístralo con un año de vigencia desde su expedición, salvo que indique otra.' },
      { error: 'Controlar solo el certificado de la planta de producto terminado.', correccion: 'El titular debe tener vigentes los certificados de los establecimientos que intervienen en el proceso.' },
      { error: 'Pegar enlaces activos en los PDF cargados.', correccion: 'Carga el certificado en PDF y escribe la dirección de verificación como texto plano.' },
    ],
    comprueba: [
      { pregunta: '¿Qué autoridades enumera el artículo 7 del Decreto 335 de 2022?', respuesta: 'Las de EE. UU., Canadá, Suiza, Reino Unido, Alemania, Francia, Dinamarca, Holanda, Suecia, Noruega, Japón, Corea del Sur, Australia y los demás miembros de la EMA, las de países con acuerdos de reconocimiento mutuo, y la OMS y la OPS.' },
      { pregunta: '¿Qué debe especificar el certificado extranjero para ser aceptado?', respuesta: 'Las áreas de manufactura, los procesos de producción, las formas farmacéuticas o el tipo de producto.' },
      { pregunta: '¿Qué obligación impone el artículo 10 al titular del registro?', respuesta: 'Contar, durante la vigencia del registro, con el certificado BPM vigente de los establecimientos que intervienen en el proceso productivo.' },
    ],
    resumen: [
      'El **Decreto 335 de 2022** regula los certificados de buenas prácticas y la **aceptación de los extranjeros** (art. 7).',
      'Se aceptan los de las **autoridades listadas**, de quienes tienen **acuerdos de reconocimiento**, y de la **OMS y la OPS**.',
      'Vigencia: la del documento o **un año**; traducción si no está en español.',
    ],
    referencias: [R.decreto335, R.decreto334, R.preguntasMedicamentos, R.guiaOficinaVirtual],
    keywords: ['decreto 335 de 2022', 'certificado bpm extranjero invima', 'aceptación de certificados bpm', 'certificado de buenas prácticas de manufactura invima', 'vigencia certificado bpm'],
  },
  {
    titulo: 'Apostilla y legalización: Convención de La Haya y Resolución 1959 de 2020',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: 'Dos países, dos cadenas',
      texto: 'Un importador trae el mismo medicamento de dos fabricantes: uno en Alemania y otro en un país que no forma parte de la Convención de La Haya. Para el primero basta una **apostilla** emitida en origen. Para el segundo hace falta una **legalización**, con pasos consulares que pueden tomar semanas más. Saber en qué caso estás es lo primero que debes resolver con cualquier documento extranjero.',
    },
    objetivos: [
      'Diferenciar la apostilla de la legalización según el país de origen o destino del documento.',
      'Explicar qué regula la Resolución 1959 de 2020 del Ministerio de Relaciones Exteriores.',
      'Planear la apostilla o legalización de documentos extranjeros y colombianos para los trámites sanitarios.',
    ],
    conceptos: [
      { icono: 'Stamp', termino: 'Apostilla', definicion: 'Certificación de la autenticidad de la firma de un servidor público y de la calidad en que actuó, para que el documento surta efectos en otro país parte de la Convención de La Haya del 5 de octubre de 1961 (adoptada por Colombia con la Ley 455 de 1998).' },
      { icono: 'Landmark', termino: 'Legalización', definicion: 'Certificación equivalente para que el documento surta efectos en un país que no es parte de la Convención de La Haya, en el marco de la Convención de Viena de 1963 sobre relaciones consulares.' },
      { icono: 'Fingerprint', termino: 'Registro de firma', definicion: 'Obligación de los servidores públicos que firman documentos para el exterior de registrar su firma ante el Ministerio de Relaciones Exteriores.' },
    ],
    mapa: {
      centro: 'Apostilla o legalización',
      ramas: [
        { titulo: 'Apostilla', icono: 'Stamp', nodos: ['Convención de La Haya de 1961', 'Ley 455 de 1998', 'Un solo paso en origen'] },
        { titulo: 'Legalización', icono: 'Landmark', nodos: ['Países no parte de La Haya', 'Cadena consular', 'Más tiempo'] },
        { titulo: 'Resolución 1959 de 2020', icono: 'FileText', nodos: ['Definiciones', 'Registro de firmas', 'Documentos electrónicos'] },
        { titulo: 'Planeación', icono: 'CalendarClock', nodos: ['Diagnóstico por país', 'Tiempos en el cronograma', 'Verificación de la apostilla'] },
      ],
    },
    secciones: [
      {
        titulo: 'Apostilla y legalización',
        parrafos: [
          'La **Resolución 1959 de 2020** del Ministerio de Relaciones Exteriores dicta las disposiciones sobre apostillas y legalizaciones, y derogó la Resolución 10547 de 2018. Sus definiciones son la base del tema: la **apostilla** es la certificación de la autenticidad de la firma de un servidor público en ejercicio de sus funciones y de la calidad en que actuó, para que el documento surta plenos efectos en otro país **parte de la Convención de La Haya del 5 de octubre de 1961**, adoptada por Colombia mediante la **Ley 455 de 1998**. La **legalización** es la misma certificación para un país que hace parte de la **Convención de Viena de 1963 sobre relaciones consulares**, es decir, cuando la apostilla no aplica.',
          'Para los documentos **extranjeros** que llegan a Colombia, la regla práctica es: si el país emisor es parte de La Haya, el documento se **apostilla en origen** ante la autoridad competente de ese país; si no lo es, sigue la **cadena de legalización consular**, que incluye la intervención del consulado de Colombia en ese país según el procedimiento que indique la Cancillería. Verifica siempre si el país es parte de la Convención antes de pedir el documento: la lista cambia con nuevas adhesiones.',
        ],
      },
      {
        titulo: 'Documentos colombianos que salen al exterior',
        parrafos: [
          'Cuando la empresa exporta, el camino es el inverso: los documentos del INVIMA (por ejemplo, certificaciones para otros países) se apostillan o legalizan en la **Cancillería colombiana**, que ofrece el trámite **en línea**. La resolución exige que los servidores públicos que firman documentos para el exterior **registren su firma** (art. 3) y fija especificaciones técnicas para los **documentos electrónicos**: formato **PDF y PDF/A** para preservación y **firma digital** con certificado de servidor público o representante legal expedido por una entidad acreditada ante el Organismo Nacional de Acreditación (art. 4). El INVIMA, por su parte, ofrece la **consulta de documentos de apostilla de la Cancillería** para sus certificaciones.',
        ],
      },
    ],
    proceso: {
      titulo: 'Diagnóstico de legalización de un documento extranjero',
      pasos: [
        { titulo: 'País emisor', detalle: 'Identifica el país donde se emitió el documento y la autoridad que lo firma.', icono: 'Globe' },
        { titulo: '¿Parte de La Haya?', detalle: 'Verifica si el país es parte de la Convención de 1961 en fuentes oficiales actualizadas.', icono: 'Search' },
        { titulo: 'Ruta', detalle: 'Apostilla en origen si es parte; cadena de legalización consular si no lo es.', icono: 'Route' },
        { titulo: 'Tiempos', detalle: 'Estima cada paso y súmalo al cronograma del trámite.', icono: 'CalendarClock' },
        { titulo: 'Verificación', detalle: 'Verifica la apostilla o legalización con el servicio de la autoridad emisora cuando exista.', icono: 'CheckCircle2', evidencia: 'Diagnóstico registrado en el expediente.' },
      ],
    },
    caso: {
      titulo: 'La apostilla en Colombia',
      contexto: 'Un analista recibe un CPP alemán sin apostillar y propone llevarlo a la Cancillería colombiana para apostillarlo aquí.',
      pregunta: '¿Es correcto?',
      opciones: [
        { texto: 'Sí: la Cancillería colombiana apostilla cualquier documento.', correcta: false, retro: 'La apostilla certifica la firma de un servidor público del país que emite el documento; un documento alemán se apostilla en Alemania.' },
        { texto: 'No: el documento alemán debe apostillarse en Alemania, ante la autoridad competente de ese país; en Colombia se hace luego la traducción oficial.', correcta: true, retro: 'Correcto. Cada país apostilla las firmas de sus propios servidores públicos.' },
        { texto: 'No hace falta apostillarlo si se traduce.', correcta: false, retro: 'La traducción no reemplaza la apostilla del documento base.' },
      ],
    },
    errores: [
      { error: 'Llevar a la Cancillería colombiana documentos extranjeros sin apostillar.', correccion: 'Los documentos extranjeros se apostillan o legalizan en su país de origen.' },
      { error: 'Asumir la ruta sin verificar si el país es parte de La Haya.', correccion: 'Verifica la membresía en fuentes oficiales actualizadas antes de pedir el documento.' },
      { error: 'No incluir los tiempos de legalización en el cronograma.', correccion: 'La cadena consular puede tomar semanas: planéala desde el inicio.' },
    ],
    comprueba: [
      { pregunta: '¿Qué convención regula la apostilla y con qué ley la adoptó Colombia?', respuesta: 'La Convención de La Haya del 5 de octubre de 1961, adoptada por la Ley 455 de 1998.' },
      { pregunta: '¿Cuándo se usa la legalización en lugar de la apostilla?', respuesta: 'Cuando el país no es parte de la Convención de La Haya; se enmarca en la Convención de Viena de 1963 sobre relaciones consulares.' },
      { pregunta: '¿Qué exige la Resolución 1959 de 2020 a los documentos electrónicos para apostillar?', respuesta: 'Formato PDF o PDF/A y firma digital con certificado expedido por una entidad acreditada.' },
    ],
    resumen: [
      '**Apostilla** para países de **La Haya** (Ley 455 de 1998); **legalización** para los demás.',
      'Los documentos extranjeros se apostillan o legalizan **en su país de origen**.',
      'La **Resolución 1959 de 2020** regula definiciones, registro de firmas y documentos electrónicos.',
    ],
    referencias: [R.res1959, R.verificacionDocumentos],
    keywords: ['apostilla', 'qué es la apostilla', 'apostilla y legalización diferencia', 'resolución 1959 de 2020', 'convención de la haya apostilla colombia', 'apostillar documentos para invima'],
  },
  {
    titulo: 'Traducción oficial y apostilla de documentos traducidos',
    unidad: UNIDAD,
    duracion: 25,
    gancho: {
      titulo: 'La firma que no se apostilla',
      texto: 'Una empresa colombiana necesita enviar al exterior un documento con traducción oficial y pide a la Cancillería que apostille la firma del traductor. La Cancillería no puede hacerlo: según la Resolución 1959 de 2020, lo que se apostilla es la firma del **notario** que reconoció la firma del traductor, nunca la del traductor ni el contenido de la traducción. Las traducciones tienen sus propias reglas, y conocerlas evita viajes inútiles y semanas perdidas.',
    },
    objetivos: [
      'Explicar cuándo se necesita traducción oficial en los trámites sanitarios.',
      'Aplicar el artículo 6 de la Resolución 1959 de 2020 sobre la apostilla de documentos traducidos.',
      'Ordenar correctamente los pasos de apostilla y traducción según el destino del documento.',
    ],
    conceptos: [
      { icono: 'BookOpen', termino: 'Traducción oficial', definicion: 'Traducción hecha por un traductor oficial autorizado en Colombia, con valor ante las autoridades.' },
      { icono: 'Signature', termino: 'Reconocimiento de firma del traductor', definicion: 'Acto notarial previo que exige el artículo 6 de la Resolución 1959 de 2020 antes de apostillar o legalizar un documento que contiene una traducción oficial.' },
      { icono: 'Stamp', termino: 'Documento base', definicion: 'El documento original extranjero, que debe estar apostillado o legalizado desde su país de origen aunque se traduzca en Colombia.' },
    ],
    mapa: {
      centro: 'Traducciones',
      ramas: [
        { titulo: 'Cuándo', icono: 'BookOpen', nodos: ['Documento no está en castellano', 'Certificados BPM (Dec. 335)', 'Certificados para trámites (Dec. 334)'] },
        { titulo: 'Para usar en Colombia', icono: 'MapPin', nodos: ['Documento base apostillado en origen', 'Traducción oficial en Colombia', 'Ambos en el expediente'] },
        { titulo: 'Para el exterior', icono: 'Globe', nodos: ['Firma del traductor ante notario', 'Se apostilla la firma del notario', 'Nunca la del traductor'] },
        { titulo: 'Control', icono: 'ClipboardCheck', nodos: ['Coherencia de nombres y cifras', 'Vigencia del documento base', 'Archivo conjunto'] },
      ],
    },
    secciones: [
      {
        titulo: 'Cuándo se necesita',
        parrafos: [
          'Las normas sanitarias piden traducción cuando un documento no está en castellano. El **Decreto 335 de 2022** lo exige para los certificados BPM extranjeros que no estén en español, y el **Decreto 334 de 2022** para los certificados BPM en otro idioma en los trámites de renovación, modificación y registro. En la práctica, también se traducen el CPP o el CVL, los poderes otorgados en el exterior y las cartas del fabricante cuando no están en castellano.',
          'Para usar un documento extranjero **en Colombia**, lo esencial es que el **documento base esté apostillado o legalizado desde su país de origen** y que tenga **traducción oficial** hecha en Colombia. La traducción debe reproducir con exactitud nombres, cifras, fechas y sellos; cualquier diferencia con el dossier (una concentración, un nombre de fabricante) se convierte en un requerimiento.',
        ],
      },
      {
        titulo: 'El artículo 6 de la Resolución 1959 de 2020',
        parrafos: [
          'La Cancillería lo explica citando el **artículo 6**: antes de solicitar la apostilla o la legalización de un documento que contiene una **traducción oficial**, se debe efectuar el **reconocimiento o autenticación de la firma del traductor oficial ante notario**. El parágrafo agrega que el Ministerio **apostillará o legalizará la firma del notario**, por su condición de particular que ejerce funciones públicas, y que **en ningún caso** apostillará la firma del traductor ni el contenido de la traducción. Y aclara que esto **no exime de presentar**, ante la entidad que lo requiera, el **documento base apostillado o legalizado desde el Estado de origen**.',
          'Esa regla aplica sobre todo cuando la traducción debe **surtir efectos en el exterior** o cuando la entidad exija apostillar el documento traducido. Para cada trámite, confirma qué pide la entidad de destino antes de pagar pasos que quizá no necesitas.',
        ],
      },
    ],
    proceso: {
      titulo: 'Orden de pasos para un documento extranjero que se usará ante el INVIMA',
      pasos: [
        { titulo: 'Emisión', detalle: 'La autoridad o empresa extranjera emite el documento con los datos exactos del trámite.', icono: 'FileText' },
        { titulo: 'Apostilla o legalización en origen', detalle: 'Se apostilla en el país emisor si es parte de La Haya, o se legaliza si no lo es.', icono: 'Stamp' },
        { titulo: 'Traducción oficial', detalle: 'Un traductor oficial en Colombia traduce el documento y la apostilla.', icono: 'BookOpen' },
        { titulo: 'Revisión', detalle: 'Compara nombres, cifras y fechas de la traducción con el original y el dossier.', icono: 'Search' },
        { titulo: 'Archivo y cargue', detalle: 'Original apostillado y traducción, juntos en el expediente y en el campo del requisito.', icono: 'Archive', evidencia: 'Documento base y traducción archivados juntos.' },
      ],
    },
    caso: {
      titulo: 'Traducir antes de apostillar',
      contexto: 'Para ganar tiempo, un fabricante indio envía su poder sin apostillar para que el importador lo traduzca en Colombia mientras se tramita la apostilla.',
      pregunta: '¿Qué riesgo tiene esa estrategia?',
      opciones: [
        { texto: 'Ninguno: el orden no importa.', correcta: false, retro: 'Si la traducción no incluye la apostilla, habrá que traducir de nuevo cuando llegue el documento apostillado.' },
        { texto: 'Que la traducción quede incompleta: lo correcto es apostillar primero en origen y traducir después el documento con su apostilla.', correcta: true, retro: 'Correcto. La traducción oficial debe cubrir el documento tal como se presentará, apostilla incluida.' },
        { texto: 'Que la Cancillería colombiana no pueda apostillar la traducción.', correcta: false, retro: 'El problema no es la Cancillería: el documento base debe apostillarse en origen y la traducción debe cubrir esa apostilla.' },
      ],
    },
    errores: [
      { error: 'Pedir a la Cancillería que apostille la firma del traductor.', correccion: 'Se reconoce la firma del traductor ante notario y la Cancillería apostilla la firma del notario.' },
      { error: 'Traducir antes de tener el documento apostillado.', correccion: 'Apostilla o legaliza en origen y luego traduce el documento completo.' },
      { error: 'No comparar la traducción con el dossier.', correccion: 'Revisa nombres, concentraciones, fechas y sellos antes de radicar.' },
    ],
    comprueba: [
      { pregunta: '¿Qué debe hacerse antes de apostillar un documento con traducción oficial?', respuesta: 'Reconocer o autenticar la firma del traductor oficial ante notario (art. 6, Resolución 1959 de 2020).' },
      { pregunta: '¿Qué firma apostilla la Cancillería en un documento traducido?', respuesta: 'La del notario; nunca la del traductor ni el contenido de la traducción.' },
      { pregunta: '¿Qué normas sanitarias exigen traducción de certificados BPM en otro idioma?', respuesta: 'El Decreto 335 de 2022 y el Decreto 334 de 2022.' },
    ],
    resumen: [
      'Para usar un documento extranjero en Colombia: **documento base apostillado en origen** + **traducción oficial**.',
      'Para apostillar una traducción: firma del traductor **ante notario** y apostilla de la **firma del notario**.',
      'Revisa la traducción contra el **original y el dossier** antes de radicar.',
    ],
    referencias: [R.res1959, R.cancilleriaTraducciones, R.decreto335, R.decreto334],
    keywords: ['traducción oficial', 'apostillar documento traducido', 'traductor oficial colombia', 'artículo 6 resolución 1959 de 2020', 'traducción oficial para invima'],
  },
  {
    titulo: 'Caso: legalizar el paquete documental de un fabricante extranjero',
    unidad: UNIDAD,
    duracion: 45,
    gancho: {
      titulo: 'Seis documentos, dos países, un plazo',
      texto: 'Una empresa colombiana obtendrá el registro de un medicamento importado con dos sitios de fabricación: el producto terminado en Alemania y el principio activo en un país que no es parte de la Convención de La Haya. La gerencia quiere radicar en cuatro meses. Tú debes reunir y legalizar el paquete documental completo sin que ningún documento venza en el camino. Este caso integra toda la unidad.',
    },
    objetivos: [
      'Planificar la cadena de obtención, apostilla o legalización y traducción de un paquete documental extranjero.',
      'Construir un cronograma hacia atrás con márgenes realistas y control de vigencias.',
      'Preparar la verificación final del paquete antes de la radicación en la Oficina Virtual.',
    ],
    conceptos: [
      { icono: 'Route', termino: 'Ruta documental', definicion: 'Secuencia de pasos de cada documento, desde su emisión hasta su cargue, con responsable y tiempo estimado.' },
      { icono: 'CalendarClock', termino: 'Cronograma hacia atrás', definicion: 'Planeación que parte de la fecha de radicación y resta los tiempos de cada paso para saber cuándo empezar.' },
      { icono: 'ClipboardCheck', termino: 'Verificación final', definicion: 'Revisión del paquete completo contra los requisitos, la coherencia de datos y la vigencia de cada documento antes de cargar.' },
    ],
    mapa: {
      centro: 'Paquete documental extranjero',
      ramas: [
        { titulo: 'Documentos', icono: 'Files', nodos: ['CVL o CPP para Colombia', 'Certificados BPM de ambos sitios', 'Poder y autorización del fabricante', 'Existencia del solicitante'] },
        { titulo: 'Rutas', icono: 'Route', nodos: ['Alemania: apostilla', 'País no parte: legalización', 'Traducción oficial'] },
        { titulo: 'Tiempos', icono: 'CalendarClock', nodos: ['Cronograma hacia atrás', 'Márgenes', 'Pedidos en paralelo'] },
        { titulo: 'Cierre', icono: 'CheckCircle2', nodos: ['Vigencias al radicar', 'Coherencia de datos', 'PDF sin hipervínculos'] },
      ],
    },
    secciones: [
      {
        titulo: 'Paso 1 y 2: inventario y diagnóstico',
        parrafos: [
          '**Inventario.** Lista lo que necesita el trámite: el **certificado de venta libre** del país de origen o el **CPP** emitido para Colombia; los **certificados BPM** de los dos sitios (producto terminado y principio activo), aceptables según el artículo 7 del Decreto 335 de 2022; el **poder** del titular extranjero al apoderado en Colombia; la **autorización expresa del fabricante al importador**, que pide el Decreto 677 de 1995; y el **certificado de existencia y representación** del solicitante colombiano, descargado de la cámara de comercio y verificable en el RUES.',
          '**Diagnóstico por país.** Para los documentos alemanes, la ruta es la **apostilla** en Alemania. Para los del país que no es parte de La Haya, la ruta es la **legalización consular**, más larga, según el procedimiento que indique la Cancillería. Verifica, además, si el certificado BPM del sitio del principio activo es aceptable bajo el artículo 7; si no lo es, el cronograma cambia por completo.',
        ],
      },
      {
        titulo: 'Paso 3 y 4: traducción y cronograma',
        parrafos: [
          '**Traducción.** Los documentos que no estén en castellano se traducen oficialmente en Colombia **después** de apostillados o legalizados, para que la traducción cubra también la apostilla. Para usarlos ante el INVIMA, lo esencial es el documento base legalizado y su traducción oficial; el reconocimiento notarial de la firma del traductor y la apostilla de la firma del notario (art. 6 de la Resolución 1959 de 2020) aplican cuando la traducción debe apostillarse.',
          '**Cronograma hacia atrás.** Parte de la fecha de radicación y resta: revisión interna final (una semana), traducción (dos semanas), envío (una semana), apostilla o legalización (de una semana a varias, según el país), emisión de cada certificado por la autoridad o el fabricante (variable). Pide todo **en paralelo** y añade margen a la ruta más larga. Registra en la matriz la **fecha de expedición y la vigencia** de cada documento: un BPM extranjero sin fecha vence al año, y el CVL o el CPP deben estar vigentes al radicar.',
        ],
      },
      {
        titulo: 'Paso 5: verificación final y radicación',
        parrafos: [
          'Antes de cargar, aplica el checklist de la unidad 1 más los controles de esta unidad: cada documento **vigente** a la fecha de radicación; **coherencia** de nombres, concentraciones, titular y fabricante entre certificados, traducciones, formulario y dossier; **poder** con facultades completas y cargado en su campo; todo en **PDF**, un documento por requisito y **sin hipervínculos**. Recuerda que el INVIMA no revisa antes de generar el radicado: un documento sin apostilla puede terminar en rechazo o requerimiento, y el pago queda atado al radicado.',
        ],
      },
    ],
    caso: {
      titulo: 'La ruta crítica',
      contexto: 'Al armar el cronograma descubres que la legalización consular de los documentos del país no parte de La Haya tomará unas ocho semanas, y que el certificado BPM de ese sitio no indica vigencia y fue expedido hace diez meses.',
      pregunta: '¿Cuál es la decisión correcta?',
      opciones: [
        { texto: 'Seguir con ese certificado BPM: todavía no ha vencido.', correcta: false, retro: 'Sin vigencia expresa vale un año: vencerá en dos meses, antes de que termine la legalización de ocho semanas y la traducción.' },
        { texto: 'Pedir de inmediato un certificado BPM nuevo o con vigencia expresa, iniciar en paralelo la legalización de los demás documentos y ajustar el cronograma a esa ruta crítica.', correcta: true, retro: 'Correcto. La ruta crítica es el documento que vencerá durante la cadena; resolverla primero evita perder todo el paquete.' },
        { texto: 'Radicar sin ese certificado y completarlo con la respuesta al auto.', correcta: false, retro: 'Radicar incompleto expone el trámite a rechazo o a requerimientos, con el pago atado al radicado.' },
      ],
    },
    errores: [
      { error: 'Planear desde hoy hacia adelante.', correccion: 'Planea hacia atrás desde la fecha de radicación, con márgenes en la ruta más larga.' },
      { error: 'Pedir los documentos uno tras otro.', correccion: 'Pídelos en paralelo y controla la vigencia de cada uno.' },
      { error: 'Cargar traducciones que no cubren la apostilla.', correccion: 'Traduce después de apostillar o legalizar, incluyendo la apostilla.' },
    ],
    comprueba: [
      { pregunta: '¿Qué documentos integran el paquete de un medicamento importado en este caso?', respuesta: 'CVL o CPP para Colombia, certificados BPM de los sitios, poder del titular, autorización del fabricante al importador y certificado de existencia del solicitante.' },
      { pregunta: '¿Qué ruta sigue un documento de un país que no es parte de La Haya?', respuesta: 'La legalización consular, según el procedimiento que indique la Cancillería.' },
      { pregunta: '¿Qué es la ruta crítica del cronograma?', respuesta: 'La secuencia de pasos más larga o el documento que puede vencer durante la cadena; define cuándo hay que empezar.' },
    ],
    resumen: [
      'Inventario completo y **diagnóstico por país**: apostilla o legalización.',
      '**Traducción** después de legalizar y **cronograma hacia atrás** con pedidos en paralelo.',
      '**Verificación final** de vigencias, coherencia y formato antes de radicar.',
    ],
    referencias: [R.decreto335, R.res1959, R.cancilleriaTraducciones, R.guiaOficinaVirtual, R.decreto334],
    keywords: ['legalizar documentos fabricante extranjero', 'paquete documental registro sanitario importado', 'apostilla certificado bpm', 'documentos extranjeros invima', 'cronograma trámite invima'],
  },
];
