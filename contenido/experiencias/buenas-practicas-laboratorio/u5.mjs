/**
 * Unidad 5. Bioseguridad, residuos peligrosos y certificación BPL INVIMA (8 clases).
 *
 * Dos cuidados que costó verificar y que no hay que perder al editar:
 * - El reporte de enero al IDEAM lo hace la autoridad ambiental (Decreto 4741,
 *   art. 24 b), no el generador. El generador se registra una vez y actualiza
 *   su registro cada año (art. 10 f).
 * - La Resolución 591 de 2024 aplica a las 11 actividades del art. 2.8.10.2 del
 *   Decreto 780 de 2016; la lista no nombra a los laboratorios de control de
 *   calidad farmacéuticos.
 */
import { R } from './refs.mjs';

const UNIDAD = 'Unidad 5. Bioseguridad, residuos peligrosos y certificación BPL INVIMA';

export default [
  {
    titulo: 'Introducción a la unidad: laboratorio seguro, ambientalmente responsable y certificable',
    unidad: UNIDAD,
    duracion: 20,
    gancho: {
      titulo: 'El bidón que decía «desechos»',
      texto: 'La visita iba bien hasta que alguien abrió la puerta del cuarto de residuos. Había un bidón de veinte litros con una sola palabra escrita a mano: «desechos». ¿Qué contiene? ¿Desde cuándo está ahí? ¿Quién se lo lleva? Nadie lo sabía. Un laboratorio puede tener métodos perfectos y, aun así, no estar listo: la **seguridad**, los **residuos** y la **certificación** también se preparan.',
    },
    objetivos: [
      'Reconocer que la seguridad es un requisito del manual de BPL, no un extra.',
      'Relacionar bioseguridad, seguridad química, residuos y certificación.',
      'Ubicar la ruta de la unidad.',
    ],
    conceptos: [
      { icono: 'ShieldCheck', termino: 'Seguridad en el laboratorio', definicion: 'Reglas e instrucciones que protegen a las personas según el riesgo identificado. El manual de BPL les dedica su parte cuatro.' },
      { icono: 'AlertTriangle', termino: 'Residuo peligroso', definicion: 'Residuo que, por ser corrosivo, reactivo, explosivo, tóxico, inflamable, infeccioso o radiactivo, puede dañar la salud o el ambiente. También lo son los envases que lo tocaron.' },
      { icono: 'FileCheck', termino: 'Certificado de BPL', definicion: 'Acto del INVIMA que reconoce que el laboratorio cumple, y que especifica los tipos de análisis, técnicas o ensayos autorizados.' },
    ],
    mapa: {
      centro: 'Laboratorio listo',
      ramas: [
        { titulo: 'Personas', icono: 'Users', nodos: ['Instrucciones por riesgo', 'Protección personal', 'Nadie trabaja solo'] },
        { titulo: 'Agentes biológicos', icono: 'Bug', nodos: ['Evaluar el riesgo', 'Buenas prácticas', 'Descontaminar'] },
        { titulo: 'Químicos y residuos', icono: 'FlaskConical', nodos: ['Etiqueta y ficha', 'Separar', 'Entregar a quien tiene licencia'] },
        { titulo: 'Certificación', icono: 'FileCheck', nodos: ['Autoevaluación', 'Visita', 'Concepto y certificado'] },
      ],
    },
    secciones: [
      {
        titulo: 'La seguridad también se inspecciona',
        parrafos: [
          'La parte cuatro del manual de BPL trae **reglas generales** de seguridad: instrucciones para cada persona según el riesgo, **hojas de seguridad disponibles antes** de empezar el análisis, prohibición de fumar, comer y beber, uso de bata y protección de ojos, envases rotulados con advertencias, cuidado con cilindros de gas, **evitar que alguien trabaje solo**, y primeros auxilios. También pide guantes y máscaras, recomienda duchas de emergencia y que siempre se busque reemplazar los solventes tóxicos o usar menos.',
          'No son consejos. La guía del INVIMA para clasificar hallazgos en inspecciones de BPL marca casi todos estos puntos como no conformidad **mayor**: por ejemplo, no tener las hojas de seguridad antes del análisis, o tener envases químicos sin rótulo completo.',
        ],
      },
      {
        titulo: 'La ruta de la unidad',
        parrafos: [
          'Primero, **bioseguridad**: cómo se evalúa el riesgo de trabajar con microorganismos. Luego, **seguridad química**: etiquetas, fichas, almacenamiento y elementos de protección. Siguen dos clases de **residuos**: qué exige la ley y cómo se separan, guardan y entregan. Después, el **proceso de certificación** y la **clasificación de hallazgos**. La unidad cierra con un caso que une todo el curso.',
          'La pregunta guía: si la visita fuera mañana, ¿podríamos mostrar que trabajar aquí es **seguro**, que sabemos **a dónde va** cada residuo y que cumplimos **cada numeral** de la guía?',
        ],
      },
    ],
    caso: {
      titulo: 'Qué hacer con el bidón',
      contexto: 'El bidón de veinte litros solo dice «desechos». Está casi lleno y nadie recuerda qué se vertió en él.',
      pregunta: '¿Cuál es el primer paso correcto?',
      opciones: [
        { texto: 'Vaciarlo por el desagüe, diluido en mucha agua.', correcta: false, retro: 'Puede dañar a las personas y al ambiente, y no resuelve la falta de control.' },
        { texto: 'Dejar de usarlo, aislarlo, reconstruir su contenido con los registros y pedir apoyo a un gestor autorizado, documentando la desviación.', correcta: true, retro: 'Correcto. Se detiene el riesgo, se averigua el contenido y se corrige la causa.' },
        { texto: 'Pegarle una etiqueta que diga «solventes».', correcta: false, retro: 'Una etiqueta inventada es peor que ninguna: otra persona confiará en ella.' },
      ],
    },
    errores: [
      { error: 'Pensar que la seguridad es asunto de otra área.', correccion: 'Está en el manual de BPL y se evalúa en la visita.' },
      { error: 'Rotular los residuos al final.', correccion: 'Se rotula el envase antes de verter la primera gota.' },
      { error: 'Trabajar solo «para terminar rápido».', correccion: 'El manual pide evitarlo; organiza turnos en pareja.' },
    ],
    comprueba: [
      { pregunta: '¿Cuándo deben estar disponibles las hojas de seguridad?', respuesta: 'Antes de realizar los análisis.' },
      { pregunta: '¿Los envases vacíos de un residuo peligroso son residuo peligroso?', respuesta: 'Sí: también lo son los envases, empaques y embalajes que estuvieron en contacto con él.' },
      { pregunta: '¿Qué especifica el certificado de BPL?', respuesta: 'Los tipos de análisis, técnicas o ensayos que el laboratorio puede desarrollar.' },
    ],
    resumen: [
      'La **seguridad** es parte del manual de BPL y se inspecciona.',
      'Todo residuo necesita **nombre, fecha y destino**.',
      'La **certificación** se prepara con autoevaluación, no con suerte.',
    ],
    referencias: [R.res3619, R.guiaInvima, R.decreto4741, R.decreto335],
    keywords: ['seguridad en el laboratorio', 'residuos de laboratorio', 'certificación bpl', 'laboratorio de control de calidad seguro', 'reglas de seguridad laboratorio'],
  },
  {
    titulo: 'Bioseguridad: evaluación de riesgo y niveles de bioseguridad',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: '«¿Nuestro laboratorio es nivel 2?»',
      texto: 'Una analista nueva hace esa pregunta en su primer día. Su jefe le responde con otra: «¿Y qué vas a hacer con la cepa?». Sembrarla en una caja no es lo mismo que centrifugarla en un tubo mal cerrado. El microorganismo es el mismo; el **riesgo**, no. Por eso la Organización Mundial de la Salud cambió la forma de pensar la bioseguridad: primero se evalúa el riesgo y después se eligen las medidas.',
    },
    objetivos: [
      'Diferenciar peligro, riesgo y riesgo residual.',
      'Aplicar los cinco pasos de la evaluación del riesgo de la OMS.',
      'Explicar qué pasó con los grupos de riesgo y los niveles de bioseguridad.',
    ],
    conceptos: [
      { icono: 'Bug', termino: 'Peligro', definicion: 'En bioseguridad, un agente biológico que podría causar daño. Solo se vuelve «riesgo» cuando se suman su probabilidad y sus consecuencias.' },
      { icono: 'Scale', termino: 'Riesgo', definicion: 'Combinación de la probabilidad de que ocurra un incidente y de la gravedad del daño si ocurre.' },
      { icono: 'ShieldCheck', termino: 'Riesgo residual', definicion: 'El riesgo que queda después de aplicar las medidas de control. Si no es aceptable, hacen falta más medidas.' },
      { icono: 'ClipboardCheck', termino: 'BPPM', definicion: 'Buenas prácticas y procedimientos microbiológicos: la base de todo trabajo con agentes biológicos, siempre obligatoria.' },
    ],
    mapa: {
      centro: 'Evaluar el riesgo',
      ramas: [
        { titulo: '1. Recopilar', icono: 'Search', nodos: ['Qué agente es', 'Qué se hará con él', 'Quién lo hará'] },
        { titulo: '2. Evaluar', icono: 'Scale', nodos: ['Cómo podría escapar', 'Qué consecuencias', 'Qué es aceptable'] },
        { titulo: '3. Planear', icono: 'Route', nodos: ['Estrategia de control', 'Recursos'] },
        { titulo: '4. Aplicar', icono: 'ShieldCheck', nodos: ['Medidas', 'Formación', 'Riesgo residual'] },
        { titulo: '5. Revisar', icono: 'RefreshCw', nodos: ['Cambios', 'Incidentes', 'Ajustes'] },
      ],
    },
    secciones: [
      {
        titulo: 'Del nivel al riesgo: qué cambió',
        parrafos: [
          'Durante años, los agentes se clasificaron en **cuatro grupos de riesgo** y los laboratorios en **niveles de bioseguridad**. El grupo 1 casi no causa enfermedad; el 2 puede causarla, pero hay tratamiento y poca propagación; el 3 causa enfermedad grave que ordinariamente no pasa de una persona a otra; el 4 es grave, se transmite con facilidad y por lo general no tiene tratamiento eficaz. El manual de la OMS (cuarta edición) explica el problema: muchos creyeron que el grupo del microbio **equivalía** al nivel del laboratorio.',
          'El riesgo real depende de tres cosas: el **agente**, el **procedimiento** y la **competencia** de la persona. Por eso la cuarta edición organiza las medidas en tres conjuntos: **requisitos básicos**, que bastan para la mayoría de los procedimientos en laboratorios clínicos y de diagnóstico; **medidas de control reforzadas**, cuando la evaluación lo pide; y **medidas de máxima contención**, reservadas a muy pocos laboratorios del mundo. Los niveles del 1 al 4 se siguen nombrando en normas y fichas de cepas, pero no reemplazan la evaluación.',
        ],
      },
      {
        titulo: 'Cómo se aplica en microbiología farmacéutica',
        parrafos: [
          'La evaluación sigue **cinco pasos**: recopilar información, evaluar los riesgos, elaborar una estrategia, seleccionar y aplicar medidas, y revisar. Para bajar el riesgo, la OMS propone **eliminar** (usar un agente inactivado), **reducir o sustituir** (menos volumen, una cepa atenuada), **aislar**, **proteger** (cabina de seguridad biológica, elementos de protección, vacunas) y **lograr que se cumpla** (formación, procedimientos claros, cultura). Generar **aerosoles**, por ejemplo al centrifugar u homogeneizar, y usar objetos **cortopunzantes** aumenta la probabilidad de un incidente.',
          'La mayoría de las infecciones de laboratorio vienen de **errores humanos, mala técnica o mal uso de equipos**. Por eso las BPPM van primero: no comer ni guardar comida, lavarse las manos antes de salir, cubrir heridas, rotular todo, trabajar sin afán, no usar audífonos y dejar el teléfono fuera de la zona. En control de calidad hay cepas de referencia y, a veces, muestras contaminadas: cada una se evalúa con la información de su proveedor y **se descontamina antes de desecharla**.',
        ],
      },
    ],
    caso: {
      titulo: 'La centrífuga y la tapa floja',
      contexto: 'Un analista en formación va a centrifugar un cultivo. Los tubos tienen la tapa floja y la centrífuga está en el pasillo.',
      pregunta: '¿Qué decides?',
      opciones: [
        { texto: 'Continuar: la cepa es de control de calidad y es de bajo riesgo.', correcta: false, retro: 'El riesgo no depende solo del microorganismo: aquí hay aerosoles, mala ubicación y poca experiencia.' },
        { texto: 'Detener, evaluar el riesgo (aerosoles, lugar, competencia), usar tubos bien cerrados en un área controlada, supervisar y registrar.', correcta: true, retro: 'Correcto. Se mira el agente, el procedimiento y la persona, y se eligen medidas proporcionadas.' },
        { texto: 'Ponerse doble guante y seguir.', correcta: false, retro: 'El guante no evita que se formen ni que se respiren los aerosoles.' },
      ],
    },
    errores: [
      { error: 'Creer que el grupo de riesgo del microbio define el nivel del laboratorio.', correccion: 'Evalúa agente, procedimiento y competencia.' },
      { error: 'Hacer la evaluación una sola vez.', correccion: 'Revísala cuando cambien agentes, equipos, personas o instalaciones, y después de un incidente.' },
      { error: 'Confiar solo en los elementos de protección.', correccion: 'Combina medidas: eliminar, sustituir, aislar, proteger y formar.' },
    ],
    comprueba: [
      { pregunta: '¿Cuáles son los cinco pasos de la evaluación del riesgo?', respuesta: 'Recopilar información, evaluar los riesgos, elaborar una estrategia, seleccionar y aplicar medidas, y revisar.' },
      { pregunta: '¿De qué tres cosas depende el riesgo real?', respuesta: 'Del agente, del procedimiento y de la competencia del personal.' },
      { pregunta: '¿Qué medida nunca puede faltar, aunque haya otras?', respuesta: 'Las buenas prácticas y procedimientos microbiológicos (BPPM).' },
    ],
    resumen: [
      'Riesgo = **probabilidad + consecuencias**; el peligro solo no basta.',
      'La OMS pasó de niveles fijos a **requisitos básicos, medidas reforzadas y máxima contención**.',
      'Las **BPPM** son la base; la evaluación se **revisa** siempre que algo cambia.',
    ],
    referencias: [R.bioseguridadOMS, R.res3619],
    keywords: ['niveles de bioseguridad', 'bioseguridad en el laboratorio', 'evaluación de riesgo biológico', 'grupos de riesgo microorganismos', 'manual de bioseguridad oms'],
  },
  {
    titulo: 'Seguridad química: SGA, fichas de seguridad, almacenamiento y EPP',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: 'El frasco lavador sin nombre',
      texto: 'Sobre el mesón hay un frasco lavador con un líquido transparente. Alguien cree que es agua y lo usa para enjuagar una plancha caliente. Era acetonitrilo, un solvente inflamable. Todo el accidente cabía en una etiqueta que nadie pegó. En seguridad química, **lo que no está rotulado no se usa**, y la norma colombiana lo pone como deber del trabajador.',
    },
    objetivos: [
      'Leer y exigir la etiqueta y la ficha de datos de seguridad según el SGA.',
      'Saber cuándo hay que etiquetar o volver a etiquetar.',
      'Elegir almacenamiento y elementos de protección con base en la ficha.',
    ],
    conceptos: [
      { icono: 'Globe', termino: 'SGA', definicion: 'Sistema Globalmente Armonizado de clasificación y etiquetado de productos químicos de las Naciones Unidas. Colombia adoptó su sexta edición revisada (2015).' },
      { icono: 'Tag', termino: 'Etiqueta', definicion: 'Identificación del producto y del proveedor, pictogramas, palabra de advertencia, indicaciones de peligro y consejos de prudencia, en español.' },
      { icono: 'FileText', termino: 'Ficha de datos de seguridad (FDS)', definicion: 'Documento del fabricante o importador que explica los peligros y cómo trabajar sin dañarse. Se revisa al menos cada cinco años.' },
      { icono: 'HardHat', termino: 'EPP', definicion: 'Elementos de protección personal. La sección 8 de la ficha dice cuáles, incluso el material del guante o el tipo de filtro.' },
    ],
    mapa: {
      centro: 'Seguridad química',
      ramas: [
        { titulo: 'Etiquetar', icono: 'Tag', nodos: ['En español', 'Pictogramas y advertencia', 'También al trasvasar'] },
        { titulo: 'Informar', icono: 'FileText', nodos: ['Ficha disponible siempre', 'Línea de emergencia', 'Capacitación anual'] },
        { titulo: 'Guardar', icono: 'Warehouse', nodos: ['Inventario al día', 'Por compatibilidad', 'Envases resistentes'] },
        { titulo: 'Proteger', icono: 'HardHat', nodos: ['Sección 8 de la ficha', 'Ojos, manos y bata', 'Emergencias'] },
      ],
    },
    secciones: [
      {
        titulo: 'Etiqueta y ficha: lo que exige la norma',
        parrafos: [
          'El **Decreto 1496 de 2018** adoptó el SGA y la **Resolución 773 de 2021** dice cómo aplicarlo en el trabajo. Quedan por fuera, entre otros, los **productos farmacéuticos** y los **residuos peligrosos**, que tienen reglas propias. Ojo: la tableta que analizas está exceptuada, pero los solventes y reactivos que usas para analizarla **no**. Su etiqueta va en español y trae producto, proveedor con teléfono, **pictogramas**, **palabra de advertencia** (peligro o atención), indicaciones de peligro y consejos de prudencia.',
          'Se etiqueta o se vuelve a etiquetar en cuatro casos: al **trasvasar**, al hacer **mezclas o diluciones propias**, cuando la etiqueta está **deteriorada** y cuando **le faltan** datos. En envases de menos de 30 mililitros bastan el nombre y los pictogramas. Para envases transitorios de alta rotación, como los de control de calidad, se permiten otros medios que den la información. Nunca se usan envases de alimentos.',
        ],
      },
      {
        titulo: 'Guardar, protegerse y capacitarse',
        parrafos: [
          'La **ficha** debe estar en español, con fecha, disponible en cualquier momento, coherente con la etiqueta y con una línea de emergencia las 24 horas. Úsala de verdad: la sección 7 orienta el **almacenamiento**, la 8 los **elementos de protección** y la 10 las **incompatibilidades**. El empleador mantiene un **inventario** actualizado con los peligros, revisa la información al menos cada cinco años y **capacita por lo menos una vez al año**. Quien hace sus propias mezclas peligrosas responde por su ficha.',
          'El trabajador también tiene deberes: verificar que el producto tenga etiqueta **antes** de usarlo y **no usarlo** si no la tiene o no se lee. El manual de BPL suma lo suyo: protección de ojos, guantes y máscaras, duchas, recipientes de seguridad para transportar vidrio y solventes, cuidado con mezclas violentas (agua con ácidos, o acetona con cloroformo y amoníaco), y preferir siempre el reactivo **menos tóxico**.',
        ],
      },
    ],
    caso: {
      titulo: 'La dilución del viernes',
      contexto: 'Una analista prepara 2 litros de ácido diluido para usar la próxima semana. Lo deja en un frasco con un papel que dice «HCl».',
      pregunta: '¿Qué falta?',
      opciones: [
        { texto: 'Nada: es una dilución interna y todos la conocen.', correcta: false, retro: 'Las mezclas y diluciones propias son uno de los casos en que hay que etiquetar.' },
        { texto: 'Una etiqueta completa con los elementos del SGA y los datos de BPL: nombre, concentración, fecha, iniciales y vencimiento.', correcta: true, retro: 'Correcto. Se cumplen las dos normas en la misma etiqueta.' },
        { texto: 'Solo el pictograma de corrosivo.', correcta: false, retro: 'El pictograma solo no identifica el producto ni dice qué hacer.' },
      ],
    },
    errores: [
      { error: 'Decir que el SGA no aplica porque el laboratorio es farmacéutico.', correccion: 'La excepción es para el medicamento, no para los reactivos.' },
      { error: 'Guardar por orden alfabético.', correccion: 'Guarda por compatibilidad, según la ficha.' },
      { error: 'Usar «guantes» sin mirar cuáles.', correccion: 'La sección 8 de la ficha indica el material adecuado.' },
    ],
    comprueba: [
      { pregunta: '¿En qué cuatro casos hay que etiquetar o volver a etiquetar?', respuesta: 'Al trasvasar, al hacer mezclas o diluciones propias, si la etiqueta está deteriorada y si le faltan elementos.' },
      { pregunta: '¿Cada cuánto se capacita, como mínimo?', respuesta: 'Al menos una vez al año.' },
      { pregunta: '¿Qué hace un trabajador frente a un producto sin etiqueta?', respuesta: 'No lo usa y pide ayuda a su supervisor o jefe inmediato.' },
    ],
    resumen: [
      '**Sin etiqueta no se usa**: aplica a reactivos, mezclas y trasvases.',
      'La **ficha** define almacenamiento (7), protección (8) e incompatibilidades (10).',
      'Inventario al día y **capacitación anual**.',
    ],
    referencias: [R.decreto1496, R.res773, R.res3619],
    keywords: ['sga laboratorio', 'ficha de datos de seguridad', 'etiquetado de reactivos sga', 'almacenamiento de reactivos químicos', 'epp laboratorio químico'],
  },
  {
    titulo: 'Marco legal de residuos peligrosos: Decreto 4741/2005 y gestión de residuos en salud',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: '«Eso ya se lo llevó la empresa»',
      texto: 'Un laboratorio le entregó sus solventes a un transportador barato. Meses después, los bidones aparecieron abandonados en un lote. El laboratorio dijo: «eso ya se lo llevó la empresa». La ley responde otra cosa: la responsabilidad del generador **sigue** hasta que el residuo se aproveche o quede dispuesto de manera definitiva. Entregar no es lo mismo que terminar.',
    },
    objetivos: [
      'Identificar cuándo un residuo es peligroso.',
      'Enumerar las obligaciones del generador.',
      'Distinguir a quién aplica el manual de residuos en salud.',
    ],
    conceptos: [
      { icono: 'Factory', termino: 'Generador', definicion: 'Quien produce el residuo peligroso con su actividad. El laboratorio lo es, aunque contrate a otro para llevárselo.' },
      { icono: 'ClipboardCheck', termino: 'Plan de gestión integral', definicion: 'Documento del generador que busca reducir la cantidad y la peligrosidad, y que dice origen, cantidad, características y manejo de cada residuo.' },
      { icono: 'Scale', termino: 'Categoría de generador', definicion: 'Se define por kilos al mes: grande desde 1.000, mediano desde 100 y pequeño desde 10.' },
    ],
    mapa: {
      centro: 'Marco legal',
      ramas: [
        { titulo: '¿Es peligroso?', icono: 'AlertTriangle', nodos: ['Siete características', 'Envases en contacto', 'Mezclas'] },
        { titulo: 'Decreto 4741', icono: 'Gavel', nodos: ['Hoy en el Decreto 1076', 'Plan y registro', 'Máximo 12 meses'] },
        { titulo: 'Salud', icono: 'Activity', nodos: ['Decreto 780 de 2016', 'Resolución 591 de 2024', 'Once actividades'] },
        { titulo: 'Responsabilidad', icono: 'Users', nodos: ['Del generador', 'Hasta la disposición final', 'Certificados 5 años'] },
      ],
    },
    secciones: [
      {
        titulo: 'El Decreto 4741: qué es peligroso y qué debe hacer el generador',
        parrafos: [
          'El **Decreto 4741 de 2005**, hoy dentro del Decreto 1076 de 2015, llama peligroso al residuo **corrosivo, reactivo, explosivo, tóxico, inflamable, infeccioso o radiactivo**. También al envase que lo tocó. Y trae una regla de oro: **mezclar** un residuo peligroso con uno que no lo es convierte a los dos en peligrosos. Para saber si lo es, se usa el conocimiento del proceso, las listas del decreto o el análisis.',
          'El generador debe: garantizar el **manejo integral**; tener un **plan de gestión** disponible para la autoridad; identificar las características de cada residuo; **envasar y etiquetar**; cumplir las normas de transporte y entregar las **hojas de seguridad**; **registrarse** ante la autoridad ambiental y actualizar el registro **cada año**; **capacitar**; tener **plan de contingencia**; contratar a quien tenga **licencias y permisos**; y guardar los **certificados** de disposición hasta por cinco años. Puede almacenar máximo **doce meses**. Quien genera menos de 10 kilos al mes no está obligado a registrarse, salvo que la autoridad se lo pida.',
        ],
      },
      {
        titulo: 'Residuos en salud: a quién le aplica la Resolución 591',
        parrafos: [
          'El Decreto 351 de 2014, compilado en el **Decreto 780 de 2016**, regula los residuos de once actividades: servicios de salud y farmacias, bancos de sangre, docencia e investigación con organismos vivos, **bioterios y laboratorios de biotecnología**, veterinarias, estética y otras. Su manual actual es el de la **Resolución 591 de 2024**, que derogó la Resolución 1164 de 2002. Quienes ya funcionaban tuvieron dieciocho meses para ajustarse y ese plazo **ya se cumplió**.',
          'La lista **no nombra** a los laboratorios de control de calidad farmacéuticos. Entonces, el paso correcto es **revisar si tu laboratorio hace alguna** de esas actividades, por ejemplo porque está dentro de una institución de salud o trabaja con biotecnología. Si la hace, aplica el manual. Si no, sus cultivos y muestras infecciosas siguen siendo **residuo peligroso** por el Decreto 4741, y el manual sirve como referencia técnica. Ante la duda, se pregunta a la autoridad sanitaria y ambiental por escrito.',
        ],
      },
    ],
    caso: {
      titulo: 'La cuenta de los kilos',
      contexto: 'Un laboratorio genera unos 45 kilos de residuos peligrosos al mes. No tiene plan, y los bidones más viejos llevan catorce meses guardados.',
      pregunta: '¿Qué está fallando?',
      opciones: [
        { texto: 'Nada: menos de 100 kilos no cuenta.', correcta: false, retro: 'Entre 10 y 100 kilos al mes es pequeño generador y tiene obligaciones.' },
        { texto: 'Falta el plan, hay que verificar el registro como pequeño generador y se superaron los doce meses de almacenamiento.', correcta: true, retro: 'Correcto. Las tres cosas se corrigen y se documentan.' },
        { texto: 'Solo falta contratar a otra empresa.', correcta: false, retro: 'Contratar no reemplaza el plan, el registro ni el límite de tiempo.' },
      ],
    },
    errores: [
      { error: 'Creer que entregar el residuo termina la responsabilidad.', correccion: 'Termina cuando se aprovecha o se dispone de forma definitiva; guarda el certificado.' },
      { error: 'Citar todavía la Resolución 1164 de 2002.', correccion: 'La derogó la Resolución 591 de 2024.' },
      { error: 'Mezclar para «ahorrar bidones».', correccion: 'La mezcla vuelve peligroso lo que no lo era y puede ser insegura.' },
    ],
    comprueba: [
      { pregunta: '¿Hasta cuándo responde el generador?', respuesta: 'Hasta que el residuo sea aprovechado como insumo o dispuesto con carácter definitivo.' },
      { pregunta: '¿Cuánto tiempo puede almacenar sus residuos peligrosos?', respuesta: 'Máximo doce meses, salvo extensión justificada que autorice la autoridad ambiental.' },
      { pregunta: '¿Qué norma reemplazó a la Resolución 1164 de 2002?', respuesta: 'La Resolución 591 de 2024.' },
    ],
    resumen: [
      'Siete características hacen **peligroso** a un residuo; los envases y las mezclas también cuentan.',
      'El generador tiene **plan, registro, capacitación, contingencia y certificados**.',
      'La **Resolución 591 de 2024** aplica a once actividades: revisa si la tuya está.',
    ],
    referencias: [R.decreto4741, R.decreto351, R.res591],
    keywords: ['decreto 4741 de 2005', 'residuos peligrosos laboratorio', 'resolución 591 de 2024 residuos', 'obligaciones del generador de residuos peligrosos', 'residuos en salud colombia'],
  },
  {
    titulo: 'Segregación, almacenamiento y disposición de residuos químicos y biológicos del laboratorio',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: 'El bidón que empezó a calentarse',
      texto: 'Alguien vació un sobrante de ácido en el bidón de solventes «porque ya casi se llenaba». A los pocos minutos el plástico se sentía caliente y la tapa silbaba. No hubo heridos porque una compañera evacuó el cuarto. La causa no fue el ácido ni el solvente: fue **juntarlos**. Separar bien en el momento en que se genera el residuo es la medida más barata y la que más accidentes evita.',
    },
    objetivos: [
      'Separar los residuos químicos por peligro y compatibilidad.',
      'Manejar los residuos biológicos y cortopunzantes del laboratorio.',
      'Controlar almacenamiento, entrega y certificados.',
    ],
    conceptos: [
      { icono: 'GitBranch', termino: 'Segregación en la fuente', definicion: 'Separar cada residuo en el lugar y en el momento en que se produce, según su clasificación.' },
      { icono: 'Boxes', termino: 'Matriz de compatibilidad', definicion: 'Tabla que muestra qué sustancias no pueden guardarse juntas. Se pone a la vista en el sitio de almacenamiento.' },
      { icono: 'Flame', termino: 'Descontaminación', definicion: 'Tratamiento validado que elimina o reduce los agentes biológicos a un nivel seguro antes de desechar o reutilizar el material.' },
    ],
    mapa: {
      centro: 'Del mesón al gestor',
      ramas: [
        { titulo: 'Separar', icono: 'GitBranch', nodos: ['En la fuente', 'Por peligro', 'Sin mezclar'] },
        { titulo: 'Rotular', icono: 'Tag', nodos: ['Contenido', 'Peligro', 'Fecha de inicio'] },
        { titulo: 'Químicos', icono: 'FlaskConical', nodos: ['Compatibilidad', 'Envase resistente', 'Nada al desagüe'] },
        { titulo: 'Biológicos', icono: 'Bug', nodos: ['Recipiente rojo', 'Cortopunzantes aparte', 'Descontaminar'] },
        { titulo: 'Entregar', icono: 'Truck', nodos: ['Gestor con licencia', 'Hojas de seguridad', 'Certificado'] },
      ],
    },
    secciones: [
      {
        titulo: 'Residuos químicos',
        parrafos: [
          'Se separan por **peligro y compatibilidad**, con la ficha en la mano: solventes halogenados y no halogenados, ácidos, bases, oxidantes y metales no comparten bidón sin verificar antes. El envase debe ser de un material que **resista** lo que contiene, cerrar bien y rotularse **antes** de la primera gota: contenido, peligro y fecha de inicio. La fecha importa porque empieza a correr el límite de **doce meses**.',
          '¿De qué color es la caneca química? La Resolución 591 aclara que los residuos corrosivos, reactivos, explosivos, tóxicos e inflamables **no tienen código de color** establecido: se identifican con la etiqueta, según el Decreto 1076 de 2015. El color **rojo** es para el riesgo biológico; blanco, verde y negro, para lo no peligroso. La misma resolución pide tener en cuenta la **compatibilidad química** al almacenar y publicar la **matriz** en un lugar visible.',
        ],
      },
      {
        titulo: 'Residuos biológicos y entrega',
        parrafos: [
          'La OMS resume el manejo así: el **cortopunzante** contaminado va en recipiente a prueba de pinchazos con tapa y se trata como infeccioso; el material **para reutilizar** se descontamina y luego se lava; el que se va a **eliminar** se descontamina en el sitio o se guarda de forma segura hasta llevarlo a tratar; los **líquidos** se descontaminan antes de ir al alcantarillado. El método debe estar **validado** para el agente y el equipo, y hay que poder demostrar que funcionó. Para salud, la Resolución 591 agrega: recipientes **rojos**, llenar hasta **tres cuartas partes**, no compactar y sellar bien los cortopunzantes.',
          'En los laboratorios de microbiología, la visita de BPL pregunta, como hallazgo mayor, si las muestras contaminadas **se descontaminan antes de descartarlas** y si hay procedimientos de eliminación según la ley ambiental. Al **entregar**, verifica la licencia del gestor, dale la hoja de seguridad, pesa, registra y **guarda el certificado**. Sin ese papel no puedes demostrar el destino.',
        ],
      },
    ],
    caso: {
      titulo: 'Cajas de Petri en la caneca negra',
      contexto: 'Al final del recuento microbiano, un auxiliar bota las cajas con colonias en la caneca negra porque «son plástico».',
      pregunta: '¿Qué corresponde?',
      opciones: [
        { texto: 'Dejarlas: el plástico no es peligroso.', correcta: false, retro: 'El plástico lleva microorganismos vivos: es material contaminado.' },
        { texto: 'Recogerlas con protección, descontaminarlas con un método validado, registrar la desviación y reforzar la separación en la fuente.', correcta: true, retro: 'Correcto. Se controla el riesgo y se corrige la causa.' },
        { texto: 'Echarles alcohol y cerrar la bolsa.', correcta: false, retro: 'Sin un método validado no se puede afirmar que quedaron descontaminadas.' },
      ],
    },
    errores: [
      { error: 'Usar el bidón rojo para solventes.', correccion: 'El rojo es para riesgo biológico; el químico se identifica con su etiqueta.' },
      { error: 'Llenar el recipiente hasta el borde.', correccion: 'Máximo tres cuartas partes.' },
      { error: 'No pedir el certificado de disposición.', correccion: 'Guárdalo: es tu prueba del destino final.' },
    ],
    comprueba: [
      { pregunta: '¿Los residuos químicos peligrosos tienen un color fijo?', respuesta: 'No. Se identifican con su etiqueta; el rojo es para el riesgo biológico.' },
      { pregunta: '¿Hasta dónde se llena una bolsa o recipiente de residuos en salud?', respuesta: 'Hasta un máximo de tres cuartas partes.' },
      { pregunta: '¿Cómo se desecha un cortopunzante contaminado?', respuesta: 'En un recipiente a prueba de pinchazos con tapa, tratado como material infeccioso.' },
    ],
    resumen: [
      'Separar **en la fuente** y nunca mezclar sin verificar compatibilidad.',
      'Químico: **etiqueta**; biológico: **rojo** y **descontaminación validada**.',
      'Entrega a gestor con **licencia** y guarda el **certificado**.',
    ],
    referencias: [R.decreto4741, R.res591, R.bioseguridadOMS, R.guiaInvima],
    keywords: ['segregación de residuos laboratorio', 'residuos químicos de laboratorio', 'residuos biológicos laboratorio', 'código de colores residuos laboratorio', 'matriz de compatibilidad química'],
  },
  {
    titulo: 'Proceso de certificación BPL y guía de evaluación',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: 'Seis días antes del vencimiento',
      texto: 'Un laboratorio descubre que su certificado vence la próxima semana. «Todavía hay tiempo, faltan seis días hábiles». Técnicamente es cierto: la norma pide radicar la renovación **al menos cinco días hábiles antes**. Pero pedirla sin estar listo es otra cosa, porque al entregar la autoevaluación el laboratorio declara que **ya puede recibir la visita**. El proceso es claro y con plazos; conviene conocerlo completo.',
    },
    objetivos: [
      'Describir los pasos y plazos del Decreto 335 de 2022.',
      'Usar la guía de evaluación como autoevaluación.',
      'Diferenciar certificación, renovación y ampliación.',
    ],
    conceptos: [
      { icono: 'ClipboardCheck', termino: 'Guía de evaluación', definicion: 'Lista de requisitos de la Resolución 3619 de 2013. El laboratorio la diligencia como autoevaluación y la entrega con la solicitud.' },
      { icono: 'CheckCircle2', termino: 'Concepto CUMPLE', definicion: 'Se verificó el cumplimiento total de los requisitos técnicos.' },
      { icono: 'Clock', termino: 'Cumple condicionado', definicion: 'Quedan requerimientos pendientes; según el riesgo, se puede iniciar o continuar. Hay tres meses para pedir que los verifiquen.' },
      { icono: 'Sparkles', termino: 'Ampliación', definicion: 'Trámite para autorizar nuevos tipos de análisis, técnicas o ensayos en un laboratorio ya certificado.' },
    ],
    mapa: {
      centro: 'Certificación BPL',
      ramas: [
        { titulo: 'Solicitar', icono: 'FileText', nodos: ['Formato y poder', 'Autoevaluación', 'Pago de la tasa'] },
        { titulo: 'Revisar', icono: 'Search', nodos: ['15 días hábiles', 'Requerimiento: 20 días', 'Sin respuesta: desistimiento'] },
        { titulo: 'Visitar', icono: 'DoorOpen', nodos: ['Presencial, virtual o mixta', 'Hasta 90 días calendario', 'Un solo aplazamiento'] },
        { titulo: 'Decidir', icono: 'Gavel', nodos: ['Cumple', 'Cumple condicionado', 'No cumple'] },
        { titulo: 'Mantener', icono: 'RefreshCw', nodos: ['Tres años', 'Renovación', 'Ampliación'] },
      ],
    },
    secciones: [
      {
        titulo: 'De la solicitud a la visita',
        parrafos: [
          'Rige el **Decreto 335 de 2022**, vigente desde el 30 de junio de ese año, junto con los requisitos técnicos de la Resolución 3619 de 2013. La solicitud incluye: el **formato** del INVIMA, la inscripción en el **RUES** o documento equivalente, el **poder** si aplica, la **autoevaluación** de la guía y el **pago** de la tasa. En renovaciones y ampliaciones no se repiten los documentos que el INVIMA ya tiene, salvo que hayan cambiado.',
          'El INVIMA **revisa en quince días hábiles**. Si falta algo, el laboratorio tiene **veinte días hábiles** para responder, prorrogables una vez; el INVIMA vuelve a decidir en quince. Si no hay respuesta, se entiende que **desistió**. Con la documentación completa, la visita se programa en máximo **noventa días calendario**. Se puede **aplazar una sola vez**, con al menos siete días hábiles de anticipación si el laboratorio está en Colombia. Si el laboratorio es de un fabricante, puede pedir BPL y BPM en **una sola visita**.',
        ],
      },
      {
        titulo: 'De la visita al certificado, y después',
        parrafos: [
          'El resultado queda en el acta con uno de tres conceptos. **CUMPLE**: todo en orden. **CUMPLE CONDICIONADO**: hay pendientes, pero el riesgo permite iniciar o continuar; el laboratorio tiene **tres meses** para pedir la verificación y el INVIMA decide en **dos**; si no la pide, el concepto pasa a **NO CUMPLE**. **NO CUMPLE**: hay que iniciar un nuevo trámite. También puede cumplir **una parte** del alcance, si los hallazgos no afectan lo demás.',
          'El acto administrativo sale dentro de los **quince días hábiles** siguientes a la visita y dice qué **análisis, técnicas o ensayos** quedan certificados; contra él proceden recursos. Dura **tres años** y la renovación se radica **al menos cinco días hábiles** antes de vencer. Si el laboratorio quiere hacer una técnica nueva, pide **ampliación**. Y si el INVIMA encuentra después que se incumple, puede **cancelar** el certificado.',
        ],
      },
    ],
    caso: {
      titulo: 'La técnica nueva',
      contexto: 'El laboratorio está certificado para HPLC y disolución. Compra un equipo para metales y un cliente le pide ese ensayo para la próxima semana.',
      pregunta: '¿Qué debe hacer?',
      opciones: [
        { texto: 'Ofrecerlo: el certificado está vigente.', correcta: false, retro: 'El certificado cubre solo los análisis, técnicas o ensayos que especifica.' },
        { texto: 'Solicitar la ampliación para esa técnica, con el método y el equipo listos, y no presentarla como certificada mientras tanto.', correcta: true, retro: 'Correcto. Los nuevos ensayos requieren su certificación.' },
        { texto: 'Esperar a la renovación para incluirla.', correcta: false, retro: 'No es obligatorio esperar: la ampliación existe para eso.' },
      ],
    },
    errores: [
      { error: 'Radicar sin estar listo para «ganar tiempo».', correccion: 'Con la autoevaluación declaras que puedes recibir la visita.' },
      { error: 'No responder un requerimiento a tiempo.', correccion: 'A los veinte días hábiles, sin respuesta, se entiende desistido.' },
      { error: 'Olvidar el plazo del condicionado.', correccion: 'Son tres meses para pedir la verificación; agéndalo el día del acta.' },
    ],
    comprueba: [
      { pregunta: '¿Cuánto dura el certificado de BPL?', respuesta: 'Tres años, contados desde la ejecutoria del acto que lo concede.' },
      { pregunta: '¿Con cuánta anticipación se pide la renovación?', respuesta: 'Al menos cinco días hábiles antes del vencimiento.' },
      { pregunta: '¿Qué pasa si no se pide la verificación en tres meses?', respuesta: 'El INVIMA emite concepto de NO CUMPLE.' },
    ],
    resumen: [
      'Solicitud con **autoevaluación**, revisión en 15 días hábiles y visita en máximo 90 días calendario.',
      'Tres conceptos: **cumple, cumple condicionado (3 meses) y no cumple**.',
      'Certificado por **tres años**; lo nuevo pide **ampliación**.',
    ],
    referencias: [R.decreto335, R.res3619],
    keywords: ['certificación bpl invima', 'decreto 335 de 2022', 'guía de evaluación bpl', 'renovación certificado bpl', 'visita invima laboratorio'],
  },
  {
    titulo: 'Clasificación de no conformidades basada en riesgo',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: 'Once mayores',
      texto: 'Termina la visita con una lista dura: dos hallazgos críticos, once mayores y ocho menores. El gerente pregunta si hay esperanza. La respuesta está en los lineamientos del INVIMA: si se cierran **las dos críticas** y **al menos cinco de las once mayores** antes de terminar, el concepto puede ser «cumple condicionado». Si se cierran solo cuatro, es «no cumple». Entender cómo se **clasifica** un hallazgo cambia lo que se hace en esos días.',
    },
    objetivos: [
      'Definir no conformidad crítica, mayor y menor.',
      'Explicar qué sube o baja una clasificación.',
      'Anticipar el concepto según lo que quede abierto.',
    ],
    conceptos: [
      { icono: 'XCircle', termino: 'Crítica', definicion: 'Puede causar un daño inmediato y concreto a la salud, o afecta en forma directa la calidad del producto. Incluye fraude y falsificación de datos.' },
      { icono: 'AlertTriangle', termino: 'Mayor', definicion: 'No es crítica, pero puede llevar a un producto que no cumple, o muestra que las medidas de control no funcionan. También la que se repite.' },
      { icono: 'Lightbulb', termino: 'Menor', definicion: 'Incumplimiento que no es crítico ni mayor. Varias menores juntas pueden volverse una mayor.' },
    ],
    mapa: {
      centro: 'Clasificar por riesgo',
      ramas: [
        { titulo: 'Escribir', icono: 'Signature', nodos: ['Requisito incumplido', 'Evidencia', 'Cómo, quién y qué'] },
        { titulo: 'Clasificar', icono: 'Layers', nodos: ['Crítica', 'Mayor', 'Menor'] },
        { titulo: 'Sube si', icono: 'LineChart', nodos: ['Se repite', 'Hay muchas iguales', 'El sistema no la corrige'] },
        { titulo: 'Baja si', icono: 'Filter', nodos: ['El riesgo se redujo', 'Es parcial', 'Hay soporte en la visita'] },
        { titulo: 'Concepto', icono: 'Gavel', nodos: ['Cumple', 'Condicionado', 'No cumple'] },
      ],
    },
    secciones: [
      {
        titulo: 'Qué dice cada categoría',
        parrafos: [
          'Una no conformidad tiene dos partes: el **requisito** incumplido y la **evidencia**, descrita de forma que cualquiera la entienda: en qué parte de la inspección, sobre qué producto o área y qué se encontró. El INVIMA tiene una guía que clasifica **cada numeral** de la Resolución 3619. Ejemplos de **crítica**: no tener procedimientos que protejan la integridad de los datos, no proteger los datos electrónicos, no investigar los resultados dudosos, no sacar de uso un equipo sospechoso, o no asegurar la competencia del personal.',
          'Ejemplos de **mayor**: soluciones volumétricas mal rotuladas, muestras sin número de registro, correcciones sin motivo, sustancias de referencia sin reanálisis, muestras retenidas insuficientes o envases químicos sin rótulo. Un detalle que enseña mucho: no tener un **procedimiento** para resultados fuera de especificación es mayor, pero **no registrar** las investigaciones es crítico. Y hay preguntas solo **informativas**, como dónde se guardan los gases.',
        ],
      },
      {
        titulo: 'Qué la sube, qué la baja y qué concepto sale',
        parrafos: [
          'La clasificación **sube** si el hallazgo se repite desde una visita anterior, si hay muchos de la misma categoría en un mismo sistema, o si el sistema de calidad no es capaz de identificarlo y evitarlo. **Baja** si la empresa demuestra medidas que reducen el riesgo, si el incumplimiento es **parcial** (falta un registro, no todos) o si en la semana de visita se presentan soportes. Si el producto es de bajo riesgo, no se asigna crítica, salvo casos extremos como fraude, falsificación o contaminación cruzada.',
          'El concepto depende de lo que quede **abierto**. **Cumple**: se cerró el 100 %. **Cumple condicionado**: se cerraron **todas las críticas** y quedó abierto como máximo el 50 % de las mayores (con un número impar se redondea a favor: de once, se deben cerrar cinco); las menores pueden quedar abiertas. **No cumple**: queda alguna crítica o no se cerró al menos la mitad de las mayores. Por eso se actúa **cada día** de la visita.',
        ],
      },
    ],
    caso: {
      titulo: 'Tarde del último día',
      contexto: 'Había dos críticas y once mayores. Las dos críticas ya se cerraron con soportes. De las mayores se cerraron cuatro y queda medio día.',
      pregunta: '¿En qué te concentras?',
      opciones: [
        { texto: 'En cerrar todas las menores, que son más fáciles.', correcta: false, retro: 'Las menores pueden quedar abiertas; no cambian el concepto en este caso.' },
        { texto: 'En cerrar al menos una mayor más, con evidencia real y verificable.', correcta: true, retro: 'Correcto. Con cinco mayores cerradas y las críticas resueltas se puede llegar a cumple condicionado.' },
        { texto: 'En convencer al inspector de que no son mayores.', correcta: false, retro: 'La clasificación se discute con evidencia de que el riesgo bajó, no con opiniones.' },
      ],
    },
    errores: [
      { error: 'Escribir hallazgos vagos: «documentación deficiente».', correccion: 'Cita el requisito y la evidencia exacta.' },
      { error: 'Tratar una repetida como nueva.', correccion: 'Si ya se había detectado, puede subir de categoría.' },
      { error: 'Crear registros para cerrar un hallazgo.', correccion: 'Falsificar datos es una crítica; corrige con hechos.' },
    ],
    comprueba: [
      { pregunta: '¿Qué dos partes tiene una no conformidad?', respuesta: 'El requisito incumplido y la evidencia encontrada.' },
      { pregunta: 'De once mayores, ¿cuántas hay que cerrar para el condicionado?', respuesta: 'Cinco, con todas las críticas cerradas.' },
      { pregunta: '¿La falsificación de datos qué categoría tiene?', respuesta: 'Crítica.' },
    ],
    resumen: [
      'Crítica, mayor y menor se definen por el **riesgo** para la salud y la calidad.',
      'Repetir **sube**; reducir el riesgo con hechos **baja**.',
      'Sin críticas abiertas y con la mitad de las mayores cerradas: **cumple condicionado**.',
    ],
    referencias: [R.lineamientos, R.guiaInvima, R.decreto335],
    keywords: ['clasificación de no conformidades', 'no conformidad crítica mayor menor', 'hallazgos invima bpl', 'cumple condicionado invima', 'análisis de riesgo de hallazgos'],
  },
  {
    titulo: 'Caso integrador: preparación para la visita de certificación',
    unidad: UNIDAD,
    duracion: 40,
    gancho: {
      titulo: 'Faltan cuarenta días',
      texto: 'El laboratorio «Andes Control» (nombre inventado) pidió su primera certificación de BPL. Tiene visita en cuarenta días. Su directora técnica hizo una auditoría simulada y encontró siete problemas. Algunos se arreglan en una tarde; otros pueden hundir la certificación. Tú la vas a ayudar a decidir **qué va primero, quién responde y cómo se demuestra**. Es el momento de usar todo el curso.',
    },
    objetivos: [
      'Diagnosticar hallazgos y estimar su clasificación.',
      'Ordenar un plan de cierre por riesgo, con responsables y evidencia.',
      'Preparar al equipo para la visita sin maquillar nada.',
    ],
    conceptos: [
      { icono: 'Search', termino: 'Auditoría simulada', definicion: 'Recorrido interno que aplica la misma guía del INVIMA antes de la visita real.' },
      { icono: 'ClipboardCheck', termino: 'Plan de cierre', definicion: 'Lista de hallazgos con su riesgo, acción, responsable, fecha y evidencia.' },
      { icono: 'Files', termino: 'Evidencia', definicion: 'Documento o registro real que demuestra que la acción se hizo y funcionó.' },
    ],
    mapa: {
      centro: 'Cuarenta días',
      ramas: [
        { titulo: 'Mirar', icono: 'Search', nodos: ['Guía completa', 'Recorrido', 'Registros'] },
        { titulo: 'Priorizar', icono: 'Scale', nodos: ['Críticas primero', 'Luego mayores', 'Después menores'] },
        { titulo: 'Corregir', icono: 'Wrench', nodos: ['Causa', 'Acción', 'Verificación'] },
        { titulo: 'Ensayar', icono: 'Users', nodos: ['Entrevistas', 'Trazar una muestra', 'Simulacro'] },
        { titulo: 'Recibir', icono: 'DoorOpen', nodos: ['Cierre diario', 'Verdad', 'Acta y plazos'] },
      ],
    },
    secciones: [
      {
        titulo: 'Los siete hallazgos',
        parrafos: [
          '**1.** Tres analistas comparten la clave del HPLC: los datos electrónicos no están protegidos (la guía lo marca **crítico**). **2.** Un equipo con resultados sospechosos sigue en uso sin rótulo (**crítico**). **3.** Hay dos resultados dudosos sin investigación registrada (**crítico**). **4.** Las soluciones volumétricas no tienen fecha de estandarización (**mayor**).',
          '**5.** Una sustancia de referencia secundaria no tiene reanálisis (**mayor**). **6.** Las hojas de seguridad no están en el área y hay envases sin rótulo (**mayor**). **7.** Hay residuos con catorce meses de almacenamiento, que incumplen el Decreto 4741, aunque ese límite lo vigile la autoridad ambiental. Nota el patrón: los críticos no son los más visibles, sino los que hacen **dudar del resultado**.',
        ],
      },
      {
        titulo: 'El plan y la visita',
        parrafos: [
          '**Días 1 a 10: lo crítico.** Crear cuentas individuales y revisar los resultados hechos con la clave compartida; sacar el equipo de uso y evaluar lo que midió; investigar y registrar los dos resultados. **Días 11 a 25: lo mayor.** Volver a estandarizar y rotular; reanalizar la sustancia y, si no cumple, hacer la **revisión retrospectiva** con análisis de riesgo; poner las fichas y rotular; contratar un gestor con licencia y pedir certificado. **Días 26 a 35: ensayo.** Trazar una muestra de la solicitud al certificado, entrevistar al equipo y repetir la auditoría. **Días 36 a 40: margen** para lo que falló.',
          'En la visita se responde **lo que se sabe**; si algo no se sabe, se busca. Nunca se crea un registro para cubrir un vacío: falsificar datos es **crítico** por sí solo. Al final de cada día se revisan los hallazgos y se presentan soportes reales. Si el concepto es **condicionado**, ese mismo día se agenda el plazo de **tres meses** para pedir la verificación. Y lo aprendido vuelve al sistema de calidad, para que la próxima vez no haga falta correr.',
        ],
      },
    ],
    caso: {
      titulo: 'La noche anterior',
      contexto: 'La noche antes de la visita aparece que falta una hoja de calibración de hace cinco meses. Alguien propone llenarla ahora «porque el equipo sí se calibró».',
      pregunta: '¿Qué decides?',
      opciones: [
        { texto: 'Llenarla con la fecha de hace cinco meses.', correcta: false, retro: 'Eso es falsificar un registro: la categoría más grave.' },
        { texto: 'No crearla; abrir una desviación, buscar evidencia real (certificado, bitácora), evaluar el impacto, verificar el equipo hoy y mostrarlo con transparencia.', correcta: true, retro: 'Correcto. Un vacío bien manejado se puede explicar; un dato falso no.' },
        { texto: 'Esconder el equipo durante la visita.', correcta: false, retro: 'Ocultar un equipo no corrige nada y destruye la confianza.' },
      ],
    },
    errores: [
      { error: 'Empezar por lo fácil y lo bonito.', correccion: 'Empieza por lo que hace dudar del resultado.' },
      { error: 'Cerrar con promesas.', correccion: 'Cierra con evidencia de que la acción funcionó.' },
      { error: 'Preparar solo a los jefes.', correccion: 'El inspector habla con quien hace el trabajo; ensaya con todos.' },
    ],
    comprueba: [
      { pregunta: '¿Qué hallazgos van primero?', respuesta: 'Los críticos: los que afectan directamente la calidad o la confianza en los datos.' },
      { pregunta: '¿Qué se hace si un reanálisis de estándar no cumple?', respuesta: 'Una revisión retrospectiva de los ensayos desde la última evaluación, con análisis de riesgo.' },
      { pregunta: '¿Cómo se maneja un registro que falta?', respuesta: 'Se abre una desviación, se busca evidencia real, se evalúa el impacto y se explica; nunca se inventa.' },
    ],
    resumen: [
      'Auditoría simulada, **prioridad por riesgo** y plan con evidencia.',
      'Lo crítico suele estar en los **datos** y en la **trazabilidad**.',
      'La **verdad** documentada protege más que cualquier maquillaje.',
    ],
    referencias: [R.guiaInvima, R.lineamientos, R.decreto335, R.res3619, R.decreto4741],
    keywords: ['preparación visita invima', 'caso integrador bpl', 'auditoría simulada laboratorio', 'plan de cierre de hallazgos', 'certificación laboratorio de control de calidad'],
  },
];
