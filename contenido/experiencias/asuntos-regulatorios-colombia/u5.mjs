/**
 * Unidad 5. Armonización internacional, estrategia e inteligencia
 * regulatoria (6 clases).
 */
import { R } from './refs.mjs';

const UNIDAD = 'Unidad 5. Armonización internacional, estrategia e inteligencia regulatoria';

export default [
  {
    titulo: 'Introducción a la unidad: Colombia en el contexto regulatorio global',
    unidad: UNIDAD,
    duracion: 20,
    gancho: {
      titulo: 'El mismo dossier, muchos países',
      texto: 'Una multinacional prepara un único dossier técnico para registrar su medicamento en treinta países. Si cada autoridad pidiera formatos, estudios y estándares distintos, el producto tardaría años en llegar a algunos mercados. La **armonización** busca lo contrario: requisitos técnicos comunes, inspecciones confiables entre autoridades y decisiones que otros pueden aprovechar. Colombia participa en ese mapa con una posición propia, y conocerla cambia la forma de planear un registro.',
    },
    objetivos: [
      'Explicar qué es la armonización regulatoria y por qué importa a Colombia.',
      'Ubicar al INVIMA en los principales foros: ICH, PIC/S, OPS y la red de autoridades de referencia.',
      'Anticipar cómo la convergencia internacional influye en la estrategia y la inteligencia regulatoria.',
    ],
    conceptos: [
      { icono: 'Globe', termino: 'Armonización', definicion: 'Adopción de requisitos técnicos comunes entre autoridades, como las guías de la ICH.' },
      { icono: 'Shuffle', termino: 'Convergencia', definicion: 'Acercamiento progresivo de normas y prácticas regulatorias de distintos países, sin necesidad de normas idénticas.' },
      { icono: 'Users', termino: 'Reliance', definicion: 'Uso por una autoridad de las evaluaciones de otra autoridad confiable para tomar su propia decisión, de la que sigue siendo responsable.' },
    ],
    mapa: {
      centro: 'Colombia en el mapa global',
      ramas: [
        { titulo: 'ICH', icono: 'BookOpen', nodos: ['Guías técnicas armonizadas', 'INVIMA observador desde 2017', 'CTD y calidad'] },
        { titulo: 'PIC/S', icono: 'Factory', nodos: ['Cooperación en inspecciones de BPM', 'Colombia no es miembro', 'Referencia para la industria'] },
        { titulo: 'OPS', icono: 'Award', nodos: ['INVIMA ARNr nivel IV', 'Red PARF', 'Principios de reliance'] },
        { titulo: 'Para la empresa', icono: 'Target', nodos: ['Dossier reutilizable', 'Estrategia regional', 'Inteligencia regulatoria'] },
      ],
    },
    secciones: [
      {
        titulo: 'Dónde está Colombia',
        parrafos: [
          'El INVIMA participa como **observador de la ICH desde abril de 2017**, según su página de cooperación internacional, y figura en la lista oficial de observadores de esa organización. Es **una de las ocho autoridades certificadas por la OPS como Autoridad Reguladora Nacional de Referencia Regional de nivel IV**, y forma parte de acuerdos con otras autoridades de referencia de la región. En **PIC/S**, el esquema de cooperación en inspecciones de buenas prácticas, Colombia **no figura entre los miembros**; el INVIMA ha intercambiado información sobre experiencias de ingreso, como la de México.',
          'Esa posición define oportunidades: las guías ICH orientan lo que el INVIMA espera en calidad y en el formato de los expedientes; el reconocimiento regional facilita la cooperación; y los mecanismos de **reliance** abren rutas más eficientes, siempre dentro del marco legal colombiano.',
        ],
      },
      {
        titulo: 'Qué verás en la unidad',
        parrafos: [
          'La clase 5.2 explica la **ICH** y **PIC/S**; la 5.3, la **OPS**, la **Red PARF** y los principios de **reliance**. La 5.4 baja todo a la **estrategia regulatoria** de un portafolio y un lanzamiento; la 5.5 enseña a montar la **inteligencia regulatoria** del área; y la 5.6 integra el curso en un caso: el lanzamiento de un **biosimilar** en Colombia.',
        ],
      },
    ],
    caso: {
      titulo: 'El dossier de la casa matriz',
      contexto: 'Una filial colombiana recibe de su casa matriz un dossier en formato CTD preparado para la Unión Europea, y el gerente pregunta si sirve tal cual para el INVIMA.',
      pregunta: '¿Qué respondes?',
      opciones: [
        { texto: 'Sí, porque Colombia es miembro pleno de la ICH.', correcta: false, retro: 'El INVIMA es observador de la ICH; el dossier europeo es una buena base, pero debe adaptarse a los requisitos colombianos.' },
        { texto: 'Es una base valiosa por estar en formato armonizado, pero hay que adaptarlo a los requisitos colombianos (documentos legales, normas farmacológicas, etiquetado, apostilla y traducción) y verificar la ruta aplicable.', correcta: true, retro: 'Correcto. La armonización reduce el trabajo, pero no elimina los requisitos nacionales.' },
        { texto: 'No sirve: Colombia exige un formato totalmente propio.', correcta: false, retro: 'El formato armonizado se aprovecha; lo que cambia son los requisitos nacionales.' },
      ],
    },
    errores: [
      { error: 'Suponer que Colombia es miembro de PIC/S o miembro pleno de la ICH.', correccion: 'El INVIMA es observador de la ICH y Colombia no figura entre los miembros de PIC/S.' },
      { error: 'Presentar un dossier extranjero sin adaptarlo.', correccion: 'Adapta documentos legales, etiquetado y requisitos nacionales.' },
      { error: 'Ignorar el reconocimiento regional del INVIMA.', correccion: 'Úsalo en la estrategia de exportación y cooperación.' },
    ],
    comprueba: [
      { pregunta: '¿Qué estatus tiene el INVIMA en la ICH?', respuesta: 'Observador desde abril de 2017.' },
      { pregunta: '¿Es Colombia miembro de PIC/S?', respuesta: 'No figura entre los miembros de PIC/S.' },
      { pregunta: '¿Qué reconocimiento tiene el INVIMA de la OPS?', respuesta: 'Es Autoridad Reguladora Nacional de Referencia Regional de nivel IV.' },
    ],
    resumen: [
      'La **armonización** reduce duplicaciones; la **convergencia** acerca prácticas.',
      'INVIMA: **observador ICH**, **ARNr nivel IV** de la OPS; Colombia **no es miembro de PIC/S**.',
      'Un dossier armonizado es una **base**, no un sustituto de los **requisitos nacionales**.',
    ],
    referencias: [R.cooperacion, R.ich, R.pics, R.reliance],
    keywords: ['armonización regulatoria', 'invima ich', 'invima pic/s', 'convergencia regulatoria américas', 'regulación internacional medicamentos colombia'],
  },
  {
    titulo: 'ICH y PIC/S: armonización técnica e inspecciones',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: 'Q, S, E y M',
      texto: 'Si has leído un dossier moderno, has visto códigos como Q1A, Q9, E6 o M4. Son **guías ICH**: el lenguaje técnico común con el que la industria y las autoridades hablan de estabilidad, riesgos, buenas prácticas clínicas o estructura del expediente. Y si has preparado una inspección de buenas prácticas, has oído hablar de **PIC/S**. Esta clase explica qué son, qué estatus tiene Colombia y cómo usarlas en el trabajo diario.',
    },
    objetivos: [
      'Explicar qué es la ICH y cómo se organizan sus guías.',
      'Describir el papel de PIC/S en la cooperación de inspecciones de buenas prácticas.',
      'Aplicar las guías internacionales como referencia técnica en Colombia, dentro del marco normativo nacional.',
    ],
    conceptos: [
      { icono: 'BookOpen', termino: 'ICH', definicion: 'Consejo Internacional de Armonización de Requisitos Técnicos para Productos Farmacéuticos de Uso Humano; emite guías de calidad (Q), seguridad (S), eficacia (E) y multidisciplinarias (M).' },
      { icono: 'Files', termino: 'CTD', definicion: 'Documento Técnico Común: estructura armonizada del expediente (guía M4), organizada en módulos.' },
      { icono: 'Factory', termino: 'PIC/S', definicion: 'Esquema de Cooperación de Inspección Farmacéutica: cooperación entre autoridades de inspección para armonizar las buenas prácticas de manufactura y la calidad de las inspecciones.' },
    ],
    mapa: {
      centro: 'ICH y PIC/S',
      ramas: [
        { titulo: 'Guías ICH', icono: 'BookOpen', nodos: ['Q: calidad (estabilidad, riesgos, sistema)', 'S: seguridad no clínica', 'E: eficacia y estudios clínicos', 'M: multidisciplinarias (CTD)'] },
        { titulo: 'Colombia e ICH', icono: 'Globe', nodos: ['INVIMA observador desde 2017', 'Referencia técnica', 'Adopción progresiva'] },
        { titulo: 'PIC/S', icono: 'Factory', nodos: ['Inspecciones de BPM', 'Confianza entre inspectorados', 'Colombia no es miembro'] },
        { titulo: 'Uso práctico', icono: 'Wrench', nodos: ['Diseñar estudios', 'Clasificar riesgos', 'Preparar inspecciones'] },
      ],
    },
    secciones: [
      {
        titulo: 'La ICH y sus guías',
        parrafos: [
          'La **ICH** reúne autoridades y asociaciones de la industria para elaborar **guías técnicas armonizadas**. Se organizan en cuatro familias: **Q** (calidad: por ejemplo, estabilidad, gestión de riesgos de calidad, sistema de calidad farmacéutico), **S** (seguridad no clínica), **E** (eficacia: diseño de estudios clínicos, buenas prácticas clínicas, farmacovigilancia) y **M** (multidisciplinarias, como el **Documento Técnico Común (CTD)**, que estructura el expediente en módulos).',
          'El INVIMA participa como **observador** desde **abril de 2017**, con el fin, según su página, de ajustar e implementar procesos y procedimientos que faciliten el acceso a nuevos mercados. En la práctica, las guías ICH son una **referencia técnica** muy valiosa en Colombia: orientan cómo diseñar estudios, cómo clasificar el riesgo de un cambio o cómo estructurar un dossier. Pero no reemplazan la norma colombiana: cuando haya diferencias, prevalece el requisito nacional vigente.',
        ],
      },
      {
        titulo: 'PIC/S',
        parrafos: [
          '**PIC/S** es un esquema de cooperación entre autoridades de inspección farmacéutica que busca armonizar las **buenas prácticas de manufactura**, la formación de inspectores y la calidad de las inspecciones, para que los miembros puedan confiar en las inspecciones de los demás. Su lista oficial de miembros **no incluye a Colombia**; el INVIMA registra en su página de cooperación el intercambio de información sobre experiencias de ingreso, como la de México.',
          'Para la industria colombiana, PIC/S es relevante de dos maneras: sus guías de buenas prácticas son una referencia de calidad reconocida internacionalmente, y los fabricantes ubicados en países miembros o con certificados de autoridades reconocidas facilitan la aceptación de certificados BPM extranjeros (el Decreto 335 de 2022 enumera las autoridades cuyos certificados acepta el INVIMA).',
        ],
      },
    ],
    caso: {
      titulo: 'Guía ICH contra norma nacional',
      contexto: 'Un analista propone presentar estudios de estabilidad siguiendo únicamente una guía ICH, aunque la norma colombiana aplicable fija condiciones específicas para el país.',
      pregunta: '¿Qué recomiendas?',
      opciones: [
        { texto: 'Seguir solo la guía ICH porque es internacional.', correcta: false, retro: 'Las guías ICH son referencia técnica; la norma colombiana vigente es obligatoria y prevalece.' },
        { texto: 'Diseñar los estudios para cumplir la norma colombiana vigente, usando la guía ICH como referencia técnica en lo que la complemente.', correcta: true, retro: 'Correcto. Lo armonizado ayuda, pero el requisito nacional manda.' },
        { texto: 'Presentar ambos estudios por separado.', correcta: false, retro: 'Lo eficiente es un diseño que cumpla la norma nacional y aproveche la guía internacional.' },
      ],
    },
    errores: [
      { error: 'Tratar las guías ICH como obligatorias por sí mismas en Colombia.', correccion: 'Son referencia técnica; la obligación viene de la norma nacional.' },
      { error: 'Afirmar que Colombia es miembro de PIC/S.', correccion: 'No figura en la lista oficial de miembros.' },
      { error: 'Ignorar las guías internacionales.', correccion: 'Úsalas para diseñar estudios y anticipar criterios.' },
    ],
    comprueba: [
      { pregunta: '¿Cuáles son las cuatro familias de guías ICH?', respuesta: 'Q (calidad), S (seguridad), E (eficacia) y M (multidisciplinarias).' },
      { pregunta: '¿Qué es el CTD?', respuesta: 'El Documento Técnico Común, estructura armonizada del expediente en módulos (guía M4).' },
      { pregunta: '¿Qué busca PIC/S?', respuesta: 'Armonizar las buenas prácticas de manufactura y la calidad de las inspecciones para que las autoridades miembro confíen entre sí.' },
    ],
    resumen: [
      'Las guías **ICH** (Q, S, E, M) son el **lenguaje técnico común**; el INVIMA es **observador** desde 2017.',
      '**PIC/S** coopera en **inspecciones de BPM**; Colombia **no es miembro**.',
      'Lo internacional **orienta**; la **norma nacional** prevalece.',
    ],
    referencias: [R.ich, R.pics, R.cooperacion],
    keywords: ['ich guías', 'qué es la ich', 'pic/s qué es', 'ctd documento técnico común', 'invima observador ich'],
  },
  {
    titulo: 'OPS, Red PARF y reliance (dependencia regulatoria)',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: 'Confiar sin ceder',
      texto: 'Una autoridad pequeña no puede evaluar a fondo cada medicamento del mundo. Una grande tampoco debería repetir lo que otra autoridad confiable ya evaluó con rigor. El **reliance** responde a ese dilema: tener en cuenta, total o parcialmente, el trabajo de otra autoridad, **sin ceder la responsabilidad** de la decisión propia. La OPS y la **Red PARF** promueven su uso en las Américas con principios claros, y entenderlos ayuda a diseñar estrategias regulatorias más eficientes.',
    },
    objetivos: [
      'Explicar qué es el reliance regulatorio y sus principios según la OPS.',
      'Describir el papel de la OPS y de la Red PARF en la armonización regional.',
      'Evaluar cuándo una estrategia puede apoyarse en decisiones de otras autoridades.',
    ],
    conceptos: [
      { icono: 'Users', termino: 'Reliance regulatorio', definicion: 'Acto por el cual la autoridad de una jurisdicción tiene en cuenta y da gran peso a las evaluaciones de otra autoridad o institución confiable para tomar su propia decisión, de la que sigue siendo responsable.' },
      { icono: 'Network', termino: 'Red PARF', definicion: 'Red Panamericana para la Armonización de la Reglamentación Farmacéutica, impulsada por la OPS.' },
      { icono: 'Scale', termino: 'Principios de reliance', definicion: 'Soberanía, transparencia, uniformidad, base jurídica, competencia y universalidad.' },
    ],
    mapa: {
      centro: 'Reliance en las Américas',
      ramas: [
        { titulo: 'Qué es', icono: 'Users', nodos: ['Usar evaluaciones de otra autoridad', 'Total o parcial', 'La decisión sigue siendo propia'] },
        { titulo: 'Principios', icono: 'Scale', nodos: ['Soberanía y transparencia', 'Uniformidad y base jurídica', 'Competencia y universalidad'] },
        { titulo: 'Quién lo impulsa', icono: 'Award', nodos: ['OPS/OMS', 'Red PARF', 'Buenas prácticas de reliance (OMS, 2021)'] },
        { titulo: 'Para la empresa', icono: 'Target', nodos: ['Decisiones de referencia', 'Documentación comparable', 'Marco legal del país'] },
      ],
    },
    secciones: [
      {
        titulo: 'Qué es y qué no es',
        parrafos: [
          'La OPS define el **reliance regulatorio** como el acto mediante el cual la autoridad reguladora de una jurisdicción **puede tener en cuenta y dar gran peso**, recurriendo de forma completa o parcial, a las evaluaciones de otra autoridad o institución confiable **para tomar su propia decisión**. La autoridad que recurre a otra **sigue siendo responsable** de sus decisiones y debe rendir cuentas por ellas. No es reconocimiento automático ni renuncia a la soberanía: es una forma de usar mejor los recursos.',
          'Los principios adoptados en la región, recogidos por la OPS a partir del trabajo de la **Red PARF** (2018) y de las **buenas prácticas de reliance de la OMS** (2021), son: **soberanía** (las autoridades conservan su independencia y su rendición de cuentas), **transparencia** (normas, procesos y enfoques públicos), **uniformidad** (aplicación uniforme a categorías definidas), **base jurídica** (coherencia con el marco legal nacional), **competencia** (capacidad para evaluar y decidir) y **universalidad** (aplicable a todas las autoridades, sin importar su nivel de madurez).',
        ],
      },
      {
        titulo: 'OPS, Red PARF y la estrategia de la empresa',
        parrafos: [
          'La **OPS** acompaña el fortalecimiento de las autoridades de la región (incluida la certificación de autoridades de referencia, como el INVIMA) y promueve el uso del reliance para aumentar la eficiencia, vigilando su impacto. La **Red PARF** es el espacio regional de armonización de la reglamentación farmacéutica.',
          'Para la empresa, el reliance cambia la estrategia: las decisiones de autoridades de referencia sobre un producto, sus inspecciones y sus evaluaciones pueden **facilitar** trámites en países que aplican estos mecanismos, siempre que el **marco legal** del país lo prevea. Por eso conviene presentar expedientes **comparables** a los evaluados por esas autoridades y documentar las decisiones de referencia con exactitud. En Colombia, ejemplos concretos de esta lógica son la **aceptación de certificados BPM** de autoridades enumeradas en el Decreto 335 de 2022 y el uso de evidencia de autoridades de referencia en la ruta abreviada del Decreto 1782 de 2014.',
        ],
      },
    ],
    caso: {
      titulo: 'La aprobación de la EMA',
      contexto: 'Un producto está aprobado por la EMA y la gerencia asume que, por reliance, el INVIMA lo aprobará automáticamente.',
      pregunta: '¿Qué explicas?',
      opciones: [
        { texto: 'Que es correcto: el reliance obliga al INVIMA a aceptar la aprobación.', correcta: false, retro: 'El reliance no es automático: la autoridad sigue decidiendo y es responsable de su decisión.' },
        { texto: 'Que la aprobación de la EMA puede apoyar la evaluación dentro de los mecanismos que prevea la norma colombiana, pero el INVIMA decide con sus requisitos y su responsabilidad.', correcta: true, retro: 'Correcto. El principio de soberanía y la base jurídica nacional definen hasta dónde se aprovecha la decisión extranjera.' },
        { texto: 'Que la aprobación extranjera no sirve de nada en Colombia.', correcta: false, retro: 'Puede tener peso en mecanismos concretos, como certificados BPM aceptados o evidencia de referencia.' },
      ],
    },
    errores: [
      { error: 'Confundir reliance con aprobación automática.', correccion: 'La autoridad decide y responde; el reliance solo da peso al trabajo de otra.' },
      { error: 'Ignorar el marco legal nacional.', correccion: 'El alcance del reliance depende de lo que la norma del país prevea.' },
      { error: 'Presentar decisiones de referencia sin documentarlas.', correccion: 'Documenta con exactitud qué evaluó y decidió la autoridad de referencia.' },
    ],
    comprueba: [
      { pregunta: '¿Cómo define la OPS el reliance regulatorio?', respuesta: 'Como el acto por el cual una autoridad tiene en cuenta y da gran peso a las evaluaciones de otra autoridad confiable para tomar su propia decisión, de la que sigue siendo responsable.' },
      { pregunta: 'Nombra tres principios del reliance.', respuesta: 'Por ejemplo: soberanía, transparencia, uniformidad, base jurídica, competencia y universalidad.' },
      { pregunta: 'Da un ejemplo colombiano de lógica de reliance.', respuesta: 'La aceptación de certificados BPM de autoridades enumeradas en el Decreto 335 de 2022.' },
    ],
    resumen: [
      '**Reliance**: usar el trabajo de otra autoridad **sin ceder la decisión**.',
      'Principios: **soberanía, transparencia, uniformidad, base jurídica, competencia y universalidad**.',
      'La **OPS** y la **Red PARF** lo impulsan; en Colombia se ve en **BPM extranjeras** y la **ruta abreviada** de biológicos.',
    ],
    referencias: [R.reliance, R.cooperacion, R.decreto1782],
    keywords: ['reliance regulatorio', 'red parf ops', 'dependencia regulatoria', 'qué es reliance en regulación', 'ops medicamentos américas'],
  },
  {
    titulo: 'Estrategia regulatoria: del portafolio al plan de lanzamiento',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: 'Cinco preguntas antes de prometer una fecha',
      texto: 'La gerencia comercial quiere lanzar tres productos el próximo año. El área regulatoria puede responder con una lista de trámites o con una **estrategia**: qué es cada producto, qué ruta y evidencia exige, cuánto tarda y cuesta, qué condiciones de mercado trae y qué riesgos tiene. La estrategia regulatoria convierte la norma en decisiones de negocio, y su calidad se nota cuando las fechas prometidas se cumplen.',
    },
    objetivos: [
      'Aplicar las cinco preguntas de una estrategia regulatoria a un producto.',
      'Priorizar un portafolio de proyectos según su viabilidad, tiempo, costo y riesgo.',
      'Presentar una estrategia en un documento breve con supuestos y plan B.',
    ],
    conceptos: [
      { icono: 'Target', termino: 'Estrategia regulatoria', definicion: 'Plan que define la clasificación, la ruta, la evidencia, el cronograma, el costo, las condiciones de mercado y los riesgos de un producto.' },
      { icono: 'Route', termino: 'Ruta crítica', definicion: 'Secuencia de actividades que define la fecha mínima de aprobación; cualquier retraso en ella retrasa el lanzamiento.' },
      { icono: 'GitBranch', termino: 'Plan B', definicion: 'Alternativa preparada si la ruta principal falla: otra ruta, otro fabricante, otra categoría.' },
    ],
    mapa: {
      centro: 'Estrategia regulatoria',
      ramas: [
        { titulo: '1. Qué es', icono: 'Search', nodos: ['Categoría', 'Normas farmacológicas o nuevo', 'Régimen de vigencia'] },
        { titulo: '2. Ruta y evidencia', icono: 'Route', nodos: ['Evaluaciones', 'Estudios necesarios', 'Fabricante y BPM'] },
        { titulo: '3. Tiempo y costo', icono: 'CalendarClock', nodos: ['Cronograma y ruta crítica', 'Tarifas del manual vigente', 'Estudios y legalización'] },
        { titulo: '4 y 5. Mercado y riesgos', icono: 'AlertTriangle', nodos: ['Precio, publicidad y farmacovigilancia', 'Riesgos y mitigación', 'Plan B'] },
      ],
    },
    secciones: [
      {
        titulo: 'Las cinco preguntas',
        parrafos: [
          '**1. ¿Qué es el producto?** Su **categoría** (medicamento de síntesis, biológico, fitoterapéutico, suplemento, dispositivo o cosmético), si está **contenido en normas farmacológicas** o es nuevo, y su régimen de vigencia. **2. ¿Qué ruta y evidencia exige?** Las evaluaciones del registro, los estudios (estabilidad, bioequivalencia cuando se exige, comparabilidad en biológicos), el fabricante con buenas prácticas aceptables y los documentos legales. **3. ¿Cuánto tarda y cuesta?** Un cronograma con su **ruta crítica** y un presupuesto con tarifas del **manual tarifario vigente**, estudios, legalización y traducción.',
          '**4. ¿Qué condiciones de mercado trae?** El **régimen de precios** de la molécula, las reglas de **publicidad** según la condición de venta (Resolución 1896 de 2023) y las obligaciones de **farmacovigilancia** (Resolución 2024015321). **5. ¿Qué riesgos tiene?** Requerimientos posibles, cambios normativos en curso, dependencias de terceros (casa matriz, fabricante, apostillas) y su mitigación, con un **plan B** explícito.',
        ],
      },
      {
        titulo: 'Del producto al portafolio',
        parrafos: [
          'Con varias iniciativas, compáralas en una matriz: **valor** para el negocio, **viabilidad** regulatoria, **tiempo** a la aprobación, **costo** y **riesgo**. Las de alto valor, alta viabilidad y bajo riesgo van primero; las de alto valor y alto riesgo necesitan más preparación o una consulta previa a la autoridad. Esta priorización evita lanzar todo a la vez y saturar al área.',
          'El entregable es un **documento de dos páginas** por producto: recomendación de ruta, cronograma con ruta crítica, presupuesto, condiciones de mercado, supuestos, riesgos y plan B. Se actualiza con la **inteligencia regulatoria** y con cada respuesta de la autoridad.',
        ],
      },
    ],
    caso: {
      titulo: 'Tres lanzamientos',
      contexto: 'La gerencia propone lanzar el próximo año un genérico contenido en normas farmacológicas, un fitoterapéutico importado de un país de La Haya y una combinación nueva de dos principios activos.',
      pregunta: '¿Cómo priorizas?',
      opciones: [
        { texto: 'Los tres en paralelo con la misma fecha.', correcta: false, retro: 'Las rutas tienen tiempos y riesgos distintos; una fecha común es irreal y satura al área.' },
        { texto: 'Primero el genérico (ruta conocida), en paralelo el fitoterapéutico con su cadena de apostilla, y la combinación nueva como proyecto de mayor plazo con evaluación farmacológica y posible consulta previa.', correcta: true, retro: 'Correcto. La priorización por viabilidad, tiempo y riesgo produce fechas que sí se cumplen.' },
        { texto: 'Primero la combinación nueva porque es la más innovadora.', correcta: false, retro: 'Es la de mayor riesgo y plazo; conviene planearla con más tiempo, no ponerla primero en el calendario.' },
      ],
    },
    errores: [
      { error: 'Prometer fechas sin clasificar ni definir la ruta.', correccion: 'Responde las cinco preguntas antes de comprometer una fecha.' },
      { error: 'Olvidar las condiciones de mercado.', correccion: 'Incluye precio, publicidad y farmacovigilancia en la estrategia.' },
      { error: 'No tener plan B.', correccion: 'Prepara una alternativa para el riesgo principal.' },
    ],
    comprueba: [
      { pregunta: '¿Cuáles son las cinco preguntas de la estrategia regulatoria?', respuesta: 'Qué es el producto, qué ruta y evidencia exige, cuánto tarda y cuesta, qué condiciones de mercado trae y qué riesgos tiene.' },
      { pregunta: '¿Qué es la ruta crítica?', respuesta: 'La secuencia de actividades que define la fecha mínima de aprobación.' },
      { pregunta: '¿Qué contiene el documento de estrategia?', respuesta: 'Ruta recomendada, cronograma, presupuesto, condiciones de mercado, supuestos, riesgos y plan B.' },
    ],
    resumen: [
      'La estrategia responde **cinco preguntas**: producto, ruta, tiempo y costo, mercado y riesgos.',
      'El **portafolio** se prioriza por valor, viabilidad, tiempo, costo y riesgo.',
      'Se entrega en **dos páginas** con **plan B** y se actualiza con inteligencia regulatoria.',
    ],
    referencias: [R.decreto677, R.decreto1782, R.res1896, R.res15321, R.circular18],
    keywords: ['estrategia regulatoria', 'plan de lanzamiento regulatorio', 'estrategia de registro sanitario', 'priorización portafolio regulatorio', 'regulatory strategy colombia'],
  },
  {
    titulo: 'Inteligencia regulatoria: fuentes, vigilancia normativa y análisis',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: 'Enterarse antes',
      texto: 'Dos empresas reciben la misma noticia: una nueva resolución cambia las reglas de publicidad. Una la conoció cuando el proyecto estuvo en consulta pública, comentó, ajustó sus procesos y llegó lista a la fecha de vigencia. La otra se enteró por una sanción. La diferencia es la **inteligencia regulatoria**: recolectar, analizar y comunicar a tiempo lo que cambia en las normas, en los criterios de la autoridad y en el entorno internacional.',
    },
    objetivos: [
      'Explicar qué es la inteligencia regulatoria y sus tres capas.',
      'Organizar un sistema de vigilancia normativa con fuentes, frecuencias y registro.',
      'Convertir hallazgos en recomendaciones accionables y, cuando conviene, en participación en consultas públicas.',
    ],
    conceptos: [
      { icono: 'Lightbulb', termino: 'Inteligencia regulatoria', definicion: 'Recolección, análisis y comunicación de información sobre normas, criterios de la autoridad y tendencias internacionales para tomar decisiones.' },
      { icono: 'Eye', termino: 'Vigilancia normativa', definicion: 'Revisión sistemática y periódica de fuentes oficiales para detectar normas, proyectos y criterios nuevos.' },
      { icono: 'Target', termino: 'Recomendación accionable', definicion: 'Conclusión breve con impacto, productos afectados, plazo y acción propuesta, dirigida a quien debe decidir.' },
    ],
    mapa: {
      centro: 'Inteligencia regulatoria',
      ramas: [
        { titulo: 'Normas', icono: 'Scale', nodos: ['Proyectos en consulta del Ministerio', 'Normograma del INVIMA', 'Circulares de precios y normas andinas'] },
        { titulo: 'Criterio técnico', icono: 'Microscope', nodos: ['Actas de la Comisión Revisora', 'Guías y conceptos del INVIMA', 'Alertas sanitarias'] },
        { titulo: 'Internacional', icono: 'Globe', nodos: ['Guías ICH', 'Decisiones de EMA, FDA y otras', 'OPS y Red PARF'] },
        { titulo: 'Método', icono: 'Workflow', nodos: ['Fuentes y frecuencias', 'Matriz de hallazgos', 'Boletín interno'] },
      ],
    },
    secciones: [
      {
        titulo: 'Las tres capas',
        parrafos: [
          '**Normativa**: decretos y resoluciones del Ministerio de Salud (incluidos los **proyectos en consulta pública**), circulares de la **Comisión Nacional de Precios**, normas de la **Comunidad Andina** y guías del INVIMA; la fuente práctica para verificar vigencias es el **normograma del INVIMA**. **Criterio técnico**: las **actas** de las salas de la Comisión Revisora, los conceptos y guías del INVIMA, los listados (por ejemplo, de plantas aceptadas) y las **alertas sanitarias**. **Internacional**: guías de la **ICH**, decisiones de autoridades de referencia y recomendaciones de la **OPS** y la **Red PARF**, útiles para anticipar lo que el INVIMA podría adoptar y para las estrategias de reliance.',
        ],
      },
      {
        titulo: 'El método',
        parrafos: [
          'Define una **lista de fuentes** con su **frecuencia**: semanal para actas, alertas y novedades del INVIMA; mensual para proyectos normativos y circulares; trimestral para guías internacionales. Registra cada hallazgo en una **matriz** con fecha, fuente, tema, productos afectados, **impacto** (alto, medio o bajo), acción y responsable. Comunica los hallazgos relevantes en un **boletín interno** breve a calidad, mercadeo y gerencia, con recomendaciones concretas, no con listas de normas.',
          'Cuando un proyecto normativo afecta a la empresa, la inteligencia se convierte en **incidencia**: comentar dentro del plazo de la consulta pública, directamente o a través de los **gremios** del sector, con evidencia técnica. Y cuando la norma sale, el hallazgo se transforma en un **plan de implementación** con fechas.',
        ],
      },
    ],
    proceso: {
      titulo: 'Montar la vigilancia normativa del área',
      pasos: [
        { titulo: 'Fuentes', detalle: 'Lista las fuentes oficiales de las tres capas y su frecuencia de revisión.', icono: 'ClipboardList' },
        { titulo: 'Responsables', detalle: 'Asigna quién revisa cada fuente y cuándo.', icono: 'Users' },
        { titulo: 'Matriz', detalle: 'Registra cada hallazgo con impacto, productos afectados y acción.', icono: 'Database' },
        { titulo: 'Comunicación', detalle: 'Publica un boletín breve con recomendaciones accionables.', icono: 'FileText' },
        { titulo: 'Incidencia e implementación', detalle: 'Comenta proyectos en consulta y planea la implementación de normas nuevas.', icono: 'Target', evidencia: 'Matriz de hallazgos y boletines archivados.' },
      ],
    },
    caso: {
      titulo: 'Un proyecto en consulta',
      contexto: 'En la revisión mensual encuentras un proyecto de resolución en consulta pública que cambiaría requisitos de etiquetado de un grupo de productos de la empresa. El plazo de comentarios vence en diez días.',
      pregunta: '¿Qué haces?',
      opciones: [
        { texto: 'Registrarlo y esperar la norma final.', correcta: false, retro: 'Se pierde la oportunidad de aportar evidencia y de preparar la implementación con tiempo.' },
        { texto: 'Evaluar el impacto, preparar comentarios técnicos dentro del plazo (directamente o con el gremio) y emitir una recomendación interna con un plan preliminar de implementación.', correcta: true, retro: 'Correcto. Así la inteligencia se convierte en incidencia y en preparación.' },
        { texto: 'Cambiar ya las etiquetas según el proyecto.', correcta: false, retro: 'El proyecto puede cambiar; implementar antes puede generar incumplimientos y costos inútiles.' },
      ],
    },
    errores: [
      { error: 'Hacer inteligencia como lista de normas.', correccion: 'Entrega recomendaciones accionables con impacto y plazo.' },
      { error: 'Revisar fuentes sin frecuencia ni responsable.', correccion: 'Define fuentes, frecuencias y dueños.' },
      { error: 'Ignorar las consultas públicas.', correccion: 'Participa con evidencia dentro del plazo.' },
    ],
    comprueba: [
      { pregunta: '¿Cuáles son las tres capas de la inteligencia regulatoria?', respuesta: 'Normativa, criterio técnico e internacional.' },
      { pregunta: '¿Qué contiene la matriz de hallazgos?', respuesta: 'Fecha, fuente, tema, productos afectados, impacto, acción y responsable.' },
      { pregunta: '¿Cómo se convierte la inteligencia en incidencia?', respuesta: 'Comentando proyectos en consulta pública con evidencia técnica, directamente o a través de los gremios.' },
    ],
    resumen: [
      'Tres capas: **normativa**, **criterio técnico** e **internacional**.',
      'Método: **fuentes y frecuencias**, **matriz de hallazgos** y **boletín**.',
      'El producto final es una **recomendación accionable** y, cuando conviene, **incidencia**.',
    ],
    referencias: [R.normograma, R.salaMedicamentos, R.ich, R.reliance],
    keywords: ['inteligencia regulatoria', 'vigilancia normativa', 'regulatory intelligence', 'cómo hacer inteligencia regulatoria', 'monitoreo normativo farmacéutico'],
  },
  {
    titulo: 'Caso integrador: estrategia regulatoria para el lanzamiento de un biosimilar en Colombia',
    unidad: UNIDAD,
    duracion: 60,
    gancho: {
      titulo: 'Un anticuerpo, todo el curso',
      texto: 'Una compañía multinacional quiere introducir en Colombia un **biosimilar** de un anticuerpo monoclonal aprobado por la EMA. La planta está en un país miembro de la EMA, el dossier existe en formato CTD y la gerencia regional quiere una recomendación en dos semanas. Vas a preparar la **estrategia regulatoria** completa, integrando todo lo aprendido en el curso.',
    },
    objetivos: [
      'Integrar clasificación, ruta, evidencia, documentos, tiempos, costos, mercado y riesgos en una estrategia completa.',
      'Aplicar el Decreto 1782 de 2014, el Decreto 335 de 2022, la Resolución 1896 de 2023, las normas de precios y la Resolución 2024015321 a un caso real.',
      'Entregar un documento de estrategia de dos páginas con plan B.',
    ],
    conceptos: [
      { icono: 'Microscope', termino: 'Biosimilar', definicion: 'Medicamento biológico que demuestra su calidad, seguridad y eficacia mediante comparabilidad con un biológico de referencia.' },
      { icono: 'Route', termino: 'Ruta de evaluación', definicion: 'Expediente completo, comparabilidad o abreviada de comparabilidad, según el Decreto 1782 de 2014.' },
      { icono: 'Target', termino: 'Plan B', definicion: 'Alternativa preparada si la ruta principal es objetada; por ejemplo, ampliar la evidencia o cambiar de ruta.' },
    ],
    mapa: {
      centro: 'Biosimilar en Colombia',
      ramas: [
        { titulo: 'Producto y ruta', icono: 'Microscope', nodos: ['Biológico (Dec. 1782)', 'Ruta de comparabilidad', 'Sala especializada'] },
        { titulo: 'Documentos', icono: 'Files', nodos: ['BPM aceptado (Dec. 335, art. 7)', 'CVL o CPP y autorizaciones', 'Apostilla y traducción'] },
        { titulo: 'Mercado', icono: 'Calculator', nodos: ['Régimen de precios', 'Publicidad solo a prescriptores', 'Plan de gestión de riesgo'] },
        { titulo: 'Plan', icono: 'CalendarClock', nodos: ['Cronograma y ruta crítica', 'Presupuesto', 'Riesgos y plan B'] },
      ],
    },
    secciones: [
      {
        titulo: 'Clasificación, ruta y documentos',
        parrafos: [
          '**1. Clasificación.** Es un **medicamento biológico**: se rige por el Decreto 677 de 1995 y, para sus evaluaciones farmacológica y farmacéutica, por el **Decreto 1782 de 2014**. Su registro tendrá **vigencia indefinida** (Decreto 1474 de 2023). **2. Ruta.** Con un ejercicio de comparabilidad frente al biológico de referencia, la ruta natural es la de **comparabilidad** (art. 8); la **abreviada** (art. 9) exigiría que el ingrediente activo esté suficientemente caracterizado, con perfil ampliamente documentado, experiencia clínica considerable y farmacovigilancia robusta. Revisa en las **actas** de la sala los antecedentes sobre la molécula y productos similares.',
          '**3. Documentos.** El fabricante está en un país miembro de la EMA, cuyos certificados de buenas prácticas acepta el INVIMA según el **artículo 7 del Decreto 335 de 2022** (con traducción si no está en español y con la vigencia del documento o un año). Prepara el **CVL o el CPP** emitido para Colombia, la **autorización del fabricante** al importador, los **poderes** con facultades completas y el **certificado de existencia** del solicitante; apostilla en origen y traducción oficial. Ajusta el dossier CTD a los requisitos colombianos.',
        ],
      },
      {
        titulo: 'Mercado, cronograma y riesgos',
        parrafos: [
          '**4. Mercado.** Verifica el **régimen de precios** de la molécula: si está en **control directo**, el precio máximo lo fija la Comisión con la metodología de la **Circular 18 de 2024**; si el producto se considerara nuevo para efectos de precio, revisa si ya rige la reglamentación de la **Circular 16 de 2023**. La **publicidad**, al ser un medicamento de venta bajo fórmula, solo podrá dirigirse a **profesionales que prescriben**, informando antes los medios al INVIMA (Resolución 1896 de 2023). La **farmacovigilancia** exigirá programa, inscripción en la Red, reportes en plazo y un **plan de gestión de riesgo** (Resolución 2024015321).',
          '**5. Cronograma y presupuesto.** Construye un diagrama con la ruta crítica: documentos legalizados, radicación (tarifa del manual vigente, radicación automática y sin verificación previa), evaluación de la sala, requerimientos y resolución. **6. Riesgos.** Objeciones al ejercicio de comparabilidad, requerimientos de la sala, cambios normativos y dependencias de la casa matriz. **Plan B**: si la comparabilidad es objetada, ampliar la evidencia o pasar a la ruta de expediente completo.',
        ],
      },
      {
        titulo: 'El entregable',
        parrafos: [
          'Un documento de **dos páginas**: recomendación de ruta y justificación, lista de documentos con su cadena de legalización, cronograma con ruta crítica, presupuesto (tarifas, estudios, legalización y traducción), condiciones de mercado (precio, publicidad, farmacovigilancia), supuestos, riesgos y **plan B**. La lección final: una estrategia regulatoria empieza por la **clasificación y la ruta correctas**, integra **calidad, evidencia, precio, publicidad y farmacovigilancia**, y se mantiene viva con **inteligencia regulatoria**.',
        ],
      },
    ],
    caso: {
      titulo: 'La ruta más rápida',
      contexto: 'La gerencia regional pide usar la ruta abreviada «porque es la más rápida», aunque el anticuerpo tiene pocos años de uso y la farmacovigilancia disponible es limitada.',
      pregunta: '¿Qué recomiendas?',
      opciones: [
        { texto: 'La ruta abreviada, como pide la gerencia.', correcta: false, retro: 'No cumple las condiciones del artículo 9: experiencia clínica considerable y farmacovigilancia robusta.' },
        { texto: 'La ruta de comparabilidad con el ejercicio disponible, explicando por qué no aplica la abreviada, con el expediente completo como plan B.', correcta: true, retro: 'Correcto. La ruta se elige por la evidencia y las condiciones del decreto; prometer la abreviada sin cumplirlas arriesga el proyecto.' },
        { texto: 'Esperar a que el producto acumule más años de uso.', correcta: false, retro: 'No es necesario esperar: la ruta de comparabilidad está disponible con la evidencia actual.' },
      ],
    },
    errores: [
      { error: 'Elegir la ruta por rapidez.', correccion: 'Elígela por la evidencia disponible y las condiciones del Decreto 1782 de 2014.' },
      { error: 'Dejar el precio y la publicidad para después del registro.', correccion: 'Inclúyelos en la estrategia desde el inicio.' },
      { error: 'Presentar la estrategia sin plan B.', correccion: 'Define la alternativa si la ruta principal es objetada.' },
    ],
    comprueba: [
      { pregunta: '¿Qué norma rige la evaluación de un biosimilar en Colombia?', respuesta: 'El Decreto 1782 de 2014, junto con el Decreto 677 de 1995.' },
      { pregunta: '¿Por qué se acepta el certificado BPM de la planta del caso?', respuesta: 'Porque el artículo 7 del Decreto 335 de 2022 acepta los certificados de los países miembros de la EMA, con traducción si no está en español.' },
      { pregunta: '¿A quién puede dirigirse la publicidad del biosimilar?', respuesta: 'Solo a profesionales que pueden prescribirlo, informando antes los medios al INVIMA.' },
    ],
    resumen: [
      'Biológico con **Decreto 1782**: ruta de **comparabilidad** con plan B de **expediente completo**.',
      'BPM aceptado por el **Decreto 335**, documentos **legalizados**, precio según **régimen**, publicidad a **prescriptores** y **farmacovigilancia** con plan de riesgo.',
      'Entregable de **dos páginas**: ruta, documentos, cronograma, presupuesto, mercado, riesgos y **plan B**.',
    ],
    referencias: [R.decreto1782, R.decreto677, R.res1896, R.circular18, R.circular16, R.res15321],
    keywords: ['estrategia regulatoria biosimilar', 'registro de biosimilares en colombia', 'lanzamiento de medicamento biológico', 'caso integrador asuntos regulatorios', 'biosimilar invima'],
  },
];
