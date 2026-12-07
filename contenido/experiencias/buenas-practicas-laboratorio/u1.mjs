/**
 * Unidad 1. Fundamentos y marco normativo de las BPL (5 clases).
 */
import { R } from './refs.mjs';

const UNIDAD = 'Unidad 1. Fundamentos y marco normativo de las BPL';

export default [
  {
    titulo: 'Introducción al curso: ¿qué son las BPL y por qué importan al QF en Colombia?',
    unidad: UNIDAD,
    duracion: 20,
    gancho: {
      titulo: 'El lote que dependía de una cifra',
      texto: 'Un lote de tabletas espera liberación. El resultado de valoración dice 99,2 % y el lote cumple. Pero nadie puede mostrar con qué balanza se pesó el estándar, si el equipo estaba calificado ni quién revisó el cálculo. La cifra existe, pero no se puede creer. Las **Buenas Prácticas de Laboratorio (BPL)** son las reglas que hacen que un resultado se pueda **creer, repetir y defender**, y son la base sobre la que un químico farmacéutico decide si un medicamento llega o no a las personas.',
    },
    objetivos: [
      'Explicar qué son las BPL de control de calidad y por qué son obligatorias.',
      'Reconocer el papel del químico farmacéutico en el laboratorio.',
      'Ubicar la ruta del curso: marco normativo, sistema de gestión, instalaciones, muestras, seguridad y certificación.',
    ],
    conceptos: [
      { icono: 'FlaskConical', termino: 'Buenas Prácticas de Laboratorio (BPL)', definicion: 'Conjunto de reglas y procedimientos operativos que garantizan que los datos generados son reproducibles y representativos, según los considerandos de la Resolución 3619 de 2013.' },
      { icono: 'BadgeCheck', termino: 'Certificado de BPL', definicion: 'Documento con el que el INVIMA certifica que un laboratorio de control de calidad cumple el manual y las guías de BPL.' },
      { icono: 'UserCheck', termino: 'Responsable técnico', definicion: 'Profesional que responde por los análisis fisicoquímicos; en Colombia es un químico farmacéutico en ejercicio legal de su profesión (Resolución 3619, art. 14).' },
    ],
    mapa: {
      centro: 'BPL de control de calidad',
      ramas: [
        { titulo: 'Para qué sirven', icono: 'Target', nodos: ['Datos confiables', 'Decidir sobre los lotes', 'Proteger al paciente'] },
        { titulo: 'La norma', icono: 'Landmark', nodos: ['Resolución 3619 de 2013', 'Decreto 335 de 2022', 'Base OMS, TRS 957'] },
        { titulo: 'El químico farmacéutico', icono: 'UserCheck', nodos: ['Responsable técnico', 'Jefe de laboratorio', 'Preparar la certificación'] },
        { titulo: 'El curso', icono: 'BookOpen', nodos: ['Gestión y personal', 'Instalaciones y equipos', 'Muestras y datos', 'Seguridad y certificación'] },
      ],
    },
    secciones: [
      {
        titulo: 'Qué son y por qué importan',
        parrafos: [
          'La **Resolución 3619 de 2013** define las BPL como un conjunto de reglas y procedimientos que aseguran que los datos del laboratorio son **reproducibles y representativos**, y con ello la validez y confiabilidad de los resultados. Se aplica a los laboratorios que hacen control de calidad de productos farmacéuticos, sean del propio fabricante o **externos** que prestan el servicio, dentro o fuera del país.',
          'El laboratorio decide con números: el lote cumple o no cumple, el estudio de estabilidad permite o no un vencimiento, la materia prima entra o se rechaza. Si el dato no es confiable, la decisión tampoco lo es, y quien corre el riesgo es el **paciente**. Por eso un resultado sin trazabilidad, sin equipo calificado o sin revisión es, para un inspector, un resultado que no existe.',
        ],
      },
      {
        titulo: 'El químico farmacéutico y la ruta del curso',
        parrafos: [
          'La norma pone al químico farmacéutico en el centro: la **responsabilidad técnica** de los análisis fisicoquímicos en Colombia corresponde a un químico farmacéutico en ejercicio legal (art. 14); en microbiología responde un microbiólogo, bacteriólogo u otro profesional con la formación requerida. El QF participa también como jefe de laboratorio, en la revisión de resultados y en la preparación de la visita del INVIMA.',
          'En este curso, la **unidad 1** presenta las normas. La **unidad 2** explica el sistema de gestión, la acreditación y el personal. La **unidad 3**, las instalaciones, los equipos y la metrología. La **unidad 4**, los reactivos, estándares, muestras e integridad de datos. La **unidad 5**, la seguridad, los residuos y el proceso de **certificación** ante el INVIMA.',
        ],
      },
    ],
    caso: {
      titulo: 'Un dato sin historia',
      contexto: 'Un cliente pide los datos crudos de un análisis de hace dos años. Aparece el certificado de análisis, pero no la hoja de trabajo ni el registro del equipo usado.',
      pregunta: '¿Qué dice este hallazgo?',
      opciones: [
        { texto: 'Que el certificado es suficiente: ahí está el resultado.', correcta: false, retro: 'El certificado resume; sin los registros originales no se puede repetir ni recalcular el resultado, que es lo que exigen las BPL.' },
        { texto: 'Que falla la trazabilidad: los registros deben conservarse y permitir repetir o recalcular el ensayo.', correcta: true, retro: 'Correcto. Los registros originales, los cálculos y los datos derivados se conservan según la norma.' },
        { texto: 'Que basta con repetir el análisis hoy.', correcta: false, retro: 'Repetir hoy no reconstruye lo que se hizo hace dos años ni demuestra que el dato original fuera confiable.' },
      ],
    },
    errores: [
      { error: 'Pensar que las BPL son «papeleo» sin efecto en el paciente.', correccion: 'Son la garantía de que la decisión sobre un lote se apoya en datos confiables.' },
      { error: 'Creer que solo el fabricante debe cumplir BPL.', correccion: 'También los laboratorios externos, en el país o en el exterior.' },
      { error: 'Delegar la responsabilidad técnica en cualquiera.', correccion: 'La fisicoquímica la asume un químico farmacéutico; la microbiología, un profesional con la formación requerida.' },
    ],
    comprueba: [
      { pregunta: '¿Cómo define la Resolución 3619 las BPL?', respuesta: 'Como reglas y procedimientos operativos que garantizan que los datos son reproducibles y representativos.' },
      { pregunta: '¿A quién obligan las BPL?', respuesta: 'A los laboratorios que hacen control de calidad de productos farmacéuticos, del fabricante o externos, en Colombia o fuera.' },
      { pregunta: '¿Quién responde técnicamente por los análisis fisicoquímicos?', respuesta: 'Un químico farmacéutico en ejercicio legal de su profesión.' },
    ],
    resumen: [
      'Las **BPL** hacen que un resultado se pueda **creer, repetir y defender**.',
      'La **Resolución 3619 de 2013** obliga a laboratorios propios y externos.',
      'El **químico farmacéutico** es responsable técnico de la fisicoquímica.',
    ],
    referencias: [R.res3619, R.trs957],
    keywords: ['qué son las bpl', 'buenas prácticas de laboratorio', 'bpl colombia', 'químico farmacéutico laboratorio', 'control de calidad medicamentos bpl'],
  },
  {
    titulo: 'Resolución 3619 de 2013: estructura y alcance',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: 'La norma que el inspector trae impresa',
      texto: 'La visita del INVIMA empieza y la inspectora abre una guía con casillas: «1.1», «1.2», «2.1»… Cada casilla repite un numeral de la **Resolución 3619 de 2013**. Quien conoce cómo está armada la norma sabe qué van a preguntar, dónde buscar la respuesta y qué evidencia preparar. Esta clase recorre su estructura, a quién obliga y cómo se conecta con las normas posteriores.',
    },
    objetivos: [
      'Describir la estructura de la Resolución 3619 de 2013 y sus dos anexos.',
      'Precisar el alcance y las actividades que cubre.',
      'Relacionar la resolución con las normas que la modificaron y con el Decreto 335 de 2022.',
    ],
    conceptos: [
      { icono: 'Landmark', termino: 'Resolución 3619 de 2013', definicion: 'Norma del Ministerio de Salud que expide el Manual de BPL de control de calidad de productos farmacéuticos (anexo 1) y su guía de evaluación (anexo 2).' },
      { icono: 'ClipboardCheck', termino: 'Guía de evaluación', definicion: 'Anexo 2 de la resolución: lista de preguntas por numeral con las respuestas cumple, no cumple y evidencia objetiva.' },
      { icono: 'Building2', termino: 'Laboratorio externo', definicion: 'El que presta el servicio de control de calidad a otros; debe inscribirse ante el INVIMA y certificarse en BPL.' },
    ],
    mapa: {
      centro: 'Resolución 3619 de 2013',
      ramas: [
        { titulo: 'Alcance', icono: 'Target', nodos: ['Laboratorios propios y externos', 'En Colombia y en el exterior', 'Excepto biológicos y gases medicinales'] },
        { titulo: 'Anexo 1: manual', icono: 'BookOpen', nodos: ['Gestión e infraestructura', 'Materiales y equipos', 'Procedimientos de trabajo', 'Seguridad'] },
        { titulo: 'Anexo 2: guía', icono: 'ClipboardCheck', nodos: ['Preguntas por numeral', 'Cumple o no cumple', 'Evidencia objetiva'] },
        { titulo: 'Normas relacionadas', icono: 'Network', nodos: ['Res. 719 de 2014', 'Res. 662 de 2022', 'Decreto 335 de 2022'] },
      ],
    },
    secciones: [
      {
        titulo: 'Qué contiene y a quién obliga',
        parrafos: [
          'Publicada el **17 de septiembre de 2013**, la resolución tiene dos partes. El **anexo 1** es el manual, con la misma estructura del documento de la OMS en que se basa: gestión e infraestructura; materiales, equipos e instrumentos; procedimientos de trabajo, y seguridad. El **anexo 2** es la guía de evaluación, con preguntas por cada numeral y casillas para «cumple», «no cumple» y **evidencia objetiva**.',
          'Obliga a los laboratorios que hacen **control de calidad de productos farmacéuticos**, sean del fabricante o externos, ubicados en Colombia o fuera. **Exceptúa** los que analizan productos **biológicos** y **gases medicinales**. Las actividades cubiertas incluyen ensayos físicos, fisicoquímicos y microbiológicos de materias primas, excipientes, material de envase, producto en proceso y terminado, estudios de **estabilidad** y **validación** de métodos, y, si hay capacidad, muestras de bioequivalencia in vitro. Los laboratorios deben cumplir, además, las normas de **seguridad y salud en el trabajo** y de **gestión ambiental**.',
        ],
      },
      {
        titulo: 'Las normas que la acompañan',
        parrafos: [
          'La resolución fue modificada varias veces: la **719 de 2014** ajustó el trámite y la visita; la **4058 de 2014**, la transitoriedad, y la **662 de 2022** precisó las actividades del artículo 3. El cambio más importante es el **Decreto 335 de 2022**, que entró en vigencia el 30 de junio de 2022 y fija hoy el **procedimiento** para certificarse en BPL: revisión en 15 días hábiles, plazos para responder requerimientos, cronograma de visitas, conceptos «cumple» y «cumple condicionado», y renovación con solicitud al menos cinco días hábiles antes del vencimiento.',
          'En la práctica, la **Resolución 3619** define los **requisitos técnicos** (qué debe tener y hacer el laboratorio) y el **Decreto 335** define el **trámite** (cómo se pide, se visita y se renueva el certificado). Si encuentras en un documento antiguo que la renovación se pide «tres meses antes», es la regla original de la resolución; hoy rige el decreto. La vigencia del certificado la fija la norma especial: **tres años** según la resolución.',
        ],
      },
    ],
    caso: {
      titulo: '¿Está obligado este laboratorio?',
      contexto: 'Un laboratorio externo en Perú analiza tabletas para un fabricante colombiano. Su gerente dice que, al estar en otro país, la norma colombiana no le aplica.',
      pregunta: '¿Qué respondes?',
      opciones: [
        { texto: 'Tiene razón: la resolución solo aplica en Colombia.', correcta: false, retro: 'El alcance incluye laboratorios ubicados en el territorio nacional o fuera de él.' },
        { texto: 'La norma le aplica si analiza productos para el mercado cubierto; el INVIMA puede verificar su cumplimiento y, en el caso de importados, hay reglas para aceptar certificados de otros países.', correcta: true, retro: 'Correcto. El artículo 2 cubre laboratorios externos dentro y fuera del país.' },
        { texto: 'Solo le aplica si es filial de una empresa colombiana.', correcta: false, retro: 'El criterio es la actividad (control de calidad de productos farmacéuticos), no la propiedad.' },
      ],
    },
    errores: [
      { error: 'Usar solo la resolución para el trámite de certificación.', correccion: 'Usa el Decreto 335 de 2022 para el procedimiento y la resolución para los requisitos técnicos.' },
      { error: 'Creer que cubre los productos biológicos.', correccion: 'Los exceptúa, igual que los gases medicinales.' },
      { error: 'Dejar fuera la seguridad y el ambiente.', correccion: 'La norma exige cumplir también las disposiciones de salud en el trabajo y gestión ambiental.' },
    ],
    comprueba: [
      { pregunta: '¿Qué contienen los dos anexos?', respuesta: 'El anexo 1 es el manual de BPL y el anexo 2 es la guía de evaluación.' },
      { pregunta: '¿Qué laboratorios quedan exceptuados?', respuesta: 'Los que analizan productos biológicos y gases medicinales.' },
      { pregunta: '¿Qué norma fija hoy el procedimiento de certificación?', respuesta: 'El Decreto 335 de 2022.' },
    ],
    resumen: [
      'La **Resolución 3619** tiene dos anexos: **manual** y **guía de evaluación**.',
      'Obliga a laboratorios propios y externos, dentro y fuera del país, salvo **biológicos** y **gases medicinales**.',
      'El **Decreto 335 de 2022** rige el trámite; la resolución, los requisitos técnicos y la vigencia de **tres años**.',
    ],
    referencias: [R.res3619, R.decreto335],
    keywords: ['resolución 3619 de 2013', 'manual de bpl colombia', 'alcance resolución 3619', 'guía de evaluación bpl', 'decreto 335 de 2022 bpl'],
  },
  {
    titulo: 'Origen OMS: Informe Técnico 957, Anexo 1',
    unidad: UNIDAD,
    duracion: 25,
    gancho: {
      titulo: 'La misma página, dos idiomas',
      texto: 'Un auditor extranjero pide la norma del laboratorio. La jefe le entrega la Resolución 3619 en español; el auditor abre su copia en inglés del documento de la **OMS** y, numeral a numeral, coinciden. No es casualidad: la norma colombiana se tomó del **Anexo 1 del Informe Técnico 957** de la OMS. Saberlo permite leer bien la norma, entenderse con colegas de otros países y usar las guías de la OMS cuando la colombiana deja dudas.',
    },
    objetivos: [
      'Explicar el origen del manual colombiano en el TRS 957, anexo 1, de la OMS.',
      'Reconocer la estructura y los temas del documento.',
      'Usar las guías relacionadas de la OMS como apoyo.',
    ],
    conceptos: [
      { icono: 'Globe', termino: 'TRS 957, anexo 1', definicion: 'Documento de la OMS de 2010 con las buenas prácticas para laboratorios de control de calidad farmacéutico; es la base del manual colombiano.' },
      { icono: 'Network', termino: 'Red PARF', definicion: 'Red Panamericana para la Armonización de la Reglamentación Farmacéutica; su grupo de trabajo tradujo el documento de la OMS al español.' },
      { icono: 'ClipboardList', termino: 'Documento de autoevaluación', definicion: 'Lista de la OPS para que el laboratorio se califique contra las buenas prácticas; es la base de la guía de evaluación colombiana.' },
    ],
    mapa: {
      centro: 'Del TRS 957 a Colombia',
      ramas: [
        { titulo: 'OMS', icono: 'Globe', nodos: ['Informe técnico 44', 'TRS 957, 2010', 'Cuatro partes'] },
        { titulo: 'Red PARF y OPS', icono: 'Network', nodos: ['Traducción al español', 'Documento técnico 6', 'Autoevaluación'] },
        { titulo: 'Colombia', icono: 'Landmark', nodos: ['Resolución 3619 de 2013', 'Manual y guía', 'Autoevaluación del INVIMA'] },
        { titulo: 'Guías relacionadas', icono: 'BookOpen', nodos: ['Sustancias de referencia', 'Muestreo', 'Validación de métodos'] },
      ],
    },
    secciones: [
      {
        titulo: 'Cómo llegó la norma a Colombia',
        parrafos: [
          'La OMS publicó en 2010 el **Anexo 1 del Informe Técnico 957** (44.º informe del comité de expertos): buenas prácticas para laboratorios de control de calidad de productos farmacéuticos. El grupo de trabajo en BPL de la **Red PARF**, con apoyo de la OPS, lo tradujo al español (Documento Técnico 6) y elaboró un **documento de autoevaluación**. El Ministerio de Salud tomó esos documentos en la **Resolución 3619 de 2013**, y sus considerandos lo dicen de forma expresa.',
          'El manual de la OMS y el colombiano se dividen en **cuatro partes**: gestión e infraestructura (organización, sistema de calidad, documentos, registros, equipos de datos, personal, instalaciones y contratos); materiales, equipos e instrumentos (reactivos, sustancias de referencia, calibración y trazabilidad); procedimientos de trabajo (muestras, hoja de trabajo, validación, ensayos, evaluación, certificado y muestras retenidas), y seguridad. El texto original señala además un apéndice sobre el equipamiento de un laboratorio que empieza y uno mediano.',
        ],
      },
      {
        titulo: 'Para qué sirve conocer el origen',
        parrafos: [
          'Primero, para **interpretar** un numeral dudoso con el texto de origen y con las guías que la propia OMS cita. Segundo, para **prepararse para auditorías** de clientes que usan la norma de la OMS: un laboratorio que cumple la colombiana ya está cerca. Tercero, para encontrar los documentos **relacionados**: la guía de sustancias de referencia química, la de muestreo y las de validación de métodos.',
          'Una precaución: el documento de la OMS se actualiza y cambia de número. La resolución colombiana adopta la versión de **2010**; si la OMS publica una nueva, en Colombia no rige hasta que una norma la adopte. Revisa siempre **qué versión** pide tu cliente y cuál adopta la norma colombiana.',
        ],
      },
    ],
    caso: {
      titulo: 'La versión nueva',
      contexto: 'Un auditor de un cliente internacional pide cumplir la versión más reciente de la guía de la OMS. El laboratorio tiene implementado el manual colombiano (versión de 2010).',
      pregunta: '¿Qué haces?',
      opciones: [
        { texto: 'Ignorar la petición: en Colombia rige la versión de 2010.', correcta: false, retro: 'Es cierto que la norma colombiana adopta la de 2010, pero el contrato con el cliente puede exigir más.' },
        { texto: 'Analizar las diferencias, acordar con el cliente qué se exige y documentar la brecha y el plan, sin dejar de cumplir la norma colombiana.', correcta: true, retro: 'Correcto. Se cumple la norma local y se responde al compromiso contractual con evidencia.' },
        { texto: 'Cambiar de inmediato todos los procedimientos a la versión nueva.', correcta: false, retro: 'Cambiar sin análisis puede apartarte de lo que el INVIMA verifica; primero se evalúa la diferencia.' },
      ],
    },
    errores: [
      { error: 'Leer la resolución sin su fuente.', correccion: 'Consulta el TRS 957, anexo 1, cuando un numeral genere dudas.' },
      { error: 'Suponer que la última versión de la OMS ya rige en Colombia.', correccion: 'Rige la versión adoptada por la norma colombiana, hasta que otra norma la cambie.' },
      { error: 'Olvidar la autoevaluación.', correccion: 'Usa el documento de autoevaluación: es la base de la guía de evaluación.' },
    ],
    comprueba: [
      { pregunta: '¿En qué documento se basa el manual colombiano de BPL?', respuesta: 'En el Anexo 1 del TRS 957 de la OMS, de 2010.' },
      { pregunta: '¿Quién lo tradujo al español?', respuesta: 'El grupo de trabajo en BPL de la Red PARF, con apoyo de la OPS.' },
      { pregunta: '¿Cuántas partes tiene el manual?', respuesta: 'Cuatro: gestión e infraestructura; materiales, equipos e instrumentos; procedimientos de trabajo, y seguridad.' },
    ],
    resumen: [
      'El manual colombiano proviene del **TRS 957, anexo 1**, de la OMS (2010), vía **Red PARF**.',
      'Tiene **cuatro partes**; su guía de evaluación nace de una **autoevaluación**.',
      'Conocer el origen ayuda a **interpretar** y a responder a clientes internacionales.',
    ],
    referencias: [R.trs957, R.res3619],
    keywords: ['trs 957 anexo 1', 'oms buenas prácticas de laboratorio', 'who good practices quality control laboratories', 'red parf bpl', 'origen resolución 3619'],
  },
  {
    titulo: 'Principios BPL de la OCDE para estudios no clínicos',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: 'Las mismas tres letras, otro mundo',
      texto: 'Un laboratorio de control de calidad recibe un correo: «Necesitamos su certificado BPL de la OCDE para el estudio de toxicidad». El responsable busca su certificado del INVIMA y se confunde: también dice BPL. Pero son cosas distintas. Las **BPL de la OCDE** no sirven para analizar un lote de tabletas, sino para que los **estudios no clínicos** de seguridad de una sustancia sean confiables en muchos países. Aprender a distinguirlas evita pagar por el certificado equivocado.',
    },
    objetivos: [
      'Describir qué son los principios BPL de la OCDE y a qué estudios aplican.',
      'Identificar sus roles y elementos: director de estudio, plan de estudio, garantía de calidad y archivo.',
      'Explicar la aceptación mutua de datos y el papel de ONAC en Colombia.',
    ],
    conceptos: [
      { icono: 'BookOpen', termino: 'BPL de la OCDE', definicion: 'Sistema de calidad sobre el proceso organizativo y las condiciones en que se planean, realizan, controlan, registran, archivan y reportan estudios no clínicos de seguridad sanitaria y ambiental.' },
      { icono: 'UserCheck', termino: 'Director de estudio', definicion: 'Persona responsable de la conducción general del estudio; es el punto único de control y responde por el informe final.' },
      { icono: 'Globe', termino: 'Aceptación mutua de datos', definicion: 'Acuerdo de los países OCDE: los datos generados con las guías y los principios BPL deben aceptarse en los demás países miembros.' },
    ],
    mapa: {
      centro: 'BPL de la OCDE',
      ramas: [
        { titulo: 'Aplica a', icono: 'Target', nodos: ['Estudios no clínicos', 'Salud humana y ambiente', 'Químicos, plaguicidas, medicamentos'] },
        { titulo: 'Personas clave', icono: 'Users', nodos: ['Dirección del centro', 'Director de estudio', 'Garantía de calidad'] },
        { titulo: 'Documentos', icono: 'FileText', nodos: ['Plan de estudio', 'Datos originales', 'Informe final', 'Procedimientos'] },
        { titulo: 'En Colombia', icono: 'Landmark', nodos: ['ONAC es autoridad de monitoreo', 'Distinto de la Res. 3619', 'Aceptación mutua de datos'] },
      ],
    },
    secciones: [
      {
        titulo: 'Qué son y a qué aplican',
        parrafos: [
          'La OCDE define las BPL como un **sistema de calidad** que se ocupa del proceso organizativo y las condiciones en que los **estudios no clínicos de seguridad sanitaria y ambiental** se planean, realizan, controlan, registran, archivan y reportan. Se usan en ensayos de toxicidad, ecotoxicidad o propiedades de sustancias como medicamentos, plaguicidas, cosméticos, aditivos o productos químicos, hechos para presentar a una autoridad. **No son** las BPL del control de calidad de lotes.',
          'Los principios revisados se organizan en **diez secciones**: organización y personal del centro; programa de garantía de calidad; instalaciones; aparatos, materiales y reactivos; sistemas de ensayo; productos de ensayo y de referencia; procedimientos normalizados; realización del estudio; informe de los resultados, y archivo de registros y materiales.',
        ],
      },
      {
        titulo: 'Las figuras que los distinguen',
        parrafos: [
          'El **director de estudio** es el punto único de control: responde por la conducción general y por el **informe final**. El **plan de estudio** define los objetivos y el diseño y debe aprobarse antes de empezar; los cambios se registran como **enmiendas** y los apartamientos como **desviaciones**. El **programa de garantía de calidad** es un sistema definido, con personal **independiente** de la conducción del estudio, que asegura a la dirección que se cumplen los principios. Los **datos originales** (registros, fotos, impresiones, datos de equipos) y las muestras, el plan y el informe se guardan en **archivo** con acceso controlado y el tiempo que fije la autoridad.',
          'Su valor está en la **aceptación mutua de datos**: los datos generados en un país OCDE con las guías y los principios BPL deben aceptarse en los demás países miembros. Por eso la **autoridad de monitoreo** verifica el cumplimiento con inspecciones. En Colombia, **ONAC** ejerce como autoridad de monitoreo en BPL de la OCDE, además de acreditar laboratorios.',
        ],
      },
    ],
    caso: {
      titulo: 'El certificado equivocado',
      contexto: 'Un fabricante encarga un estudio de toxicidad en animales a un laboratorio que solo tiene certificado de BPL de control de calidad (Resolución 3619).',
      pregunta: '¿Es adecuado?',
      opciones: [
        { texto: 'Sí: ambos se llaman BPL.', correcta: false, retro: 'Son marcos distintos: la Resolución 3619 cubre el control de calidad de productos farmacéuticos.' },
        { texto: 'No: para un estudio no clínico de seguridad se necesita un centro que cumpla los principios BPL de la OCDE y esté bajo el programa de monitoreo.', correcta: true, retro: 'Correcto. El certificado debe corresponder al tipo de estudio y a su uso ante la autoridad.' },
        { texto: 'Basta con que el director de estudio sea químico farmacéutico.', correcta: false, retro: 'El título no reemplaza el sistema de BPL del centro, sus instalaciones, archivo y garantía de calidad.' },
      ],
    },
    errores: [
      { error: 'Confundir BPL de control de calidad con BPL de la OCDE.', correccion: 'Pregunta primero: ¿es un análisis de lote o un estudio no clínico de seguridad?' },
      { error: 'Cambiar el plan de estudio sin registrarlo.', correccion: 'Los cambios van como enmiendas y los apartamientos como desviaciones, documentados.' },
      { error: 'Poner la garantía de calidad bajo el director de estudio.', correccion: 'Debe ser independiente de la conducción del estudio.' },
    ],
    comprueba: [
      { pregunta: '¿A qué estudios aplican las BPL de la OCDE?', respuesta: 'A los estudios no clínicos de seguridad sanitaria y ambiental.' },
      { pregunta: '¿Quién es responsable de la conducción general del estudio?', respuesta: 'El director de estudio.' },
      { pregunta: '¿Qué es la aceptación mutua de datos?', respuesta: 'El acuerdo por el que los países OCDE aceptan los datos generados en otro país con las guías y los principios BPL.' },
    ],
    resumen: [
      'Las **BPL de la OCDE** son para **estudios no clínicos** de seguridad, no para lotes.',
      'Figuras clave: **director de estudio**, **plan de estudio**, **garantía de calidad** independiente y **archivo**.',
      'La **aceptación mutua de datos** las hace útiles en varios países; **ONAC** monitorea en Colombia.',
    ],
    referencias: [R.oecd, R.onacPresentacion],
    keywords: ['bpl ocde', 'buenas prácticas de laboratorio ocde', 'director de estudio bpl', 'estudios no clínicos glp', 'aceptación mutua de datos'],
  },
  {
    titulo: 'Comparativo: BPL control de calidad vs. BPL OCDE vs. ISO/IEC 17025 vs. BPM',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: 'Cuatro siglas y una sola pregunta',
      texto: 'Una gerente pregunta qué certificado necesita su laboratorio y recibe cuatro respuestas distintas: BPL del INVIMA, BPL de la OCDE, ISO/IEC 17025 y BPM. Las cuatro hablan de calidad, comparten palabras y se confunden todo el tiempo. Pero responden a preguntas diferentes. Esta clase da una regla sencilla para elegir: **qué se analiza, para quién y para qué se usará el resultado**.',
    },
    objetivos: [
      'Comparar alcance, obligatoriedad, autoridad y enfoque de los cuatro marcos.',
      'Elegir el marco que corresponde a cada laboratorio y a cada resultado.',
      'Reconocer cuándo se combinan.',
    ],
    conceptos: [
      { icono: 'FlaskConical', termino: 'BPL de control de calidad', definicion: 'Marco obligatorio en Colombia para laboratorios de control de calidad de productos farmacéuticos; lo certifica el INVIMA (Resolución 3619).' },
      { icono: 'Award', termino: 'ISO/IEC 17025', definicion: 'Norma internacional de competencia de laboratorios de ensayo y calibración; su cumplimiento se demuestra con acreditación ante ONAC.' },
      { icono: 'Factory', termino: 'BPM', definicion: 'Buenas prácticas de manufactura: cubren la fabricación de medicamentos y, dentro de ella, el control de calidad del fabricante.' },
    ],
    mapa: {
      centro: '¿Qué marco aplica?',
      ramas: [
        { titulo: 'BPL del INVIMA', icono: 'FlaskConical', nodos: ['Control de calidad de medicamentos', 'Obligatoria en Colombia', 'Certifica el INVIMA'] },
        { titulo: 'BPL de la OCDE', icono: 'Globe', nodos: ['Estudios no clínicos', 'Autoridad de monitoreo', 'Aceptación mutua'] },
        { titulo: 'ISO/IEC 17025', icono: 'Award', nodos: ['Cualquier ensayo o calibración', 'Voluntaria; acreditación ONAC', 'Alcance por método'] },
        { titulo: 'BPM', icono: 'Factory', nodos: ['Fabricación', 'Certifica el INVIMA', 'Control de calidad del fabricante'] },
      ],
    },
    secciones: [
      {
        titulo: 'Cuatro marcos, cuatro preguntas',
        parrafos: [
          '**BPL de control de calidad** (Resolución 3619): responde «¿puedo confiar en el análisis de este medicamento?». Es obligatoria en Colombia y la certifica el **INVIMA**. **BPL de la OCDE**: responde «¿puede la autoridad confiar en este estudio no clínico de seguridad?»; la vigila la autoridad de monitoreo. **ISO/IEC 17025**: responde «¿es este laboratorio competente para este ensayo o calibración?»; es **voluntaria** y se demuestra con **acreditación**, en Colombia ante **ONAC**, con un alcance definido. **BPM**: responde «¿se fabrica este medicamento de forma controlada?»; cubre la planta y el control de calidad del fabricante.',
          'Los marcos **comparten** la lógica: personas competentes, equipos adecuados, métodos validados, registros, trazabilidad y auditorías. Pero cambian el **alcance** (qué se evalúa), la **autoridad** (quién certifica o acredita) y el **uso** del resultado. Por eso un certificado no reemplaza a otro.',
        ],
      },
      {
        titulo: 'Cómo elegir y cómo combinar',
        parrafos: [
          'Tres preguntas bastan. **¿Qué se analiza?** Un lote de medicamentos, un estudio de seguridad, una calibración o una fabricación. **¿Quién recibe el resultado?** El INVIMA, un cliente, otra autoridad. **¿Para qué?** Liberar un lote, registrar una sustancia, dar un certificado de calibración. La respuesta señala el marco.',
          'En la práctica se **combinan**. Un laboratorio externo que libera lotes necesita el certificado BPL del INVIMA y, si además calibra equipos para terceros, puede necesitar acreditación ISO/IEC 17025. Un fabricante reúne BPM y, para su laboratorio, BPL: el Decreto 335 permite pedir **una sola visita** para verificar ambas. Cuando un cliente exija «BPL», pregunta **cuál**.',
        ],
      },
    ],
    caso: {
      titulo: 'El laboratorio de aguas',
      contexto: 'Un laboratorio analiza aguas residuales de una fábrica y un cliente le exige «BPL» para aceptar sus informes.',
      pregunta: '¿Qué marco corresponde?',
      opciones: [
        { texto: 'BPL del INVIMA, porque es la única obligatoria.', correcta: false, retro: 'La Resolución 3619 cubre el control de calidad de productos farmacéuticos, no aguas residuales.' },
        { texto: 'Precisar con el cliente qué se busca: para ensayos de agua suele corresponder la acreditación ISO/IEC 17025 ante ONAC.', correcta: true, retro: 'Correcto. Se elige el marco según lo que se analiza y para qué se usa el resultado.' },
        { texto: 'BPL de la OCDE, porque es internacional.', correcta: false, retro: 'Aplica a estudios no clínicos de seguridad, no a análisis rutinarios de agua.' },
      ],
    },
    errores: [
      { error: 'Suponer que un certificado reemplaza a otro.', correccion: 'Cada marco tiene su alcance, su autoridad y su uso.' },
      { error: 'Responder «sí, tenemos BPL» sin preguntar cuál.', correccion: 'Aclara si piden BPL de control de calidad, BPL de la OCDE u otra.' },
      { error: 'Pedir acreditación para todo.', correccion: 'Empieza por la obligación legal y agrega lo que el cliente o el uso requieran.' },
    ],
    comprueba: [
      { pregunta: '¿Cuál de los cuatro marcos es voluntario y se demuestra con acreditación?', respuesta: 'La ISO/IEC 17025, ante ONAC en Colombia.' },
      { pregunta: '¿Quién certifica las BPL de control de calidad?', respuesta: 'El INVIMA.' },
      { pregunta: '¿Qué tres preguntas ayudan a elegir el marco?', respuesta: 'Qué se analiza, quién recibe el resultado y para qué se usará.' },
    ],
    resumen: [
      'Cuatro marcos: **BPL INVIMA**, **BPL OCDE**, **ISO/IEC 17025** y **BPM**.',
      'Elige según **qué se analiza, quién lo recibe y para qué**.',
      'Se **combinan**; ninguno reemplaza a otro.',
    ],
    referencias: [R.res3619, R.oecd, R.iso17025, R.decreto335],
    keywords: ['diferencia bpl ocde y bpl invima', 'bpl vs iso 17025', 'bpl vs bpm', 'comparativo normas de laboratorio', 'qué certificado necesita un laboratorio'],
  },
];
