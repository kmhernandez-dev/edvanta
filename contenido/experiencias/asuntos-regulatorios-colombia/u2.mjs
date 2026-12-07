/**
 * Unidad 2. Sistema sanitario y autoridades regulatorias (7 clases).
 */
import { R } from './refs.mjs';

const UNIDAD = 'Unidad 2. Sistema sanitario y autoridades regulatorias';

export default [
  {
    titulo: 'Introducción a la unidad: quién regula qué en Colombia',
    unidad: UNIDAD,
    duracion: 20,
    gancho: {
      titulo: 'La carta equivocada',
      texto: 'Una secretaría de salud decomisa en una droguería unidades de un producto con una etiqueta antigua. El área regulatoria del laboratorio responde con una carta dirigida al INVIMA, explicando la modificación aprobada. La carta llega a la entidad que no adelantaba el proceso y el término de respuesta ante la secretaría se vence. El primer paso para responder bien a cualquier actuación sanitaria es saber **quién regula qué**.',
    },
    objetivos: [
      'Identificar las autoridades que intervienen en la regulación y vigilancia de los productos farmacéuticos en Colombia.',
      'Diferenciar la competencia sobre el producto, sobre el establecimiento, sobre el aseguramiento y sobre el mercado.',
      'Reconocer qué autoridad responde cada tipo de pregunta o actuación.',
    ],
    conceptos: [
      { icono: 'Landmark', termino: 'Rectoría', definicion: 'Función del Ministerio de Salud y Protección Social de formular la política y expedir la regulación del sector.' },
      { icono: 'ShieldCheck', termino: 'Inspección, vigilancia y control (IVC)', definicion: 'Funciones de verificar el cumplimiento de la norma y aplicar medidas y sanciones, repartidas entre el INVIMA y las entidades territoriales de salud.' },
      { icono: 'Scale', termino: 'Competencia', definicion: 'Atribución legal de una autoridad sobre una materia; dirigirse a la autoridad competente es requisito para que una actuación surta efectos.' },
    ],
    mapa: {
      centro: 'Quién regula qué',
      ramas: [
        { titulo: 'Política y norma', icono: 'Landmark', nodos: ['Ministerio de Salud', 'Política farmacéutica', 'Comisión de precios'] },
        { titulo: 'Producto y fabricante', icono: 'Factory', nodos: ['INVIMA', 'Comisión Revisora', 'Registros y BPM'] },
        { titulo: 'Distribución y dispensación', icono: 'Building2', nodos: ['Secretarías de salud', 'Droguerías y farmacias', 'Servicios farmacéuticos'] },
        { titulo: 'Sistema y mercado', icono: 'Scale', nodos: ['Supersalud: actores del sistema', 'SIC: consumidor, competencia, precios', 'Propiedad industrial'] },
      ],
    },
    secciones: [
      {
        titulo: 'El reparto de competencias',
        parrafos: [
          'El **Ministerio de Salud y Protección Social** formula la política y expide la regulación: decretos, resoluciones y, con otros ministerios, la política de precios a través de la Comisión Nacional de Precios de Medicamentos y Dispositivos Médicos. El **INVIMA** expide los registros sanitarios, certifica las buenas prácticas y ejerce inspección, vigilancia y control sobre fabricantes, importadores y comercializadores de los productos de su competencia; su **Comisión Revisora** lo asesora con conceptos técnicos.',
          'Las **secretarías de salud** departamentales y distritales vigilan la cadena de distribución y dispensación: droguerías, farmacias-droguerías, depósitos y servicios farmacéuticos. La **Superintendencia Nacional de Salud** vigila a los actores del sistema de salud, y la **Superintendencia de Industria y Comercio** protege al consumidor y la competencia, administra la propiedad industrial y sanciona el incumplimiento del régimen de precios de medicamentos.',
        ],
      },
      {
        titulo: 'Por qué importa en el día a día',
        parrafos: [
          'Identificar la autoridad competente define a quién se responde, en qué plazo y con qué recursos. Un decomiso en una droguería es asunto de la secretaría; la decisión sobre un registro, del INVIMA; un precio por encima del máximo, de la SIC. Las clases de esta unidad recorren cada autoridad y terminan con un caso práctico: buscar un concepto de la Comisión Revisora para soportar un trámite.',
        ],
      },
    ],
    caso: {
      titulo: 'Tres actuaciones, tres destinatarios',
      contexto: 'En la misma semana llegan: un requerimiento del INVIMA sobre un trámite de modificación, un acta de decomiso de una secretaría de salud en una droguería y una comunicación sobre el precio máximo de un medicamento en control directo.',
      pregunta: '¿A quién se responde cada una?',
      opciones: [
        { texto: 'Todo al INVIMA, que es la autoridad sanitaria.', correcta: false, retro: 'Cada actuación se responde ante la autoridad que la adelanta y dentro de su procedimiento.' },
        { texto: 'El requerimiento al INVIMA, el decomiso a la secretaría de salud y el tema de precios ante la autoridad que adelante la actuación, como la SIC en el control de precios.', correcta: true, retro: 'Correcto. La competencia define el destinatario, el plazo y el procedimiento.' },
        { texto: 'Todo al Ministerio de Salud, que es el rector.', correcta: false, retro: 'El Ministerio formula la política, pero no adelanta esas actuaciones concretas.' },
      ],
    },
    errores: [
      { error: 'Responder a la autoridad equivocada.', correccion: 'Identifica quién adelanta la actuación y responde dentro de su procedimiento.' },
      { error: 'Creer que el INVIMA vigila directamente todas las droguerías.', correccion: 'La dispensación la vigilan principalmente las secretarías de salud.' },
      { error: 'Olvidar a la SIC en temas de precios y publicidad engañosa.', correccion: 'Inclúyela en el mapa de autoridades del área.' },
    ],
    comprueba: [
      { pregunta: '¿Qué autoridad expide los registros sanitarios?', respuesta: 'El INVIMA.' },
      { pregunta: '¿Quién vigila las droguerías y los servicios farmacéuticos?', respuesta: 'Principalmente las secretarías de salud departamentales y distritales.' },
      { pregunta: '¿Qué autoridad sanciona el incumplimiento del régimen de precios de medicamentos?', respuesta: 'La Superintendencia de Industria y Comercio.' },
    ],
    resumen: [
      'El **Ministerio** rige la política; el **INVIMA** regula el producto y al fabricante.',
      'Las **secretarías** vigilan la distribución y dispensación; la **Supersalud**, a los actores del sistema.',
      'La **SIC** protege al consumidor y la competencia y **sanciona en precios**.',
    ],
    referencias: [R.decreto2078, R.ley1751, R.ley1438],
    keywords: ['autoridades sanitarias colombia', 'quién regula los medicamentos en colombia', 'invima secretarías de salud competencias', 'inspección vigilancia y control medicamentos', 'entidades de vigilancia farmacéutica'],
  },
  {
    titulo: 'Ministerio de Salud y Ley Estatutaria 1751 de 2015: rector de la política farmacéutica',
    unidad: UNIDAD,
    duracion: 25,
    gancho: {
      titulo: 'El derecho que ordena la política',
      texto: 'La Ley Estatutaria 1751 de 2015 convirtió la salud en un **derecho fundamental**. En su artículo 23 ordenó al Gobierno una **Política Farmacéutica Nacional** que incluya, además de producción y distribución, los mecanismos de **regulación de precios** de los medicamentos, y obligó a la entidad que expide los registros a publicar cada semestre un informe sobre los registros otorgados a **medicamentos nuevos**. Esa ley explica por qué el Ministerio de Salud regula como regula.',
    },
    objetivos: [
      'Explicar el papel rector del Ministerio de Salud y Protección Social en la regulación farmacéutica.',
      'Analizar el artículo 23 de la Ley Estatutaria 1751 de 2015 sobre la Política Farmacéutica Nacional.',
      'Relacionar las principales herramientas del Ministerio con el trabajo regulatorio.',
    ],
    conceptos: [
      { icono: 'Landmark', termino: 'Ley estatutaria', definicion: 'Ley que regula derechos fundamentales; la 1751 de 2015 regula el derecho fundamental a la salud.' },
      { icono: 'Pill', termino: 'Política Farmacéutica Nacional', definicion: 'Política programática e integral que define estrategias, prioridades, financiación, producción, compra y distribución de medicamentos y los mecanismos de regulación de precios (art. 23).' },
      { icono: 'FileText', termino: 'Decreto 780 de 2016', definicion: 'Decreto Único Reglamentario del Sector Salud y Protección Social, que compila buena parte de los reglamentos del sector.' },
    ],
    mapa: {
      centro: 'Ministerio de Salud',
      ramas: [
        { titulo: 'Rectoría', icono: 'Landmark', nodos: ['Formula política', 'Expide decretos y resoluciones', 'Consulta pública de proyectos'] },
        { titulo: 'Ley 1751 de 2015', icono: 'Scale', nodos: ['Salud como derecho fundamental', 'Art. 23: política farmacéutica', 'Regulación de precios'] },
        { titulo: 'Criterios', icono: 'Target', nodos: ['Necesidad y calidad', 'Costo efectividad', 'Suficiencia y oportunidad'] },
        { titulo: 'Herramientas', icono: 'Wrench', nodos: ['Decreto 780 de 2016', 'Comisión de precios', 'Publicidad (Res. 1896)'] },
      ],
    },
    secciones: [
      {
        titulo: 'El artículo 23',
        parrafos: [
          'El **artículo 23 de la Ley 1751 de 2015** ordena al Gobierno establecer una **Política Farmacéutica Nacional**, programática e integral, que identifique las estrategias, prioridades y mecanismos de financiación, adquisición, almacenamiento, producción, compra y distribución de insumos, tecnologías y medicamentos, **así como los mecanismos de regulación de precios** de medicamentos. Esa política se basa en criterios de **necesidad, calidad, costo efectividad, suficiencia y oportunidad**.',
          'El mismo artículo agrega una obligación de transparencia: una vez por semestre, la entidad responsable de expedir el registro sanitario debe emitir un **informe público sobre los registros otorgados a nuevos medicamentos**, con su información terapéutica. Para el profesional regulatorio, esos informes y los criterios del artículo 23 son una lente para entender las decisiones de la autoridad sobre innovación, precios y acceso.',
        ],
      },
      {
        titulo: 'Cómo ejerce el Ministerio su rectoría',
        parrafos: [
          'El Ministerio expide los **decretos** (con la firma presidencial) y las **resoluciones** que reglamentan el sector. Buena parte de los reglamentos se compilan en el **Decreto 780 de 2016**, Decreto Único Reglamentario del Sector Salud y Protección Social; otros, como el **Decreto 334 de 2022** o la **Resolución 1896 de 2023** sobre publicidad, se expidieron después. Antes de expedir una norma, el Ministerio publica el proyecto para **consulta pública**: es la ventana en la que la industria, la academia y los ciudadanos pueden opinar.',
          'Con otros ministerios integra la **Comisión Nacional de Precios de Medicamentos y Dispositivos Médicos**, que según el artículo 87 de la Ley 1438 de 2011 tiene a su cargo la formulación y regulación de la política de precios; sus circulares (como la 16 de 2023 y la 18 de 2024) las firman, entre otros, los ministros de Salud y de Comercio, Industria y Turismo. Lo verás en la unidad 4.',
        ],
      },
    ],
    caso: {
      titulo: 'El proyecto en consulta',
      contexto: 'El Ministerio publica para consulta pública un proyecto de resolución que cambiaría los requisitos de etiquetado de un grupo de medicamentos que tu empresa fabrica.',
      pregunta: '¿Qué hace el área regulatoria?',
      opciones: [
        { texto: 'Esperar a que salga la norma definitiva para analizarla.', correcta: false, retro: 'La consulta pública es la oportunidad para aportar evidencia y anticipar el impacto.' },
        { texto: 'Analizar el impacto, enviar comentarios técnicos dentro del plazo (directamente o a través del gremio) y preparar un plan de implementación.', correcta: true, retro: 'Correcto. La consulta pública convierte la inteligencia regulatoria en incidencia.' },
        { texto: 'Cambiar ya las etiquetas según el proyecto.', correcta: false, retro: 'El proyecto puede cambiar; implementar antes de la norma definitiva puede generar incumplimientos.' },
      ],
    },
    errores: [
      { error: 'Ver al Ministerio como una autoridad lejana.', correccion: 'Sus proyectos y normas definen el trabajo regulatorio: síguelos de cerca.' },
      { error: 'Ignorar las consultas públicas.', correccion: 'Participa con evidencia dentro de los plazos.' },
      { error: 'Confundir el Decreto 780 de 2016 con una norma nueva.', correccion: 'Es un decreto compilatorio; verifica siempre las normas posteriores.' },
    ],
    comprueba: [
      { pregunta: '¿Qué ordena el artículo 23 de la Ley 1751 de 2015?', respuesta: 'Establecer una Política Farmacéutica Nacional integral que incluya los mecanismos de regulación de precios de los medicamentos.' },
      { pregunta: '¿Qué informe semestral exige ese artículo?', respuesta: 'Un informe público de la entidad que expide los registros sobre los registros otorgados a nuevos medicamentos, con su información terapéutica.' },
      { pregunta: '¿Qué es el Decreto 780 de 2016?', respuesta: 'El Decreto Único Reglamentario del Sector Salud y Protección Social.' },
    ],
    resumen: [
      'La **Ley 1751 de 2015** hizo de la salud un **derecho fundamental**.',
      'Su **artículo 23** ordena una política farmacéutica con **regulación de precios** y transparencia sobre **medicamentos nuevos**.',
      'El **Ministerio** regula con decretos y resoluciones, y consulta sus proyectos.',
    ],
    referencias: [R.ley1751, R.decreto780, R.ley1438, R.res1896],
    keywords: ['ley 1751 de 2015', 'ley estatutaria de salud', 'política farmacéutica nacional', 'ministerio de salud regulación medicamentos', 'artículo 23 ley 1751'],
  },
  {
    titulo: 'INVIMA: naturaleza, funciones, direcciones y servicios',
    unidad: UNIDAD,
    duracion: 25,
    gancho: {
      titulo: 'Seis direcciones y una comisión',
      texto: 'Un analista nuevo cree que «el INVIMA» es una sola ventanilla. En su primer mes descubre que la modificación de un medicamento la resuelve una dirección, la visita de buenas prácticas la programa otra, la medida sanitaria la aplicó una tercera y el proceso sancionatorio lo adelanta una cuarta. Conocer la **estructura del INVIMA** es saber a quién dirigirse y qué esperar de cada dependencia.',
    },
    objetivos: [
      'Describir la naturaleza jurídica y las funciones principales del INVIMA.',
      'Identificar sus direcciones misionales y órganos asesores según el Decreto 2078 de 2012.',
      'Relacionar cada dependencia con los trámites y actuaciones que interesan al área regulatoria.',
    ],
    conceptos: [
      { icono: 'Building2', termino: 'Naturaleza jurídica', definicion: 'Establecimiento público del orden nacional, de carácter científico y tecnológico, con personería jurídica, autonomía administrativa y patrimonio independiente, adscrito al Ministerio de Salud (art. 1).' },
      { icono: 'ClipboardCheck', termino: 'Funciones misionales', definicion: 'Inspección, vigilancia y control de productores y comercializadores; certificación de buenas prácticas; expedición y gestión de registros sanitarios; medidas y sanciones (art. 4).' },
      { icono: 'Layers', termino: 'Direcciones misionales', definicion: 'Dependencias por tipo de producto o función: medicamentos, alimentos, dispositivos, cosméticos, operaciones sanitarias y responsabilidad sanitaria (art. 8).' },
    ],
    mapa: {
      centro: 'INVIMA (Decreto 2078 de 2012)',
      ramas: [
        { titulo: 'Por producto', icono: 'Pill', nodos: ['Medicamentos y Productos Biológicos', 'Alimentos y Bebidas', 'Dispositivos Médicos y Otras Tecnologías', 'Cosméticos, Aseo, Plaguicidas e Higiene Doméstica'] },
        { titulo: 'Transversales', icono: 'ShieldCheck', nodos: ['Operaciones Sanitarias', 'Responsabilidad Sanitaria'] },
        { titulo: 'Oficinas', icono: 'Building2', nodos: ['Laboratorios y Control de Calidad', 'Atención al Ciudadano', 'Asuntos Internacionales'] },
        { titulo: 'Asesoría', icono: 'Users', nodos: ['Comisión Revisora', 'Comités de gerencia y control interno'] },
      ],
    },
    secciones: [
      {
        titulo: 'Naturaleza y funciones',
        parrafos: [
          'Según el **Decreto 2078 de 2012**, el INVIMA es un **establecimiento público del orden nacional**, de carácter **científico y tecnológico**, con personería jurídica, autonomía administrativa y patrimonio independiente, **adscrito al Ministerio de Salud y Protección Social**, con jurisdicción en todo el territorio y sede en Bogotá. Entre sus funciones (art. 4) están: ejercer **inspección, vigilancia y control** a los establecimientos productores y comercializadores de los productos de su competencia, sin perjuicio de las funciones de las entidades territoriales; **certificar buenas prácticas** y **expedir los registros sanitarios**, así como su renovación, ampliación, modificación y cancelación; e identificar infracciones, adelantar investigaciones y aplicar **medidas sanitarias y sanciones** conforme a la Ley 9 de 1979.',
        ],
      },
      {
        titulo: 'La estructura que importa al área regulatoria',
        parrafos: [
          'El **artículo 8** define la estructura. Las **direcciones misionales** son: Medicamentos y Productos Biológicos; Alimentos y Bebidas; Dispositivos Médicos y Otras Tecnologías; Cosméticos, Aseo, Plaguicidas y Productos de Higiene Doméstica; **Operaciones Sanitarias**, que coordina acciones de inspección y la aplicación de medidas sanitarias de seguridad; y **Responsabilidad Sanitaria**, a cargo de los procesos sancionatorios. Dependen de la Dirección General oficinas clave como la de **Laboratorios y Control de Calidad**, la de **Atención al Ciudadano** (que hoy verifica los trámites radicados en la Oficina Virtual) y la de **Asuntos Internacionales**. Entre los órganos de asesoría y coordinación está la **Comisión Revisora**.',
          'Para el día a día: los trámites de registro y modificación de medicamentos los resuelve la **Dirección de Medicamentos y Productos Biológicos**; las visitas de certificación de buenas prácticas también se gestionan allí; una medida sanitaria en una inspección puede venir de **Operaciones Sanitarias**; y un proceso sancionatorio lo adelanta **Responsabilidad Sanitaria**. Cada uno tiene sus propios términos y canales.',
        ],
      },
      {
        titulo: 'Los servicios que más se usan',
        parrafos: [
          'La **Oficina Virtual** para radicar trámites; las **consultas públicas** de registros sanitarios, CUM y documentos emitidos; el **normograma** con la compilación jurídica vigente; los canales de **PQRSD** y la atención al ciudadano; y la publicación de **actas de la Comisión Revisora**, alertas sanitarias y guías. Tenerlos organizados en una ficha interna ahorra horas cada semana.',
        ],
      },
    ],
    caso: {
      titulo: 'La notificación de un proceso sancionatorio',
      contexto: 'Tu empresa recibe un auto de apertura de investigación por un incumplimiento detectado en una visita. El analista quiere responder a la Dirección de Medicamentos, que maneja sus trámites.',
      pregunta: '¿Qué le indicas?',
      opciones: [
        { texto: 'Responder a la Dirección de Medicamentos, como siempre.', correcta: false, retro: 'Los procesos sancionatorios los adelanta la Dirección de Responsabilidad Sanitaria, con su propio procedimiento y términos.' },
        { texto: 'Identificar la dependencia que expidió el auto (en sancionatorios, Responsabilidad Sanitaria), sus términos y presentar los descargos ante ella, con apoyo legal.', correcta: true, retro: 'Correcto. Cada dependencia tiene su procedimiento; responder a la equivocada pone en riesgo la defensa.' },
        { texto: 'Esperar a la siguiente visita para explicar el caso.', correcta: false, retro: 'Los términos del proceso corren desde la notificación del auto.' },
      ],
    },
    errores: [
      { error: 'Tratar al INVIMA como una sola ventanilla.', correccion: 'Identifica la dirección o la oficina que adelanta cada actuación.' },
      { error: 'Desconocer el papel de Operaciones Sanitarias y Responsabilidad Sanitaria.', correccion: 'Inclúyelas en el mapa: aplican medidas y adelantan sancionatorios.' },
      { error: 'No usar el normograma.', correccion: 'Consulta la compilación jurídica del INVIMA para conocer la norma vigente.' },
    ],
    comprueba: [
      { pregunta: '¿Cuál es la naturaleza jurídica del INVIMA?', respuesta: 'Establecimiento público del orden nacional, de carácter científico y tecnológico, adscrito al Ministerio de Salud y Protección Social.' },
      { pregunta: 'Nombra las direcciones misionales del INVIMA.', respuesta: 'Medicamentos y Productos Biológicos; Alimentos y Bebidas; Dispositivos Médicos y Otras Tecnologías; Cosméticos, Aseo, Plaguicidas y Productos de Higiene Doméstica; Operaciones Sanitarias; Responsabilidad Sanitaria.' },
      { pregunta: '¿Qué tipo de órgano es la Comisión Revisora?', respuesta: 'Un órgano de asesoría y coordinación del INVIMA.' },
    ],
    resumen: [
      'El INVIMA es un **establecimiento público científico y tecnológico** adscrito al Ministerio de Salud.',
      'Sus **direcciones** se organizan por tipo de producto y por funciones de **operaciones** y **responsabilidad sanitaria**.',
      'La **Comisión Revisora** lo asesora técnicamente.',
    ],
    referencias: [R.decreto2078, R.normograma, R.ley9],
    keywords: ['invima qué es', 'funciones del invima', 'estructura del invima', 'decreto 2078 de 2012', 'direcciones del invima'],
  },
  {
    titulo: 'La Comisión Revisora y sus salas especializadas (incluida la Sala Especializada de Medicamentos)',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: 'El concepto que decide',
      texto: 'Un laboratorio quiere registrar un medicamento con una molécula que nunca se ha comercializado en Colombia. Antes de cualquier decisión sobre el registro, la molécula debe pasar por la **evaluación farmacológica**, y el concepto técnico lo emite una sala especializada de la **Comisión Revisora**. Ese concepto, publicado en un acta, puede definir si el producto llega al mercado, con qué indicaciones y con qué condiciones. Saber leer y usar las actas es una competencia central del área regulatoria.',
    },
    objetivos: [
      'Explicar qué es la Comisión Revisora y el papel de sus salas especializadas.',
      'Diferenciar los medicamentos contenidos en normas farmacológicas de los que requieren evaluación farmacológica.',
      'Consultar las actas y formatos de las salas en las páginas del INVIMA.',
    ],
    conceptos: [
      { icono: 'Users', termino: 'Comisión Revisora', definicion: 'Órgano de asesoría del INVIMA que, a través de salas especializadas, emite conceptos técnicos sobre productos y sus condiciones de uso.' },
      { icono: 'Microscope', termino: 'Evaluación farmacológica', definicion: 'Evaluación de la eficacia y la seguridad que exige un medicamento nuevo; los contenidos en normas farmacológicas solo requieren evaluación farmacéutica y legal (art. 20 del Decreto 677 de 1995).' },
      { icono: 'FileText', termino: 'Acta', definicion: 'Documento público en el que la sala registra sus conceptos, numerados por asunto.' },
    ],
    mapa: {
      centro: 'Comisión Revisora',
      ramas: [
        { titulo: 'Salas de medicamentos', icono: 'Pill', nodos: ['Medicamentos de síntesis química y biológicos', 'Fitoterapéuticos y suplementos dietarios', 'Dispositivos y productos varios'] },
        { titulo: 'Qué conceptúa', icono: 'Microscope', nodos: ['Evaluación farmacológica', 'Indicaciones y condiciones', 'Clasificación de productos'] },
        { titulo: 'Dónde se consulta', icono: 'Search', nodos: ['Actas publicadas', 'Formatos de solicitud', 'Listados (plantas, ingredientes)'] },
        { titulo: 'Cómo se usa', icono: 'Target', nodos: ['Antecedentes de una molécula', 'Soporte de trámites', 'Estrategia regulatoria'] },
      ],
    },
    secciones: [
      {
        titulo: 'Qué es y qué hace',
        parrafos: [
          'El **Decreto 2078 de 2012** incluye a la **Comisión Revisora** entre los órganos de asesoría y coordinación del INVIMA. Funciona por **salas especializadas** que emiten conceptos técnicos sobre los productos. En medicamentos, el INVIMA publica hoy, entre otras, las páginas de la **Sala Especializada de Medicamentos de Síntesis Química y Biológica** y de la **Sala Especializada de Productos Fitoterapéuticos y Suplementos Dietarios (SEPFSD)**, con sus actas, formatos de solicitud y listados (por ejemplo, el de plantas medicinales aceptadas con fines terapéuticos).',
          'El **Decreto 677 de 1995** distingue dos situaciones. Si el medicamento está **contenido en las normas farmacológicas** (los principios activos y condiciones ya aceptados), el registro requiere **evaluación farmacéutica y evaluación legal** (art. 20). Si es un **medicamento nuevo**, requiere además la **evaluación farmacológica**, que conceptúa la sala. El **Decreto 1782 de 2014** asigna también a la sala especializada la evaluación farmacológica de los **biológicos**, por cualquiera de sus tres rutas.',
        ],
      },
      {
        titulo: 'Cómo se leen y se usan las actas',
        parrafos: [
          'Cada acta se organiza por **numerales**: el asunto (producto, molécula o consulta), los antecedentes, la solicitud y el **concepto** de la sala, que puede aprobar, negar o requerir información, y a veces fija condiciones (indicaciones, contraindicaciones, advertencias, condición de venta). Para usar un concepto como soporte, cita el **número del acta, la fecha y el numeral**, y verifica que no haya un concepto posterior que lo modifique.',
          'Las actas sirven más allá de los trámites propios: muestran el **criterio técnico** de la autoridad sobre una molécula, una combinación o un tipo de producto, y son una de las fuentes más valiosas de la **inteligencia regulatoria**. Antes de diseñar un producto o una estrategia, busca los antecedentes en las actas.',
        ],
      },
    ],
    caso: {
      titulo: 'Una combinación nueva',
      contexto: 'Desarrollo propone una combinación de dos principios activos que existen por separado en el mercado colombiano, pero que nunca se han registrado juntos en esa proporción.',
      pregunta: '¿Qué debe revisar primero asuntos regulatorios?',
      opciones: [
        { texto: 'Nada especial: si cada principio activo está aprobado, la combinación también.', correcta: false, retro: 'Una combinación nueva puede no estar contenida en las normas farmacológicas y requerir evaluación farmacológica.' },
        { texto: 'Si la combinación está contenida en las normas farmacológicas o tiene antecedentes en actas; si no, prever la evaluación farmacológica ante la sala especializada.', correcta: true, retro: 'Correcto. La respuesta define la ruta, la evidencia y los tiempos del proyecto.' },
        { texto: 'Radicar directamente el registro y esperar el requerimiento.', correcta: false, retro: 'Sin definir la ruta, el trámite puede tardar mucho más o negarse.' },
      ],
    },
    errores: [
      { error: 'Citar un concepto sin acta, fecha ni numeral.', correccion: 'Cita siempre la referencia completa y verifica que no haya un concepto posterior.' },
      { error: 'Suponer que una molécula aprobada en otro país está en normas farmacológicas.', correccion: 'Verifica su inclusión en Colombia; si no está, requiere evaluación farmacológica.' },
      { error: 'Consultar las actas solo cuando hay un problema.', correccion: 'Revísalas periódicamente como parte de la inteligencia regulatoria.' },
    ],
    comprueba: [
      { pregunta: '¿Qué evaluaciones requiere un medicamento contenido en normas farmacológicas?', respuesta: 'Evaluación farmacéutica y evaluación legal (art. 20 del Decreto 677 de 1995).' },
      { pregunta: '¿Qué agrega un medicamento nuevo?', respuesta: 'La evaluación farmacológica, que conceptúa la sala especializada de la Comisión Revisora.' },
      { pregunta: '¿Qué datos se citan al usar un concepto de la sala?', respuesta: 'El número del acta, la fecha y el numeral.' },
    ],
    resumen: [
      'La **Comisión Revisora** asesora al INVIMA mediante **salas especializadas**.',
      'Lo contenido en **normas farmacológicas** requiere evaluación **farmacéutica y legal**; lo **nuevo**, además, **farmacológica**.',
      'Las **actas** son soporte de trámites y fuente de **inteligencia regulatoria**.',
    ],
    referencias: [R.decreto2078, R.decreto677, R.decreto1782, R.salaMedicamentos, R.salaFitoterapeuticos],
    keywords: ['comisión revisora invima', 'sala especializada de medicamentos', 'actas comisión revisora', 'normas farmacológicas invima', 'evaluación farmacológica medicamentos nuevos'],
  },
  {
    titulo: 'Secretarías de salud, Supersalud y SIC en la vigilancia de productos farmacéuticos',
    unidad: UNIDAD,
    duracion: 25,
    gancho: {
      titulo: 'El decomiso en la droguería',
      texto: 'Una secretaría de salud decomisa en una droguería unidades de un producto de tu empresa con una etiqueta distinta a la aprobada. ¿Es un lote anterior a una modificación aprobada? ¿Una falsificación? ¿Un incumplimiento propio? La respuesta cambia todo: la acción, el destinatario y el plazo. Para responder bien, hay que entender qué vigilan las **secretarías de salud**, la **Superintendencia Nacional de Salud** y la **Superintendencia de Industria y Comercio**.',
    },
    objetivos: [
      'Describir el papel de las secretarías de salud en la vigilancia de la distribución y dispensación.',
      'Diferenciar las funciones de la Superintendencia Nacional de Salud y de la Superintendencia de Industria y Comercio.',
      'Aplicar un método de respuesta ante una actuación de una autoridad territorial.',
    ],
    conceptos: [
      { icono: 'Building2', termino: 'Entidades territoriales de salud', definicion: 'Secretarías departamentales y distritales que ejercen IVC sobre droguerías, farmacias-droguerías, depósitos y servicios farmacéuticos.' },
      { icono: 'Users', termino: 'Superintendencia Nacional de Salud', definicion: 'Autoridad que vigila a los actores del sistema de salud, como las entidades promotoras y las instituciones prestadoras.' },
      { icono: 'Scale', termino: 'Superintendencia de Industria y Comercio', definicion: 'Autoridad de protección al consumidor, competencia y propiedad industrial; sanciona el incumplimiento del régimen de precios de medicamentos.' },
    ],
    mapa: {
      centro: 'Vigilancia más allá del INVIMA',
      ramas: [
        { titulo: 'Secretarías de salud', icono: 'Building2', nodos: ['Droguerías y farmacias', 'Productos sin registro o vencidos', 'Control especial'] },
        { titulo: 'Supersalud', icono: 'Users', nodos: ['EPS e IPS', 'Aseguramiento y prestación', 'No regula el registro'] },
        { titulo: 'SIC', icono: 'Scale', nodos: ['Consumidor y publicidad engañosa', 'Competencia', 'Sanciones del régimen de precios'] },
        { titulo: 'Respuesta', icono: 'ClipboardList', nodos: ['Autoridad competente', 'Trazabilidad del lote', 'Plazos del procedimiento'] },
      ],
    },
    secciones: [
      {
        titulo: 'Las secretarías de salud',
        parrafos: [
          'El Decreto 2078 de 2012 asigna al INVIMA la inspección, vigilancia y control de productores y comercializadores **sin perjuicio de las funciones de las entidades territoriales**. En la práctica, las **secretarías de salud** departamentales y distritales vigilan la **cadena de distribución y dispensación**: droguerías, farmacias-droguerías, depósitos y servicios farmacéuticos. Verifican condiciones de almacenamiento, productos sin registro, vencidos o alterados y el manejo de los medicamentos de control especial, y actúan como nodos de la red de farmacovigilancia.',
          'Las secretarías también participan en el control de la publicidad: la Resolución 1896 de 2023 prevé que el INVIMA ejerza el control posterior de la publicidad de venta libre **en coordinación con las entidades territoriales de salud**, según sus competencias.',
        ],
      },
      {
        titulo: 'Supersalud y SIC',
        parrafos: [
          'La **Superintendencia Nacional de Salud** vigila a los actores del **aseguramiento y la prestación**: entidades promotoras de salud, instituciones prestadoras y demás vigilados del sistema. No otorga registros sanitarios ni vigila directamente a los fabricantes, pero sus actuaciones sobre acceso, entrega de medicamentos o contratación pueden afectar a la industria.',
          'La **Superintendencia de Industria y Comercio** protege al **consumidor** (incluida la publicidad engañosa) y la **libre competencia**, y administra la **propiedad industrial** (marcas y patentes). En medicamentos tiene un papel concreto: el incumplimiento del régimen de precios está sujeto a multas y sanciones a cargo de la SIC, conforme al **artículo 132 de la Ley 1438 de 2011**, como lo recuerdan las circulares de la Comisión de Precios. La SIC hace además la **abogacía de la competencia** sobre los proyectos de regulación de precios.',
        ],
      },
      {
        titulo: 'Cómo responder a una actuación territorial',
        parrafos: [
          'Ante un decomiso como el del ejemplo: identifica la **autoridad que actuó** (la secretaría) y los **plazos** de su procedimiento; reconstruye la **trazabilidad** del lote (fecha de fabricación, fecha de aprobación de la modificación, distribución y si se permitía agotar existencias); determina si es un **lote anterior**, una **falsificación** (que exige coordinar con el INVIMA una alerta) o un **incumplimiento propio** (que exige una acción correctiva); y responde **por escrito** a la autoridad que actuó, con soportes. La competencia sobre el establecimiento es de la secretaría; la competencia sobre el registro y el fabricante, del INVIMA.',
        ],
      },
    ],
    caso: {
      titulo: 'Etiqueta antigua o falsificación',
      contexto: 'El lote decomisado tiene la etiqueta anterior a una modificación aprobada hace ocho meses. La trazabilidad muestra que ese lote se fabricó antes de la aprobación y se distribuyó un mes después.',
      pregunta: '¿Qué conclusión y respuesta corresponden?',
      opciones: [
        { texto: 'Es una falsificación; hay que pedir una alerta sanitaria.', correcta: false, retro: 'La trazabilidad indica un lote legítimo anterior a la modificación, no una falsificación.' },
        { texto: 'Es un lote anterior a la modificación; se responde a la secretaría con la trazabilidad y el acto de aprobación, verificando si estaba permitido agotar existencias.', correcta: true, retro: 'Correcto. La respuesta va a la autoridad que actuó, con los soportes que explican el caso.' },
        { texto: 'No hace falta responder: el INVIMA ya aprobó la modificación.', correcta: false, retro: 'La actuación es de la secretaría y tiene su propio procedimiento y plazos.' },
      ],
    },
    errores: [
      { error: 'Responder al INVIMA una actuación de una secretaría.', correccion: 'Responde a la autoridad que actuó, dentro de su procedimiento.' },
      { error: 'Responder sin trazabilidad del lote.', correccion: 'Reconstruye fabricación, aprobación y distribución antes de responder.' },
      { error: 'Olvidar a la SIC en temas de precios y publicidad.', correccion: 'Inclúyela en el análisis de riesgos comerciales.' },
    ],
    comprueba: [
      { pregunta: '¿Qué vigilan las secretarías de salud?', respuesta: 'La cadena de distribución y dispensación: droguerías, farmacias-droguerías, depósitos y servicios farmacéuticos.' },
      { pregunta: '¿Qué vigila la Superintendencia Nacional de Salud?', respuesta: 'A los actores del aseguramiento y la prestación del sistema de salud.' },
      { pregunta: '¿Qué norma prevé las sanciones de la SIC por incumplir el régimen de precios?', respuesta: 'El artículo 132 de la Ley 1438 de 2011.' },
    ],
    resumen: [
      'Las **secretarías** vigilan la **distribución y dispensación** y apoyan el control de la publicidad.',
      'La **Supersalud** vigila el **sistema**; la **SIC**, consumidor, competencia, propiedad industrial y **precios**.',
      'Responder bien exige **autoridad correcta**, **trazabilidad** y **plazos**.',
    ],
    referencias: [R.decreto2078, R.res1896, R.ley1438, R.circular16],
    keywords: ['secretarías de salud vigilancia droguerías', 'supersalud funciones', 'sic precios de medicamentos', 'superintendencia de industria y comercio medicamentos', 'inspección vigilancia y control droguerías'],
  },
  {
    titulo: 'INVIMA como Autoridad Reguladora Nacional de Referencia Regional (nivel IV OPS)',
    unidad: UNIDAD,
    duracion: 25,
    gancho: {
      titulo: 'Una de ocho',
      texto: 'En las Américas, solo ocho autoridades sanitarias tienen la certificación de la OPS como **Autoridad Reguladora Nacional de Referencia Regional (ARNr) de nivel IV**, y el INVIMA es una de ellas. No es un adorno: significa que sus funciones regulatorias se evaluaron como competentes y eficientes, y abre puertas a la cooperación y al reconocimiento de sus decisiones por otros países. Para un exportador colombiano, puede ser un argumento comercial.',
    },
    objetivos: [
      'Explicar qué significa que el INVIMA sea ARN de referencia regional de nivel IV de la OPS.',
      'Identificar las autoridades con las que el INVIMA coopera en ese marco.',
      'Reconocer las implicaciones para la industria: reconocimiento, reliance y exportaciones.',
    ],
    conceptos: [
      { icono: 'Award', termino: 'ARN de referencia regional (ARNr)', definicion: 'Autoridad reguladora que la OPS certifica como competente y eficiente en las funciones de regulación recomendadas para garantizar la eficacia, seguridad y calidad de los medicamentos.' },
      { icono: 'Globe', termino: 'Cooperación entre ARNr', definicion: 'Acuerdos entre autoridades de referencia de la región para compartir información y avanzar en el reconocimiento de sus acciones regulatorias.' },
      { icono: 'Shuffle', termino: 'Reconocimiento', definicion: 'Aceptación por un país de las decisiones regulatorias de otra autoridad, total o parcialmente, dentro de su marco legal.' },
    ],
    mapa: {
      centro: 'INVIMA como ARNr nivel IV',
      ramas: [
        { titulo: 'Qué es', icono: 'Award', nodos: ['Certificación de la OPS', 'Funciones regulatorias evaluadas', 'Una de ocho en las Américas'] },
        { titulo: 'Con quién', icono: 'Globe', nodos: ['ANMAT, ANVISA, ISP', 'CECMED, COFEPRIS', 'FDA y Health Canada en acuerdos'] },
        { titulo: 'Qué permite', icono: 'Shuffle', nodos: ['Cooperación técnica', 'Reconocimiento de decisiones', 'Apoyo a otras autoridades'] },
        { titulo: 'Para la industria', icono: 'Factory', nodos: ['Argumento exportador', 'Reliance en otros países', 'Exigencia sostenida'] },
      ],
    },
    secciones: [
      {
        titulo: 'Qué significa la certificación',
        parrafos: [
          'La página de cooperación internacional del INVIMA explica que el instituto es **una de las 8 agencias certificadas por la OPS como Autoridad Reguladora Nacional de Referencia Regional (ARNr) nivel IV**, entendidas como autoridades **competentes y eficientes** en el desempeño de las funciones de regulación sanitaria recomendadas por la OPS/OMS para garantizar la eficacia, seguridad y calidad de los medicamentos. Esa condición sostiene el papel del INVIMA como apoyo técnico de otras autoridades de la región.',
          'El INVIMA describe además los acuerdos entre las ARNr: el compromiso de confidencialidad y trabajo conjunto entre **ANMAT (Argentina), ANVISA (Brasil), ISP (Chile), INVIMA (Colombia) y CECMED (Cuba)**, al que luego ingresó la **COFEPRIS** (México), con el propósito de avanzar hacia la homologación y el **reconocimiento de sus acciones reguladoras**; y acuerdos con la **FDA** y **Health Canada** para la presencia de observadores en las reuniones entre ARNr.',
        ],
      },
      {
        titulo: 'Implicaciones para la industria',
        parrafos: [
          'Para el exportador, la certificación del INVIMA es un **argumento**: varios países de la región reconocen o se apoyan en decisiones de las ARNr para sus propios trámites, y el INVIMA cita como ejemplos de difusión el reconocimiento de registros de ARNr en **Ecuador y El Salvador**. Para el importador, el marco de cooperación anticipa una tendencia: más **reliance** y más convergencia técnica, que verás en la unidad 5.',
          'La certificación también implica **exigencia**: una autoridad de referencia debe sostener su nivel, lo que se traduce en estándares técnicos altos para los productos que evalúa y en procesos cada vez más alineados con las referencias internacionales.',
        ],
      },
    ],
    caso: {
      titulo: 'Exportar a la región',
      contexto: 'Un laboratorio colombiano quiere exportar un medicamento a un país centroamericano que reconoce decisiones de autoridades de referencia regional.',
      pregunta: '¿Qué valor tiene el registro del INVIMA en esa estrategia?',
      opciones: [
        { texto: 'Ninguno: cada país evalúa todo desde cero.', correcta: false, retro: 'Algunos países reconocen o se apoyan en decisiones de las ARNr dentro de su marco legal.' },
        { texto: 'Puede facilitar el trámite si el país destino reconoce decisiones de ARNr; hay que verificar su norma y preparar los documentos que exija (por ejemplo, certificados apostillados del INVIMA).', correcta: true, retro: 'Correcto. El reconocimiento depende de la norma del país destino; el registro del INVIMA es el punto de partida.' },
        { texto: 'Basta con enviar copia del registro colombiano.', correcta: false, retro: 'Cada país define qué documentos y procedimiento exige, incluso cuando reconoce decisiones de otras autoridades.' },
      ],
    },
    errores: [
      { error: 'Pensar que la certificación del INVIMA vale automáticamente en otros países.', correccion: 'El efecto depende de la norma de cada país destino.' },
      { error: 'Confundir ARNr con miembro de la ICH.', correccion: 'Son marcos distintos: el INVIMA es ARNr de la OPS y observador de la ICH.' },
      { error: 'Ignorar el contexto regional en la estrategia de exportación.', correccion: 'Evalúa los mecanismos de reconocimiento de cada mercado.' },
    ],
    comprueba: [
      { pregunta: '¿Cuántas agencias tienen la certificación de ARNr nivel IV de la OPS, según el INVIMA?', respuesta: 'Ocho, entre ellas el INVIMA.' },
      { pregunta: 'Nombra tres autoridades del acuerdo entre ARNr.', respuesta: 'Por ejemplo: ANMAT, ANVISA, ISP, CECMED o COFEPRIS.' },
      { pregunta: '¿Qué ejemplos de reconocimiento de registros de ARNr cita el INVIMA?', respuesta: 'Ecuador y El Salvador.' },
    ],
    resumen: [
      'El INVIMA es **una de las 8 ARNr nivel IV** certificadas por la OPS.',
      'Coopera con **ANMAT, ANVISA, ISP, CECMED y COFEPRIS**, con acuerdos que incluyen a **FDA y Health Canada**.',
      'Para la industria: **argumento exportador**, tendencia al **reliance** y **exigencia** técnica.',
    ],
    referencias: [R.cooperacion, R.reliance],
    keywords: ['invima autoridad de referencia regional', 'arn nivel iv ops', 'invima ops certificación', 'autoridades reguladoras de referencia américas', 'invima nivel iv'],
  },
  {
    titulo: 'Caso: búsqueda de un concepto de la Comisión Revisora para soportar un trámite',
    unidad: UNIDAD,
    duracion: 40,
    gancho: {
      titulo: 'El antecedente que nadie buscó',
      texto: 'Un laboratorio radicó un registro de suplemento dietario con un ingrediente que, años atrás, una sala de la Comisión Revisora había considerado no aceptable para esa categoría. El trámite terminó negado y la empresa perdió meses. La información estaba publicada en un acta. En este caso vas a buscar, leer y usar un concepto de la Comisión Revisora antes de radicar, con método.',
    },
    objetivos: [
      'Buscar conceptos de la Comisión Revisora en las páginas y actas del INVIMA.',
      'Leer un concepto: asunto, antecedentes, decisión y condiciones.',
      'Usar el concepto para decidir la ruta y soportar el trámite, o para preparar una consulta a la sala.',
    ],
    conceptos: [
      { icono: 'Search', termino: 'Búsqueda de antecedentes', definicion: 'Revisión sistemática de actas, listados y conceptos previos sobre una molécula, ingrediente o tipo de producto.' },
      { icono: 'FileText', termino: 'Numeral del acta', definicion: 'Unidad del acta que contiene un asunto y su concepto; es la referencia que se cita.' },
      { icono: 'ClipboardCheck', termino: 'Solicitud a la sala', definicion: 'Petición formal de concepto con el formato definido por el INVIMA para cada sala.' },
    ],
    mapa: {
      centro: 'Concepto de la Comisión Revisora',
      ramas: [
        { titulo: 'Buscar', icono: 'Search', nodos: ['Página de la sala', 'Actas por año', 'Listados vigentes'] },
        { titulo: 'Leer', icono: 'BookOpen', nodos: ['Asunto y antecedentes', 'Concepto', 'Condiciones y fecha'] },
        { titulo: 'Verificar', icono: 'CheckCircle2', nodos: ['Conceptos posteriores', 'Normas nuevas', 'Aplicabilidad al caso'] },
        { titulo: 'Usar', icono: 'Target', nodos: ['Decidir la ruta', 'Citar en el trámite', 'Preparar consulta'] },
      ],
    },
    secciones: [
      {
        titulo: 'Paso a paso',
        parrafos: [
          '**Paso 1, define la pregunta.** Por ejemplo: «¿Es aceptable el ingrediente X en un suplemento dietario?» o «¿Hay antecedentes de evaluación farmacológica de la molécula Y?». **Paso 2, ubica la sala.** Para suplementos y fitoterapéuticos, la página de la **Sala Especializada de Productos Fitoterapéuticos y Suplementos Dietarios** publica formatos, listados (como el de plantas medicinales aceptadas) y actas por año; para medicamentos de síntesis y biológicos, la de la **Sala Especializada de Medicamentos de Síntesis Química y Biológica**.',
          '**Paso 3, busca.** Revisa los listados vigentes y busca en las actas por el nombre del ingrediente o de la molécula, sus sinónimos y su denominación común. **Paso 4, lee.** Identifica el numeral, el asunto, los antecedentes, el concepto y sus condiciones, y anota acta, fecha y numeral. **Paso 5, verifica.** Busca si hay conceptos posteriores o normas nuevas que lo modifiquen, y si el caso analizado es realmente equivalente al tuyo.',
        ],
      },
      {
        titulo: 'Usar el resultado',
        parrafos: [
          'Con el antecedente en la mano, decide. Si el concepto es **favorable** y aplicable, cítalo en el trámite como soporte. Si es **desfavorable**, cambia el diseño del producto o su categoría, o prepara argumentos y evidencia nueva. Si **no hay antecedentes**, evalúa presentar una **solicitud de concepto** a la sala con el formato que el INVIMA define para ella (la página de la SEPFSD publica, por ejemplo, formatos para solicitudes relacionadas con suplementos dietarios y con fitoterapéuticos) antes de comprometer el registro.',
          'Documenta todo en una nota de una página: pregunta, fuentes revisadas, antecedentes encontrados con su referencia, conclusión, riesgo y recomendación. Esa nota es la evidencia de una decisión regulatoria informada.',
        ],
      },
    ],
    caso: {
      titulo: 'Sin antecedentes',
      contexto: 'Buscas en listados y actas un ingrediente novedoso para un suplemento dietario y no encuentras ningún antecedente. Mercadeo quiere radicar el registro la próxima semana.',
      pregunta: '¿Qué recomiendas?',
      opciones: [
        { texto: 'Radicar: si no hay negación previa, se entiende aceptado.', correcta: false, retro: 'La ausencia de antecedentes no equivale a aceptación; el ingrediente puede requerir evaluación.' },
        { texto: 'Evaluar una solicitud de concepto a la sala con el formato correspondiente antes de radicar, y ajustar el cronograma con ese tiempo.', correcta: true, retro: 'Correcto. Un concepto previo reduce el riesgo de negación y orienta el diseño del producto.' },
        { texto: 'Cambiar el nombre del ingrediente en la fórmula para evitar preguntas.', correcta: false, retro: 'La información presentada debe ser veraz; esa práctica expone a sanciones.' },
      ],
    },
    errores: [
      { error: 'Radicar sin buscar antecedentes.', correccion: 'Busca en listados y actas antes de definir el producto o la ruta.' },
      { error: 'Buscar solo por el nombre comercial.', correccion: 'Usa denominación común, sinónimos y nombres químicos o botánicos.' },
      { error: 'No documentar la búsqueda.', correccion: 'Deja una nota con fuentes, referencias, conclusión y recomendación.' },
    ],
    comprueba: [
      { pregunta: '¿Qué datos se anotan de un concepto encontrado?', respuesta: 'Acta, fecha y numeral, asunto, concepto y condiciones.' },
      { pregunta: '¿Qué haces si no hay antecedentes?', respuesta: 'Evaluar una solicitud de concepto a la sala con su formato antes de radicar.' },
      { pregunta: '¿Por qué verificar conceptos posteriores?', respuesta: 'Porque un concepto puede haber sido modificado por otro posterior o por una norma nueva.' },
    ],
    resumen: [
      'Busca antecedentes en **listados y actas** de la sala correspondiente.',
      'Lee el **numeral** completo y verifica que siga **vigente** y sea **aplicable**.',
      'Usa el resultado para **decidir la ruta**, **citar** o **consultar** a la sala, y documéntalo.',
    ],
    referencias: [R.salaFitoterapeuticos, R.salaMedicamentos, R.decreto3249, R.decreto677],
    keywords: ['concepto comisión revisora', 'buscar actas invima', 'sala especializada fitoterapéuticos suplementos dietarios', 'consulta a la sala especializada invima', 'listado de plantas medicinales aceptadas'],
  },
];
