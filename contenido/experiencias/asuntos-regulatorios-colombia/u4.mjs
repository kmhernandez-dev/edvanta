/**
 * Unidad 4. Ciclo de vida regulatorio, publicidad, precios y
 * farmacovigilancia (7 clases).
 */
import { R } from './refs.mjs';

const UNIDAD = 'Unidad 4. Ciclo de vida regulatorio, publicidad, precios y farmacovigilancia';

export default [
  {
    titulo: 'Introducción a la unidad: obligaciones regulatorias después del registro',
    unidad: UNIDAD,
    duracion: 20,
    gancho: {
      titulo: 'La fiesta del registro',
      texto: 'El día que llega la resolución que concede el registro sanitario, el equipo celebra. Al día siguiente empiezan obligaciones que duran toda la vida del producto: cada cambio de fabricación o de etiqueta debe clasificarse y tramitarse; cada pieza publicitaria debe informarse; el precio debe respetar el régimen que le corresponda; cada evento adverso debe reportarse en plazo; y si el producto deja de venderse, hay que avisar. Esta unidad trata de lo que pasa **después del registro**.',
    },
    objetivos: [
      'Identificar las obligaciones regulatorias que acompañan a un medicamento después del registro.',
      'Relacionar cada obligación con su norma y su autoridad.',
      'Organizar esas obligaciones en el calendario del área regulatoria.',
    ],
    conceptos: [
      { icono: 'RefreshCw', termino: 'Mantenimiento del registro', definicion: 'Gestión de modificaciones, avisos y documentos soporte para que el registro siga reflejando el producto real.' },
      { icono: 'Tag', termino: 'Comunicación del producto', definicion: 'Publicidad, promoción e información no publicitaria, sujetas a la Resolución 1896 de 2023.' },
      { icono: 'ShieldCheck', termino: 'Vigilancia poscomercialización', definicion: 'Farmacovigilancia y reporte de eventos adversos según la Resolución 2024015321 del INVIMA.' },
    ],
    mapa: {
      centro: 'Después del registro',
      ramas: [
        { titulo: 'Ciclo de vida', icono: 'RefreshCw', nodos: ['Modificaciones por riesgo', 'No comercialización y retiro', 'Desabastecimiento'] },
        { titulo: 'Publicidad', icono: 'Tag', nodos: ['Prescripción: solo profesionales', 'Venta libre: informar al INVIMA', 'Control posterior'] },
        { titulo: 'Precios', icono: 'Calculator', nodos: ['Comisión de precios', 'Regímenes de control', 'Reporte de información'] },
        { titulo: 'Farmacovigilancia', icono: 'ShieldCheck', nodos: ['Programa y Red Nacional', 'Reportes en plazo', 'Informes de seguridad'] },
      ],
    },
    secciones: [
      {
        titulo: 'Cuatro frentes',
        parrafos: [
          'El **ciclo de vida**: el Decreto 334 de 2022, modificado por el 1474 de 2023, ordena las modificaciones por nivel de riesgo y obliga a informar la no comercialización temporal (máximo 30 días calendario) y el retiro definitivo (al menos 6 meses antes). La **publicidad**: la Resolución 1896 de 2023 regula la información no publicitaria, la promoción, la publicidad y la comercialización a distancia de medicamentos y fitoterapéuticos. Los **precios**: la Comisión Nacional de Precios de Medicamentos y Dispositivos Médicos fija los regímenes y las metodologías, y la SIC sanciona su incumplimiento. La **farmacovigilancia**: la Resolución 2024015321 del INVIMA fija los reportes y programas de los titulares.',
          'Las clases de esta unidad recorren cada frente con su norma vigente, e incluyen dos casos prácticos: la línea de tiempo regulatoria de un genérico y el reporte de un evento adverso.',
        ],
      },
      {
        titulo: 'Un calendario único',
        parrafos: [
          'La forma práctica de no fallar es reunir todas las obligaciones en un **calendario único** del portafolio: modificaciones en curso y sus términos, documentos soporte por vencer, avisos con plazo, reportes de farmacovigilancia, informes periódicos de seguridad, reportes de precios y revisiones de publicidad. Cada obligación con su **responsable** y su **fecha límite de actuar**.',
        ],
      },
    ],
    caso: {
      titulo: 'Un producto que deja de fabricarse',
      contexto: 'Producción informa que por un problema con el proveedor del principio activo no fabricará un medicamento durante cuatro meses. El producto tiene participación importante en el mercado.',
      pregunta: '¿Qué obligación regulatoria se activa?',
      opciones: [
        { texto: 'Ninguna: el registro tiene vigencia indefinida.', correcta: false, retro: 'La vigencia indefinida no exime de informar situaciones que afectan el abastecimiento.' },
        { texto: 'Informar al INVIMA la no comercialización temporal en un plazo no mayor a 30 días calendario, por el canal que defina el instituto.', correcta: true, retro: 'Correcto. Es la obligación del artículo 18 del Decreto 334 de 2022, modificado por el Decreto 1474 de 2023.' },
        { texto: 'Solicitar la cancelación del registro.', correcta: false, retro: 'Una interrupción temporal no implica cancelar el registro; se informa y se gestiona.' },
      ],
    },
    errores: [
      { error: 'Pensar que el trabajo termina con el registro.', correccion: 'Las obligaciones duran toda la vida del producto.' },
      { error: 'Manejar cada obligación en un archivo distinto.', correccion: 'Unifícalas en un calendario con responsables y fechas límite.' },
      { error: 'Olvidar los avisos de abastecimiento.', correccion: 'Incluye no comercialización y retiro en el calendario.' },
    ],
    comprueba: [
      { pregunta: '¿Cuáles son los cuatro frentes posteriores al registro?', respuesta: 'Ciclo de vida, publicidad, precios y farmacovigilancia.' },
      { pregunta: '¿Qué norma regula la publicidad de medicamentos?', respuesta: 'La Resolución 1896 de 2023.' },
      { pregunta: '¿Qué norma fija los reportes de farmacovigilancia de los titulares?', respuesta: 'La Resolución 2024015321 del INVIMA.' },
    ],
    resumen: [
      'Después del registro hay **cuatro frentes**: ciclo de vida, publicidad, precios y farmacovigilancia.',
      'Cada uno tiene **norma**, **autoridad** y **plazos** propios.',
      'Un **calendario único** con responsables evita incumplimientos.',
    ],
    referencias: [R.decreto334, R.decreto1474, R.res1896, R.ley1438, R.res15321],
    keywords: ['obligaciones después del registro sanitario', 'ciclo de vida regulatorio', 'mantenimiento registro sanitario', 'postcomercialización medicamentos colombia', 'obligaciones titular registro sanitario'],
  },
  {
    titulo: 'Etapas del ciclo de vida: desarrollo, registro, mantenimiento, desabastecimiento y retiro',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: 'Quince años de un producto',
      texto: 'Un medicamento puede pasar quince años o más en el mercado. En ese tiempo cambian sus proveedores, su planta, su etiqueta, sus indicaciones y, a veces, su disponibilidad. Cada etapa tiene decisiones regulatorias propias, y las que se toman mal al principio se pagan al final. Mirar el **ciclo de vida completo** permite planear desde el desarrollo lo que hará falta para mantener y, algún día, retirar el producto.',
    },
    objetivos: [
      'Describir las etapas del ciclo de vida regulatorio de un medicamento.',
      'Identificar las decisiones y obligaciones de cada etapa.',
      'Aplicar las reglas de desabastecimiento, retiro y medicamentos vitales no disponibles.',
    ],
    conceptos: [
      { icono: 'FlaskConical', termino: 'Desarrollo', definicion: 'Etapa en la que se define la ruta regulatoria y se genera la evidencia que exigirá el registro.' },
      { icono: 'AlertTriangle', termino: 'Desabastecimiento', definicion: 'Situación en la que la oferta no cubre la demanda; el titular debe informar al INVIMA la no comercialización temporal o el retiro definitivo.' },
      { icono: 'Archive', termino: 'Pérdida de fuerza ejecutoria', definicion: 'Solicitud que el titular presenta, cumplidos los seis meses del aviso de retiro definitivo, para que el acto que concedió el registro deje de producir efectos.' },
    ],
    mapa: {
      centro: 'Ciclo de vida',
      ramas: [
        { titulo: 'Desarrollo', icono: 'FlaskConical', nodos: ['Categoría y ruta', 'Evidencia necesaria', 'Normas farmacológicas'] },
        { titulo: 'Registro', icono: 'BadgeCheck', nodos: ['Evaluaciones', 'Requerimientos', 'Acto administrativo'] },
        { titulo: 'Mantenimiento', icono: 'RefreshCw', nodos: ['Modificaciones por riesgo', 'Publicidad y precios', 'Farmacovigilancia'] },
        { titulo: 'Fin', icono: 'Archive', nodos: ['No comercialización: 30 días', 'Retiro: 6 meses antes', 'Pérdida de fuerza ejecutoria'] },
      ],
    },
    secciones: [
      {
        titulo: 'De la idea al mantenimiento',
        parrafos: [
          'En el **desarrollo** se decide casi todo: la **categoría** del producto, la **ruta** (contenido en normas farmacológicas o nuevo; síntesis o biológico y su ruta del Decreto 1782), la **evidencia** (estabilidad, bioequivalencia cuando se exige, comparabilidad) y el **fabricante** con buenas prácticas aceptables. En el **registro**, el expediente pasa por las evaluaciones, se responden los requerimientos y se obtiene el acto administrativo. En el **mantenimiento**, que hoy es indefinido para los medicamentos (Decreto 1474 de 2023), se gestionan las **modificaciones** por nivel de riesgo con las guías del INVIMA, la **publicidad**, los **precios** y la **farmacovigilancia**.',
        ],
      },
      {
        titulo: 'Desabastecimiento y retiro',
        parrafos: [
          'El **artículo 18 del Decreto 334 de 2022**, modificado por el Decreto 1474 de 2023, obliga a los titulares a informar al INVIMA las situaciones que impidan la comercialización o conlleven una interrupción temporal o el retiro definitivo que impacte el abastecimiento. La **no comercialización temporal** se notifica en un plazo **no mayor a 30 días calendario** desde la situación que la causa, para que el INVIMA analice el riesgo. El **retiro definitivo** de medicamentos de síntesis química, gases medicinales, biológicos, homeopáticos y fitoterapéuticos se informa por escrito con **al menos seis meses de antelación**; cumplido ese término, el titular solicita la **pérdida de fuerza ejecutoria** del acto que concedió el registro.',
          'Cuando un medicamento indispensable no está disponible en el país, existe la figura de los **medicamentos vitales no disponibles**, regulada por el **Decreto 481 de 2004**, que busca incentivar su oferta mediante un procedimiento especial; la Resolución 2024015321 del INVIMA incluye además reglas de reporte de farmacovigilancia para estos productos.',
        ],
      },
    ],
    caso: {
      titulo: 'Retirar un producto poco rentable',
      contexto: 'La gerencia decide dejar de vender definitivamente un medicamento de baja rotación y quiere sacarlo del portafolio el mes próximo.',
      pregunta: '¿Qué debe hacer asuntos regulatorios?',
      opciones: [
        { texto: 'Dejar de venderlo y olvidarse del registro, que no vence.', correcta: false, retro: 'El retiro definitivo debe informarse con al menos seis meses de antelación.' },
        { texto: 'Informar por escrito al INVIMA el retiro definitivo con al menos seis meses de antelación y, cumplido el plazo, solicitar la pérdida de fuerza ejecutoria del registro; ajustar el plan comercial a ese plazo.', correcta: true, retro: 'Correcto. Es la secuencia del artículo 18 modificado; el plazo protege el abastecimiento.' },
        { texto: 'Solicitar de inmediato la cancelación del registro.', correcta: false, retro: 'La norma prevé el aviso previo de seis meses y luego la pérdida de fuerza ejecutoria.' },
      ],
    },
    errores: [
      { error: 'Tomar en el desarrollo decisiones sin pensar en el mantenimiento.', correccion: 'Elige fabricantes, rutas y evidencia sostenibles en el tiempo.' },
      { error: 'Retirar un producto sin aviso previo.', correccion: 'Avisa con al menos seis meses de antelación.' },
      { error: 'Confundir no comercialización temporal y retiro definitivo.', correccion: 'Tienen plazos distintos: 30 días calendario y seis meses.' },
    ],
    comprueba: [
      { pregunta: '¿En qué plazo se notifica la no comercialización temporal?', respuesta: 'En un plazo no mayor a 30 días calendario desde la situación que la causa.' },
      { pregunta: '¿Qué se solicita después de los seis meses del aviso de retiro?', respuesta: 'La pérdida de fuerza ejecutoria del acto que concedió el registro.' },
      { pregunta: '¿Qué norma regula los medicamentos vitales no disponibles?', respuesta: 'El Decreto 481 de 2004.' },
    ],
    resumen: [
      'El ciclo de vida va del **desarrollo** al **retiro**, con decisiones propias en cada etapa.',
      'Hoy el **mantenimiento** es indefinido para los medicamentos y exige gestión continua.',
      'No comercialización en **30 días**; retiro con **6 meses** y **pérdida de fuerza ejecutoria**.',
    ],
    referencias: [R.decreto334, R.decreto1474, R.decreto481, R.res15321, R.decreto1782],
    keywords: ['ciclo de vida del medicamento', 'desabastecimiento de medicamentos colombia', 'retiro de medicamento del mercado invima', 'medicamentos vitales no disponibles', 'pérdida de fuerza ejecutoria registro sanitario'],
  },
  {
    titulo: 'Caso: línea de tiempo regulatoria de un medicamento genérico',
    unidad: UNIDAD,
    duracion: 45,
    gancho: {
      titulo: 'Losartán de principio a fin',
      texto: 'Un laboratorio nacional decide lanzar un genérico de losartán 50 mg en tabletas recubiertas. La gerencia quiere una sola página con todo lo que pasará regulatoriamente, desde la idea hasta el día en que, quizá dentro de muchos años, el producto se retire. Vas a construir esa **línea de tiempo regulatoria**, aplicando lo visto en el curso.',
    },
    objetivos: [
      'Construir la línea de tiempo regulatoria de un medicamento genérico de síntesis química.',
      'Ubicar en ella cada trámite, obligación y punto de decisión.',
      'Identificar los riesgos de cada etapa y su mitigación.',
    ],
    conceptos: [
      { icono: 'CalendarClock', termino: 'Línea de tiempo regulatoria', definicion: 'Representación de los hitos regulatorios de un producto en orden cronológico, con responsables y dependencias.' },
      { icono: 'Flag', termino: 'Hito', definicion: 'Evento que marca el paso de una etapa a otra: radicación, requerimiento, registro, lanzamiento, modificación, aviso.' },
      { icono: 'AlertTriangle', termino: 'Riesgo regulatorio', definicion: 'Posibilidad de que un hito se retrase o falle por un motivo regulatorio, con su plan de mitigación.' },
    ],
    mapa: {
      centro: 'Genérico de losartán',
      ramas: [
        { titulo: 'Antes del registro', icono: 'FlaskConical', nodos: ['Verificar normas farmacológicas', 'Fabricante con BPM', 'Estabilidad y bioequivalencia si se exige'] },
        { titulo: 'Registro', icono: 'Stamp', nodos: ['Tarifa y radicación', 'Requerimientos', 'Resolución'] },
        { titulo: 'Lanzamiento', icono: 'Tag', nodos: ['Etiqueta conforme', 'Precio según régimen', 'Información a profesionales'] },
        { titulo: 'Vida del producto', icono: 'RefreshCw', nodos: ['Modificaciones', 'Farmacovigilancia', 'Avisos de abastecimiento'] },
      ],
    },
    secciones: [
      {
        titulo: 'Antes del registro y registro',
        parrafos: [
          '**Hito 1, viabilidad.** Verifica que el losartán 50 mg en tableta recubierta esté **contenido en las normas farmacológicas**; si lo está, el registro requerirá evaluación farmacéutica y legal (art. 20 del Decreto 677 de 1995). Revisa si para este principio activo la autoridad exige **estudios de bioequivalencia** y define el **fabricante**, con su certificado de buenas prácticas. **Hito 2, desarrollo y evidencia.** Estudios de estabilidad, especificaciones, validaciones y, si aplica, bioequivalencia. **Hito 3, expediente y radicación.** Arma el dossier, liquida la tarifa con el manual vigente y radica en la Oficina Virtual (desde julio de 2026, con radicado automático y sin verificación previa).',
          '**Hito 4, evaluación.** Atiende los **requerimientos** en sus términos. **Hito 5, registro.** Notifícate de la resolución y verifica que el acto refleje exactamente lo solicitado (presentaciones, fabricante, modalidad). Desde el Decreto 1474 de 2023, el registro tiene **vigencia indefinida**.',
        ],
      },
      {
        titulo: 'Lanzamiento y vida del producto',
        parrafos: [
          '**Hito 6, lanzamiento.** Etiquetas e inserto conformes con lo aprobado; precio según el **régimen** que le corresponda y reporte de información de precios; comunicación a profesionales de la salud según la **Resolución 1896 de 2023** (al ser de venta bajo fórmula, la publicidad solo va en medios dirigidos a prescriptores e informados al INVIMA); y el producto inscrito en el programa de **farmacovigilancia** de la empresa.',
          '**Hito 7 en adelante, vida del producto.** Modificaciones clasificadas con las guías del INVIMA (cambio de proveedor del principio activo, de tamaño de lote, de material de envase), agrupadas cuando convenga; reportes de **eventos adversos** en plazo (15 días calendario los serios, 90 los no serios); avisos de **no comercialización** en 30 días si hay interrupciones; y, si algún día se decide, aviso de **retiro** con seis meses y solicitud de **pérdida de fuerza ejecutoria**. Pon cada hito en un diagrama con responsables, dependencias y riesgos.',
        ],
      },
    ],
    caso: {
      titulo: 'El riesgo más temprano',
      contexto: 'Al construir la línea de tiempo descubres que el fabricante elegido del principio activo no tiene un certificado de buenas prácticas aceptable para el INVIMA, y el proyecto ya tiene fecha de lanzamiento.',
      pregunta: '¿Qué haces?',
      opciones: [
        { texto: 'Mantener la fecha y resolverlo con la respuesta a un requerimiento.', correcta: false, retro: 'Un fabricante sin certificación aceptable compromete el registro; no es un detalle que se resuelva después.' },
        { texto: 'Escalar el riesgo de inmediato: evaluar otro fabricante con certificación aceptable o la vía de certificación aplicable, y ajustar la línea de tiempo con ese impacto.', correcta: true, retro: 'Correcto. Los riesgos tempranos se mitigan con decisiones tempranas; la línea de tiempo debe reflejarlo.' },
        { texto: 'Radicar con el fabricante actual y cambiarlo después por modificación.', correcta: false, retro: 'Registrar con un fabricante no aceptable expone el trámite a negación y la estrategia a retrasos mayores.' },
      ],
    },
    errores: [
      { error: 'Hacer la línea de tiempo solo hasta el registro.', correccion: 'Incluye lanzamiento, mantenimiento y fin de vida.' },
      { error: 'No asignar responsables a los hitos.', correccion: 'Cada hito con dueño, dependencias y riesgo.' },
      { error: 'Descubrir los requisitos del fabricante al final.', correccion: 'Verifica BPM y documentos del fabricante en el hito de viabilidad.' },
    ],
    comprueba: [
      { pregunta: '¿Qué se verifica en el hito de viabilidad de un genérico?', respuesta: 'Inclusión en normas farmacológicas, exigencia de bioequivalencia y fabricante con buenas prácticas aceptables.' },
      { pregunta: '¿Qué plazos de farmacovigilancia aplican a los titulares?', respuesta: '15 días calendario para eventos serios y 90 días para no serios.' },
      { pregunta: '¿Qué tres elementos acompañan cada hito?', respuesta: 'Responsable, dependencias y riesgo con su mitigación.' },
    ],
    resumen: [
      'La línea de tiempo va de la **viabilidad** al **fin de vida**.',
      'Cada hito tiene **responsable**, **dependencias** y **riesgos**.',
      'Los riesgos tempranos (como el **fabricante**) se resuelven **temprano**.',
    ],
    referencias: [R.decreto677, R.decreto1474, R.res1896, R.res15321, R.decreto334, R.guiaOficinaVirtual],
    keywords: ['registro sanitario de medicamento genérico', 'línea de tiempo regulatoria', 'cómo registrar un genérico en colombia', 'pasos registro sanitario invima', 'estrategia de lanzamiento genérico'],
  },
  {
    titulo: 'Información y publicidad de medicamentos: Resolución 1896 de 2023',
    unidad: UNIDAD,
    duracion: 35,
    gancho: {
      titulo: 'El anuncio en redes',
      texto: 'Un influenciador publica un video recomendando un analgésico de venta libre «para cualquier dolor, incluso el de cabeza más fuerte». La marca no lo pagó directamente, pero le envió producto. ¿Es publicidad? ¿Quién responde? Desde el 1 de enero de 2024, la **Resolución 1896 de 2023** del Ministerio de Salud regula la información no publicitaria, la promoción, la publicidad y la comercialización a distancia de medicamentos y fitoterapéuticos. Conocerla evita sanciones y protege a los pacientes.',
    },
    objetivos: [
      'Describir el alcance de la Resolución 1896 de 2023 y su vigencia.',
      'Diferenciar las reglas de publicidad de los medicamentos de venta bajo fórmula y de venta libre.',
      'Aplicar las obligaciones de información previa al INVIMA y el control posterior.',
    ],
    conceptos: [
      { icono: 'Tag', termino: 'Publicidad', definicion: 'Comunicación dirigida a promover la prescripción, la compra o el uso de un medicamento; sus reglas dependen de la condición de venta.' },
      { icono: 'FileText', termino: 'Información no publicitaria', definicion: 'Información técnica o científica sobre el producto que no busca promoverlo; la resolución define sus tipos y contenidos.' },
      { icono: 'Search', termino: 'Control posterior', definicion: 'Revisión que hace el INVIMA, con enfoque de riesgo y en coordinación con las entidades territoriales, sobre la publicidad informada.' },
    ],
    mapa: {
      centro: 'Resolución 1896 de 2023',
      ramas: [
        { titulo: 'Venta bajo fórmula', icono: 'Lock', nodos: ['Solo para profesionales que prescriben', 'Sin aprobación del INVIMA', 'Informar antes los medios'] },
        { titulo: 'Venta libre', icono: 'Tag', nodos: ['Informar antes al INVIMA', 'Sujeta a lo aprobado', 'Control posterior'] },
        { titulo: 'Otros', icono: 'FileText', nodos: ['Promociones', 'Información no publicitaria', 'Ventas a distancia'] },
        { titulo: 'Vigencia', icono: 'CalendarClock', nodos: ['Dada el 23 de nov. de 2023', 'Obligatoria desde el 1 de ene. de 2024', 'Derogó la Res. 4320 de 2004'] },
      ],
    },
    secciones: [
      {
        titulo: 'Alcance y vigencia',
        parrafos: [
          'La **Resolución 1896 de 2023** del Ministerio de Salud regula la **información no publicitaria, la promoción, la publicidad y la comercialización** de medicamentos y productos fitoterapéuticos, y establece medidas para prevenir y mitigar el desabastecimiento mediante la depuración de trámites. Se expidió el **23 de noviembre de 2023**, es obligatoria **desde el 1 de enero de 2024** (salvo algunos artículos de aplicación inmediata) y **derogó la Resolución 4320 de 2004**.',
          'Su estructura cubre: la **promoción** de productos de venta libre y sus tipos; la **publicidad de medicamentos de venta bajo fórmula**; la **publicidad de venta libre** y sus prohibiciones; la **información no publicitaria**; las **ventas a distancia** y la información de los sitios web; un grupo de **participación ciudadana**; la publicación en el portal del INVIMA; la remisión a la **Resolución 2881 de 2018** sobre prebendas o dádivas al personal de salud; y reglas de rectificación, responsabilidad, medidas y control.',
        ],
      },
      {
        titulo: 'Venta bajo fórmula y venta libre',
        parrafos: [
          'La publicidad de los medicamentos de **venta bajo fórmula facultativa** solo puede hacerse en publicaciones con acceso **restringido y dirigido exclusivamente a los profesionales** facultados para prescribirlos (art. 10). **No requiere aprobación del INVIMA**, pero la hace el titular del registro o un tercero autorizado, especificando acciones, indicaciones, usos terapéuticos, contraindicaciones, efectos colaterales y riesgos; y el titular **informa de manera previa al INVIMA** los medios, impresos o digitales, por los que la difundirá (art. 12), con acceso por clave cuando son digitales.',
          'La publicidad de los productos de **venta libre** **debe informarse de manera previa al INVIMA** y **sujetarse a las condiciones aprobadas** en el registro (art. 14). Tampoco requiere aprobación: el INVIMA ejerce **control posterior con enfoque de riesgo**, en coordinación con las entidades territoriales de salud. Si en ese control encuentra que la publicidad transgrede la norma, puede exigir correcciones y adoptar medidas (arts. 18, 40 a 43). El titular y cualquier tercero que haga publicidad responden por ella.',
        ],
      },
    ],
    proceso: {
      titulo: 'Revisión interna de una pieza de venta libre',
      pasos: [
        { titulo: 'Contra el registro', detalle: 'Compara cada afirmación con las indicaciones, condiciones y advertencias aprobadas.', icono: 'FileCheck' },
        { titulo: 'Contra la resolución', detalle: 'Revisa requisitos y prohibiciones de la publicidad de venta libre.', icono: 'Scale' },
        { titulo: 'Terceros', detalle: 'Define y documenta las reglas para agencias, distribuidores e influenciadores.', icono: 'Users' },
        { titulo: 'Informar al INVIMA', detalle: 'Usa el formato y el canal definidos antes de difundir.', icono: 'Stamp' },
        { titulo: 'Archivar', detalle: 'Guarda la pieza, la revisión y la constancia de información previa.', icono: 'Archive', evidencia: 'Expediente de la pieza publicitaria.' },
      ],
    },
    caso: {
      titulo: 'El video del influenciador',
      contexto: 'Retomando el caso inicial: la marca envió el analgésico de venta libre al influenciador, que lo recomienda «para cualquier dolor», una indicación más amplia que la aprobada.',
      pregunta: '¿Qué debe hacer el área regulatoria?',
      opciones: [
        { texto: 'Nada: la marca no pagó el video.', correcta: false, retro: 'La resolución alcanza al titular y a cualquier tercero que haga publicidad; la relación comercial con el influenciador cuenta.' },
        { texto: 'Pedir la corrección o el retiro del contenido, ajustar las reglas para terceros y asegurar que toda pieza informada al INVIMA se sujete a lo aprobado.', correcta: true, retro: 'Correcto. La publicidad de venta libre debe sujetarse al registro, informarse y quedar bajo control interno, incluidos los terceros.' },
        { texto: 'Solicitar al INVIMA una aprobación previa del video.', correcta: false, retro: 'La norma prevé informar, no aprobar; el problema es el contenido, que excede lo aprobado.' },
      ],
    },
    errores: [
      { error: 'Seguir aplicando la Resolución 4320 de 2004.', correccion: 'Está derogada: aplica la Resolución 1896 de 2023.' },
      { error: 'Publicitar medicamentos de prescripción al público general.', correccion: 'Su publicidad va solo en medios restringidos a profesionales que prescriben.' },
      { error: 'Difundir publicidad de venta libre sin informarla al INVIMA.', correccion: 'Infórmala de manera previa por el canal definido.' },
    ],
    comprueba: [
      { pregunta: '¿Desde cuándo es obligatoria la Resolución 1896 de 2023 y qué derogó?', respuesta: 'Desde el 1 de enero de 2024; derogó la Resolución 4320 de 2004.' },
      { pregunta: '¿Dónde puede publicitarse un medicamento de venta bajo fórmula?', respuesta: 'En publicaciones de acceso restringido, dirigidas exclusivamente a profesionales que pueden prescribirlo.' },
      { pregunta: '¿Requiere aprobación del INVIMA la publicidad de venta libre?', respuesta: 'No; debe informarse de manera previa y el INVIMA ejerce control posterior con enfoque de riesgo.' },
    ],
    resumen: [
      'La **Resolución 1896 de 2023** rige desde **2024** y derogó la **4320 de 2004**.',
      'Venta bajo fórmula: solo para **prescriptores**; venta libre: **informar** y **sujetarse al registro**.',
      'Sin aprobación previa, con **control posterior**: más responsabilidad del titular y de los **terceros**.',
    ],
    referencias: [R.res1896, R.decreto334],
    keywords: ['resolución 1896 de 2023', 'publicidad de medicamentos colombia', 'publicidad medicamentos venta libre invima', 'publicidad medicamentos de prescripción', 'normatividad publicidad medicamentos'],
  },
  {
    titulo: 'Regulación de precios: Comisión Nacional de Precios de Medicamentos y Dispositivos Médicos',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: 'El precio también se regula',
      texto: 'Un laboratorio lanza un medicamento con un precio calculado por su casa matriz. Meses después descubre que la molécula está en **control directo** y que el precio máximo de venta es inferior. La diferencia no es solo comercial: el incumplimiento del régimen de precios está sujeto a multas de la Superintendencia de Industria y Comercio. En Colombia, el precio de los medicamentos es una variable regulatoria que debe planearse desde el lanzamiento.',
    },
    objetivos: [
      'Describir el papel de la Comisión Nacional de Precios de Medicamentos y Dispositivos Médicos.',
      'Diferenciar los regímenes de precios y la metodología de control directo de la Circular 18 de 2024.',
      'Reconocer la metodología para medicamentos nuevos de la Circular 16 de 2023 y el régimen sancionatorio.',
    ],
    conceptos: [
      { icono: 'Calculator', termino: 'Comisión Nacional de Precios (CNPMDM)', definicion: 'Comisión que, según el artículo 87 de la Ley 1438 de 2011, formula y regula la política de precios de medicamentos y dispositivos médicos.' },
      { icono: 'Scale', termino: 'Regímenes de precios', definicion: 'Libertad vigilada (precio libre con obligación de reportar), libertad regulada y control directo (precio máximo fijado por la Comisión).' },
      { icono: 'Globe', termino: 'Referenciación internacional', definicion: 'Comparación con precios de países de referencia para fijar precios máximos en control directo (Circular 18 de 2024).' },
    ],
    mapa: {
      centro: 'Precios de medicamentos',
      ramas: [
        { titulo: 'Quién', icono: 'Landmark', nodos: ['CNPMDM (art. 87, Ley 1438)', 'Ministerios de Salud y Comercio, entre otros', 'SIC sanciona'] },
        { titulo: 'Regímenes', icono: 'Scale', nodos: ['Libertad vigilada', 'Libertad regulada', 'Control directo'] },
        { titulo: 'Control directo', icono: 'Globe', nodos: ['Circular 18 de 2024', 'Países de referencia', 'Derogó la Circular 03 de 2013'] },
        { titulo: 'Nuevos', icono: 'Sparkles', nodos: ['Circular 16 de 2023', 'Valor terapéutico (IETS)', 'Rige con su resolución reglamentaria'] },
      ],
    },
    secciones: [
      {
        titulo: 'La Comisión y los regímenes',
        parrafos: [
          'El **artículo 245 de la Ley 100 de 1993**, modificado por el **artículo 87 de la Ley 1438 de 2011**, dispone que la **Comisión Nacional de Precios de Medicamentos y Dispositivos Médicos** tiene a su cargo la formulación y regulación de la política de precios. Sus circulares las expiden, entre otros, los ministros de Salud y de Comercio, Industria y Turismo, y pasan por la **abogacía de la competencia** de la SIC.',
          'Los medicamentos pueden estar en **libertad vigilada** (quien los comercializa determina libremente el precio, con la obligación de **reportar** la información de precios al sistema de información de precios de medicamentos), en **libertad regulada** o en **control directo**, en el que la Comisión fija un **precio máximo de venta**. Saber en qué régimen está una molécula es parte del análisis de lanzamiento.',
        ],
      },
      {
        titulo: 'Las metodologías vigentes',
        parrafos: [
          'La **Circular 18 del 13 de marzo de 2024** estableció la **metodología del régimen de control directo**: cómo se identifican los medicamentos que entran al régimen y cómo se fija su precio máximo, con **países de referencia** escogidos por criterios como la proximidad geográfica, la política de regulación de precios, la producción local, la pertenencia a la OCDE y la estabilidad macroeconómica. **Derogó la Circular 03 de 2013** y el artículo 1 de la Circular 07 de 2013, porque, según la propia Comisión, la referenciación anterior fijaba en varias ocasiones precios muy por encima del mercado nacional.',
          'La **Circular 16 de 2023** fijó la **metodología para el precio de los medicamentos nuevos**, apoyada en la **evaluación de valor terapéutico** del Instituto de Evaluación Tecnológica en Salud (IETS). Ojo: según su artículo 21, **rige a partir de la entrada en vigencia de la resolución** que reglamente el procedimiento para determinar el precio de los medicamentos nuevos, por lo que hay que verificar ese estado antes de aplicarla. Y la misma circular recuerda que el incumplimiento en materia de precios está sujeto a **multas y sanciones a cargo de la SIC**, conforme al **artículo 132 de la Ley 1438 de 2011**.',
        ],
      },
    ],
    caso: {
      titulo: 'El precio de la casa matriz',
      contexto: 'Volviendo al caso inicial: el laboratorio fijó el precio con la política global sin verificar el régimen, y la molécula está en control directo con un precio máximo menor.',
      pregunta: '¿Qué corresponde?',
      opciones: [
        { texto: 'Mantener el precio hasta que la SIC lo requiera.', correcta: false, retro: 'Vender por encima del precio máximo es un incumplimiento sancionable desde el primer día.' },
        { texto: 'Ajustar el precio al máximo vigente, revisar el reporte de información de precios y establecer una verificación de régimen en todo lanzamiento futuro.', correcta: true, retro: 'Correcto. El precio regulado se verifica antes del lanzamiento y se mantiene dentro del régimen.' },
        { texto: 'Pedir a la Comisión una excepción para la empresa.', correcta: false, retro: 'El régimen aplica al medicamento; la empresa debe cumplirlo mientras exista.' },
      ],
    },
    errores: [
      { error: 'Fijar el precio sin consultar el régimen de la molécula.', correccion: 'Verifica el régimen y el precio máximo antes del lanzamiento.' },
      { error: 'Usar la metodología de la Circular 03 de 2013.', correccion: 'La vigente para control directo es la Circular 18 de 2024.' },
      { error: 'Aplicar la Circular 16 de 2023 sin verificar su vigencia.', correccion: 'Rige cuando entre en vigencia su resolución reglamentaria.' },
    ],
    comprueba: [
      { pregunta: '¿Qué norma asigna a la CNPMDM la política de precios?', respuesta: 'El artículo 245 de la Ley 100 de 1993, modificado por el artículo 87 de la Ley 1438 de 2011.' },
      { pregunta: '¿Qué estableció la Circular 18 de 2024?', respuesta: 'La metodología del régimen de control directo de precios; derogó la Circular 03 de 2013.' },
      { pregunta: '¿Quién sanciona el incumplimiento del régimen de precios?', respuesta: 'La Superintendencia de Industria y Comercio, según el artículo 132 de la Ley 1438 de 2011.' },
    ],
    resumen: [
      'La **CNPMDM** regula los precios; la **SIC** sanciona su incumplimiento.',
      'Regímenes: **libertad vigilada**, **libertad regulada** y **control directo**.',
      'Control directo: **Circular 18 de 2024**; medicamentos nuevos: **Circular 16 de 2023**, sujeta a su reglamentación.',
    ],
    referencias: [R.ley1438, R.circular18, R.circular16],
    keywords: ['comisión nacional de precios de medicamentos', 'control de precios de medicamentos colombia', 'circular 18 de 2024', 'régimen de control directo de precios', 'precio máximo de venta medicamentos'],
  },
  {
    titulo: 'Programa Nacional de Farmacovigilancia y Red Nacional',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: 'La señal que empezó con un reporte',
      texto: 'Una alerta sanitaria sobre un medicamento rara vez nace de un estudio grande: casi siempre empieza con **reportes individuales** de profesionales, pacientes y empresas que, sumados, muestran un patrón. El **Programa Nacional de Farmacovigilancia** del INVIMA y su **Red Nacional** existen para que esos reportes lleguen, se analicen y se conviertan en decisiones. Para el titular del registro, la farmacovigilancia no es opcional: tiene plazos, formatos y programas obligatorios.',
    },
    objetivos: [
      'Describir el Programa Nacional de Farmacovigilancia y la Red Nacional de Farmacovigilancia.',
      'Aplicar las obligaciones de los titulares según la Resolución 2024015321 del INVIMA.',
      'Identificar los canales de reporte según quién notifica.',
    ],
    conceptos: [
      { icono: 'ShieldCheck', termino: 'Programa Nacional de Farmacovigilancia', definicion: 'Programa del INVIMA que vigila la seguridad, efectividad y calidad de los medicamentos durante su comercialización.' },
      { icono: 'Network', termino: 'Red Nacional de Farmacovigilancia (RNF)', definicion: 'Conjunto de personas e instituciones que mantienen contacto mediante reportes de eventos adversos, comunicaciones e información sobre seguridad y uso de medicamentos.' },
      { icono: 'Timer', termino: 'Plazos de reporte del titular', definicion: 'Eventos adversos serios: 15 días calendario; no serios: 90 días calendario, desde el día siguiente al conocimiento (art. 8, Resolución 2024015321).' },
    ],
    mapa: {
      centro: 'Farmacovigilancia',
      ramas: [
        { titulo: 'Programa', icono: 'ShieldCheck', nodos: ['Seguridad, efectividad y calidad', 'Durante la comercialización', 'Señales y alertas'] },
        { titulo: 'Red Nacional', icono: 'Network', nodos: ['Nodos que reportan', 'Inscripción obligatoria del titular', 'Comunicaciones de seguridad'] },
        { titulo: 'Titulares (Res. 2024015321)', icono: 'Timer', nodos: ['Serios: 15 días', 'No serios: 90 días', 'eReporting Industria'] },
        { titulo: 'Otros notificadores', icono: 'Users', nodos: ['Profesionales: VigiFlow', 'Formularios eForms', 'Instituciones de salud'] },
      ],
    },
    secciones: [
      {
        titulo: 'Programa y Red',
        parrafos: [
          'Según el INVIMA, el objetivo del **Programa Nacional de Farmacovigilancia** es **vigilar la seguridad, efectividad y calidad de los medicamentos durante la etapa de comercialización**, es decir, después de su autorización. La **Red Nacional de Farmacovigilancia** es el conjunto de personas e instituciones que mantienen contacto entre sí mediante reportes de eventos adversos, comunicaciones e información sobre problemas de seguridad o uso correcto de los medicamentos; sus **nodos** son las entidades que han establecido contacto con el programa para enviar información o reportes. El INVIMA analiza los reportes en su sistema, incluido **VigiFlow**, para detectar **señales**, que pueden terminar en alertas, cambios de información o medidas.',
        ],
      },
      {
        titulo: 'Obligaciones de los titulares',
        parrafos: [
          'La **Resolución 2024015321 del 8 de abril de 2024** del INVIMA, **vigente desde el 1 de marzo de 2025**, reglamenta el contenido y la periodicidad de los reportes y los programas de farmacovigilancia de **titulares de registros, laboratorios y fabricantes**, y derogó la Resolución 2004009455 de 2004. Exige un **programa de farmacovigilancia** con responsable, la **inscripción en la Red Nacional** y **mecanismos de notificación** de cualquier evento adverso, incluidas reacciones adversas, fallos terapéuticos y eventos supuestamente atribuidos a la vacunación (ESAVI).',
          'Los plazos se cuentan desde el día siguiente al conocimiento del evento y se reportan por **eReporting Industria**: los **eventos adversos serios**, esperados o inesperados, y los fallos terapéuticos con desenlace serio, dentro de **15 días calendario**, con seguimientos en los 15 días siguientes; los **no serios**, dentro de **90 días calendario**, con seguimientos en 30 días. Los **informes periódicos de seguridad** siguen las fechas de referencia de la Unión Europea (EURD) para cada principio activo, no se envían al INVIMA, pero deben estar **disponibles** y entregarse en **5 días hábiles** si el instituto los pide. La resolución también regula los **planes de gestión de riesgo**, la tercerización del reporte y las inspecciones de farmacovigilancia.',
        ],
      },
      {
        titulo: 'Otros notificadores',
        parrafos: [
          'Los **profesionales de la salud** reportan en **VigiFlow**, el sistema internacional de reporte de reacciones adversas, y el INVIMA ofrece **VigiFlow eForms** para medicamentos; las instituciones de salud reportan a través de sus programas institucionales. Para el área regulatoria, eso significa que la autoridad puede conocer eventos de los productos de la empresa por otras fuentes: un programa propio sólido es la mejor forma de no enterarse tarde.',
        ],
      },
    ],
    caso: {
      titulo: 'El evento serio del viernes',
      contexto: 'Un viernes, el área comercial recibe por correo el relato de un médico sobre una hospitalización posiblemente asociada a un medicamento de la empresa. El correo se reenvía a farmacovigilancia el martes siguiente.',
      pregunta: '¿Desde cuándo corre el plazo de 15 días calendario?',
      opciones: [
        { texto: 'Desde el martes, cuando lo recibió farmacovigilancia.', correcta: false, retro: 'El plazo corre desde el conocimiento del evento por la empresa, que lo conoció el viernes a través de comercial.' },
        { texto: 'Desde el día siguiente a que la empresa tuvo conocimiento (el sábado), por eso todas las áreas deben remitir de inmediato cualquier evento a farmacovigilancia.', correcta: true, retro: 'Correcto. Un evento conocido por cualquier área es conocido por la empresa; el procedimiento interno debe asegurar la remisión inmediata.' },
        { texto: 'Desde que el médico confirme la causalidad.', correcta: false, retro: 'El reporte no espera la confirmación de causalidad: se reporta la sospecha.' },
      ],
    },
    errores: [
      { error: 'Dejar la farmacovigilancia solo en manos de un área.', correccion: 'Toda la empresa debe remitir de inmediato los eventos que conozca.' },
      { error: 'Esperar la confirmación de causalidad para reportar.', correccion: 'Se reporta la sospecha dentro del plazo.' },
      { error: 'Aplicar los plazos de la Resolución 2004009455 de 2004.', correccion: 'Desde el 1 de marzo de 2025 rige la Resolución 2024015321.' },
    ],
    comprueba: [
      { pregunta: '¿Cuál es el objetivo del Programa Nacional de Farmacovigilancia?', respuesta: 'Vigilar la seguridad, efectividad y calidad de los medicamentos durante su comercialización.' },
      { pregunta: '¿En qué plazos reporta el titular los eventos serios y no serios?', respuesta: 'Serios: 15 días calendario; no serios: 90 días calendario, desde el día siguiente al conocimiento.' },
      { pregunta: '¿Qué pasa con los informes periódicos de seguridad?', respuesta: 'Siguen las fechas EURD, no se envían, pero deben estar disponibles y entregarse en 5 días hábiles si el INVIMA los pide.' },
    ],
    resumen: [
      'El **Programa Nacional** vigila los medicamentos **en el mercado**; la **Red** conecta a quienes reportan.',
      'Titulares (Res. **2024015321**, desde marzo de 2025): **15 días** serios, **90 días** no serios, por **eReporting Industria**.',
      'Profesionales e instituciones reportan en **VigiFlow**; la empresa debe enterarse primero.',
    ],
    referencias: [R.farmacovigilancia, R.res15321],
    keywords: ['farmacovigilancia colombia', 'programa nacional de farmacovigilancia invima', 'red nacional de farmacovigilancia', 'resolución 2024015321', 'reporte de eventos adversos invima', 'vigiflow'],
  },
  {
    titulo: 'Caso: reporte de un evento adverso en la plataforma de INVIMA',
    unidad: UNIDAD,
    duracion: 40,
    gancho: {
      titulo: 'De un correo a un reporte',
      texto: 'Farmacovigilancia de un laboratorio recibe el relato de una paciente que presentó una erupción cutánea extensa con ampollas a los diez días de iniciar un medicamento de la empresa, y que fue hospitalizada. Tienes que convertir ese relato en un **reporte completo y oportuno** al INVIMA, hacer el seguimiento y decidir si hay algo más que hacer. Este caso integra la unidad.',
    },
    objetivos: [
      'Clasificar un evento adverso según su gravedad para aplicar el plazo correcto.',
      'Reunir la información mínima de un reporte de calidad y enviarlo por el canal del titular.',
      'Hacer el seguimiento del caso y evaluar si constituye una posible señal.',
    ],
    conceptos: [
      { icono: 'AlertTriangle', termino: 'Evento adverso serio', definicion: 'El que produce, por ejemplo, la muerte, amenaza la vida, requiere o prolonga una hospitalización o causa discapacidad, entre otros criterios.' },
      { icono: 'ClipboardList', termino: 'Información mínima del reporte', definicion: 'Paciente identificable, notificador, medicamento sospechoso y evento adverso, más todos los datos que permitan evaluarlo.' },
      { icono: 'Search', termino: 'Seguimiento', definicion: 'Información adicional del mismo caso, enlazada a su código y reportada dentro de los plazos de la resolución.' },
    ],
    mapa: {
      centro: 'Reporte de un evento adverso',
      ramas: [
        { titulo: 'Recibir', icono: 'FileText', nodos: ['Cualquier canal de la empresa', 'Remisión inmediata', 'Fecha de conocimiento'] },
        { titulo: 'Clasificar', icono: 'AlertTriangle', nodos: ['Serio o no serio', 'Esperado o inesperado', 'Plazo: 15 o 90 días'] },
        { titulo: 'Reportar', icono: 'Stamp', nodos: ['eReporting Industria', 'Datos completos', 'Código del caso'] },
        { titulo: 'Seguir', icono: 'Search', nodos: ['Información adicional', 'Plazos de seguimiento', 'Evaluación de señal'] },
      ],
    },
    secciones: [
      {
        titulo: 'Clasificar y reportar',
        parrafos: [
          '**Paso 1, fecha de conocimiento.** Registra el día en que la empresa supo del evento, por cualquier canal: desde el día siguiente corre el plazo. **Paso 2, gravedad.** La paciente fue **hospitalizada**: es un evento **serio**, sea esperado o no según la información del producto. Según la Resolución 2024015321, debe comunicarse al INVIMA **dentro de los 15 días calendario** siguientes.',
          '**Paso 3, información.** Reúne lo mínimo para un reporte evaluable: una **paciente identificable** (iniciales, edad, sexo), un **notificador** identificable, el **medicamento sospechoso** (nombre, registro, lote, dosis, vía, fechas de inicio y suspensión), el **evento** (descripción, fecha de inicio, tratamiento, desenlace) y los **medicamentos concomitantes** y antecedentes relevantes. Pide a la fuente lo que falte, pero **no retrases el reporte** por datos incompletos: se reporta con lo disponible y se completa con seguimientos. **Paso 4, reporte.** Envíalo por **eReporting Industria** y guarda el **código** asignado.',
        ],
      },
      {
        titulo: 'Seguimiento y evaluación',
        parrafos: [
          '**Paso 5, seguimiento.** Cuando llegue información adicional (el diagnóstico definitivo, la evolución), repórtala **enlazada al mismo código**: para eventos serios, dentro de los **15 días calendario** siguientes a su conocimiento. **Paso 6, evaluación.** Analiza la causalidad con un método reconocido, revisa si el evento ya está descrito en la información del producto y busca **casos similares** en tu base y en la literatura. Una reacción cutánea grave con ampollas exige especial atención: si encuentras un patrón, documenta una **posible señal**, actualiza el plan de gestión de riesgo si aplica y coordina con asuntos regulatorios una eventual actualización de la información del producto o una comunicación de seguridad.',
          'Archiva el caso completo: relato original, comunicaciones, reporte, código, seguimientos y evaluación. En una inspección de farmacovigilancia, ese expediente demuestra que el sistema funciona.',
        ],
      },
    ],
    caso: {
      titulo: 'Datos incompletos',
      contexto: 'El relato no trae el lote ni las fechas exactas, y la fuente no responde. Han pasado 12 días desde el conocimiento del evento.',
      pregunta: '¿Qué haces?',
      opciones: [
        { texto: 'Esperar a tener el lote para no enviar un reporte incompleto.', correcta: false, retro: 'El plazo de 15 días no espera: se reporta con la información disponible y se completa con seguimientos.' },
        { texto: 'Reportar dentro del plazo con la información mínima disponible, documentar los intentos de contacto y enviar seguimiento enlazado al código cuando llegue el lote.', correcta: true, retro: 'Correcto. La oportunidad del reporte y la trazabilidad de los seguimientos son lo que exige la norma.' },
        { texto: 'No reportar porque falta información mínima.', correcta: false, retro: 'Con paciente, notificador, medicamento y evento identificables, el caso es reportable; el lote se agrega después.' },
      ],
    },
    errores: [
      { error: 'Contar el plazo desde que llega a farmacovigilancia.', correccion: 'Cuéntalo desde el conocimiento de la empresa por cualquier canal.' },
      { error: 'Retrasar el reporte por datos incompletos.', correccion: 'Reporta en plazo y completa con seguimientos.' },
      { error: 'Reportar seguimientos como casos nuevos.', correccion: 'Enlázalos al código del caso original.' },
    ],
    comprueba: [
      { pregunta: '¿Por qué el evento del caso es serio?', respuesta: 'Porque requirió hospitalización.' },
      { pregunta: '¿Qué información mínima necesita un reporte?', respuesta: 'Paciente identificable, notificador, medicamento sospechoso y evento adverso.' },
      { pregunta: '¿Cómo se reporta la información adicional de un caso serio?', respuesta: 'Enlazada al mismo código, dentro de los 15 días calendario siguientes a su conocimiento.' },
    ],
    resumen: [
      'El plazo corre desde el **conocimiento de la empresa**; un evento **serio** se reporta en **15 días**.',
      'Reporta con la **información mínima** y completa con **seguimientos** enlazados.',
      'Evalúa **causalidad** y **posibles señales**, y archiva el caso completo.',
    ],
    referencias: [R.res15321, R.farmacovigilancia],
    keywords: ['cómo reportar un evento adverso invima', 'ereporting industria', 'reporte de reacción adversa a medicamentos', 'farmacovigilancia titular registro sanitario', 'evento adverso serio plazo de reporte'],
  },
];
