/**
 * Unidad 1. Fundamentos de los asuntos regulatorios y rol del Químico
 * Farmacéutico (5 clases).
 */
import { R } from './refs.mjs';

const UNIDAD = 'Unidad 1. Fundamentos de los asuntos regulatorios y rol del Químico Farmacéutico';

export default [
  {
    titulo: 'Introducción al curso: el mapa de los asuntos regulatorios en Colombia',
    unidad: UNIDAD,
    duracion: 20,
    gancho: {
      titulo: 'Un producto, seis puertas',
      texto: 'Una empresa quiere lanzar en Colombia un medicamento que ya vende en México. El gerente pregunta: «¿cuánto se demora el INVIMA?». La respuesta honesta es otra pregunta: ¿qué es exactamente el producto, qué evaluación necesita, quién fija su precio, cómo se podrá anunciar y qué obligaciones tendrá después del registro? Detrás de un lanzamiento hay **seis puertas**: categoría del producto, autoridad competente, norma aplicable, ruta de evaluación, condiciones de mercado y obligaciones posteriores. Este curso es el mapa para abrirlas en orden.',
    },
    objetivos: [
      'Describir el recorrido del curso y cómo se conectan sus cinco unidades.',
      'Identificar las autoridades, normas y obligaciones que intervienen en la vida regulatoria de un medicamento en Colombia.',
      'Reconocer los cambios recientes que todo profesional regulatorio debe conocer: vigencia indefinida de los registros, radicación automática y nuevas reglas de publicidad, precios y farmacovigilancia.',
    ],
    conceptos: [
      { icono: 'Landmark', termino: 'Asuntos regulatorios', definicion: 'Disciplina que obtiene y mantiene las autorizaciones sanitarias de los productos y asegura que su fabricación, información y comercialización cumplan la norma durante toda su vida.' },
      { icono: 'Route', termino: 'Ruta regulatoria', definicion: 'Secuencia de trámites, evaluaciones y decisiones que un producto debe recorrer según su categoría, desde el desarrollo hasta el retiro del mercado.' },
      { icono: 'RefreshCw', termino: 'Ciclo de vida regulatorio', definicion: 'Conjunto de obligaciones que acompañan al producto después del registro: modificaciones, publicidad, precios, farmacovigilancia, avisos de no comercialización y retiro.' },
    ],
    mapa: {
      centro: 'Asuntos regulatorios en Colombia',
      ramas: [
        { titulo: 'Quién regula', icono: 'Landmark', nodos: ['Ministerio de Salud', 'INVIMA y su Comisión Revisora', 'Secretarías, Supersalud y SIC'] },
        { titulo: 'Con qué normas', icono: 'Scale', nodos: ['Ley 9 de 1979', 'Decreto 677 de 1995', 'Normas por categoría'] },
        { titulo: 'Después del registro', icono: 'RefreshCw', nodos: ['Modificaciones y avisos', 'Publicidad y precios', 'Farmacovigilancia'] },
        { titulo: 'Contexto global', icono: 'Globe', nodos: ['ICH y PIC/S', 'OPS y reliance', 'Estrategia e inteligencia'] },
      ],
    },
    secciones: [
      {
        titulo: 'La ruta del curso',
        parrafos: [
          'La **unidad 1** explica qué son los asuntos regulatorios, qué hace el químico farmacéutico en esa área y hacia dónde se transforma el INVIMA. La **unidad 2** responde quién regula qué: el Ministerio de Salud, el INVIMA, la Comisión Revisora, las secretarías de salud, la Superintendencia Nacional de Salud y la Superintendencia de Industria y Comercio, y el reconocimiento internacional del INVIMA. La **unidad 3** recorre la pirámide normativa y las categorías de productos: síntesis química, biológicos, fitoterapéuticos, homeopáticos, suplementos, dispositivos y cosméticos.',
          'La **unidad 4** trata lo que viene después del registro: el ciclo de vida, la publicidad, los precios y la farmacovigilancia. La **unidad 5** sitúa a Colombia en el mapa global (ICH, PIC/S, OPS y reliance) y cierra con estrategia e inteligencia regulatoria y un caso integrador: el lanzamiento de un biosimilar.',
        ],
      },
      {
        titulo: 'Lo que cambió en los últimos años',
        parrafos: [
          'El profesional regulatorio de hoy trabaja con un mapa distinto al de hace pocos años. Desde el **Decreto 1474 de 2023**, los registros sanitarios de medicamentos tienen **vigencia indefinida**. La **Resolución 1896 de 2023** reemplazó las reglas de información, promoción y publicidad de medicamentos desde 2024. La **Circular 18 de 2024** cambió la metodología de control directo de precios. La **Resolución 2024015321** del INVIMA fijó desde marzo de 2025 nuevos plazos de reporte de farmacovigilancia para los titulares. Y desde **julio de 2026** la Oficina Virtual del INVIMA genera el radicado automáticamente, sin verificación previa.',
          'Cada cambio desplazó el trabajo: menos renovaciones, más gestión del ciclo de vida; menos aprobaciones previas, más responsabilidad del titular. Por eso este curso insiste en las fuentes oficiales: la norma vigente y la página del INVIMA mandan sobre cualquier resumen, incluido este.',
        ],
      },
    ],
    caso: {
      titulo: '¿Cuánto se demora el INVIMA?',
      contexto: 'El gerente del ejemplo inicial pide una fecha de lanzamiento para el medicamento que ya se vende en México.',
      pregunta: '¿Cuál es la primera respuesta profesional?',
      opciones: [
        { texto: 'Dar el tiempo promedio de un registro y empezar a armar el dossier.', correcta: false, retro: 'Sin clasificar el producto y definir la ruta, cualquier tiempo es una suposición.' },
        { texto: 'Clasificar el producto, identificar autoridad, norma y ruta de evaluación, y con eso estimar tiempos, costos y obligaciones posteriores.', correcta: true, retro: 'Correcto. La estrategia regulatoria empieza por la clasificación y la ruta; los tiempos se derivan de allí.' },
        { texto: 'Esperar a que el INVIMA publique un tiempo oficial para ese producto.', correcta: false, retro: 'El área regulatoria debe construir la estimación con la información disponible y revisarla con inteligencia regulatoria.' },
      ],
    },
    errores: [
      { error: 'Reducir los asuntos regulatorios a «sacar el registro».', correccion: 'El trabajo continúa durante toda la vida del producto: modificaciones, publicidad, precios y farmacovigilancia.' },
      { error: 'Trabajar con normas derogadas o reemplazadas.', correccion: 'Verifica siempre la vigencia en el normograma del INVIMA o en la fuente oficial.' },
      { error: 'Dar fechas sin clasificar el producto.', correccion: 'Clasifica, define la ruta y luego estima.' },
    ],
    comprueba: [
      { pregunta: '¿Cuáles son las cinco unidades del curso?', respuesta: 'Fundamentos y rol del QF; autoridades; marco normativo y categorías; ciclo de vida, publicidad, precios y farmacovigilancia; armonización internacional, estrategia e inteligencia.' },
      { pregunta: 'Nombra dos cambios normativos recientes que modificaron el trabajo regulatorio.', respuesta: 'Por ejemplo: la vigencia indefinida de los registros de medicamentos (Decreto 1474 de 2023) y la Resolución 1896 de 2023 de publicidad.' },
      { pregunta: '¿Qué fuente manda cuando hay dudas sobre una norma?', respuesta: 'La norma vigente en su fuente oficial, por ejemplo el normograma del INVIMA.' },
    ],
    resumen: [
      'Un lanzamiento exige abrir **seis puertas**: categoría, autoridad, norma, ruta, mercado y obligaciones.',
      'Los asuntos regulatorios cubren **todo el ciclo de vida** del producto.',
      'Normas recientes cambiaron el oficio: **vigencia indefinida**, publicidad, precios, farmacovigilancia y **radicación automática**.',
    ],
    referencias: [R.decreto1474, R.res1896, R.circular18, R.res15321, R.guiaOficinaVirtual],
    keywords: ['asuntos regulatorios colombia', 'qué son los asuntos regulatorios', 'curso de asuntos regulatorios farmacéuticos', 'regulación farmacéutica colombia', 'asuntos regulatorios invima'],
  },
  {
    titulo: '¿Qué son los asuntos regulatorios y por qué existen?',
    unidad: UNIDAD,
    duracion: 25,
    gancho: {
      titulo: 'La licencia para operar',
      texto: 'Ningún medicamento, biológico, fitoterapéutico, dispositivo médico o cosmético puede fabricarse, importarse o venderse en Colombia sin la autorización sanitaria que corresponde a su categoría. Esa autorización es, literalmente, la **licencia para operar** de cada producto. El área de asuntos regulatorios existe para obtenerla, mantenerla y proteger su coherencia con lo que la empresa fabrica, dice y vende. Cuando falla, las consecuencias van desde un requerimiento hasta medidas sanitarias, sanciones y retiros del mercado.',
    },
    objetivos: [
      'Explicar qué son los asuntos regulatorios y por qué existen.',
      'Describir las cuatro funciones del área: obtener, mantener, comunicar conforme y vigilar el entorno.',
      'Reconocer las consecuencias de un error regulatorio y la relación del área con las demás áreas de la empresa.',
    ],
    conceptos: [
      { icono: 'BadgeCheck', termino: 'Autorización sanitaria', definicion: 'Registro sanitario, permiso de comercialización o notificación sanitaria obligatoria, según la categoría del producto.' },
      { icono: 'Scale', termino: 'Base legal', definicion: 'La Ley 9 de 1979 somete a vigilancia y control los productos que afectan la salud, y reglamentos como el Decreto 677 de 1995 desarrollan el régimen de los medicamentos.' },
      { icono: 'Users', termino: 'Área transversal', definicion: 'Asuntos regulatorios trabaja con calidad, producción, desarrollo, mercadeo, comercio exterior y farmacovigilancia.' },
    ],
    mapa: {
      centro: 'Funciones de asuntos regulatorios',
      ramas: [
        { titulo: 'Obtener', icono: 'BadgeCheck', nodos: ['Registro, permiso o NSO', 'Antes del lanzamiento', 'Ruta correcta'] },
        { titulo: 'Mantener', icono: 'RefreshCw', nodos: ['Modificaciones', 'Avisos de no comercialización y retiro', 'Renovaciones que subsisten'] },
        { titulo: 'Comunicar conforme', icono: 'FileCheck', nodos: ['Etiquetas e insertos', 'Publicidad', 'Información no publicitaria'] },
        { titulo: 'Vigilar', icono: 'Eye', nodos: ['Normas nuevas', 'Criterios de la autoridad', 'Tendencias internacionales'] },
      ],
    },
    secciones: [
      {
        titulo: 'Por qué existen',
        parrafos: [
          'Los medicamentos no son productos comunes: su calidad no se aprecia a simple vista, sus beneficios y riesgos dependen de evidencia técnica y un error puede costar vidas. Por eso el Estado exige una **autorización previa** y vigila durante toda la vida del producto. En Colombia, la **Ley 9 de 1979**, por la cual se dictan medidas sanitarias, es la base del control sanitario, y reglamentos como el **Decreto 677 de 1995** desarrollan el régimen de registros sanitarios de los medicamentos.',
          'Para la empresa, eso significa que cada producto necesita una autorización acorde con su categoría: **registro sanitario** para medicamentos, fitoterapéuticos, homeopáticos o suplementos dietarios; **registro sanitario o permiso de comercialización** para dispositivos médicos, según el caso; y **notificación sanitaria obligatoria (NSO)** para cosméticos bajo el régimen andino. El área de asuntos regulatorios es la responsable de conseguirla y de que siga siendo válida.',
        ],
      },
      {
        titulo: 'Las cuatro funciones',
        parrafos: [
          '**Obtener** las autorizaciones antes del lanzamiento, eligiendo la ruta y la evidencia correctas. **Mantenerlas** vigentes y actualizadas: hoy, con la vigencia indefinida de los registros de medicamentos (Decreto 1474 de 2023), eso significa sobre todo gestionar modificaciones, avisar la no comercialización temporal y el retiro definitivo, y renovar los productos que conservan vigencia temporal, como los fitoterapéuticos. **Comunicar conforme**: que etiquetas, insertos, publicidad e información científica coincidan con lo aprobado. Y **vigilar** el entorno para anticipar cambios normativos y criterios de la autoridad.',
          'Un error regulatorio no se queda en el área: un registro mal mantenido, una modificación implementada sin aprobación o una pieza publicitaria con una indicación no aprobada pueden terminar en **medidas sanitarias de seguridad**, **sanciones**, **retiro de producto** y pérdida de confianza de pacientes y profesionales. Por eso asuntos regulatorios es un área **transversal**: traduce la norma a decisiones de calidad, producción, mercadeo y negocio.',
        ],
      },
    ],
    caso: {
      titulo: 'La campaña con una indicación nueva',
      contexto: 'Mercadeo prepara una campaña que menciona un uso del producto que los médicos comentan en congresos, pero que no figura en el registro sanitario.',
      pregunta: '¿Qué debe decir asuntos regulatorios?',
      opciones: [
        { texto: 'Aprobarla: si los médicos lo usan, es una indicación válida.', correcta: false, retro: 'La publicidad debe sujetarse a las condiciones aprobadas en el registro sanitario.' },
        { texto: 'Detenerla: la comunicación debe coincidir con lo aprobado; si la empresa quiere esa indicación, debe tramitarla primero ante la autoridad.', correcta: true, retro: 'Correcto. Comunicar conforme es una de las funciones centrales del área.' },
        { texto: 'Aprobarla solo para redes sociales.', correcta: false, retro: 'El canal no cambia la obligación de coincidir con lo aprobado.' },
      ],
    },
    errores: [
      { error: 'Ver asuntos regulatorios como un trámite al final del desarrollo.', correccion: 'Intégralo desde el inicio: define la ruta y la evidencia necesarias.' },
      { error: 'Pensar que, con la vigencia indefinida, ya no hay que mantener el registro.', correccion: 'Siguen las modificaciones, los avisos, la publicidad y la farmacovigilancia.' },
      { error: 'Dejar que otras áreas comuniquen sin revisión regulatoria.', correccion: 'Toda comunicación del producto debe coincidir con lo aprobado.' },
    ],
    comprueba: [
      { pregunta: '¿Qué autorización necesita un cosmético en Colombia?', respuesta: 'Una notificación sanitaria obligatoria (NSO) bajo el régimen andino.' },
      { pregunta: '¿Cuáles son las cuatro funciones de asuntos regulatorios?', respuesta: 'Obtener, mantener, comunicar conforme y vigilar el entorno.' },
      { pregunta: '¿Qué ley es la base del control sanitario en Colombia?', respuesta: 'La Ley 9 de 1979, por la cual se dictan medidas sanitarias.' },
    ],
    resumen: [
      'La autorización sanitaria es la **licencia para operar** de cada producto.',
      'Funciones: **obtener, mantener, comunicar conforme y vigilar**.',
      'Un error regulatorio puede terminar en **medidas sanitarias, sanciones y retiros**.',
    ],
    referencias: [R.ley9, R.decreto677, R.decreto1474, R.decision833],
    keywords: ['qué son los asuntos regulatorios', 'asuntos regulatorios farmacéuticos', 'funciones de asuntos regulatorios', 'registro sanitario qué es', 'regulatory affairs colombia'],
  },
  {
    titulo: 'Rol, competencias y responsabilidades del QF en asuntos regulatorios',
    unidad: UNIDAD,
    duracion: 25,
    gancho: {
      titulo: 'La firma que compromete',
      texto: 'En el formulario de un trámite ante el INVIMA hay varias firmas: la del representante legal o el apoderado y, cuando el formulario lo exige, la del **director técnico**. Esa última suele ser la de un químico farmacéutico. Con ella, el profesional respalda que la información técnica es veraz y coherente. Desde julio de 2026, con la radicación automática, quien carga la información declara además bajo juramento que es veraz y completa. El rol del químico farmacéutico en asuntos regulatorios es técnico, legal y ético al mismo tiempo.',
    },
    objetivos: [
      'Describir el rol del químico farmacéutico en el área de asuntos regulatorios.',
      'Identificar las competencias técnicas, normativas y de gestión que exige el cargo.',
      'Reconocer las responsabilidades que asume con su firma y su actuación ante la autoridad.',
    ],
    conceptos: [
      { icono: 'GraduationCap', termino: 'Químico farmacéutico', definicion: 'Profesional cuya profesión reglamenta la Ley 212 de 1995; en la industria y en el servicio farmacéutico asume responsabilidades técnicas sobre el medicamento.' },
      { icono: 'Signature', termino: 'Director técnico', definicion: 'Responsable técnico que firma los formularios y documentos cuando la norma o el formulario del trámite lo exigen.' },
      { icono: 'Puzzle', termino: 'Competencias regulatorias', definicion: 'Conocimiento técnico del producto, dominio normativo, gestión documental, comunicación con la autoridad y criterio para decidir rutas y riesgos.' },
    ],
    mapa: {
      centro: 'QF en asuntos regulatorios',
      ramas: [
        { titulo: 'Técnicas', icono: 'FlaskConical', nodos: ['Calidad, estabilidad, bioequivalencia', 'Evaluación de cambios', 'Farmacovigilancia'] },
        { titulo: 'Normativas', icono: 'Scale', nodos: ['Normas por categoría', 'Criterios de la Comisión Revisora', 'Vigencia de las normas'] },
        { titulo: 'De gestión', icono: 'Workflow', nodos: ['Expedientes y plazos', 'Coordinación entre áreas', 'Indicadores'] },
        { titulo: 'Ética y responsabilidad', icono: 'ShieldCheck', nodos: ['Firma y veracidad', 'Declaración bajo juramento', 'Comunicación honesta con la autoridad'] },
      ],
    },
    secciones: [
      {
        titulo: 'Qué hace el químico farmacéutico en el área',
        parrafos: [
          'La **Ley 212 de 1995** reglamenta la profesión de químico farmacéutico. En asuntos regulatorios, el químico farmacéutico es quien puede **evaluar técnicamente** lo que se presenta: interpreta especificaciones y estudios de estabilidad, entiende un estudio de bioequivalencia o de comparabilidad, clasifica un cambio según su riesgo y traduce las preguntas de la autoridad en tareas para calidad, producción o desarrollo. Suele liderar el área, firmar como responsable técnico cuando el formulario lo exige y ser la voz de la empresa ante el INVIMA.',
          'Su día combina tres frentes: **preparar** expedientes y respuestas a requerimientos; **mantener** el portafolio (modificaciones, avisos, publicidad, farmacovigilancia); y **anticipar** cambios con inteligencia regulatoria. Por eso, además de lo técnico, necesita competencias de gestión: planeación, control de plazos, comunicación escrita precisa y trabajo con otras áreas.',
        ],
      },
      {
        titulo: 'Responsabilidad y ética',
        parrafos: [
          'La firma del responsable técnico compromete. La guía de la Oficina Virtual del INVIMA recuerda que el formulario debe estar firmado por el representante legal o el apoderado y por el **director técnico cuando aplique**, y que quien radica **declara bajo juramento** que la información es veraz, completa y actualizada; presentar información falsa o manipulada puede constituir conducta punible y dar lugar a sanciones, incluida la pérdida de la autorización. Desde julio de 2026, además, el INVIMA no verifica antes de generar el radicado: la responsabilidad de la calidad documental recae en el usuario.',
          'La ética regulatoria también es práctica: no presentar datos que no se pueden sostener, comunicar a tiempo los problemas de seguridad o de abastecimiento, corregir cuando se detecta un error y no ceder a la presión comercial para anunciar lo que no está aprobado.',
        ],
      },
    ],
    caso: {
      titulo: 'Un dato de estabilidad incompleto',
      contexto: 'Para cumplir la fecha de lanzamiento, la gerencia pide radicar un trámite con un estudio de estabilidad al que le faltan dos puntos de análisis, «que se completan después».',
      pregunta: '¿Qué debe hacer el químico farmacéutico responsable?',
      opciones: [
        { texto: 'Radicar y presentar el estudio como completo.', correcta: false, retro: 'Presentar información incompleta como completa compromete la veracidad que se declara bajo juramento y expone a sanciones.' },
        { texto: 'Explicar el riesgo, presentar solo lo que se puede sostener según la norma aplicable y ajustar el cronograma, documentando la decisión.', correcta: true, retro: 'Correcto. La responsabilidad técnica y ética está por encima de la fecha comercial.' },
        { texto: 'Pedir a otro profesional que firme.', correcta: false, retro: 'Cambiar de firmante no cambia la veracidad de la información.' },
      ],
    },
    errores: [
      { error: 'Firmar formularios sin revisar los soportes.', correccion: 'Revisa la coherencia técnica antes de firmar: tu firma respalda la información.' },
      { error: 'Ver el rol solo como técnico.', correccion: 'Desarrolla competencias de gestión, comunicación y negociación con otras áreas.' },
      { error: 'Ceder a la presión comercial en temas de veracidad.', correccion: 'Documenta el riesgo y propone alternativas sostenibles.' },
    ],
    comprueba: [
      { pregunta: '¿Qué ley reglamenta la profesión de químico farmacéutico?', respuesta: 'La Ley 212 de 1995.' },
      { pregunta: '¿Qué declara quien radica en la Oficina Virtual del INVIMA?', respuesta: 'Bajo juramento, que la información y los documentos son veraces, completos, íntegros y actualizados.' },
      { pregunta: 'Nombra tres competencias del químico farmacéutico en asuntos regulatorios.', respuesta: 'Por ejemplo: evaluación técnica de estudios y cambios, dominio normativo, gestión documental y de plazos, y comunicación con la autoridad.' },
    ],
    resumen: [
      'El químico farmacéutico aporta la **evaluación técnica** que da sentido a los trámites.',
      'Su rol combina competencias **técnicas, normativas y de gestión**.',
      'Su **firma** compromete la veracidad de lo presentado.',
    ],
    referencias: [R.ley212, R.guiaOficinaVirtual, R.decreto677],
    keywords: ['químico farmacéutico asuntos regulatorios', 'funciones del químico farmacéutico en la industria', 'director técnico invima', 'ley 212 de 1995', 'perfil asuntos regulatorios'],
  },
  {
    titulo: 'Ciencia regulatoria y tendencias de transformación del INVIMA',
    unidad: UNIDAD,
    duracion: 25,
    gancho: {
      titulo: 'Del sello al riesgo',
      texto: 'Durante décadas, la relación con la autoridad sanitaria fue de sellos: radicar, esperar, recibir la aprobación. Hoy el INVIMA habla de **transformación regulatoria**: digitalización, enfoque de riesgo, transparencia y convergencia internacional. Entender esa dirección no es curiosidad académica: define cómo se preparan los expedientes, qué se aprueba antes y qué se controla después. La disciplina que estudia esas decisiones con método es la **ciencia regulatoria**.',
    },
    objetivos: [
      'Explicar qué es la ciencia regulatoria y por qué importa al profesional de la industria.',
      'Identificar las tendencias de transformación del INVIMA: digitalización, enfoque de riesgo, control posterior y convergencia.',
      'Anticipar el efecto de esas tendencias en el trabajo diario del área regulatoria.',
    ],
    conceptos: [
      { icono: 'Microscope', termino: 'Ciencia regulatoria', definicion: 'Disciplina que desarrolla herramientas, estándares y enfoques para evaluar la calidad, seguridad, eficacia y desempeño de los productos y para tomar decisiones regulatorias con base en evidencia.' },
      { icono: 'Gauge', termino: 'Enfoque de riesgo', definicion: 'Asignar el nivel de control según el riesgo del producto o del cambio: más exigencia previa a lo de alto riesgo y control posterior a lo de bajo riesgo.' },
      { icono: 'Search', termino: 'Control posterior', definicion: 'Verificación que la autoridad hace después de una autorización automática o de una comunicación, con base en el riesgo.' },
    ],
    mapa: {
      centro: 'Transformación regulatoria',
      ramas: [
        { titulo: 'Digitalización', icono: 'Cpu', nodos: ['Radicación automática (julio de 2026)', 'InvimÁgil', 'Datos abiertos'] },
        { titulo: 'Enfoque de riesgo', icono: 'Gauge', nodos: ['Modificaciones por nivel de riesgo', 'Control posterior', 'Publicidad informada, no aprobada'] },
        { titulo: 'Convergencia', icono: 'Globe', nodos: ['ICH (observador desde 2017)', 'OPS y ARNr', 'Reliance'] },
        { titulo: 'Efecto en la industria', icono: 'Factory', nodos: ['Más responsabilidad del titular', 'Mejor calidad documental', 'Inteligencia regulatoria'] },
      ],
    },
    secciones: [
      {
        titulo: 'Qué es la ciencia regulatoria',
        parrafos: [
          'La **ciencia regulatoria** estudia cómo evaluar productos y tomar decisiones regulatorias con evidencia: qué estudios demuestran que un biosimilar es comparable, cómo clasificar un cambio de fabricante por su riesgo, cuándo confiar en la decisión de otra autoridad, cómo vigilar la seguridad después de la comercialización. Para el profesional de la industria, conocerla permite **anticipar** qué preguntará la autoridad y **argumentar** con método cuando una decisión técnica es discutible.',
        ],
      },
      {
        titulo: 'Hacia dónde se transforma el INVIMA',
        parrafos: [
          'En agosto de 2025, en el XIII Congreso Nacional de Ciencias Farmacéuticas, el INVIMA presentó su agenda de **transformación regulatoria**: **InvimÁgil**, una plataforma digital para simplificar los trámites de registros, permisos y notificaciones de alimentos y bebidas; un nuevo **modelo de autorizaciones de comercialización** para alimentos, cosméticos y dispositivos médicos con **enfoque de riesgo**; una propuesta para la implementación de **medicamentos nuevos**; y una nueva **guía de validación de procesos**. La dirección del instituto la describió como una transformación que pone al usuario en el centro, con transparencia, digitalización y acceso oportuno.',
          'Esa tendencia ya se ve en las normas: el Decreto 334 de 2022 clasifica las modificaciones por **nivel de riesgo**, con cambios que se notifican, cambios automáticos y cambios que requieren aprobación previa; la Resolución 1896 de 2023 exige **informar** la publicidad al INVIMA, que ejerce **control posterior**, en lugar de aprobarla; y desde julio de 2026 la Oficina Virtual genera el radicado **automáticamente**, sin verificación previa. En lo internacional, el INVIMA es **observador de la ICH desde abril de 2017** y una de las ocho autoridades de referencia regional reconocidas por la OPS.',
        ],
      },
      {
        titulo: 'Qué significa para el área regulatoria',
        parrafos: [
          'Menos aprobaciones previas significa **más responsabilidad del titular**: lo que antes revisaba la autoridad antes de actuar, hoy lo debe asegurar la empresa y la autoridad lo verifica después, con consecuencias más serias si encuentra incumplimientos. Las áreas que ganan son las que tienen **calidad documental**, **clasificación rigurosa de cambios** y **inteligencia regulatoria** para enterarse a tiempo de lo que viene.',
        ],
      },
    ],
    caso: {
      titulo: 'Control posterior',
      contexto: 'Un analista celebra que la publicidad de un medicamento de venta libre ya no necesita aprobación del INVIMA y propone publicar sin revisión interna.',
      pregunta: '¿Qué le respondes?',
      opciones: [
        { texto: 'Que tiene razón: sin aprobación previa, no hay riesgo.', correcta: false, retro: 'El control posterior puede encontrar incumplimientos y exigir rectificación o medidas; el riesgo se traslada al titular.' },
        { texto: 'Que la publicidad se informa al INVIMA y se sujeta a lo aprobado en el registro; sin revisión interna rigurosa, el control posterior puede terminar en sanciones.', correcta: true, retro: 'Correcto. Menos aprobación previa exige más control interno.' },
        { texto: 'Que conviene pedir de todas formas una aprobación previa.', correcta: false, retro: 'La norma prevé informar, no aprobar; lo que corresponde es asegurar el cumplimiento antes de difundir.' },
      ],
    },
    errores: [
      { error: 'Confundir control posterior con ausencia de control.', correccion: 'El control posterior traslada la responsabilidad al titular y puede tener consecuencias serias.' },
      { error: 'Ignorar la agenda de transformación de la autoridad.', correccion: 'Sigue los anuncios del INVIMA: anticipan cambios de procesos y normas.' },
      { error: 'Pensar que la digitalización simplifica el trabajo documental.', correccion: 'Lo hace más rápido, pero exige más calidad desde el primer intento.' },
    ],
    comprueba: [
      { pregunta: '¿Qué es la ciencia regulatoria?', respuesta: 'La disciplina que desarrolla herramientas y enfoques para evaluar productos y tomar decisiones regulatorias con evidencia.' },
      { pregunta: 'Nombra dos iniciativas de la transformación del INVIMA presentadas en 2025.', respuesta: 'InvimÁgil para alimentos y bebidas y el nuevo modelo de autorizaciones con enfoque de riesgo para alimentos, cosméticos y dispositivos.' },
      { pregunta: '¿Desde cuándo es el INVIMA observador de la ICH?', respuesta: 'Desde abril de 2017.' },
    ],
    resumen: [
      'La **ciencia regulatoria** da método a las decisiones sobre productos.',
      'El INVIMA se mueve hacia **digitalización**, **enfoque de riesgo**, **control posterior** y **convergencia**.',
      'Eso traslada **responsabilidad** al titular y premia la **calidad documental**.',
    ],
    referencias: [R.transformacion, R.decreto334, R.res1896, R.cooperacion, R.guiaOficinaVirtual],
    keywords: ['ciencia regulatoria', 'transformación regulatoria invima', 'invimágil', 'enfoque de riesgo regulatorio', 'tendencias regulatorias colombia'],
  },
  {
    titulo: 'Caso: diseño del mapa funcional de un departamento de asuntos regulatorios',
    unidad: UNIDAD,
    duracion: 45,
    gancho: {
      titulo: 'Un área para 53 registros',
      texto: 'Laboratorio Andino S.A.S. tiene 40 registros de medicamentos de síntesis química, 3 biológicos y 10 suplementos dietarios, y Mercadeo planea dos lanzamientos al año. Hoy dos analistas atienden todo «según lo que llegue». La gerencia te pide diseñar el **mapa funcional** del área de asuntos regulatorios: qué procesos tiene, quién hace qué, cómo se coordina con las demás áreas y cómo se mide. Este caso integra la unidad.',
    },
    objetivos: [
      'Diseñar el mapa funcional de un departamento de asuntos regulatorios a partir del portafolio.',
      'Definir procesos, responsables y flujos de aprobación con otras áreas.',
      'Proponer indicadores y una estimación de carga para justificar recursos.',
    ],
    conceptos: [
      { icono: 'Network', termino: 'Mapa funcional', definicion: 'Representación de los procesos del área, sus entradas y salidas, sus responsables y su relación con otras áreas.' },
      { icono: 'Users', termino: 'Matriz RACI', definicion: 'Tabla que indica para cada proceso quién es responsable, quién aprueba, a quién se consulta y a quién se informa.' },
      { icono: 'Calculator', termino: 'Estimación de carga', definicion: 'Cálculo de las horas que exigen los trámites y actividades del año frente a la capacidad del equipo.' },
    ],
    mapa: {
      centro: 'Departamento de asuntos regulatorios',
      ramas: [
        { titulo: 'Procesos', icono: 'Workflow', nodos: ['Nuevos registros', 'Ciclo de vida', 'Publicidad y etiquetado', 'Inteligencia regulatoria'] },
        { titulo: 'Insumos', icono: 'Shuffle', nodos: ['Calidad y producción', 'Desarrollo', 'Mercadeo', 'Casa matriz'] },
        { titulo: 'Coordinación', icono: 'Users', nodos: ['Control de cambios', 'Revisión de piezas', 'Matriz RACI'] },
        { titulo: 'Medición', icono: 'BarChart3', nodos: ['Tiempos de respuesta', 'Rechazos y requerimientos', 'Carga vs. capacidad'] },
      ],
    },
    secciones: [
      {
        titulo: 'Pasos 1 a 3: inventario, calendario y procesos',
        parrafos: [
          '**Paso 1, inventario.** Construye una matriz con los 53 registros: número, titular, fabricante, modalidad, condición de venta y régimen de vigencia. Los registros de medicamentos tienen vigencia indefinida desde el Decreto 1474 de 2023; los suplementos dietarios tienen su propio régimen (Decreto 3249 de 2006), que debes revisar para conocer su vigencia. Valida todo en la consulta de registros del INVIMA.',
          '**Paso 2, calendario.** Marca lo que vence o tiene plazo: certificados BPM y CPP, compromisos de estabilidad, modificaciones en curso, renovaciones de productos con vigencia temporal y avisos obligatorios (no comercialización en 30 días calendario, retiro con 6 meses de antelación). **Paso 3, procesos.** Organiza el área por procesos (nuevos registros, ciclo de vida, publicidad y etiquetado, inteligencia regulatoria) o por portafolio (síntesis, biológicos, suplementos); en empresas medianas suele funcionar una mezcla: un responsable por proceso y referentes por portafolio.',
        ],
      },
      {
        titulo: 'Pasos 4 a 6: flujos, indicadores y capacidad',
        parrafos: [
          '**Paso 4, flujos.** Define quién decide cada cosa: el **control de cambios** de calidad propone y evalúa, asuntos regulatorios clasifica el cambio según las guías del INVIMA y decide el trámite; Mercadeo no publica ninguna pieza sin la revisión regulatoria, porque la publicidad se informa y queda sujeta a control posterior (Resolución 1896 de 2023). Resume todo en una **matriz RACI**.',
          '**Paso 5, indicadores.** Tiempo de respuesta a requerimientos, trámites radicados sin rechazo, piezas publicitarias observadas y documentos soporte en rojo. **Paso 6, capacidad.** Estima la carga anual (modificaciones esperadas, lanzamientos, piezas publicitarias, renovaciones de productos con vigencia temporal, reportes de farmacovigilancia) en horas y compárala con las horas disponibles del equipo. Ese número es el argumento para pedir recursos o priorizar.',
        ],
      },
    ],
    caso: {
      titulo: 'Quién aprueba la etiqueta',
      contexto: 'En la matriz RACI, Mercadeo propone que el área de diseño apruebe las etiquetas nuevas y que asuntos regulatorios «sea informado».',
      pregunta: '¿Cómo corriges la matriz?',
      opciones: [
        { texto: 'Dejarla así: diseño conoce mejor el empaque.', correcta: false, retro: 'El contenido de la etiqueta debe coincidir con lo aprobado en el registro: es una decisión regulatoria.' },
        { texto: 'Asuntos regulatorios aprueba el contenido de etiquetas e insertos; diseño es responsable del arte; calidad es consultada; Mercadeo es informado.', correcta: true, retro: 'Correcto. Cada rol queda claro y la conformidad regulatoria tiene dueño.' },
        { texto: 'Que la gerencia apruebe todo para evitar discusiones.', correcta: false, retro: 'Concentrar todo en la gerencia no asegura la conformidad técnica ni la regulatoria.' },
      ],
    },
    errores: [
      { error: 'Organizar el área por urgencias.', correccion: 'Diséñala por procesos con responsables y flujos definidos.' },
      { error: 'Dejar sin dueño la revisión de piezas y etiquetas.', correccion: 'Asuntos regulatorios aprueba la conformidad del contenido.' },
      { error: 'Pedir recursos sin datos.', correccion: 'Presenta la estimación de carga frente a la capacidad.' },
    ],
    comprueba: [
      { pregunta: '¿Qué contiene la matriz de inventario del portafolio?', respuesta: 'Registro, titular, fabricante, modalidad, condición de venta y régimen de vigencia, validados en la consulta del INVIMA.' },
      { pregunta: '¿Para qué sirve la matriz RACI?', respuesta: 'Para definir quién es responsable, quién aprueba, a quién se consulta y a quién se informa en cada proceso.' },
      { pregunta: '¿Qué argumento sustenta una solicitud de recursos?', respuesta: 'La estimación de carga anual en horas frente a la capacidad disponible del equipo.' },
    ],
    resumen: [
      'El mapa funcional parte del **inventario** y del **calendario** del portafolio.',
      'Procesos, **flujos de aprobación** y **matriz RACI** dan dueño a cada decisión.',
      '**Indicadores** y **estimación de carga** convierten el área en estratégica.',
    ],
    referencias: [R.consultaRegistros, R.decreto1474, R.decreto3249, R.decreto334, R.res1896],
    keywords: ['departamento de asuntos regulatorios', 'organigrama asuntos regulatorios', 'matriz raci regulatorio', 'mapa funcional asuntos regulatorios', 'gestión del área regulatoria'],
  },
];
