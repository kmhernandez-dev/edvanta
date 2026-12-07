/**
 * Unidad 2. Sistema de gestión, acreditación y personal del laboratorio (8 clases).
 */
import { R } from './refs.mjs';

const UNIDAD = 'Unidad 2. Sistema de gestión, acreditación y personal del laboratorio';

export default [
  {
    titulo: 'Introducción a la unidad: el laboratorio como sistema de gestión',
    unidad: UNIDAD,
    duracion: 20,
    gancho: {
      titulo: 'El analista estrella que se fue',
      texto: 'Durante diez años, un analista conoció de memoria cómo preparar el estándar, cuándo cambiar la columna y por qué ese equipo «da más alto los lunes». Se jubiló un viernes. El lunes, nadie supo repetir sus resultados. El laboratorio no tenía un sistema: tenía una persona. Esta unidad explica cómo un laboratorio se organiza para que los resultados sean confiables **sin depender de la memoria de nadie**.',
    },
    objetivos: [
      'Explicar el laboratorio como un sistema de gestión con personas, procesos y evidencia.',
      'Relacionar la organización, la calidad, los documentos y el personal con la validez del resultado.',
      'Reconocer la ruta de la unidad: norma, acreditación, ensayos de aptitud, símbolo y personal.',
    ],
    conceptos: [
      { icono: 'Network', termino: 'Sistema de gestión de calidad', definicion: 'Conjunto de políticas, procesos, procedimientos e instrucciones que el laboratorio establece, implementa y mantiene para asegurar la calidad de sus resultados.' },
      { icono: 'BookOpen', termino: 'Manual de calidad', definicion: 'Documento que describe la política de calidad, la estructura, las responsabilidades y las políticas del sistema.' },
      { icono: 'Award', termino: 'Acreditación', definicion: 'Reconocimiento por un tercero de que un laboratorio es competente para realizar ensayos o calibraciones específicos.' },
    ],
    mapa: {
      centro: 'El laboratorio como sistema',
      ramas: [
        { titulo: 'Personas', icono: 'Users', nodos: ['Roles claros', 'Competencia demostrada', 'Sin presiones indebidas'] },
        { titulo: 'Documentos', icono: 'FileText', nodos: ['Manual y procedimientos', 'Registros', 'Control de versiones'] },
        { titulo: 'Verificación', icono: 'CheckCircle2', nodos: ['Auditorías internas', 'Revisión por la dirección', 'Ensayos de aptitud'] },
        { titulo: 'Reconocimiento', icono: 'Award', nodos: ['Certificado BPL', 'Acreditación ISO 17025', 'Símbolo y directorio'] },
      ],
    },
    secciones: [
      {
        titulo: 'Qué significa trabajar como sistema',
        parrafos: [
          'El manual de BPL pide que la dirección **establezca, implemente y mantenga** un sistema de gestión de calidad adecuado al alcance de sus actividades, y que las políticas, los procedimientos y las instrucciones se describan con el detalle suficiente para garantizar la calidad de los resultados. Esos elementos se documentan, por ejemplo, en un **manual de calidad**, se comunican y se **entienden y aplican** por el personal.',
          'Un sistema funciona como un circuito: se **planea** (política, objetivos, procedimientos), se **hace** (análisis, registros), se **verifica** (auditorías internas, ensayos de aptitud, revisión por la dirección al menos una vez al año) y se **mejora** (acciones preventivas y correctivas). Si falta un paso, el laboratorio cree que funciona, pero no lo puede demostrar.',
        ],
      },
      {
        titulo: 'La ruta de la unidad',
        parrafos: [
          'Primero se conoce la estructura de la **ISO/IEC 17025**, sus exigencias de **imparcialidad y confidencialidad** y sus opciones de sistema de gestión. Luego se estudia la **acreditación ante ONAC**, los **ensayos de aptitud**, el **símbolo de acreditado** y el directorio oficial. Al final se ven la **organización, los documentos** y el **personal** del laboratorio según el manual de BPL.',
          'La idea de fondo es que **cualquier** resultado se pueda explicar: quién lo hizo, con qué competencia, siguiendo qué procedimiento, con qué equipo y cómo se comprobó que era válido. Eso es lo que buscan la certificación y la acreditación.',
        ],
      },
    ],
    caso: {
      titulo: 'La pregunta del inspector',
      contexto: 'El inspector pregunta cómo sabe el laboratorio que su sistema funciona. La respuesta es: «porque nunca hemos tenido reclamos».',
      pregunta: '¿Es una respuesta suficiente?',
      opciones: [
        { texto: 'Sí: si no hay reclamos, el sistema funciona.', correcta: false, retro: 'La ausencia de reclamos no demuestra control; puede reflejar que nadie revisa ni detecta.' },
        { texto: 'No: se necesita evidencia de verificación, como auditorías internas, revisión por la dirección y ensayos de aptitud.', correcta: true, retro: 'Correcto. El sistema demuestra su eficacia con verificaciones planificadas y sus resultados.' },
        { texto: 'Es irrelevante: lo único que importa es el certificado.', correcta: false, retro: 'El certificado es el resultado; detrás debe haber evidencia de que el sistema funciona.' },
      ],
    },
    errores: [
      { error: 'Depender de la memoria de una persona.', correccion: 'Documenta lo que hace y capacita a sustitutos.' },
      { error: 'Escribir el manual para la visita.', correccion: 'Úsalo a diario: lo que no se aplica no protege.' },
      { error: 'No medir el sistema.', correccion: 'Programa auditorías, ensayos de aptitud y revisión por la dirección.' },
    ],
    comprueba: [
      { pregunta: '¿Qué pide el manual de BPL a la dirección sobre el sistema?', respuesta: 'Establecer, implementar y mantener un sistema de gestión de calidad adecuado al alcance de sus actividades.' },
      { pregunta: '¿Cada cuánto, como mínimo, se hace la revisión por la dirección?', respuesta: 'Al menos una vez al año.' },
      { pregunta: '¿Qué busca la acreditación?', respuesta: 'Reconocer que el laboratorio es competente para ensayos o calibraciones específicos.' },
    ],
    resumen: [
      'Un laboratorio es un **sistema**: personas, documentos, verificación y mejora.',
      'El **manual de calidad** y los procedimientos deben **usarse**, no solo existir.',
      'La eficacia se **demuestra**: auditorías, revisión por la dirección y ensayos de aptitud.',
    ],
    referencias: [R.res3619, R.iso17025],
    keywords: ['sistema de gestión de calidad laboratorio', 'manual de calidad laboratorio', 'gestión de laboratorio farmacéutico', 'auditoría interna laboratorio', 'revisión por la dirección laboratorio'],
  },
  {
    titulo: 'Estructura y requisitos de la ISO/IEC 17025:2017',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: 'La norma que habla de competencia',
      texto: 'Un cliente pide: «queremos un resultado acreditado ISO 17025». El laboratorio tiene certificado BPL, buenos equipos y analistas con experiencia, pero no sabe por dónde empezar. La norma no pregunta solo si haces bien el análisis: pregunta si el laboratorio es **competente** y si puede demostrarlo. Entender cómo está organizada la hace mucho menos intimidante.',
    },
    objetivos: [
      'Describir la estructura de la ISO/IEC 17025:2017 por cláusulas.',
      'Explicar qué pide cada grupo de requisitos.',
      'Relacionar la norma con el laboratorio farmacéutico.',
    ],
    conceptos: [
      { icono: 'Award', termino: 'ISO/IEC 17025', definicion: 'Norma internacional con los requisitos generales de competencia, imparcialidad y funcionamiento coherente de los laboratorios de ensayo y calibración.' },
      { icono: 'Ruler', termino: 'Requisitos de proceso', definicion: 'Cláusula 7: revisión de solicitudes, métodos, muestreo, ítems, registros, incertidumbre, validez de los resultados e informes.' },
      { icono: 'Scale', termino: 'Enfoque basado en riesgos', definicion: 'La versión de 2017 pide identificar los riesgos y oportunidades asociados a las actividades del laboratorio.' },
    ],
    mapa: {
      centro: 'ISO/IEC 17025:2017',
      ramas: [
        { titulo: 'Generales (4)', icono: 'Scale', nodos: ['Imparcialidad', 'Confidencialidad'] },
        { titulo: 'Estructura (5)', icono: 'Building2', nodos: ['Entidad legal', 'Responsabilidades'] },
        { titulo: 'Recursos (6)', icono: 'Wrench', nodos: ['Personal', 'Instalaciones', 'Equipos', 'Trazabilidad', 'Proveedores externos'] },
        { titulo: 'Proceso (7)', icono: 'Workflow', nodos: ['Solicitudes y métodos', 'Muestreo e ítems', 'Incertidumbre y validez', 'Informes'] },
        { titulo: 'Sistema (8)', icono: 'Network', nodos: ['Opción A', 'Opción B'] },
      ],
    },
    secciones: [
      {
        titulo: 'Las cláusulas, en orden',
        parrafos: [
          'La norma agrupa sus requisitos en cinco cláusulas. La **4** trata los requisitos generales: **imparcialidad** (4.1) y **confidencialidad** (4.2). La **5** trata la **estructura** del laboratorio: entidad legalmente responsable, organización, responsabilidades y alcance de las actividades. La **6** trata los **recursos**: personal (6.2), instalaciones y condiciones ambientales (6.3), equipamiento (6.4), trazabilidad metrológica (6.5) y productos y servicios suministrados externamente (6.6).',
          'La **7** reúne los **requisitos del proceso**: revisión de solicitudes, ofertas y contratos (7.1); selección, verificación y validación de métodos (7.2); muestreo (7.3); manipulación de los ítems (7.4); registros técnicos (7.5); evaluación de la incertidumbre (7.6); aseguramiento de la validez de los resultados (7.7) e informe de resultados (7.8), entre otros. La **8** describe el **sistema de gestión** y sus dos opciones, A y B.',
        ],
      },
      {
        titulo: 'Qué cambia en la práctica',
        parrafos: [
          'La versión de **2017** dio más peso a los **resultados** que a la cantidad de documentos y agregó el **enfoque basado en riesgos**: el laboratorio identifica qué puede afectar la validez de sus resultados y actúa. Para un laboratorio farmacéutico, muchas exigencias ya existen en las BPL (personal, instalaciones, equipos, trazabilidad, hoja de trabajo, sustancias de referencia). La diferencia está en el **alcance acreditado por método**, en la **incertidumbre de la medición** y en los **ensayos de aptitud**.',
          'Un buen primer paso es una **tabla de brechas**: cláusula, lo que ya tenemos (con la evidencia), lo que falta y quién lo hará. Así se evita duplicar procedimientos y se aprovecha lo que el sistema BPL ya exige.',
        ],
      },
    ],
    caso: {
      titulo: '¿Qué le falta al laboratorio?',
      contexto: 'Un laboratorio con certificado BPL quiere acreditarse. Tiene métodos validados y equipos calificados, pero nunca ha calculado la incertidumbre ni participado en ensayos de aptitud.',
      pregunta: '¿Por dónde empieza?',
      opciones: [
        { texto: 'Por cambiar todos los procedimientos a un formato nuevo.', correcta: false, retro: 'El formato no es la brecha; primero se identifica qué requisitos de la norma no están cubiertos.' },
        { texto: 'Por una tabla de brechas: definir el alcance, estimar la incertidumbre y planear ensayos de aptitud para los métodos a acreditar.', correcta: true, retro: 'Correcto. Se aprovecha lo existente y se cierran las brechas reales.' },
        { texto: 'Por esperar a que el cliente lo exija.', correcta: false, retro: 'La acreditación toma tiempo; empezar por las brechas permite llegar a tiempo.' },
      ],
    },
    errores: [
      { error: 'Copiar el manual de otro laboratorio.', correccion: 'Escribe lo que tú haces y demuestra que funciona.' },
      { error: 'Olvidar la incertidumbre de la medición.', correccion: 'Evalúala según el tipo de ensayo y su uso.' },
      { error: 'Ver la norma solo como papeles.', correccion: 'La versión de 2017 se centra en el desempeño y los riesgos.' },
    ],
    comprueba: [
      { pregunta: '¿Qué cláusula trata la imparcialidad y la confidencialidad?', respuesta: 'La cláusula 4 (4.1 y 4.2).' },
      { pregunta: '¿Qué cláusula reúne los requisitos del proceso?', respuesta: 'La cláusula 7.' },
      { pregunta: '¿Qué exige la norma que muchas BPL no piden con el mismo detalle?', respuesta: 'La incertidumbre de la medición y los ensayos de aptitud.' },
    ],
    resumen: [
      'La **ISO/IEC 17025:2017** tiene cinco grupos: **generales, estructura, recursos, proceso y sistema**.',
      'Pide **competencia demostrada** y un enfoque basado en **riesgos**.',
      'Empieza con una **tabla de brechas** frente a lo que tu sistema BPL ya cubre.',
    ],
    referencias: [R.une17025, R.iso17025],
    keywords: ['iso 17025', 'iso/iec 17025 2017 estructura', 'requisitos iso 17025 laboratorio', 'cláusulas iso 17025', 'norma competencia de laboratorios'],
  },
  {
    titulo: 'Imparcialidad, confidencialidad y opciones del sistema de gestión',
    unidad: UNIDAD,
    duracion: 25,
    gancho: {
      titulo: 'El jefe que también vende',
      texto: 'El director comercial de una empresa firma los informes del laboratorio y, cuando un cliente importante amenaza con irse, presiona para «redondear» un resultado. No hubo dinero de por medio, pero sí un riesgo evidente. La norma exige **imparcialidad** no porque desconfíe de las personas, sino porque los conflictos de interés existen y hay que **identificarlos y controlarlos** antes de que afecten un resultado.',
    },
    objetivos: [
      'Explicar los requisitos de imparcialidad y confidencialidad.',
      'Identificar riesgos de imparcialidad y sus controles.',
      'Diferenciar las opciones A y B del sistema de gestión.',
    ],
    conceptos: [
      { icono: 'Scale', termino: 'Imparcialidad', definicion: 'Objetividad real y percibida: las decisiones del laboratorio no se ven comprometidas por intereses comerciales, financieros u otros.' },
      { icono: 'Lock', termino: 'Confidencialidad', definicion: 'Protección de la información obtenida o creada por el laboratorio, salvo lo que el cliente haga público o la ley exija revelar.' },
      { icono: 'GitBranch', termino: 'Opciones A y B', definicion: 'Dos formas de cumplir el sistema de gestión: la A lista requisitos mínimos; la B es para laboratorios con un sistema según ISO 9001.' },
    ],
    mapa: {
      centro: 'Imparcialidad y opciones',
      ramas: [
        { titulo: 'Imparcialidad', icono: 'Scale', nodos: ['Identificar riesgos', 'Eliminar o minimizar', 'Compromiso de la dirección'] },
        { titulo: 'Confidencialidad', icono: 'Lock', nodos: ['Información del cliente', 'Datos en papel y electrónicos', 'Excepciones legales'] },
        { titulo: 'Opción A', icono: 'ClipboardList', nodos: ['Requisitos mínimos del sistema', 'Documentos y registros', 'Riesgos y mejora'] },
        { titulo: 'Opción B', icono: 'Network', nodos: ['Sistema según ISO 9001', 'Cumple además las cláusulas 4 a 7'] },
      ],
    },
    secciones: [
      {
        titulo: 'Imparcialidad y confidencialidad',
        parrafos: [
          'La **imparcialidad** es más que honestidad: incluye la objetividad **percibida**. El laboratorio debe identificar los riesgos para su imparcialidad (relaciones comerciales, parentescos, presión por tiempos, resultados que afectan un bono) y demostrar cómo los **elimina o minimiza**. El manual de BPL coincide: pide medidas para que la gerencia y el personal no estén sujetos a **presiones** comerciales, políticas, financieras u otras, ni a **conflictos de interés**.',
          'La **confidencialidad** protege la información del cliente y la que se genera en las actividades. El manual de BPL exige una política y un procedimiento que cubra las **autorizaciones de comercialización**, la **transferencia de resultados** y los datos de los archivos **en papel y electrónicos**. En la práctica: acuerdos firmados, accesos por perfil, pantallas bloqueadas, envíos cifrados y cuidado con lo que se comenta en pasillos.',
        ],
      },
      {
        titulo: 'Opción A u opción B',
        parrafos: [
          'La cláusula 8 ofrece dos caminos. Con la **opción A**, el laboratorio cumple una lista de requisitos del sistema de gestión: documentación, control de documentos y registros, acciones para riesgos y oportunidades, mejora, acciones correctivas, auditorías internas y revisión por la dirección. Con la **opción B**, el laboratorio opera con un sistema según **ISO 9001** que respalda y demuestra el cumplimiento de las cláusulas **4 a 7**.',
          'La opción B conviene a organizaciones que ya tienen ISO 9001 y quieren integrar el laboratorio; la A, a laboratorios que empiezan o que no necesitan un sistema más amplio. Ninguna exime de las cláusulas 4 a 7, que son el corazón de la competencia técnica. En ambas, el auditor buscará que el sistema **funcione**, no solo que exista el documento.',
        ],
      },
    ],
    caso: {
      titulo: 'El conflicto de interés',
      contexto: 'Un analista analiza muestras de una empresa en la que trabaja su pareja. Nunca se ha detectado un problema.',
      pregunta: '¿Qué hace el laboratorio?',
      opciones: [
        { texto: 'Nada: no hay evidencia de que los resultados estén afectados.', correcta: false, retro: 'La imparcialidad también se percibe: el riesgo debe identificarse y controlarse, aunque no haya daño demostrado.' },
        { texto: 'Declarar el riesgo, reasignar la muestra o poner una revisión independiente y registrar el control.', correcta: true, retro: 'Correcto. Se identifica el riesgo y se documenta la medida que lo minimiza.' },
        { texto: 'Despedir al analista.', correcta: false, retro: 'Es desproporcionado; lo que se pide es un control documentado del riesgo.' },
      ],
    },
    errores: [
      { error: 'Pensar que la imparcialidad se resuelve con una firma.', correccion: 'Identifica riesgos concretos, define controles y revísalos con frecuencia.' },
      { error: 'Hablar de resultados con terceros.', correccion: 'Aplica la política de confidencialidad y deja registro de los accesos.' },
      { error: 'Elegir la opción B sin un sistema ISO 9001 real.', correccion: 'Usa la opción que corresponde a tu organización y demuéstrala.' },
    ],
    comprueba: [
      { pregunta: '¿Qué debe hacer el laboratorio con los riesgos para su imparcialidad?', respuesta: 'Identificarlos y demostrar cómo los elimina o minimiza.' },
      { pregunta: '¿Qué información cubre la confidencialidad en el manual de BPL?', respuesta: 'La de autorizaciones de comercialización, la transferencia de resultados y los datos en papel y electrónicos.' },
      { pregunta: '¿Qué laboratorio usa la opción B?', respuesta: 'El que tiene un sistema de gestión según ISO 9001 que además respalda las cláusulas 4 a 7.' },
    ],
    resumen: [
      'La **imparcialidad** se demuestra identificando y controlando **riesgos** reales y percibidos.',
      'La **confidencialidad** cubre información del cliente, en **papel y electrónica**.',
      '**Opción A**: requisitos del sistema; **opción B**: sistema según **ISO 9001**. Las cláusulas 4 a 7 aplican siempre.',
    ],
    referencias: [R.iso17025, R.une17025, R.res3619],
    keywords: ['imparcialidad laboratorio', 'confidencialidad iso 17025', 'opción a y b iso 17025', 'conflicto de interés laboratorio', 'cláusula 8 iso 17025'],
  },
  {
    titulo: 'Proceso de acreditación de laboratorios ante ONAC',
    unidad: UNIDAD,
    duracion: 25,
    gancho: {
      titulo: 'El camino de la acreditación',
      texto: 'Un laboratorio lleva un año preparándose y decide solicitar la acreditación. La primera pregunta no es técnica: «¿qué papeles, a quién, cuánto dura y qué pasa después?». Conocer las etapas permite planear recursos y evitar la mayor fuente de retrasos: llegar a la visita sin haber cerrado lo que se sabía que faltaba.',
    },
    objetivos: [
      'Describir las etapas del proceso de acreditación ante ONAC.',
      'Explicar qué hace ONAC y de dónde viene su designación.',
      'Preparar el laboratorio para cada etapa.',
    ],
    conceptos: [
      { icono: 'Building2', termino: 'ONAC', definicion: 'Organismo Nacional de Acreditación de Colombia: corporación sin ánimo de lucro, mixta, que acredita la competencia de los organismos de evaluación de la conformidad.' },
      { icono: 'Workflow', termino: 'Evaluación en dos etapas', definicion: 'Una revisión documental y una evaluación en sitio que comprueban la competencia del laboratorio.' },
      { icono: 'Repeat', termino: 'Ciclo de acreditación', definicion: 'Otorgamiento, visitas de vigilancia y renovación que mantienen vigente la acreditación.' },
    ],
    mapa: {
      centro: 'Acreditación ante ONAC',
      ramas: [
        { titulo: 'Solicitar', icono: 'FileText', nodos: ['Solicitud', 'Propuesta y cotización', 'Aceptación y acuerdo'] },
        { titulo: 'Evaluar', icono: 'Search', nodos: ['Etapa 1: documental', 'Etapa 2: en sitio', 'Informe'] },
        { titulo: 'Cerrar', icono: 'Wrench', nodos: ['Correcciones y acciones correctivas', 'Evaluación complementaria', 'Comité y decisión'] },
        { titulo: 'Mantener', icono: 'Repeat', nodos: ['Certificado y contrato', 'Vigilancias', 'Renovación'] },
      ],
    },
    secciones: [
      {
        titulo: 'Quién es ONAC y cómo se solicita',
        parrafos: [
          'ONAC es una **corporación sin ánimo de lucro, de naturaleza mixta**, constituida en 2007, que actúa como organismo nacional de acreditación según la designación del capítulo 26 del **Decreto 1074 de 2015**. Acredita la competencia técnica de organismos de evaluación de la conformidad, entre ellos laboratorios de ensayo y calibración, y es también autoridad de monitoreo en **BPL de la OCDE**.',
          'El proceso comienza con la **solicitud** (alcance, documentos del sistema y evidencias), sigue con la **propuesta y cotización** y, al aceptar, con el **acuerdo** y la **programación**. Definir bien el **alcance** es clave: qué ensayos, métodos, matrices y rangos se quieren acreditar. Un alcance pequeño y bien sostenido es mejor que uno grande y débil.',
        ],
      },
      {
        titulo: 'Evaluar, cerrar y mantener',
        parrafos: [
          'La evaluación tiene una **etapa 1**, documental, y una **etapa 2**, en sitio, en la que el equipo observa ensayos, entrevista al personal y revisa registros. Al final queda un **informe** con los hallazgos. El laboratorio presenta un **plan de correcciones y acciones correctivas**; puede haber una **evaluación complementaria**; y el expediente pasa al **comité de acreditación** y a la **decisión**. Si es favorable, se firma el **contrato** y se entrega el **certificado**.',
          'La acreditación es un **ciclo**: después del otorgamiento vienen las **vigilancias** y la **renovación**. Se mantiene si el laboratorio sigue cumpliendo, participa en **ensayos de aptitud** y avisa de cambios relevantes. El certificado se **publica** en el sitio de ONAC y, desde ese momento, el laboratorio tiene los derechos y las obligaciones de usar el símbolo.',
        ],
      },
    ],
    caso: {
      titulo: 'Hallazgos en la etapa 1',
      contexto: 'En la etapa documental, ONAC señala que el alcance solicitado incluye un método que el laboratorio aún no ha validado.',
      pregunta: '¿Qué haces?',
      opciones: [
        { texto: 'Esperar a la etapa 2 para explicarlo.', correcta: false, retro: 'Los hallazgos de la etapa 1 se atienden antes de la visita; llegar con ellos sin resolver aumenta el riesgo.' },
        { texto: 'Validar el método antes de la etapa 2 o retirarlo del alcance y documentar la decisión.', correcta: true, retro: 'Correcto. El alcance debe ser sostenible con evidencia.' },
        { texto: 'Cambiar el nombre del método en la solicitud.', correcta: false, retro: 'Eso no resuelve la falta de validación y afecta la confianza.' },
      ],
    },
    errores: [
      { error: 'Pedir un alcance más grande de lo que se puede demostrar.', correccion: 'Empieza con un alcance sólido y amplíalo después.' },
      { error: 'Llegar a la visita con hallazgos documentales sin resolver.', correccion: 'Cierra la etapa 1 antes de la etapa 2.' },
      { error: 'Olvidar las vigilancias.', correccion: 'Planea recursos para mantener la acreditación, no solo para obtenerla.' },
    ],
    comprueba: [
      { pregunta: '¿Cuáles son las dos etapas de la evaluación?', respuesta: 'La etapa 1, documental, y la etapa 2, en sitio.' },
      { pregunta: '¿Qué presenta el laboratorio después del informe?', respuesta: 'Un plan de correcciones y acciones correctivas.' },
      { pregunta: '¿De qué depende el ciclo de acreditación?', respuesta: 'De las vigilancias y la renovación, además de cumplir y participar en ensayos de aptitud.' },
    ],
    resumen: [
      '**ONAC** acredita la competencia; está designado por el **Decreto 1074 de 2015**.',
      'Etapas: solicitud, acuerdo, **documental**, **en sitio**, informe, correcciones, comité y decisión.',
      'La acreditación es un **ciclo** con vigilancias y renovación.',
    ],
    referencias: [R.onacPresentacion, R.une17025],
    keywords: ['acreditación onac', 'proceso de acreditación laboratorio', 'cómo acreditar un laboratorio colombia', 'onac iso 17025', 'etapas de acreditación'],
  },
  {
    titulo: 'Ensayos de aptitud y comparaciones interlaboratorio',
    unidad: UNIDAD,
    duracion: 25,
    gancho: {
      titulo: 'El resultado que solo tú obtienes',
      texto: 'Un laboratorio siempre obtiene 101 % en su control. Está seguro de que su método es excelente. En un ensayo de aptitud, doce laboratorios reciben la misma muestra; once obtienen 96 % y él 101 %. Nadie «acertó» ni «falló» por sí mismo, pero la comparación muestra un **sesgo** que sus controles internos nunca le mostraron. Los **ensayos de aptitud** son el espejo externo del laboratorio.',
    },
    objetivos: [
      'Explicar qué son los ensayos de aptitud y las comparaciones interlaboratorio.',
      'Interpretar un resultado con el puntaje z.',
      'Aplicar la política de ONAC y el manual de BPL sobre participación.',
    ],
    conceptos: [
      { icono: 'Users', termino: 'Ensayo de aptitud (EA)', definicion: 'Evaluación del desempeño de un laboratorio frente a criterios preestablecidos, mediante comparación con otros laboratorios.' },
      { icono: 'Sigma', termino: 'Puntaje z', definicion: 'Diferencia entre el resultado del laboratorio y el valor asignado, en unidades de la desviación estándar del ensayo.' },
      { icono: 'ClipboardList', termino: 'Plan de participación', definicion: 'Documento que define nivel, frecuencia y alcances de participación, con base en la evaluación de riesgos.' },
    ],
    mapa: {
      centro: 'Ensayos de aptitud',
      ramas: [
        { titulo: 'Para qué', icono: 'Target', nodos: ['Detectar sesgos', 'Validar resultados', 'Generar confianza'] },
        { titulo: 'Cómo se lee', icono: 'Sigma', nodos: ['Hasta 2: satisfactorio', 'De 2 a 3: cuestionable', 'Más de 3: insatisfactorio'] },
        { titulo: 'Política', icono: 'FileText', nodos: ['Plan según riesgo', 'Proveedor acreditado', 'Alternativas justificadas'] },
        { titulo: 'Después', icono: 'Wrench', nodos: ['Investigar la causa', 'Acciones correctivas', 'Registrar y repetir'] },
      ],
    },
    secciones: [
      {
        titulo: 'Qué son y cómo se interpretan',
        parrafos: [
          'En un **ensayo de aptitud**, un proveedor envía la misma muestra a varios laboratorios y compara los resultados con un **valor asignado**. Una comparación interlaboratorio distinta al ensayo de aptitud es parecida, pero la organizan otros medios. El manual de BPL pide políticas para participar en **ensayos de competencia** y ensayos en colaboración, y que los laboratorios oficiales participen con regularidad.',
          'El **puntaje z** resume el desempeño: indica a cuántas desviaciones estándar está el resultado del valor asignado. La regla usual es: hasta **2** (en valor absoluto), **satisfactorio**; entre **2 y 3**, **cuestionable**; más de **3**, **insatisfactorio**. Un z alto no dice qué falló: dice que hay que investigar, por ejemplo la preparación de la muestra, el estándar, el equipo, la integración o el cálculo.',
        ],
      },
      {
        titulo: 'La política de ONAC',
        parrafos: [
          'ONAC actualizó su política sobre ensayos de aptitud y comparaciones en el documento **CEA-3.0-04**, versión 5, aplicable desde el 15 de julio de 2025 y alineado con la política internacional de ILAC. Pide un **plan de participación** basado en el riesgo, que define nivel, frecuencia y alcance durante el ciclo de acreditación. Las opciones van de lo más sólido (un ensayo de aptitud acreditado con **ISO/IEC 17043** dentro de su alcance) a alternativas justificadas cuando no hay disponibles.',
          'Los resultados **cuestionables o no satisfactorios** exigen analizar la causa y tomar acciones correctivas; la política describe plazos de reporte y casos en los que puede llegar a cesar la condición de acreditado. En todos los casos, el laboratorio **registra** cada participación, su análisis y lo que hizo.',
        ],
      },
    ],
    caso: {
      titulo: 'Un z de 3,4',
      contexto: 'En un ensayo de aptitud de pH, el laboratorio obtiene z = 3,4. El analista propone repetir la medición y, si da bien, cerrar el tema.',
      pregunta: '¿Qué corresponde?',
      opciones: [
        { texto: 'Repetir y cerrar si el nuevo resultado es bueno.', correcta: false, retro: 'Repetir no explica por qué ocurrió; el desempeño insatisfactorio se investiga.' },
        { texto: 'Investigar la causa (calibración del electrodo, soluciones patrón, temperatura), evaluar si afectó otros resultados, corregir y documentar.', correcta: true, retro: 'Correcto. Es la oportunidad de encontrar un sesgo antes de que afecte a un cliente.' },
        { texto: 'Pedir al proveedor que cambie el valor asignado.', correcta: false, retro: 'El valor asignado no se ajusta para que un laboratorio quede bien.' },
      ],
    },
    errores: [
      { error: 'Participar sin analizar el resultado.', correccion: 'Cada participación se analiza, incluso cuando es satisfactoria.' },
      { error: 'Elegir ensayos que no representan tu alcance.', correccion: 'Planéalos según el riesgo y los métodos que usas de verdad.' },
      { error: 'Esconder un resultado insatisfactorio.', correccion: 'Regístralo, investiga y actúa.' },
    ],
    comprueba: [
      { pregunta: '¿Qué indica un z de 2,5?', respuesta: 'Un resultado cuestionable: entre 2 y 3 desviaciones del valor asignado.' },
      { pregunta: '¿Qué contiene el plan de participación de ONAC?', respuesta: 'El nivel, la frecuencia y los alcances de participación, según la evaluación de riesgos.' },
      { pregunta: '¿Qué se hace ante un resultado insatisfactorio?', respuesta: 'Investigar la causa, tomar acciones correctivas, evaluar el impacto y documentar.' },
    ],
    resumen: [
      'Los **ensayos de aptitud** muestran sesgos que los controles internos no ven.',
      'El **puntaje z** se lee así: hasta 2, satisfactorio; 2 a 3, cuestionable; más de 3, insatisfactorio.',
      'ONAC pide un **plan basado en riesgos**; todo resultado se analiza y se registra.',
    ],
    referencias: [R.onacEnsayosAptitud, R.res3619],
    keywords: ['ensayos de aptitud', 'proficiency testing laboratorio', 'puntaje z', 'comparación interlaboratorio', 'cea-3.0-04 onac'],
  },
  {
    titulo: 'Uso del símbolo de acreditado y Directorio Oficial de Acreditados',
    unidad: UNIDAD,
    duracion: 20,
    gancho: {
      titulo: 'El sello en la propuesta',
      texto: 'Un cliente recibe una propuesta con un sello de «acreditado» muy visible. Antes de firmar, alguien busca al laboratorio en el directorio: está acreditado para otro ensayo y la acreditación de ese método venció hace dos meses. El sello decía verdad a medias, y una verdad a medias puede costar caro. Saber leer el **símbolo** y consultar el **directorio oficial** es una habilidad que protege al laboratorio, al cliente y al paciente.',
    },
    objetivos: [
      'Explicar qué indica el símbolo de acreditado y quién puede usarlo.',
      'Consultar el Directorio Oficial de Acreditados antes de contratar o aceptar un informe.',
      'Reconocer los usos indebidos del símbolo.',
    ],
    conceptos: [
      { icono: 'BadgeCheck', termino: 'Símbolo de acreditado', definicion: 'Marca registrada con la que una organización acreditada por ONAC indica su condición de acreditado.' },
      { icono: 'Search', termino: 'Directorio Oficial de Acreditados (DOA)', definicion: 'Fuente oficial de ONAC para verificar la acreditación, el alcance y la vigencia de un organismo.' },
      { icono: 'AlertTriangle', termino: 'Uso indebido', definicion: 'Emplear el símbolo sin estar acreditado, fuera del alcance o con la acreditación suspendida, retirada o vencida.' },
    ],
    mapa: {
      centro: 'Símbolo y directorio',
      ramas: [
        { titulo: 'Quién lo usa', icono: 'BadgeCheck', nodos: ['Organismos acreditados', 'Según el reglamento de ONAC', 'Dentro del alcance'] },
        { titulo: 'Cuándo no', icono: 'XCircle', nodos: ['En proceso de acreditación', 'Suspendida, retirada o vencida', 'Fuera del alcance'] },
        { titulo: 'Cómo verificar', icono: 'Search', nodos: ['Buscar en el directorio', 'Leer el alcance', 'Revisar la vigencia'] },
        { titulo: 'Para qué sirve', icono: 'Target', nodos: ['Contratar con confianza', 'Aceptar informes', 'Evitar engaños'] },
      ],
    },
    secciones: [
      {
        titulo: 'Qué dice el símbolo',
        parrafos: [
          'El símbolo de acreditado es una **marca registrada** con la que una organización acreditada por ONAC muestra su condición. Su uso se rige por el **Reglamento de uso de los símbolos** (código RAC-3.0-03) y por el contrato de acreditación. Lo puede usar quien está acreditado y **dentro del alcance** de su acreditación. Lo que no demuestra es que **todo** lo que hace el laboratorio esté acreditado: solo los ensayos incluidos en el alcance.',
          'Las reglas de ONAC señalan que no puede usarse, entre otros casos, cuando la acreditación no se ha **publicado**, está **suspendida, reducida o retirada**, o **vencida**; tampoco quien está **en proceso** de acreditarse. Un informe con símbolo debe dejar claro qué resultados son acreditados y cuáles no.',
        ],
      },
      {
        titulo: 'Cómo verificar antes de confiar',
        parrafos: [
          'El **Directorio Oficial de Acreditados** (DOA) es la fuente para comprobar si un laboratorio está acreditado, **para qué** y **hasta cuándo**. Antes de contratar o de aceptar un informe, conviene revisar cuatro cosas: que el organismo exista en el directorio, que el **alcance** incluya el ensayo, el método y la matriz que necesitas, que esté **vigente** y que el número de acreditación coincida con el del informe.',
          'Como cliente, guarda una captura o el enlace de la consulta con la **fecha**. Como laboratorio, revisa con frecuencia tus propias páginas, papelería y propuestas: quitar a tiempo un símbolo vencido evita un problema serio.',
        ],
      },
    ],
    caso: {
      titulo: 'El informe con sello',
      contexto: 'Recibes un informe de un laboratorio externo con símbolo de acreditado. El ensayo que te interesa no aparece en el alcance que muestra el directorio.',
      pregunta: '¿Qué haces?',
      opciones: [
        { texto: 'Aceptarlo: el laboratorio está acreditado.', correcta: false, retro: 'La acreditación cubre solo los ensayos del alcance; el tuyo no está.' },
        { texto: 'Preguntar al laboratorio y no tratar ese resultado como acreditado; evaluar si cumple tus requisitos por otra vía.', correcta: true, retro: 'Correcto. La verificación en el directorio define qué está cubierto.' },
        { texto: 'Rechazar todos los informes del laboratorio.', correcta: false, retro: 'Los ensayos dentro del alcance sí pueden estar cubiertos; se analiza caso por caso.' },
      ],
    },
    errores: [
      { error: 'Confiar en el sello sin mirar el alcance.', correccion: 'Consulta el directorio y confirma ensayo, método y matriz.' },
      { error: 'Usar el símbolo mientras te acreditas.', correccion: 'No puede usarlo quien está en proceso.' },
      { error: 'Olvidar retirar el símbolo tras un vencimiento.', correccion: 'Revisa y actualiza todos los documentos y páginas.' },
    ],
    comprueba: [
      { pregunta: '¿Qué indica el símbolo de acreditado?', respuesta: 'Que la organización está acreditada por ONAC, dentro del alcance que tiene.' },
      { pregunta: '¿Dónde se verifica la acreditación de un laboratorio?', respuesta: 'En el Directorio Oficial de Acreditados (DOA) de ONAC.' },
      { pregunta: '¿Qué se revisa en el directorio?', respuesta: 'Que exista, que el alcance incluya el ensayo y que esté vigente.' },
    ],
    resumen: [
      'El **símbolo** indica acreditación, pero solo **dentro del alcance**.',
      'No lo usa quien está en **proceso** ni quien la tiene suspendida, retirada o vencida.',
      'Verifica siempre en el **Directorio Oficial de Acreditados**.',
    ],
    referencias: [R.onacSimbolo, R.onacPresentacion],
    keywords: ['símbolo de acreditado onac', 'directorio oficial de acreditados', 'rac-3.0-03', 'verificar laboratorio acreditado', 'alcance de acreditación'],
  },
  {
    titulo: 'Organización, responsabilidades y control documental del laboratorio',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: 'Tres versiones del mismo procedimiento',
      texto: 'Al lado del equipo de HPLC hay un procedimiento impreso. En el computador hay otro, más nuevo. Un analista trabaja con una copia que guardó en su correo. Los tres son distintos, y cada uno cree tener la versión vigente. Nadie actuó mal: faltó **control de documentos**. Esta clase muestra cómo se organiza el laboratorio y cómo se evita que tres versiones vivan a la vez.',
    },
    objetivos: [
      'Describir la organización y las responsabilidades que exige el manual de BPL.',
      'Aplicar el control de documentos y de registros.',
      'Definir periodos de conservación y cambios controlados.',
    ],
    conceptos: [
      { icono: 'FileText', termino: 'Documento controlado', definicion: 'Documento con identificación, versión y fecha únicas, aprobado y distribuido según una lista maestra.' },
      { icono: 'UserCheck', termino: 'Gerente de calidad', definicion: 'Persona designada para asegurar el cumplimiento del sistema, con acceso directo a los niveles más altos de la gerencia.' },
      { icono: 'Archive', termino: 'Registro', definicion: 'Evidencia de lo que se hizo: observaciones originales, cálculos, calibraciones y resultados.' },
    ],
    mapa: {
      centro: 'Organización y documentos',
      ramas: [
        { titulo: 'Organización', icono: 'Building2', nodos: ['Entidad legal', 'Organigrama', 'Responsabilidades y sustitutos'] },
        { titulo: 'Jefaturas', icono: 'UserCheck', nodos: ['Jefe de laboratorio', 'Gerente de calidad', 'Confidencialidad e imparcialidad'] },
        { titulo: 'Documentos', icono: 'FileText', nodos: ['Lista maestra', 'Versión única', 'POE junto al equipo', 'Obsoletos retirados'] },
        { titulo: 'Registros', icono: 'Archive', nodos: ['Páginas numeradas', 'Permiten repetir', 'Acceso restringido'] },
      ],
    },
    secciones: [
      {
        titulo: 'Organización y responsabilidades',
        parrafos: [
          'El laboratorio debe ser o pertenecer a una entidad **legalmente autorizada y responsable**, con **organigrama** y responsabilidades, autoridades y relaciones definidas para todo el personal que gestiona, ejecuta o verifica el trabajo. Debe nombrar **sustitutos** para el personal clave, asegurar la **supervisión** de quienes están en entrenamiento y designar un **jefe de laboratorio** con responsabilidad total y un **gerente de calidad** con acceso directo a la alta dirección.',
          'También debe asegurar la **trazabilidad de la muestra** desde que llega hasta el informe, mantener una **colección actualizada** de especificaciones y documentos, y contar con procedimientos de **seguridad**. En un laboratorio grande, la coordinación entre unidades que trabajan la misma muestra es un requisito, no una cortesía.',
        ],
      },
      {
        titulo: 'Documentos y registros bajo control',
        parrafos: [
          'Los documentos se gobiernan con una **lista maestra** y reglas simples: cada uno con identificación, **número de versión y fecha de implementación** únicos; los procedimientos **disponibles** en los lugares donde se usan; los documentos **actualizados y revisados**; los inválidos **retirados** y reemplazados de inmediato; los anteriores **archivados** para conservar la historia; y el personal **capacitado** en los nuevos. La documentación de calidad, incluidos los registros, se conserva un **mínimo de cinco años**.',
          'Los **registros** son otra cosa: guardan lo que se hizo. Deben ser legibles, recuperables, protegidos de daños y modificaciones, y con información suficiente para **repetir** el ensayo o **recalcular** el resultado, además de identificar a quienes participaron. Para productos en el mercado, el manual recomienda conservarlos la **vida útil más un año**, salvo reglas más exigentes.',
        ],
      },
    ],
    caso: {
      titulo: 'La copia personal',
      contexto: 'Un analista trabaja con una copia que guardó en su computador hace dos años. Su resultado difiere del de un colega.',
      pregunta: '¿Cuál es la causa de fondo?',
      opciones: [
        { texto: 'El analista fue descuidado.', correcta: false, retro: 'La copia no controlada muestra que el sistema permitió que existieran versiones fuera de control.' },
        { texto: 'Falla el control de documentos: hay copias no controladas y la versión vigente no está donde se usa.', correcta: true, retro: 'Correcto. La acción va sobre el sistema: lista maestra, retiro de obsoletos y versión única accesible.' },
        { texto: 'El colega usó otro equipo.', correcta: false, retro: 'La evidencia apunta a la versión del procedimiento; se comprueba antes de cambiar la hipótesis.' },
      ],
    },
    errores: [
      { error: 'Permitir copias personales de los procedimientos.', correccion: 'Controla la versión y el lugar de uso.' },
      { error: 'Borrar documentos viejos.', correccion: 'Archívalos: la historia permite entender un resultado pasado.' },
      { error: 'Confundir documento con registro.', correccion: 'El documento dice cómo hacerlo; el registro demuestra qué se hizo.' },
    ],
    comprueba: [
      { pregunta: '¿Cuánto tiempo se conserva, como mínimo, la documentación de calidad?', respuesta: 'Cinco años.' },
      { pregunta: '¿Qué debe permitir un registro de ensayo?', respuesta: 'Repetir el ensayo o recalcular el resultado, e identificar al personal.' },
      { pregunta: '¿Qué acceso debe tener el gerente de calidad?', respuesta: 'Directo a los niveles más altos de la gerencia.' },
    ],
    resumen: [
      'Organigrama, **responsabilidades**, sustitutos, jefe de laboratorio y **gerente de calidad**.',
      'Documentos con **versión única**, lista maestra y obsoletos archivados.',
      'Registros que permiten **repetir o recalcular**; documentación de calidad, mínimo **cinco años**.',
    ],
    referencias: [R.res3619, R.trs957],
    keywords: ['control documental laboratorio', 'procedimientos operativos estándar laboratorio', 'organigrama laboratorio control de calidad', 'registros de laboratorio bpl', 'lista maestra de documentos'],
  },
  {
    titulo: 'Personal: competencia, calificación de analistas y capacitación',
    unidad: UNIDAD,
    duracion: 25,
    gancho: {
      titulo: '«Tiene veinte años de experiencia»',
      texto: 'Es la respuesta más usada cuando se pregunta por la competencia de un analista, y la menos útil para un inspector. La experiencia ayuda, pero la pregunta es otra: ¿cómo demuestra el laboratorio que esta persona puede hacer **este** método, hoy, con **este** equipo? La norma no pide títulos bonitos: pide **evidencia de competencia**.',
    },
    objetivos: [
      'Explicar qué exige el manual de BPL sobre el personal.',
      'Diseñar un esquema de inducción, entrenamiento, calificación y autorización.',
      'Registrar la competencia con evidencia verificable.',
    ],
    conceptos: [
      { icono: 'GraduationCap', termino: 'Competencia', definicion: 'Capacidad de realizar una tarea aplicando educación, capacitación, conocimiento técnico y experiencia.' },
      { icono: 'BadgeCheck', termino: 'Calificación de analista', definicion: 'Demostración documentada de que una persona realiza un método según criterios definidos.' },
      { icono: 'Signature', termino: 'Autorización', definicion: 'Permiso formal para ejecutar métodos, usar equipos o firmar resultados, otorgado tras calificarse.' },
    ],
    mapa: {
      centro: 'Personal competente',
      ramas: [
        { titulo: 'Contratar', icono: 'Users', nodos: ['Perfil del cargo', 'Educación y experiencia', 'Contrato y supervisión'] },
        { titulo: 'Formar', icono: 'GraduationCap', nodos: ['Inducción', 'Entrenamiento por método', 'Supervisión formal'] },
        { titulo: 'Calificar', icono: 'BadgeCheck', nodos: ['Prueba de desempeño', 'Criterios de aceptación', 'Autorización'] },
        { titulo: 'Mantener', icono: 'Repeat', nodos: ['Evaluaciones periódicas', 'Ensayos de aptitud', 'Recalificar tras cambios'] },
      ],
    },
    secciones: [
      {
        titulo: 'Lo que pide el manual',
        parrafos: [
          'El manual de BPL exige **personal suficiente** con la educación, capacitación, conocimiento técnico y experiencia para sus funciones; pide que la gerencia técnica **asegure la competencia** de quienes operan equipos y realizan ensayos, y que el personal en entrenamiento sea **supervisado** y tenga una **evaluación formal** al terminar. Los **analistas** deben ser graduados en farmacia, química analítica, microbiología u otras materias pertinentes; el personal técnico debe contar con la formación de su especialidad.',
          'Los cargos deben tener **descripciones vigentes** y el laboratorio debe conservar **registros** con las áreas de competencia, la capacitación y la experiencia de cada persona. El **jefe de laboratorio** responde por el contenido de los certificados e informes; el **gerente de calidad** vela por el sistema; y las sustancias controladas quedan bajo una **persona autorizada**.',
        ],
      },
      {
        titulo: 'Un esquema que funciona',
        parrafos: [
          '**Inducción**: normas, seguridad, ética, integridad de datos. **Entrenamiento por método**: lectura del procedimiento, demostración, práctica supervisada y registro de cada paso. **Calificación**: el analista analiza muestras de resultado conocido, o compara con un analista calificado, frente a **criterios de aceptación** definidos (por ejemplo, exactitud y repetibilidad). **Autorización**: con la firma del responsable, para métodos, equipos y tipos de informe. **Mantenimiento**: evaluación periódica, ensayos de aptitud, y **recalificación** tras cambios, ausencias largas o errores repetidos.',
          'La regla de oro es la **evidencia**: si no hay registro de que una persona se calificó en un método, para un inspector no lo hizo. Una hoja simple, con fecha, método, resultado de la prueba y firma de quien autorizó, vale más que un diploma genérico.',
        ],
      },
    ],
    caso: {
      titulo: 'Regreso después de un año',
      contexto: 'Una analista vuelve tras un año fuera. Antes hacía disolución con regularidad. El método cambió de versión hace seis meses.',
      pregunta: '¿Qué procede?',
      opciones: [
        { texto: 'Que empiece de inmediato: ya sabe el método.', correcta: false, retro: 'El método cambió y pasó un año; necesita demostrar competencia en la versión vigente.' },
        { texto: 'Entrenamiento en la versión vigente, calificación con criterios definidos y nueva autorización, con registro.', correcta: true, retro: 'Correcto. La ausencia y el cambio de versión exigen recalificar.' },
        { texto: 'Que lea el procedimiento y firme.', correcta: false, retro: 'Leer no demuestra competencia práctica en el método.' },
      ],
    },
    errores: [
      { error: 'Usar la antigüedad como prueba de competencia.', correccion: 'Demuéstrala con calificación documentada por método.' },
      { error: 'Autorizar sin criterio.', correccion: 'Define la prueba y el resultado que habilita.' },
      { error: 'No recalificar tras un cambio.', correccion: 'Los cambios de método, equipo o ausencias largas reactivan la calificación.' },
    ],
    comprueba: [
      { pregunta: '¿Qué exige el manual sobre el personal en entrenamiento?', respuesta: 'Supervisión y una evaluación formal después del entrenamiento.' },
      { pregunta: '¿Quién responde por el contenido de los certificados de análisis?', respuesta: 'El jefe de laboratorio.' },
      { pregunta: '¿Qué contiene una calificación de analista?', respuesta: 'Una prueba con criterios de aceptación, resultado y autorización firmada.' },
    ],
    resumen: [
      'La competencia se **demuestra**, no se supone por la experiencia.',
      'Esquema: **inducción, entrenamiento, calificación, autorización y mantenimiento**.',
      'Recalifica tras **cambios** o ausencias y guarda la **evidencia**.',
    ],
    referencias: [R.res3619, R.trs957],
    keywords: ['competencia del personal de laboratorio', 'calificación de analistas', 'capacitación laboratorio bpl', 'autorización de analistas', 'personal bpl'],
  },
];
