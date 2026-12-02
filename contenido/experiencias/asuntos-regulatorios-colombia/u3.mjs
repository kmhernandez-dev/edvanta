/**
 * Unidad 3. Marco normativo y categorías de productos (8 clases).
 */
import { R } from './refs.mjs';

const UNIDAD = 'Unidad 3. Marco normativo y categorías de productos';

export default [
  {
    titulo: 'Introducción a la unidad: pirámide normativa sanitaria',
    unidad: UNIDAD,
    duracion: 20,
    gancho: {
      titulo: 'La resolución contra el decreto',
      texto: 'Un analista encuentra una contradicción aparente: una guía del INVIMA dice una cosa y un decreto dice otra. ¿Cuál aplica? La respuesta está en la **pirámide normativa**: las normas de mayor jerarquía prevalecen y las de menor jerarquía las desarrollan. Saber ubicar cada documento (ley, decisión andina, decreto, resolución, circular, guía, acta) es lo que permite resolver dudas sin depender de opiniones.',
    },
    objetivos: [
      'Ordenar las normas sanitarias según su jerarquía.',
      'Identificar las normas principales de cada nivel para los productos farmacéuticos.',
      'Aplicar la jerarquía para resolver aparentes contradicciones y verificar la vigencia.',
    ],
    conceptos: [
      { icono: 'Layers', termino: 'Jerarquía normativa', definicion: 'Orden de prevalencia entre normas: la Constitución, las leyes, los decretos, las resoluciones y los actos de menor rango que los desarrollan.' },
      { icono: 'Globe', termino: 'Norma comunitaria andina', definicion: 'Decisión de la Comunidad Andina aplicable directamente en los países miembros, como el régimen de cosméticos (Decisión 833 de 2018).' },
      { icono: 'FileText', termino: 'Documentos técnicos', definicion: 'Guías, instructivos y actas de la autoridad que orientan la aplicación de la norma, sin poder contradecirla.' },
    ],
    mapa: {
      centro: 'Pirámide normativa sanitaria',
      ramas: [
        { titulo: 'Leyes', icono: 'Landmark', nodos: ['Ley 9 de 1979', 'Ley 100 de 1993 (art. 245)', 'Ley 1751 de 2015 y Ley 1438 de 2011'] },
        { titulo: 'Decretos', icono: 'Scale', nodos: ['677 de 1995 y 780 de 2016', '334 de 2022 y 1474 de 2023', 'Por categoría: 1782, 1156, 3554, 3249, 4725'] },
        { titulo: 'Resoluciones y circulares', icono: 'FileText', nodos: ['Ministerio: Res. 1896 de 2023', 'INVIMA: farmacovigilancia', 'Comisión de precios'] },
        { titulo: 'Guías y actas', icono: 'BookOpen', nodos: ['Guías e instructivos del INVIMA', 'Actas de la Comisión Revisora', 'Normas farmacológicas'] },
      ],
    },
    secciones: [
      {
        titulo: 'Los niveles',
        parrafos: [
          'En la cima, la **Constitución** y las **leyes**: la **Ley 9 de 1979** (medidas sanitarias), la **Ley 100 de 1993**, cuyo artículo 245 dio origen al INVIMA y a su ámbito de productos, la **Ley 1438 de 2011** (que creó la actual Comisión de Precios) y la **Ley Estatutaria 1751 de 2015**. En paralelo, las **decisiones de la Comunidad Andina** rigen directamente ciertas materias, como los cosméticos (Decisión 833 de 2018).',
          'Debajo, los **decretos** reglamentarios: el **677 de 1995** para medicamentos, el **780 de 2016** como compilación del sector, el **334 de 2022** y el **1474 de 2023** sobre renovación, modificaciones, publicidad y desabastecimiento, y los de cada categoría (1782 de 2014 para biológicos, 1156 de 2018 para fitoterapéuticos, 3554 de 2004 para homeopáticos, 3249 de 2006 para suplementos, 4725 de 2005 para dispositivos). Luego las **resoluciones** del Ministerio (como la 1896 de 2023 de publicidad) y del INVIMA (como la de farmacovigilancia de 2024), las **circulares** de la Comisión de Precios y, finalmente, las **guías, instructivos y actas** que orientan la aplicación.',
        ],
      },
      {
        titulo: 'Cómo resolver una aparente contradicción',
        parrafos: [
          'Primero, verifica la **vigencia** de ambas normas: muchas «contradicciones» son normas derogadas o modificadas. El **normograma del INVIMA** compila las normas con sus notas de vigencia y modificaciones. Segundo, aplica la **jerarquía**: una guía no puede contradecir un decreto; si lo hace, prevalece el decreto. Tercero, aplica la **especialidad**: entre normas del mismo rango, la especial para la materia prevalece sobre la general. Y si la duda persiste, una **consulta** a la autoridad (por la vía del derecho de petición) aclara el criterio.',
        ],
      },
    ],
    caso: {
      titulo: 'La norma derogada en la presentación',
      contexto: 'En una capacitación interna, la presentación de publicidad de medicamentos de venta libre cita la Resolución 4320 de 2004.',
      pregunta: '¿Qué corriges?',
      opciones: [
        { texto: 'Nada: es la norma de publicidad de medicamentos.', correcta: false, retro: 'La Resolución 1896 de 2023 derogó la Resolución 4320 de 2004 y es obligatoria desde el 1 de enero de 2024.' },
        { texto: 'Actualizar a la Resolución 1896 de 2023, verificar su vigencia en el normograma y revisar los procedimientos internos que se basaban en la norma anterior.', correcta: true, retro: 'Correcto. La verificación de vigencia evita trabajar con reglas que ya no existen.' },
        { texto: 'Citar ambas normas para estar seguros.', correcta: false, retro: 'Citar una norma derogada genera confusión y errores de cumplimiento.' },
      ],
    },
    errores: [
      { error: 'Usar normas sin verificar su vigencia.', correccion: 'Consulta el normograma del INVIMA o la fuente oficial antes de aplicar una norma.' },
      { error: 'Darle a una guía más peso que a un decreto.', correccion: 'Aplica la jerarquía: la guía desarrolla, no contradice.' },
      { error: 'Olvidar las normas andinas.', correccion: 'En cosméticos y otras materias rigen decisiones de la Comunidad Andina.' },
    ],
    comprueba: [
      { pregunta: '¿Qué ley dio origen al INVIMA?', respuesta: 'La Ley 100 de 1993, en su artículo 245.' },
      { pregunta: '¿Qué norma rige la notificación sanitaria de cosméticos?', respuesta: 'La Decisión 833 de 2018 de la Comunidad Andina.' },
      { pregunta: '¿Cuáles son los tres pasos para resolver una aparente contradicción?', respuesta: 'Verificar la vigencia, aplicar la jerarquía y aplicar la especialidad; si persiste la duda, consultar a la autoridad.' },
    ],
    resumen: [
      '**Leyes** y **decisiones andinas** arriba; **decretos**, **resoluciones** y **circulares** después; **guías y actas** al final.',
      'Verifica siempre la **vigencia** en el **normograma**.',
      'Ante contradicciones: **vigencia, jerarquía y especialidad**.',
    ],
    referencias: [R.normograma, R.ley9, R.decreto677, R.decision833, R.res1896],
    keywords: ['pirámide normativa sanitaria', 'normatividad farmacéutica colombia', 'jerarquía normativa medicamentos', 'normograma invima', 'normas sanitarias colombia'],
  },
  {
    titulo: 'Ley 9 de 1979, Decreto 677 de 1995 y Decreto 780 de 2016',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: 'Tres normas que se citan juntas',
      texto: 'En casi cualquier acto administrativo del INVIMA sobre medicamentos aparecen tres normas: la **Ley 9 de 1979**, el **Decreto 677 de 1995** y el **Decreto 780 de 2016**. Una pone la base del control sanitario, otra organiza el régimen de registros de los medicamentos y la tercera compila buena parte de los reglamentos del sector. Entender qué aporta cada una es la base para leer cualquier trámite.',
    },
    objetivos: [
      'Explicar el papel de la Ley 9 de 1979 como base del control sanitario.',
      'Describir el contenido principal del Decreto 677 de 1995 para el registro de medicamentos.',
      'Reconocer el Decreto 780 de 2016 como decreto compilatorio y su relación con las normas posteriores.',
    ],
    conceptos: [
      { icono: 'Landmark', termino: 'Ley 9 de 1979', definicion: 'Ley por la cual se dictan medidas sanitarias, base del control sanitario de los productos que afectan la salud y de las medidas y sanciones sanitarias.' },
      { icono: 'FileText', termino: 'Decreto 677 de 1995', definicion: 'Reglamento del régimen de registros sanitarios, control de calidad y vigilancia de los medicamentos, entre otros productos.' },
      { icono: 'Files', termino: 'Decreto 780 de 2016', definicion: 'Decreto Único Reglamentario del Sector Salud y Protección Social, que compila reglamentos del sector.' },
    ],
    mapa: {
      centro: 'Normas base',
      ramas: [
        { titulo: 'Ley 9 de 1979', icono: 'Landmark', nodos: ['Medidas sanitarias', 'Vigilancia y control', 'Base de medidas y sanciones'] },
        { titulo: 'Decreto 677 de 1995', icono: 'FileText', nodos: ['Registro sanitario de medicamentos', 'Evaluaciones farmacéutica, legal y farmacológica', 'Normas farmacológicas'] },
        { titulo: 'Decreto 780 de 2016', icono: 'Files', nodos: ['Compilación del sector', 'Servicio farmacéutico', 'Normas posteriores aparte'] },
        { titulo: 'Cambios', icono: 'RefreshCw', nodos: ['Vigencia indefinida (Dec. 1474 de 2023)', 'Modificaciones (Dec. 334 de 2022)', 'Verificar en el normograma'] },
      ],
    },
    secciones: [
      {
        titulo: 'Ley 9 de 1979 y Decreto 677 de 1995',
        parrafos: [
          'La **Ley 9 de 1979**, «por la cual se dictan medidas sanitarias», es el Código Sanitario Nacional: establece la vigilancia y el control sanitario de los productos que pueden afectar la salud y es la base legal de las **medidas sanitarias de seguridad** y de las **sanciones**. El Decreto 2078 de 2012 remite a ella cuando asigna al INVIMA la función de investigar infracciones y aplicar medidas y sanciones.',
          'El **Decreto 677 de 1995** reglamenta el régimen de registros sanitarios, control de calidad y vigilancia de los medicamentos (y de otros productos que con el tiempo pasaron a normas propias). Define las **evaluaciones** que componen el registro: para los medicamentos **contenidos en las normas farmacológicas**, evaluación farmacéutica y legal (art. 20); para los **nuevos**, además la evaluación farmacológica. Regula también las **modalidades** del registro (por ejemplo, fabricar y vender, o importar y vender) y los documentos de los productos importados, como el **certificado de venta libre** y la autorización del fabricante al importador. Su régimen de vigencia cambió con el **Decreto 1474 de 2023**, que volvió indefinida la vigencia de los registros de medicamentos.',
        ],
      },
      {
        titulo: 'Decreto 780 de 2016',
        parrafos: [
          'El **Decreto 780 de 2016** es el **Decreto Único Reglamentario del Sector Salud y Protección Social**: reunió en un solo texto buena parte de los reglamentos vigentes del sector (por ejemplo, las disposiciones del servicio farmacéutico). Al ser compilatorio, no reemplaza la necesidad de revisar las **normas posteriores**, como los decretos 334 de 2022 y 1474 de 2023, ni las normas especiales que se mantienen por fuera de la compilación. En la práctica, se cita junto con el 677 y la Ley 9 en muchos actos y conceptos.',
        ],
      },
    ],
    caso: {
      titulo: 'La medida sanitaria',
      contexto: 'En una visita, el INVIMA aplica una medida sanitaria de seguridad sobre un lote. El gerente pregunta en qué norma se basa esa facultad.',
      pregunta: '¿Qué respondes?',
      opciones: [
        { texto: 'En el Decreto 780 de 2016, que lo regula todo.', correcta: false, retro: 'El 780 compila reglamentos, pero la base legal de las medidas y sanciones sanitarias es la Ley 9 de 1979, desarrollada por los reglamentos.' },
        { texto: 'En la Ley 9 de 1979, base de las medidas sanitarias, desarrollada por los reglamentos y por las funciones que el Decreto 2078 de 2012 asigna al INVIMA.', correcta: true, retro: 'Correcto. Identificar la base legal permite entender el procedimiento y preparar la respuesta.' },
        { texto: 'En una guía interna del INVIMA.', correcta: false, retro: 'Las guías orientan, pero no son la fuente de la facultad sancionatoria.' },
      ],
    },
    errores: [
      { error: 'Citar el Decreto 677 como si su régimen de vigencia no hubiera cambiado.', correccion: 'Considera el Decreto 1474 de 2023 y demás modificaciones.' },
      { error: 'Creer que el Decreto 780 de 2016 contiene todas las normas vigentes.', correccion: 'Revisa también las normas posteriores y especiales.' },
      { error: 'Desconocer la base legal de las medidas sanitarias.', correccion: 'Es la Ley 9 de 1979, aplicada por el INVIMA según el Decreto 2078 de 2012.' },
    ],
    comprueba: [
      { pregunta: '¿Qué establece la Ley 9 de 1979?', respuesta: 'Las medidas sanitarias y la base legal de la vigilancia, el control, las medidas de seguridad y las sanciones.' },
      { pregunta: '¿Qué evaluaciones requiere un medicamento contenido en normas farmacológicas según el Decreto 677?', respuesta: 'Evaluación farmacéutica y evaluación legal.' },
      { pregunta: '¿Qué tipo de norma es el Decreto 780 de 2016?', respuesta: 'Un decreto único reglamentario que compila reglamentos del sector salud.' },
    ],
    resumen: [
      'La **Ley 9 de 1979** es la base del **control sanitario**, las **medidas** y las **sanciones**.',
      'El **Decreto 677 de 1995** organiza el **registro** de medicamentos y sus **evaluaciones**.',
      'El **Decreto 780 de 2016** **compila**; revisa siempre las normas **posteriores**.',
    ],
    referencias: [R.ley9, R.decreto677, R.decreto780, R.decreto2078, R.decreto1474],
    keywords: ['ley 9 de 1979', 'decreto 677 de 1995', 'decreto 780 de 2016', 'registro sanitario de medicamentos decreto 677', 'código sanitario nacional'],
  },
  {
    titulo: 'Decreto 334 de 2022 y su modificación por el Decreto 1474 de 2023',
    unidad: UNIDAD,
    duracion: 35,
    gancho: {
      titulo: 'De renovar a gestionar',
      texto: 'En 2022, el Decreto 334 creó la **renovación automática** de los registros de medicamentos y ordenó las modificaciones por nivel de riesgo. Un año y medio después, el **Decreto 1474 de 2023** dio un paso más: la vigencia de los registros de medicamentos pasó a ser **indefinida**. El calendario de renovaciones que ocupaba a muchas áreas regulatorias perdió su centro, y la gestión de **modificaciones**, **avisos** y **desabastecimiento** pasó al frente. Estos dos decretos son la columna del trabajo regulatorio actual.',
    },
    objetivos: [
      'Describir el contenido del Decreto 334 de 2022: renovación, modificaciones, publicidad, comercialización digital y desabastecimiento.',
      'Explicar las modificaciones introducidas por el Decreto 1474 de 2023, en especial la vigencia indefinida y la agrupación de cambios.',
      'Aplicar la clasificación de modificaciones por nivel de riesgo.',
    ],
    conceptos: [
      { icono: 'Layers', termino: 'Clases de modificaciones', definicion: 'Administrativo-legales; de calidad (sin impacto, riesgo menor, moderado o mayor); y de seguridad y eficacia (art. 5 del Decreto 334 de 2022).' },
      { icono: 'Repeat', termino: 'Vigencia indefinida', definicion: 'Desde el Decreto 1474 de 2023, los registros sanitarios de medicamentos no vencen, siempre que mantengan las condiciones aprobadas.' },
      { icono: 'Boxes', termino: 'Agrupación de modificaciones', definicion: 'Posibilidad de someter varios cambios de riesgo moderado o mayor bajo un mismo radicado, distinguiendo cada uno (parágrafo agregado por el Decreto 1474 de 2023).' },
    ],
    mapa: {
      centro: 'Decretos 334 de 2022 y 1474 de 2023',
      ramas: [
        { titulo: 'Renovación', icono: 'RefreshCw', nodos: ['Automática (art. 3 y 4)', 'Un mes antes del vencimiento', 'Superada por la vigencia indefinida'] },
        { titulo: 'Modificaciones', icono: 'Layers', nodos: ['Administrativo-legales', 'Calidad por nivel de riesgo', 'Seguridad y eficacia', 'Guías del INVIMA'] },
        { titulo: 'Mercado', icono: 'Tag', nodos: ['Publicidad informada al INVIMA', 'Venta en plataformas digitales', 'Control posterior'] },
        { titulo: 'Abastecimiento', icono: 'AlertTriangle', nodos: ['No comercialización: 30 días', 'Retiro: 6 meses antes', 'Pérdida de fuerza ejecutoria'] },
      ],
    },
    secciones: [
      {
        titulo: 'El Decreto 334 de 2022',
        parrafos: [
          'El **Decreto 334 de 2022** estableció disposiciones para la **renovación, modificación y suspensión** de los registros de medicamentos de síntesis química, gases medicinales, biológicos y homeopáticos; sobre **información y publicidad** de medicamentos y fitoterapéuticos; sobre la **comercialización** de productos de venta libre en sitios web y plataformas digitales; y sobre medidas para **garantizar el abastecimiento**. Creó la **renovación automática** (arts. 3 y 4), con radicación al menos un mes antes del vencimiento, y clasificó las **modificaciones** por nivel de riesgo e impacto (art. 5): **administrativo-legales**; **de calidad**, que pueden ser sin impacto, de riesgo menor, moderado o mayor; y **de seguridad y eficacia**.',
          'El decreto remitió a **guías del INVIMA** por tipo de medicamento para identificar la clase de cada cambio (art. 6), y según la clase el trámite puede ser una notificación de novedad, una modificación automática o una aprobación previa. Su artículo 18 obliga a informar al INVIMA la **no comercialización temporal** o el **retiro definitivo** que afecten el abastecimiento.',
        ],
      },
      {
        titulo: 'Lo que cambió el Decreto 1474 de 2023',
        parrafos: [
          'El **Decreto 1474 del 8 de septiembre de 2023** modificó varios puntos. El más visible: **la vigencia de los registros sanitarios de medicamentos será indefinida**, incluso para los que ya estaban vigentes, siempre que mantengan las condiciones aprobadas, sin perjuicio de las medidas que el INVIMA adopte en su función de inspección, vigilancia y control. Además, permitió **agrupar bajo un mismo radicado** varios cambios de riesgo moderado o mayor, distinguiendo cada uno; hizo **obligatorias desde el 8 de noviembre de 2023** las guías para identificar la clase de modificación; y precisó el artículo 18: la **no comercialización temporal** se notifica en un plazo **no mayor a 30 días calendario**, y el **retiro definitivo** se informa con **al menos seis meses** de antelación, tras los cuales el titular solicita la **pérdida de fuerza ejecutoria** del registro.',
          'El resultado práctico: la renovación de medicamentos quedó como antecedente, y la renovación sigue para otros productos con vigencia temporal, como los **fitoterapéuticos** (10 años renovables, Decreto 1156 de 2018). El trabajo diario se concentra en **clasificar bien los cambios**, **agrupar** cuando conviene y **cumplir los avisos** de abastecimiento.',
        ],
      },
    ],
    caso: {
      titulo: 'Tres cambios a la vez',
      contexto: 'Calidad planea, para el mismo producto, un cambio de proveedor del principio activo, un cambio de tamaño de lote y una actualización de especificaciones, todos evaluados como de riesgo moderado según la guía.',
      pregunta: '¿Cómo los tramitas?',
      opciones: [
        { texto: 'En tres trámites separados, obligatoriamente.', correcta: false, retro: 'Desde el Decreto 1474 de 2023 se pueden agrupar cambios de riesgo moderado o mayor bajo un mismo radicado.' },
        { texto: 'Evaluar agruparlos bajo un mismo radicado, distinguiendo cada cambio y su soporte, según la guía aplicable al tipo de medicamento.', correcta: true, retro: 'Correcto. La agrupación puede ahorrar tiempo y costos, siempre que cada cambio quede claramente identificado.' },
        { texto: 'Implementarlos ya y notificarlos después.', correcta: false, retro: 'Los cambios que requieren aprobación previa solo pueden implementarse cuando el INVIMA la otorga y notifica.' },
      ],
    },
    errores: [
      { error: 'Seguir renovando registros de medicamentos.', correccion: 'Su vigencia es indefinida desde el Decreto 1474 de 2023; la renovación aplica a otros productos.' },
      { error: 'Clasificar cambios sin la guía del INVIMA.', correccion: 'Las guías son obligatorias desde el 8 de noviembre de 2023.' },
      { error: 'Avisar tarde la no comercialización.', correccion: 'Notifícala en máximo 30 días calendario.' },
    ],
    comprueba: [
      { pregunta: '¿Qué tres clases de modificaciones define el artículo 5 del Decreto 334 de 2022?', respuesta: 'Administrativo-legales, de calidad y de seguridad y eficacia.' },
      { pregunta: '¿Qué cambió el Decreto 1474 de 2023 en la vigencia de los registros de medicamentos?', respuesta: 'La volvió indefinida, incluso para los registros vigentes que mantengan sus condiciones.' },
      { pregunta: '¿Qué plazos fija el artículo 18 modificado para no comercialización y retiro?', respuesta: 'No comercialización: máximo 30 días calendario; retiro definitivo: al menos seis meses de antelación.' },
    ],
    resumen: [
      'El **Decreto 334 de 2022** ordenó renovación, **modificaciones por riesgo**, publicidad, comercio digital y **abastecimiento**.',
      'El **Decreto 1474 de 2023** dio **vigencia indefinida**, permitió **agrupar** cambios y precisó los **avisos**.',
      'Hoy el centro es **clasificar cambios** con las **guías** y **cumplir los avisos**.',
    ],
    referencias: [R.decreto334, R.decreto1474, R.decreto1156],
    keywords: ['decreto 334 de 2022', 'decreto 1474 de 2023', 'vigencia indefinida registro sanitario', 'modificaciones registro sanitario medicamentos', 'renovación automática registro sanitario'],
  },
  {
    titulo: 'Normas Farmacológicas: qué son y cómo se consultan',
    unidad: UNIDAD,
    duracion: 25,
    gancho: {
      titulo: 'Estar o no estar en la norma',
      texto: 'Dos laboratorios quieren registrar un medicamento con el mismo principio activo. Para uno el trámite es relativamente sencillo; para el otro, largo y costoso. La diferencia no está en la calidad del dossier: está en si el medicamento está **contenido en las normas farmacológicas**. Esa condición define qué evaluaciones exige el registro, y saber verificarla es uno de los primeros análisis de cualquier proyecto.',
    },
    objetivos: [
      'Explicar qué son las normas farmacológicas y su efecto en el trámite de registro.',
      'Diferenciar un medicamento contenido en las normas de un medicamento nuevo.',
      'Consultar y documentar la inclusión de un principio activo, una concentración o una combinación.',
    ],
    conceptos: [
      { icono: 'BookOpen', termino: 'Normas farmacológicas', definicion: 'Conjunto de principios activos, combinaciones y condiciones aceptados en Colombia tras la evaluación de la Comisión Revisora, organizados por grupos terapéuticos.' },
      { icono: 'FileCheck', termino: 'Medicamento contenido en normas', definicion: 'El que ya tiene sus principios activos y condiciones aceptados; su registro requiere evaluación farmacéutica y legal (art. 20 del Decreto 677 de 1995).' },
      { icono: 'Sparkles', termino: 'Medicamento nuevo', definicion: 'El que no está contenido en las normas (por molécula, combinación, concentración, forma o indicación nuevas, según el caso) y requiere además evaluación farmacológica.' },
    ],
    mapa: {
      centro: 'Normas farmacológicas',
      ramas: [
        { titulo: 'Qué son', icono: 'BookOpen', nodos: ['Lo aceptado en Colombia', 'Por grupos terapéuticos', 'Se actualizan con conceptos de la sala'] },
        { titulo: 'Efecto', icono: 'Route', nodos: ['Contenido: farmacéutica + legal', 'Nuevo: + farmacológica', 'Tiempos y costos distintos'] },
        { titulo: 'Qué verificar', icono: 'Search', nodos: ['Principio activo', 'Concentración y forma', 'Combinación e indicación'] },
        { titulo: 'Dónde', icono: 'Database', nodos: ['Publicaciones del INVIMA', 'Actas de la Comisión Revisora', 'Registros existentes'] },
      ],
    },
    secciones: [
      {
        titulo: 'Qué son y por qué importan',
        parrafos: [
          'Las **normas farmacológicas** reúnen lo que en Colombia ya fue aceptado tras la evaluación de la Comisión Revisora: principios activos, combinaciones, concentraciones, formas y condiciones de uso, organizados por grupos. Se actualizan a medida que la sala especializada emite conceptos de inclusión o modificación, que quedan registrados en sus **actas**.',
          'El **Decreto 677 de 1995** les da un efecto directo en el trámite: el registro de un medicamento **contenido en las normas farmacológicas** requiere **evaluación farmacéutica** (calidad del producto) y **evaluación legal** (documentos y requisitos jurídicos) (art. 20), con el trámite que describe el artículo 25. Un **medicamento nuevo** necesita además la **evaluación farmacológica**, en la que la sala conceptúa sobre su eficacia y seguridad. La diferencia se traduce en evidencia exigida, tiempos y costos.',
        ],
      },
      {
        titulo: 'Cómo verificar la inclusión',
        parrafos: [
          'La verificación es específica: no basta con que el principio activo «exista» en Colombia. Revisa si están aceptados la **concentración**, la **forma farmacéutica**, la **vía de administración**, la **combinación** (si aplica) y la **indicación** que pretendes. Usa las publicaciones del INVIMA sobre normas farmacológicas, busca en las **actas** de la sala los conceptos de inclusión y sus condiciones, y revisa registros existentes de productos equivalentes en la consulta pública como indicio (no como prueba).',
          'Documenta el resultado: grupo y numeral de la norma o acta y fecha del concepto que soporta la inclusión, y las condiciones aplicables. Si encuentras diferencias con tu producto (otra concentración, otra indicación), trátalo como potencial **medicamento nuevo** y planea la evaluación farmacológica o una consulta a la sala.',
        ],
      },
    ],
    caso: {
      titulo: 'Misma molécula, otra concentración',
      contexto: 'Un laboratorio quiere registrar un genérico de un principio activo incluido en las normas farmacológicas, pero en una concentración que no aparece aceptada.',
      pregunta: '¿Qué ruta corresponde?',
      opciones: [
        { texto: 'Evaluación farmacéutica y legal, porque la molécula está en las normas.', correcta: false, retro: 'La inclusión es específica: una concentración no aceptada puede requerir evaluación farmacológica.' },
        { texto: 'Verificar la concentración en normas y actas; si no está aceptada, prever la evaluación farmacológica o una consulta a la sala antes de radicar.', correcta: true, retro: 'Correcto. La condición de «contenido en normas» depende de todos sus elementos, no solo de la molécula.' },
        { texto: 'Registrar la concentración aceptada y venderlo con la nueva.', correcta: false, retro: 'Comercializar algo distinto de lo registrado es un incumplimiento grave.' },
      ],
    },
    errores: [
      { error: 'Verificar solo el principio activo.', correccion: 'Verifica concentración, forma, vía, combinación e indicación.' },
      { error: 'Usar un registro de la competencia como prueba de inclusión.', correccion: 'Úsalo como indicio y confirma en normas y actas.' },
      { error: 'No documentar la fuente de la inclusión.', correccion: 'Anota grupo, numeral, acta y fecha del concepto.' },
    ],
    comprueba: [
      { pregunta: '¿Qué evaluaciones requiere un medicamento contenido en normas farmacológicas?', respuesta: 'Evaluación farmacéutica y evaluación legal.' },
      { pregunta: '¿Qué agrega la condición de medicamento nuevo?', respuesta: 'La evaluación farmacológica por la sala especializada.' },
      { pregunta: '¿Qué elementos se verifican para confirmar la inclusión?', respuesta: 'Principio activo, concentración, forma farmacéutica, vía, combinación e indicación.' },
    ],
    resumen: [
      'Las **normas farmacológicas** reúnen lo ya **aceptado** por la Comisión Revisora.',
      'Contenido en normas: evaluación **farmacéutica y legal**; nuevo: además **farmacológica**.',
      'La inclusión se verifica **elemento por elemento** y se **documenta**.',
    ],
    referencias: [R.decreto677, R.salaMedicamentos, R.consultaRegistros],
    keywords: ['normas farmacológicas', 'normas farmacológicas invima', 'medicamento nuevo invima', 'evaluación farmacéutica y legal', 'cómo consultar normas farmacológicas'],
  },
  {
    titulo: 'Medicamentos de síntesis química y biológicos (Decreto 1782 de 2014)',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: 'Copias que no son copias',
      texto: 'Un genérico de síntesis química puede demostrar que es intercambiable con el innovador comparando su principio activo, que es idéntico, y, cuando se exige, su biodisponibilidad. Un biológico no: una proteína producida en células vivas nunca es idéntica a la de otro fabricante. Por eso Colombia creó con el **Decreto 1782 de 2014** reglas propias para la evaluación farmacológica y farmacéutica de los biológicos, con **tres rutas** posibles. Elegir la ruta es la decisión regulatoria más importante de un proyecto biotecnológico.',
    },
    objetivos: [
      'Diferenciar el enfoque regulatorio de los medicamentos de síntesis química y de los biológicos.',
      'Describir las tres rutas del Decreto 1782 de 2014 y sus requisitos.',
      'Identificar las condiciones para usar la ruta abreviada de comparabilidad.',
    ],
    conceptos: [
      { icono: 'Atom', termino: 'Medicamento de síntesis química', definicion: 'Medicamento cuyo principio activo se obtiene por síntesis química y puede caracterizarse completamente; sus genéricos contienen el mismo principio activo.' },
      { icono: 'Microscope', termino: 'Medicamento biológico', definicion: 'Medicamento cuyo principio activo se produce en sistemas vivos; su complejidad exige demostrar calidad, seguridad y eficacia con reglas propias.' },
      { icono: 'Split', termino: 'Ejercicio de comparabilidad', definicion: 'Comparación escalonada y secuencial de los atributos de calidad, seguridad y eficacia entre el biológico evaluado y uno de referencia (art. 8 del Decreto 1782 de 2014).' },
    ],
    mapa: {
      centro: 'Decreto 1782 de 2014',
      ramas: [
        { titulo: 'Expediente completo', icono: 'Files', nodos: ['Estudios preclínicos', 'Ensayos clínicos propios', 'Desenlaces relevantes'] },
        { titulo: 'Comparabilidad', icono: 'Split', nodos: ['Frente a un biológico de referencia', 'Escalonada y secuencial', 'Calidad, seguridad y eficacia'] },
        { titulo: 'Abreviada', icono: 'Zap', nodos: ['IFA suficientemente caracterizado', 'Perfil bien documentado', 'Farmacovigilancia robusta'] },
        { titulo: 'Común a las tres', icono: 'ClipboardCheck', nodos: ['Información imprescindible del art. 6', 'Mismo rigor de evaluación', 'Sala especializada'] },
      ],
    },
    secciones: [
      {
        titulo: 'Síntesis química y biológicos',
        parrafos: [
          'Los **medicamentos de síntesis química** se registran con el régimen del Decreto 677 de 1995: evaluación farmacéutica y legal si están en normas farmacológicas, y además farmacológica si son nuevos; según el principio activo, la autoridad puede exigir estudios de **bioequivalencia**. Su principio activo puede caracterizarse por completo, así que el genérico contiene la misma molécula.',
          'Los **biológicos** son distintos: su principio activo se produce en sistemas vivos y depende del proceso. El **Decreto 1782 de 2014** establece los requisitos y el procedimiento para sus **evaluaciones farmacológica y farmacéutica** en el trámite del registro, y dispone que el estándar de calidad, seguridad y eficacia **no depende de la ruta** elegida: la sala especializada evalúa con el mismo rigor.',
        ],
      },
      {
        titulo: 'Las tres rutas',
        parrafos: [
          'El **artículo 5** permite elegir entre tres rutas. La **ruta del expediente completo** (art. 7) exige, además de la información común, estudios **preclínicos** y **ensayos clínicos** con el propio medicamento en los desenlaces clínicos relevantes. La **ruta de la comparabilidad** (art. 8) exige los resultados de un **ejercicio de comparabilidad** con un biológico de referencia: un proceso escalonado y secuencial que compara atributos de calidad, seguridad y eficacia.',
          'La **ruta abreviada de comparabilidad** (art. 9) procede cuando el ingrediente farmacéutico activo está **suficientemente caracterizado**, tiene un **perfil de seguridad y eficacia definido y altamente documentado**, cuenta con **considerable experiencia clínica** y dispone de **farmacovigilancia robusta**, con evidencia de países y autoridades de referencia. En todas las rutas, el **artículo 6** exige información imprescindible común, empezando por la descripción detallada del proceso y del lugar de fabricación.',
        ],
      },
    ],
    caso: {
      titulo: 'Elegir la ruta de un biosimilar',
      contexto: 'Una empresa quiere registrar un anticuerpo monoclonal que se presenta como similar a uno ya aprobado en Colombia, y tiene un ejercicio de comparabilidad completo frente al producto de referencia.',
      pregunta: '¿Qué ruta parece adecuada y qué debe verificar?',
      opciones: [
        { texto: 'La abreviada, porque es la más rápida.', correcta: false, retro: 'La abreviada exige condiciones específicas del ingrediente activo y de la evidencia; no se elige por rapidez.' },
        { texto: 'La de comparabilidad, verificando que el ejercicio cumpla el artículo 8 y que la información común del artículo 6 esté completa.', correcta: true, retro: 'Correcto. Con un ejercicio de comparabilidad frente a la referencia, esa ruta es la natural; la sala evalúa con el mismo rigor.' },
        { texto: 'La de expediente completo, porque es la única válida para anticuerpos.', correcta: false, retro: 'El decreto permite elegir la ruta según la evidencia disponible.' },
      ],
    },
    errores: [
      { error: 'Tratar un biosimilar como un genérico de síntesis.', correccion: 'Aplica el Decreto 1782 de 2014 y sus rutas.' },
      { error: 'Elegir la ruta abreviada sin cumplir sus condiciones.', correccion: 'Verifica caracterización, perfil documentado, experiencia clínica y farmacovigilancia.' },
      { error: 'Pensar que una ruta exige menos rigor.', correccion: 'El estándar no depende de la ruta; cambia el tipo de evidencia.' },
    ],
    comprueba: [
      { pregunta: '¿Cuáles son las tres rutas del Decreto 1782 de 2014?', respuesta: 'Expediente completo, comparabilidad y abreviada de comparabilidad.' },
      { pregunta: '¿Qué exige la ruta de la comparabilidad?', respuesta: 'Un ejercicio escalonado y secuencial de comparabilidad frente a un biológico de referencia.' },
      { pregunta: '¿Cuándo procede la ruta abreviada?', respuesta: 'Cuando el ingrediente activo está suficientemente caracterizado, con perfil bien documentado, experiencia clínica considerable y farmacovigilancia robusta.' },
    ],
    resumen: [
      'Síntesis química: régimen del **Decreto 677** y, según el caso, **bioequivalencia**.',
      'Biológicos: **Decreto 1782 de 2014** con **tres rutas** y el **mismo rigor**.',
      'La ruta se elige por la **evidencia disponible**, no por rapidez.',
    ],
    referencias: [R.decreto1782, R.decreto677, R.salaMedicamentos],
    keywords: ['decreto 1782 de 2014', 'medicamentos biológicos colombia', 'biosimilares invima', 'rutas de evaluación biológicos', 'ruta abreviada de comparabilidad'],
  },
  {
    titulo: 'Fitoterapéuticos, homeopáticos y suplementos dietarios',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: 'Tres frascos parecidos',
      texto: 'En el estante de una droguería hay tres frascos con extractos de plantas: uno es un **producto fitoterapéutico**, otro un **medicamento homeopático** y el tercero un **suplemento dietario**. Se parecen, pero cada uno tiene su norma, su registro, su vigencia y lo que puede decir en la etiqueta. Clasificar mal un producto en una de estas tres categorías es uno de los errores regulatorios más frecuentes y más costosos.',
    },
    objetivos: [
      'Diferenciar fitoterapéuticos, homeopáticos y suplementos dietarios según su norma y su propósito.',
      'Identificar las normas aplicables a cada categoría y sus particularidades.',
      'Reconocer el papel de la sala especializada en estas categorías.',
    ],
    conceptos: [
      { icono: 'Leaf', termino: 'Producto fitoterapéutico', definicion: 'Producto con base en plantas medicinales regulado por el Decreto 1156 de 2018, con categorías como PFM, PFT y PFTI y registro de 10 años renovables.' },
      { icono: 'Droplet', termino: 'Medicamento homeopático', definicion: 'Medicamento cuyo régimen de registro, vigilancia y control establece el Decreto 3554 de 2004.' },
      { icono: 'Package', termino: 'Suplemento dietario', definicion: 'Producto cuyo propósito es adicionar la dieta normal, fuente concentrada de nutrientes y otras sustancias con efecto fisiológico o nutricional (Decreto 3249 de 2006).' },
    ],
    mapa: {
      centro: 'Tres categorías cercanas',
      ramas: [
        { titulo: 'Fitoterapéuticos', icono: 'Leaf', nodos: ['Decreto 1156 de 2018', 'Plantas aceptadas', '10 años renovables'] },
        { titulo: 'Homeopáticos', icono: 'Droplet', nodos: ['Decreto 3554 de 2004', 'Régimen propio', 'Vigencia indefinida como medicamento'] },
        { titulo: 'Suplementos', icono: 'Package', nodos: ['Decreto 3249 de 2006', 'Adicionar la dieta', 'Sin indicaciones terapéuticas'] },
        { titulo: 'Sala especializada', icono: 'Users', nodos: ['Productos fitoterapéuticos y suplementos', 'Listados y declaraciones', 'Conceptos en actas'] },
      ],
    },
    secciones: [
      {
        titulo: 'Fitoterapéuticos y homeopáticos',
        parrafos: [
          'Los **productos fitoterapéuticos** se rigen por el **Decreto 1156 de 2018**, que actualizó su régimen de registro sanitario, incorporó referentes internacionales y simplificó la renovación y la modificación. Tiene categorías como las **preparaciones farmacéuticas con base en plantas medicinales (PFM)**, los **productos fitoterapéuticos de uso tradicional (PFT)** y los **de uso tradicional importados (PFTI)**. Su registro tiene una **vigencia de 10 años, renovables** (art. 14), y la renovación automática exige, entre otros, mantener lo aprobado, estabilidad de dos lotes industriales, BPM vigentes y, en importados, el CVL vigente (art. 27). La sala especializada mantiene el **listado de plantas medicinales aceptadas con fines terapéuticos**.',
          'Los **medicamentos homeopáticos** tienen su régimen de registro, vigilancia y control en el **Decreto 3554 de 2004**. Al ser medicamentos, quedaron cubiertos por la **vigencia indefinida** del Decreto 1474 de 2023 y por las reglas de modificación del Decreto 334 de 2022.',
        ],
      },
      {
        titulo: 'Suplementos dietarios',
        parrafos: [
          'El **Decreto 3249 de 2006** reglamenta la fabricación, comercialización, rotulado, registro sanitario, control de calidad y vigilancia de los **suplementos dietarios**, que define como productos cuyo **propósito es adicionar la dieta normal** y que son **fuente concentrada de nutrientes y otras sustancias con efecto fisiológico o nutricional**: vitaminas, minerales, proteínas, aminoácidos, plantas, concentrados y extractos, solos o en combinación. No son medicamentos: no pueden presentarse con **indicaciones terapéuticas**.',
          'La sala especializada de productos fitoterapéuticos y suplementos dietarios gestiona solicitudes y **declaraciones** de suplementos con formatos propios. Para un ingrediente nuevo o una declaración que no tiene antecedentes, revisa las actas y considera una solicitud a la sala antes de radicar el registro.',
        ],
      },
    ],
    caso: {
      titulo: 'El extracto que «baja el azúcar»',
      contexto: 'Un emprendedor quiere registrar como suplemento dietario un extracto de planta y anunciarlo con la frase «controla el azúcar en la sangre».',
      pregunta: '¿Qué le explicas?',
      opciones: [
        { texto: 'Que es viable si el extracto está en el listado de plantas.', correcta: false, retro: 'El problema es la declaración: un suplemento no puede tener indicaciones terapéuticas como controlar la glucosa.' },
        { texto: 'Que un suplemento no puede declarar indicaciones terapéuticas; si busca esa indicación, debe evaluar la categoría de fitoterapéutico o medicamento, con los requisitos de evidencia correspondientes.', correcta: true, retro: 'Correcto. La categoría define lo que se puede decir; cambiar la declaración o la categoría es la decisión de fondo.' },
        { texto: 'Que basta con agregar «consulte a su médico».', correcta: false, retro: 'Una advertencia no convierte en aceptable una indicación terapéutica en un suplemento.' },
      ],
    },
    errores: [
      { error: 'Elegir la categoría por facilidad de registro.', correccion: 'La categoría depende del propósito, la composición y lo que se declara.' },
      { error: 'Atribuir indicaciones terapéuticas a un suplemento.', correccion: 'Los suplementos adicionan la dieta; no tratan enfermedades.' },
      { error: 'Aplicar a los fitoterapéuticos la vigencia indefinida de los medicamentos.', correccion: 'Su registro dura 10 años renovables.' },
    ],
    comprueba: [
      { pregunta: '¿Qué norma regula los productos fitoterapéuticos y cuál es la vigencia de su registro?', respuesta: 'El Decreto 1156 de 2018; diez años renovables.' },
      { pregunta: '¿Cómo define el Decreto 3249 de 2006 al suplemento dietario?', respuesta: 'Producto cuyo propósito es adicionar la dieta normal, fuente concentrada de nutrientes y otras sustancias con efecto fisiológico o nutricional.' },
      { pregunta: '¿Qué norma regula los medicamentos homeopáticos?', respuesta: 'El Decreto 3554 de 2004.' },
    ],
    resumen: [
      '**Fitoterapéuticos**: Decreto 1156 de 2018, **10 años renovables**.',
      '**Homeopáticos**: Decreto 3554 de 2004, con **vigencia indefinida** como medicamentos.',
      '**Suplementos**: Decreto 3249 de 2006, **sin indicaciones terapéuticas**.',
    ],
    referencias: [R.decreto1156, R.decreto3554, R.decreto3249, R.salaFitoterapeuticos],
    keywords: ['productos fitoterapéuticos decreto 1156', 'suplementos dietarios decreto 3249', 'medicamentos homeopáticos decreto 3554', 'diferencia suplemento y fitoterapéutico', 'registro sanitario suplemento dietario'],
  },
  {
    titulo: 'Dispositivos médicos (Decreto 4725 de 2005) y cosméticos (régimen andino de NSO)',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: 'Ni medicamento ni alimento',
      texto: 'Un gel lubricante, un parche de silicona para cicatrices y una crema humectante pueden venderse en la misma droguería que los medicamentos, pero no son medicamentos. Los dos primeros pueden ser **dispositivos médicos**; la crema, un **cosmético**. Cada categoría tiene su norma, su autorización y su lógica de riesgo. Un área regulatoria farmacéutica que maneja portafolios mixtos debe conocerlas.',
    },
    objetivos: [
      'Describir el régimen de dispositivos médicos del Decreto 4725 de 2005 y su clasificación por riesgo.',
      'Explicar el régimen andino de cosméticos y la notificación sanitaria obligatoria de la Decisión 833 de 2018.',
      'Diferenciar las autorizaciones de cada categoría frente al registro de medicamentos.',
    ],
    conceptos: [
      { icono: 'Activity', termino: 'Dispositivo médico', definicion: 'Producto de uso en salud que actúa principalmente por medios físicos o mecánicos; el Decreto 4725 de 2005 regula su registro sanitario, permiso de comercialización y vigilancia.' },
      { icono: 'Gauge', termino: 'Clasificación por riesgo', definicion: 'Clases I (bajo riesgo), IIa (riesgo moderado), IIb y III (muy alto riesgo), según duración del contacto, invasividad y efecto local o sistémico.' },
      { icono: 'Sparkles', termino: 'Notificación sanitaria obligatoria (NSO)', definicion: 'Comunicación bajo declaración jurada con la que se informa a la autoridad que un cosmético se comercializará; régimen de la Decisión 833 de 2018 de la Comunidad Andina.' },
    ],
    mapa: {
      centro: 'Dispositivos y cosméticos',
      ramas: [
        { titulo: 'Dispositivos', icono: 'Activity', nodos: ['Decreto 4725 de 2005', 'Registro sanitario', 'Permiso de comercialización para tecnología controlada'] },
        { titulo: 'Riesgo', icono: 'Gauge', nodos: ['Clase I', 'Clases IIa y IIb', 'Clase III'] },
        { titulo: 'Cosméticos', icono: 'Sparkles', nodos: ['Decisión 833 de 2018', 'NSO bajo declaración jurada', 'Vigente desde marzo de 2021'] },
        { titulo: 'Diferencias', icono: 'Split', nodos: ['Modo de acción', 'Autorización distinta', 'Lo que se puede declarar'] },
      ],
    },
    secciones: [
      {
        titulo: 'Dispositivos médicos',
        parrafos: [
          'El **Decreto 4725 de 2005** reglamenta el régimen de **registros sanitarios, permiso de comercialización y vigilancia sanitaria** de los dispositivos médicos para uso humano. La clasificación la hace el fabricante con base en los riesgos potenciales del uso y del posible fracaso del dispositivo, combinando criterios como la **duración del contacto** con el cuerpo, el **grado de invasión** y el **efecto local o sistémico**. El artículo 5 define cuatro clases: **I**, de bajo riesgo y controles generales; **IIa**, de riesgo moderado; **IIb**, de riesgo alto; y **III**, de muy alto riesgo, destinados a proteger o mantener la vida o de importancia sustancial.',
          'La clase determina los requisitos y el tipo de autorización: la mayoría de dispositivos requieren **registro sanitario**, mientras que los **equipos biomédicos de tecnología controlada** se autorizan mediante **permiso de comercialización**. Las tarifas del INVIMA también varían según el riesgo del producto.',
        ],
      },
      {
        titulo: 'Cosméticos y la NSO',
        parrafos: [
          'Los cosméticos en Colombia se rigen por normas de la **Comunidad Andina**. La **Decisión 833 de 2018**, de armonización de legislaciones en materia de productos cosméticos, regula su producción, almacenamiento, importación y comercialización, y la **notificación sanitaria obligatoria (NSO)**: la comunicación con la que se informa a la autoridad, **bajo declaración jurada**, que el producto se comercializará. Según la compilación del INVIMA, la Decisión 833 rige **desde el 1 de marzo de 2021**, y la Decisión 857 de 2020 ajustó su entrada en vigencia y la transición desde la Decisión 516 de 2002.',
          'La NSO no es una aprobación previa del producto: el titular declara el cumplimiento y la autoridad ejerce control posterior. Un cosmético **no puede atribuirse propiedades terapéuticas**; si lo hace, se acerca a la frontera con el medicamento, que verás en el caso siguiente.',
        ],
      },
    ],
    caso: {
      titulo: 'El parche para cicatrices',
      contexto: 'Una empresa importa láminas de silicona para mejorar la apariencia de cicatrices, que actúan creando una barrera física sobre la piel, y quiere registrarlas como cosmético para simplificar el trámite.',
      pregunta: '¿Qué análisis corresponde?',
      opciones: [
        { texto: 'Cosmético, porque se aplica sobre la piel.', correcta: false, retro: 'La categoría no depende solo del sitio de aplicación sino del propósito y del modo de acción.' },
        { texto: 'Evaluar si su propósito y su modo de acción físico lo ubican como dispositivo médico según el Decreto 4725, revisar antecedentes del INVIMA para productos similares y definir la clase de riesgo.', correcta: true, retro: 'Correcto. Un propósito en salud con acción física suele apuntar a dispositivo; los antecedentes de clasificación orientan la decisión.' },
        { texto: 'Medicamento, porque mejora una condición de la piel.', correcta: false, retro: 'Sin un mecanismo farmacológico, la categoría de medicamento no es la natural; el análisis debe considerar el modo de acción.' },
      ],
    },
    errores: [
      { error: 'Clasificar por facilidad de trámite.', correccion: 'Clasifica por propósito, modo de acción y declaraciones.' },
      { error: 'Pensar que la NSO es una aprobación del producto.', correccion: 'Es una notificación bajo declaración jurada con control posterior.' },
      { error: 'Asignar la clase de riesgo sin aplicar las reglas del decreto.', correccion: 'Aplica las reglas de clasificación del Decreto 4725 de 2005.' },
    ],
    comprueba: [
      { pregunta: '¿Cuáles son las clases de riesgo de los dispositivos médicos?', respuesta: 'I, IIa, IIb y III.' },
      { pregunta: '¿Qué autorización tienen los equipos biomédicos de tecnología controlada?', respuesta: 'Permiso de comercialización.' },
      { pregunta: '¿Qué norma rige la NSO de cosméticos y desde cuándo?', respuesta: 'La Decisión 833 de 2018 de la Comunidad Andina, vigente desde el 1 de marzo de 2021.' },
    ],
    resumen: [
      '**Dispositivos**: Decreto 4725 de 2005, clases **I, IIa, IIb y III**.',
      '**Cosméticos**: **NSO** de la **Decisión 833 de 2018**, bajo declaración jurada.',
      'Propósito, **modo de acción** y **declaraciones** definen la categoría.',
    ],
    referencias: [R.decreto4725, R.decision833, R.guiaOficinaVirtual],
    keywords: ['decreto 4725 de 2005', 'clasificación dispositivos médicos colombia', 'notificación sanitaria obligatoria cosméticos', 'decisión 833 de 2018', 'nso invima cosméticos'],
  },
  {
    titulo: 'Caso: clasificación de productos frontera ante INVIMA',
    unidad: UNIDAD,
    duracion: 45,
    gancho: {
      titulo: 'Un producto, cuatro etiquetas posibles',
      texto: 'Un enjuague bucal con un extracto vegetal, flúor y una frase sobre «encías sanas» podría ser cosmético, medicamento, fitoterapéutico o incluso algo más, según lo que contenga y lo que diga. Son los **productos frontera**: aquellos cuya categoría no es evidente. Clasificarlos bien antes de diseñar el empaque y la publicidad es la diferencia entre un lanzamiento ordenado y un producto retirado del mercado. Este caso integra la unidad.',
    },
    objetivos: [
      'Aplicar un método para clasificar productos frontera entre medicamento, fitoterapéutico, suplemento, dispositivo y cosmético.',
      'Usar los antecedentes del INVIMA y de la Comisión Revisora en la decisión.',
      'Documentar la clasificación y prever una consulta a la autoridad cuando haga falta.',
    ],
    conceptos: [
      { icono: 'Split', termino: 'Producto frontera', definicion: 'Producto cuya categoría regulatoria no es evidente por su composición, su modo de acción o sus declaraciones.' },
      { icono: 'Target', termino: 'Propósito declarado', definicion: 'Lo que el producto dice hacer en su nombre, etiqueta y publicidad; es uno de los criterios decisivos de clasificación.' },
      { icono: 'Activity', termino: 'Modo de acción', definicion: 'Cómo produce su efecto: farmacológico, inmunológico o metabólico (propio del medicamento), físico o mecánico (propio del dispositivo), o cosmético.' },
    ],
    mapa: {
      centro: 'Clasificar un producto frontera',
      ramas: [
        { titulo: 'Criterios', icono: 'Scale', nodos: ['Propósito declarado', 'Composición', 'Modo de acción', 'Presentación y vía'] },
        { titulo: 'Fuentes', icono: 'Search', nodos: ['Definiciones de cada norma', 'Actas y conceptos', 'Productos registrados similares'] },
        { titulo: 'Decisión', icono: 'Target', nodos: ['Categoría y norma', 'Declaraciones permitidas', 'Autorización necesaria'] },
        { titulo: 'Si hay duda', icono: 'FileText', nodos: ['Consulta a la sala', 'Derecho de petición', 'Documentar el análisis'] },
      ],
    },
    secciones: [
      {
        titulo: 'El método',
        parrafos: [
          '**1. Propósito.** ¿Qué dice el producto que hace? Prevenir, tratar o aliviar una enfermedad apunta a medicamento o dispositivo; adicionar la dieta, a suplemento; limpiar, perfumar o mejorar la apariencia, a cosmético. **2. Composición.** ¿Contiene principios activos en dosis farmacológicas, plantas medicinales aceptadas, nutrientes o ingredientes cosméticos? **3. Modo de acción.** ¿Actúa por mecanismo farmacológico, inmunológico o metabólico (medicamento), por medios físicos o mecánicos (dispositivo) o de forma cosmética? **4. Presentación y vía.** Forma farmacéutica, vía, población objetivo.',
          'Contrasta tus respuestas con las **definiciones** de cada norma (Decreto 677, Decreto 1156, Decreto 3249, Decreto 4725, Decisión 833) y busca **antecedentes**: conceptos de clasificación en las actas de las salas de la Comisión Revisora y productos similares ya autorizados en la consulta pública del INVIMA.',
        ],
      },
      {
        titulo: 'Decidir y documentar',
        parrafos: [
          'La decisión de clasificación define la **norma aplicable**, la **autorización** (registro, permiso o NSO), las **declaraciones permitidas** y las reglas de **publicidad**. A menudo la solución es **ajustar el producto o sus declaraciones** para que encaje con claridad en una categoría: retirar una frase terapéutica de un cosmético, por ejemplo, o cambiar la concentración de un ingrediente.',
          'Cuando la duda persiste, prevé una **consulta a la sala** correspondiente o una petición de concepto al INVIMA antes de producir empaques y campañas. Documenta el análisis en una nota: criterios, fuentes, antecedentes, decisión y riesgo residual. Esa nota protege a la empresa si la autoridad cuestiona la clasificación.',
        ],
      },
    ],
    caso: {
      titulo: 'El enjuague para encías',
      contexto: 'El enjuague del ejemplo contiene flúor en concentración cosmética, un extracto vegetal aromatizante y la frase «tratamiento para la gingivitis» en el empaque.',
      pregunta: '¿Qué recomiendas?',
      opciones: [
        { texto: 'Notificarlo como cosmético con la frase actual.', correcta: false, retro: 'Una declaración de tratamiento de una enfermedad no es compatible con un cosmético.' },
        { texto: 'Si se quiere mantener como cosmético, retirar la declaración terapéutica y verificar ingredientes y concentraciones; si se quiere la indicación, evaluar la ruta de medicamento con su evidencia.', correcta: true, retro: 'Correcto. Propósito declarado y composición deben ser coherentes con la categoría elegida.' },
        { texto: 'Registrarlo como suplemento dietario.', correcta: false, retro: 'Un enjuague bucal no adiciona la dieta; esa categoría no corresponde.' },
      ],
    },
    errores: [
      { error: 'Clasificar después de diseñar empaque y campaña.', correccion: 'Clasifica antes: la categoría define lo que se puede decir.' },
      { error: 'Basarse solo en la composición.', correccion: 'Considera propósito declarado, modo de acción y presentación.' },
      { error: 'Decidir sin documentar.', correccion: 'Deja una nota con criterios, fuentes, antecedentes y decisión.' },
    ],
    comprueba: [
      { pregunta: '¿Qué cuatro criterios se usan para clasificar un producto frontera?', respuesta: 'Propósito declarado, composición, modo de acción y presentación o vía.' },
      { pregunta: '¿Qué fuentes ayudan a decidir?', respuesta: 'Las definiciones de cada norma, los conceptos y actas de la Comisión Revisora y los productos similares autorizados.' },
      { pregunta: '¿Qué hacer si la duda persiste?', respuesta: 'Consultar a la sala o pedir un concepto al INVIMA antes de producir empaques y campañas.' },
    ],
    resumen: [
      'Clasifica por **propósito, composición, modo de acción y presentación**.',
      'Apóyate en **definiciones**, **actas** y **antecedentes**.',
      'Ajusta el producto o sus **declaraciones** y **documenta** la decisión.',
    ],
    referencias: [R.decreto677, R.decreto1156, R.decreto3249, R.decreto4725, R.decision833, R.salaFitoterapeuticos],
    keywords: ['productos frontera invima', 'clasificación de productos invima', 'diferencia medicamento cosmético dispositivo', 'categoría regulatoria producto', 'concepto de clasificación invima'],
  },
];
