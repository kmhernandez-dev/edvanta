/**
 * Unidad 1. Inocuidad y lo que exige la norma (3 clases).
 */
import { R } from './refs.mjs';

const UNIDAD = 'Unidad 1. Inocuidad y lo que exige la norma';

export default [
  {
    titulo: 'Qué es la inocuidad y por qué un alimento enferma',
    unidad: UNIDAD,
    duracion: 40,
    gancho: {
      titulo: 'El almuerzo que se veía perfecto',
      texto: 'Un martes, una cafetería de oficinas vende cuarenta porciones de arroz con pollo. Se ven bien, huelen bien y nadie se queja al comer. El jueves, once personas faltan al trabajo por diarrea y fiebre. Nadie lo relaciona con el almuerzo del martes, porque «estaba delicioso». Esa es la trampa de la **inocuidad**: no se ve, no se huele y no se prueba. Un alimento puede tener la mejor presentación y aun así enfermar. Este curso trata de las prácticas que evitan que eso pase, empezando por entender cómo un alimento llega a hacer daño.',
    },
    objetivos: [
      'Explicar qué es la inocuidad de un alimento y por qué no se puede juzgar por su aspecto, olor o sabor.',
      'Describir qué es una enfermedad transmitida por alimentos (ETA), sus síntomas más frecuentes y quiénes corren más riesgo.',
      'Clasificar los peligros de un alimento en biológicos, químicos y físicos, con ejemplos de una cocina real.',
      'Reconocer las vías por las que el manipulador puede contaminar un alimento.',
    ],
    conceptos: [
      { icono: 'ShieldCheck', termino: 'Inocuidad', definicion: 'Garantía de que un alimento no causará daño a quien lo consume cuando se prepara y se come según su uso previsto. Es distinta de la calidad: un plato puede ser sabroso y nutritivo y no ser inocuo.' },
      { icono: 'AlertTriangle', termino: 'Enfermedad transmitida por alimentos (ETA)', definicion: 'Enfermedad causada por comer un alimento o beber agua contaminados. Los síntomas más frecuentes son diarrea, vómito, dolor abdominal y fiebre.' },
      { icono: 'Bug', termino: 'Peligro biológico', definicion: 'Bacterias, virus y parásitos. Son la causa más frecuente de ETA y se multiplican cuando el alimento pasa tiempo a temperatura ambiente.' },
      { icono: 'FlaskConical', termino: 'Peligro químico', definicion: 'Restos de productos de limpieza o desinfección, plaguicidas, alérgenos no declarados o metales que llegan al alimento.' },
      { icono: 'Scan', termino: 'Peligro físico', definicion: 'Objetos extraños: pelos, vidrio, astillas, grapas, joyas, fragmentos de empaque o de utensilios.' },
    ],
    mapa: {
      centro: 'Inocuidad',
      ramas: [
        { titulo: 'Qué es', icono: 'ShieldCheck', nodos: ['Que el alimento no haga daño', 'No se ve, no se huele, no se prueba', 'Distinta de la calidad y del sabor'] },
        { titulo: 'Peligros', icono: 'AlertTriangle', nodos: ['Biológicos: bacterias, virus, parásitos', 'Químicos: limpieza, plaguicidas, alérgenos', 'Físicos: pelo, vidrio, joyas, grapas'] },
        { titulo: 'ETA', icono: 'Activity', nodos: ['Diarrea, vómito, dolor y fiebre', 'Síntomas a las 24 a 72 horas', 'Más grave en niños, embarazadas, adultos mayores'] },
        { titulo: 'Tu papel', icono: 'Hand', nodos: ['Manos, utensilios y superficies', 'Tiempo y temperatura', 'Última barrera antes del consumidor'] },
      ],
    },
    secciones: [
      {
        titulo: 'La inocuidad no se ve',
        parrafos: [
          'Un alimento es **inocuo** cuando no causa daño a quien lo come, siempre que se prepare y se consuma según su uso previsto. La palabra importa porque separa dos ideas que solemos mezclar: **calidad** e **inocuidad**. La calidad tiene que ver con el sabor, la textura, la presentación y el valor nutritivo. La inocuidad tiene que ver con la seguridad. Un postre puede ser el mejor de la ciudad y estar contaminado con una bacteria que no cambia su sabor.',
          'Por eso la manipulación de alimentos no se apoya en los sentidos. Muchas bacterias que causan enfermedad no producen mal olor ni cambian el color del alimento; las que sí lo hacen suelen ser las que lo dañan, no las que enferman. Cuando un manipulador dice «eso todavía está bueno, huele bien», está usando una prueba que no sirve para la inocuidad. Las prácticas que verás en el curso (lavado de manos, separación de crudos, temperaturas, limpieza) funcionan porque se cumplen siempre, no porque alguien sospeche de un alimento.',
        ],
      },
      {
        titulo: 'Qué es una enfermedad transmitida por alimentos',
        parrafos: [
          'Una **enfermedad transmitida por alimentos (ETA)** aparece por comer un alimento o beber agua contaminados. Según el manual de la Organización Mundial de la Salud (OMS) sobre las cinco claves para la inocuidad, en la mayoría de los casos los síntomas aparecen **entre 24 y 72 horas** después de comer. Ese retraso explica por qué casi nadie relaciona su malestar con lo que comió dos días antes, y por qué un establecimiento puede estar enfermando clientes sin saberlo.',
          'Los síntomas más frecuentes son diarrea, vómito, dolor abdominal y fiebre. En la mayoría de los adultos sanos pasan en pocos días, pero en **niños pequeños, mujeres embarazadas, adultos mayores y personas con defensas bajas** pueden ser graves y llevar a deshidratación, hospitalización o la muerte. Si trabajas en un hogar infantil, un colegio, un hospital o un hogar geriátrico, atiendes justo a esos grupos.',
          'La magnitud del problema es enorme. La nota de la OMS sobre inocuidad de los alimentos, actualizada en junio de 2026, estima que **cada año unos 866 millones de personas, casi una de cada nueve, enferman por comer alimentos contaminados y 1,52 millones mueren** por esa causa, y que los niños pequeños son quienes corren mayor riesgo. Detrás de esas cifras hay cocinas comunes, no solo grandes fábricas.',
        ],
      },
      {
        titulo: 'Los tres tipos de peligro',
        parrafos: [
          'Los **peligros biológicos** son bacterias, virus y parásitos. Son la causa más frecuente de ETA. Algunos llegan con la materia prima (el pollo crudo, el huevo, la verdura mal lavada), otros con las manos o con el agua. Su característica más peligrosa es que **se multiplican**: un alimento con pocas bacterias puede tener millones después de unas horas a temperatura ambiente.',
          'Los **peligros químicos** llegan cuando un producto de limpieza queda en una superficie o en un utensilio, cuando se guarda un desinfectante en una botella de gaseosa, cuando un plaguicida se aplica cerca de los alimentos o cuando un alimento contiene un **alérgeno** (maní, leche, huevo, trigo, mariscos) que nadie advirtió al cliente.',
          'Los **peligros físicos** son objetos extraños: un pelo, una astilla de una tabla de madera, un pedazo de vidrio de un bombillo roto, una grapa de una caja, un arete. Además de lesiones en la boca o el tubo digestivo, revelan que algo en el proceso falló. Varias prácticas del curso, como el cabello cubierto o la prohibición de joyas, existen precisamente para cortar estos peligros.',
        ],
      },
      {
        titulo: 'Dónde entras tú',
        parrafos: [
          'Casi todos los peligros llegan al alimento por unas pocas vías: las **manos**, los **utensilios y superficies**, el **agua**, las **plagas** y el **tiempo a temperatura inadecuada**. El manipulador está en el centro de todas: toca el alimento, usa los utensilios, decide cuánto tiempo queda algo por fuera de la nevera y si una tabla se lavó o no.',
          'Por eso la Resolución 2674 de 2013, que verás en la siguiente clase, dedica un capítulo entero al personal manipulador. Tú eres la **última barrera** entre el peligro y el consumidor: lo que no controles en tu puesto, nadie lo va a controlar después, porque el cliente no tiene cómo saber que el plato está contaminado.',
        ],
      },
    ],
    caso: {
      titulo: 'La vitrina de la mañana',
      contexto: 'En una cafetería universitaria se preparan sándwiches de pollo con mayonesa a las 7:00 a. m. y se exhiben en una vitrina sin refrigeración hasta las 2:00 p. m. A las 2:00 p. m. todavía se ven frescos y huelen bien. La administradora decide venderlos con descuento en lugar de desecharlos.',
      pregunta: '¿Cuál es la mejor decisión desde la inocuidad?',
      opciones: [
        { texto: 'Venderlos con descuento: si se ven y huelen bien, no hay riesgo.', correcta: false, retro: 'El aspecto y el olor no dicen nada sobre la inocuidad. Las bacterias que causan ETA suelen no cambiar el sabor ni el olor del alimento.' },
        { texto: 'Desecharlos: pasaron siete horas a temperatura ambiente, tiempo en el que las bacterias pudieron multiplicarse aunque el sándwich se vea bien.', correcta: true, retro: 'El riesgo está en el tiempo a temperatura ambiente, no en la apariencia. La decisión correcta es desechar y corregir la práctica: exhibir en frío o preparar cantidades que se vendan pronto.' },
        { texto: 'Refrigerarlos ahora y venderlos mañana.', correcta: false, retro: 'Refrigerar detiene o frena el crecimiento, pero no elimina lo que ya se multiplicó durante las siete horas por fuera del frío.' },
      ],
    },
    errores: [
      { error: 'Juzgar si un alimento es seguro por el olor, el color o el sabor.', correccion: 'La inocuidad no se percibe con los sentidos. Se garantiza con prácticas que se cumplen siempre: higiene, separación, temperaturas y tiempos.' },
      { error: 'Pensar que solo importan las bacterias.', correccion: 'Controla también los peligros químicos (limpieza, plaguicidas, alérgenos) y físicos (pelo, vidrio, joyas, grapas).' },
      { error: 'Creer que una ETA siempre aparece minutos después de comer.', correccion: 'Con frecuencia los síntomas aparecen entre 24 y 72 horas después; por eso un establecimiento puede causar casos sin enterarse.' },
    ],
    comprueba: [
      { pregunta: '¿En qué se diferencia la inocuidad de la calidad de un alimento?', respuesta: 'La calidad se refiere al sabor, la presentación y el valor nutritivo; la inocuidad, a que el alimento no cause daño. Un alimento puede ser de buena calidad y no ser inocuo.' },
      { pregunta: '¿Quiénes corren más riesgo de complicaciones por una ETA?', respuesta: 'Los niños pequeños, las mujeres embarazadas, los adultos mayores y las personas con defensas bajas.' },
      { pregunta: 'Da un ejemplo de peligro químico y uno de peligro físico en una cocina.', respuesta: 'Químico: restos de desinfectante en una tabla o un alérgeno no advertido. Físico: un pelo, un pedazo de vidrio o una grapa de una caja.' },
    ],
    resumen: [
      'Un alimento **inocuo** no causa daño, y la inocuidad **no se reconoce a simple vista**.',
      'Las **ETA** suelen aparecer entre 24 y 72 horas después de comer y son más graves en los grupos vulnerables.',
      'Los peligros son **biológicos, químicos y físicos**, y el manipulador es la **última barrera** antes del consumidor.',
    ],
    referencias: [R.omsCincoClaves, R.omsInocuidad, R.res2674],
    keywords: ['qué es la inocuidad', 'qué es la inocuidad de los alimentos', 'inocuidad y calidad', 'enfermedades transmitidas por alimentos', 'tipos de peligros en la manipulación de alimentos', 'peligros biológicos químicos y físicos', 'curso de manipulación de alimentos'],
  },
  {
    titulo: 'La Resolución 2674 de 2013: obligaciones del manipulador y de la empresa',
    unidad: UNIDAD,
    duracion: 40,
    gancho: {
      titulo: 'Diez certificados y ningún plan',
      texto: 'En la visita de la secretaría de salud a un restaurante, la inspectora pide las evidencias de capacitación. El administrador saca con orgullo una carpeta con diez certificados de cursos de manipulación de alimentos. La inspectora la revisa y pregunta por el **plan de capacitación**: el cronograma, los temas, quién capacita, las horas de cada persona en el año y cómo se comprueba que funcionó. No existe. El hallazgo no es que falten certificados; es que la empresa no puede demostrar lo que le pide la **Resolución 2674 de 2013**. Esta clase te muestra qué exige esa norma, a quién y por qué.',
    },
    objetivos: [
      'Explicar qué es la Resolución 2674 de 2013 y a quién se aplica.',
      'Identificar los artículos que obligan directamente al manipulador: 11, 12, 13 y 14.',
      'Diferenciar las obligaciones de la empresa de las del manipulador en salud, capacitación y prácticas higiénicas.',
      'Reconocer qué verifica la autoridad sanitaria en una visita.',
    ],
    conceptos: [
      { icono: 'Landmark', termino: 'Resolución 2674 de 2013', definicion: 'Norma del Ministerio de Salud y Protección Social que fija los requisitos sanitarios para quienes fabrican, procesan, preparan, envasan, almacenan, transportan, distribuyen y comercializan alimentos en Colombia.' },
      { icono: 'Users', termino: 'Manipulador de alimentos', definicion: 'Toda persona que interviene directamente en cualquiera de esas actividades y que, por lo tanto, puede contaminar el alimento con sus manos, su ropa, su salud o sus prácticas.' },
      { icono: 'GraduationCap', termino: 'Plan de capacitación', definicion: 'Programa continuo y permanente de la empresa, de por lo menos 10 horas al año, con metodología, duración, docentes, cronograma y temas definidos (arts. 12 y 13).' },
      { icono: 'ClipboardCheck', termino: 'Inspección, vigilancia y control', definicion: 'Las visitas de la autoridad sanitaria, en general la secretaría de salud, que verifican el cumplimiento de la norma en el establecimiento.' },
    ],
    mapa: {
      centro: 'Resolución 2674 de 2013',
      ramas: [
        { titulo: 'Art. 11: salud', icono: 'Activity', nodos: ['Certificado médico de aptitud', 'Reconocimiento al menos una vez al año', 'Avisar si hay riesgo'] },
        { titulo: 'Arts. 12 y 13: capacitación', icono: 'GraduationCap', nodos: ['Educación sanitaria, BPM y prácticas higiénicas', 'Plan de por lo menos 10 horas al año', 'Metodología, docentes, cronograma y temas'] },
        { titulo: 'Art. 14: prácticas', icono: 'Hand', nodos: ['Lavado de manos', 'Dotación y presentación', 'Comportamientos prohibidos'] },
        { titulo: 'Responsables', icono: 'Users', nodos: ['Propietario y administración', 'Cada manipulador', 'Autoridad sanitaria que verifica'] },
      ],
    },
    secciones: [
      {
        titulo: 'Qué es la norma y a quién se aplica',
        parrafos: [
          'La **Resolución 2674 de 2013** del Ministerio de Salud y Protección Social, expedida el 22 de julio de 2013, establece los requisitos sanitarios que deben cumplir las personas naturales y jurídicas que **fabrican, procesan, preparan, envasan, almacenan, transportan, distribuyen y comercializan alimentos** y materias primas para alimentos en Colombia. También regula el registro, el permiso y la notificación sanitaria de los alimentos que se venden empacados.',
          'Por su alcance, se aplica tanto a una planta de lácteos como a un restaurante, una panadería, una cafetería escolar, un servicio de alimentación hospitalario o un emprendimiento que vende postres por encargo. Tiene capítulos sobre las instalaciones, los equipos, el personal manipulador, la fabricación, el plan de saneamiento, el almacenamiento y el transporte, y uno específico para **restaurantes y establecimientos gastronómicos** (artículos 32 a 36).',
          'Para el manipulador, el corazón de la norma es el **capítulo III, «Personal manipulador de alimentos»**, con los artículos 11 a 14. Son los que más se revisan en una visita y los que este curso desarrolla a fondo.',
        ],
      },
      {
        titulo: 'Los cuatro artículos que te obligan',
        parrafos: [
          'El **artículo 11, estado de salud**, exige que cada manipulador tenga una certificación médica en la que conste su aptitud o no para manipular alimentos, con un reconocimiento médico **por lo menos una vez al año**, y que se excluya de la manipulación a quien tenga una enfermedad transmisible por alimentos, heridas infectadas, irritaciones cutáneas infectadas o diarrea. Lo estudiarás en la clase 1.3.',
          'El **artículo 12, educación y capacitación**, exige que todas las personas que manipulan alimentos tengan formación en **educación sanitaria, principios básicos de Buenas Prácticas de Manufactura y prácticas higiénicas**, y que estén capacitadas para las tareas de su puesto. Además, obliga a la empresa a tener un **plan de capacitación continuo y permanente** desde la contratación, reforzado con charlas, cursos u otros medios, de **por lo menos 10 horas anuales**. La capacitación puede darla la empresa, personas naturales o jurídicas contratadas o las autoridades sanitarias; si la da un tercero, este debe demostrar su idoneidad técnica y científica y su experiencia en higiene de alimentos, BPM y sistemas de inocuidad.',
          'El **artículo 13, plan de capacitación**, dice qué debe contener el plan: metodología, duración, docentes, cronograma y temas, acordes con el tipo de establecimiento. La empresa debe demostrar la **efectividad** de la capacitación con el desempeño de los operarios y la condición sanitaria del lugar. Su parágrafo 2 agrega algo clave: el manipulador debe ser entrenado para manejar los puntos del proceso a su cargo, conocer sus límites y saber qué hacer cuando algo se sale de ellos.',
          'El **artículo 14, prácticas higiénicas y medidas de protección**, es la lista de lo que haces todos los días: higiene personal, dotación, lavado de manos, cabello, tapabocas, uñas, joyas, calzado, guantes y comportamientos prohibidos. Es el tema de toda la unidad 2.',
        ],
      },
      {
        titulo: 'Qué le toca a la empresa y qué te toca a ti',
        parrafos: [
          'La norma reparte responsabilidades. A la **empresa** le corresponde organizar el reconocimiento médico, garantizar los tratamientos, excluir a quien represente un riesgo, tener y ejecutar el plan de capacitación, entregar la dotación en cantidad suficiente y mantener el plan de saneamiento. Al **manipulador** le corresponde cumplir las prácticas higiénicas, participar en la capacitación, controlar los puntos de su puesto y **comunicar a la empresa** cuando su estado de salud represente un riesgo.',
          'Para restaurantes y establecimientos gastronómicos, el **artículo 36** es todavía más claro: el propietario, la administración y el personal manipulador son **responsables de la inocuidad** de los alimentos preparados y servidos, y están obligados a cumplir y hacer cumplir las prácticas higiénicas. Nadie puede decir «eso no era mío».',
        ],
      },
      {
        titulo: 'Qué verifica la autoridad y dos aclaraciones frecuentes',
        parrafos: [
          'En sus visitas de inspección, vigilancia y control, la secretaría de salud verifica, entre otras cosas, que exista el **plan de capacitación** con sus evidencias (asistencia, temas, horas), que el personal tenga su **certificado médico** vigente, que se cumplan las prácticas higiénicas y que el **plan de saneamiento** esté escrito y se ejecute con registros.',
          'Dos aclaraciones que aparecen mucho en las búsquedas. Primera: en la Resolución 2674 de 2013 **no aparece un «carné» de manipulador**; lo que la norma pide es el certificado médico de aptitud (art. 11) y la capacitación con sus evidencias dentro del plan de la empresa (arts. 12 y 13). Segunda: el INVIMA aclaró en su concepto 2036144 de 2018 que **no autoriza ni certifica capacitadores**; la idoneidad la demuestra quien capacita. Algunas secretarías de salud sí exigen autorización propia para capacitar a sectores específicos, como expendios de carne, leche cruda, bebidas alcohólicas o alimentos en vía pública: en esos casos, consulta a la secretaría de tu municipio.',
        ],
      },
    ],
    proceso: {
      titulo: 'Cómo preparar a tu establecimiento para la visita',
      intro: 'Una revisión rápida de lo que la norma pide al personal manipulador.',
      pasos: [
        { titulo: 'Certificados médicos', detalle: 'Verifica que cada manipulador tenga su certificado de aptitud y que el reconocimiento no tenga más de un año.', icono: 'Activity', evidencia: 'Carpeta del personal con certificados vigentes.' },
        { titulo: 'Plan de capacitación', detalle: 'Revisa que el plan tenga metodología, duración, docentes, cronograma y temas, y que cada persona sume al menos 10 horas en el año.', icono: 'CalendarClock', evidencia: 'Plan escrito y registros de asistencia con horas.' },
        { titulo: 'Idoneidad de quien capacita', detalle: 'Si capacita un tercero, guarda la evidencia de su formación y experiencia en higiene de alimentos, BPM e inocuidad.', icono: 'GraduationCap', evidencia: 'Hoja de vida o soporte del capacitador.' },
        { titulo: 'Prácticas en el área', detalle: 'Recorre el área: dotación clara, cabello cubierto, uñas cortas, sin joyas, lavamanos dotado y avisos alusivos a las prácticas higiénicas.', icono: 'Eye', evidencia: 'Lista de chequeo del recorrido.' },
        { titulo: 'Efectividad', detalle: 'Comprueba que lo aprendido se vea en el trabajo diario: observa prácticas, corrige y registra.', icono: 'CheckCircle2', evidencia: 'Registros de observación y de acciones tomadas.' },
      ],
    },
    caso: {
      titulo: 'Un curso por persona y listo',
      contexto: 'La dueña de una panadería con cinco empleados paga a cada uno un curso virtual de manipulación de alimentos de 10 horas en enero y archiva los certificados. No vuelve a programar ninguna formación durante el año ni deja registro de otras charlas.',
      pregunta: '¿Cumple con lo que pide la Resolución 2674 de 2013 sobre capacitación?',
      opciones: [
        { texto: 'Sí: cada persona suma 10 horas y tiene su certificado.', correcta: false, retro: 'Las 10 horas son el mínimo anual, pero la norma pide un plan continuo y permanente, con metodología, docentes, cronograma y temas, y que la empresa demuestre su efectividad.' },
        { texto: 'Cumple en parte: las horas son un buen comienzo, pero falta el plan escrito, la continuidad durante el año y la evidencia de efectividad en el desempeño y la condición sanitaria.', correcta: true, retro: 'Exacto. El curso puede hacer parte del plan, pero no lo reemplaza. La panadería debe documentar el plan y reforzarlo con charlas o entrenamientos del puesto.' },
        { texto: 'No hace falta nada más si el curso lo dictó una entidad autorizada por el INVIMA.', correcta: false, retro: 'El INVIMA no autoriza capacitadores (concepto 2036144 de 2018). Lo que se exige es la idoneidad de quien capacita y el plan de la empresa.' },
      ],
    },
    errores: [
      { error: 'Creer que la capacitación es un trámite del manipulador.', correccion: 'El plan de capacitación es responsabilidad de la empresa; el manipulador participa y aplica lo aprendido.' },
      { error: 'Pensar que el certificado de un curso reemplaza el certificado médico.', correccion: 'Son requisitos distintos: el art. 11 pide la aptitud médica y los arts. 12 y 13, la capacitación.' },
      { error: 'Asumir que un solo curso cubre todos los años.', correccion: 'El plan es continuo y permanente, de por lo menos 10 horas cada año.' },
    ],
    comprueba: [
      { pregunta: '¿Qué artículos de la Resolución 2674 de 2013 se refieren al personal manipulador?', respuesta: 'Los artículos 11 (estado de salud), 12 (educación y capacitación), 13 (plan de capacitación) y 14 (prácticas higiénicas y medidas de protección).' },
      { pregunta: '¿Cuántas horas de capacitación al año exige la norma como mínimo?', respuesta: 'Por lo menos 10 horas anuales, dentro de un plan continuo y permanente (art. 12).' },
      { pregunta: '¿Exige la Resolución 2674 de 2013 un carné de manipulador?', respuesta: 'No aparece un carné en la norma. Exige el certificado médico de aptitud y la capacitación con sus evidencias dentro del plan de la empresa.' },
    ],
    resumen: [
      'La **Resolución 2674 de 2013** fija los requisitos sanitarios para toda la cadena de alimentos en Colombia.',
      'Los **artículos 11 a 14** obligan al manipulador: salud, capacitación de **al menos 10 horas al año**, plan de capacitación y prácticas higiénicas.',
      'La **empresa** organiza y demuestra; el **manipulador** cumple, aprende y avisa.',
    ],
    referencias: [R.res2674, R.invima2036144],
    keywords: ['resolución 2674 de 2013', 'qué es la resolución 2674 de 2013', 'qué establece la resolución 2674 de 2013', 'para qué sirve la resolución 2674 de 2013', 'resolución 2674 de 2013 manipulación de alimentos', 'plan de capacitación manipuladores de alimentos', 'carnet de manipulación de alimentos', 'capacitación en manipulación de alimentos'],
  },
  {
    titulo: 'Estado de salud del manipulador',
    unidad: UNIDAD,
    duracion: 40,
    gancho: {
      titulo: 'El turno que no quería perder',
      texto: 'Un panadero se corta un dedo el lunes. El miércoles la herida está roja, caliente y con pus, pero él no dice nada: es quincena y no quiere perder el turno. Se pone un guante y sigue amasando. Las heridas infectadas pueden albergar bacterias como el estafilococo, capaz de producir toxinas en los alimentos que no se destruyen al hornear. El guante se rompe a media mañana. Lo que parecía un acto de compromiso puso en riesgo a todos los clientes del día. La norma lo previó: por eso el **estado de salud** es la primera condición para manipular alimentos.',
    },
    objetivos: [
      'Explicar qué exige el artículo 11 de la Resolución 2674 de 2013 sobre el estado de salud del manipulador.',
      'Reconocer las situaciones en las que una persona debe ser excluida de la manipulación directa de alimentos.',
      'Aplicar el deber de comunicar a la empresa un riesgo de salud y las medidas que se toman mientras dura.',
    ],
    conceptos: [
      { icono: 'FileCheck', termino: 'Certificado médico de aptitud', definicion: 'Documento expedido tras la valoración médica en el que consta si la persona es apta o no para manipular alimentos. La norma pide un reconocimiento médico por lo menos una vez al año.' },
      { icono: 'Biohazard', termino: 'Portador', definicion: 'Persona que lleva un microorganismo que se transmite por alimentos sin tener necesariamente síntomas. Puede contaminar lo que manipula.' },
      { icono: 'AlertTriangle', termino: 'Exclusión de la manipulación', definicion: 'Retiro temporal de toda actividad directa con alimentos mientras dure el riesgo; la persona puede hacer otras tareas sin contacto con ellos.' },
    ],
    mapa: {
      centro: 'Salud del manipulador',
      ramas: [
        { titulo: 'Certificado', icono: 'FileCheck', nodos: ['Aptitud o no para manipular', 'Reconocimiento al menos una vez al año', 'Nuevo certificado tras un tratamiento'] },
        { titulo: 'Reconocimiento adicional', icono: 'Search', nodos: ['Por razones clínicas o epidemiológicas', 'Después de una infección que deje secuelas', 'Pruebas de laboratorio si el médico las pide'] },
        { titulo: 'Exclusión', icono: 'XCircle', nodos: ['Enfermedad transmisible por alimentos', 'Portadores', 'Heridas o irritaciones infectadas, diarrea'] },
        { titulo: 'Deberes', icono: 'Users', nodos: ['La empresa organiza y controla', 'El manipulador comunica el riesgo', 'Reasignación sin contacto con alimentos'] },
      ],
    },
    secciones: [
      {
        titulo: 'Lo que dice el artículo 11',
        parrafos: [
          'El **artículo 11 de la Resolución 2674 de 2013** tiene cinco numerales. El primero exige que cada manipulador cuente con una **certificación médica** en la que conste su aptitud o no para manipular alimentos, y que la empresa tome las medidas para que se le practique un **reconocimiento médico por lo menos una vez al año**.',
          'El segundo pide un reconocimiento **cada vez que sea necesario por razones clínicas y epidemiológicas**, especialmente después de una ausencia del trabajo por una infección que pudiera dejar secuelas capaces de contaminar los alimentos. Según la valoración, el médico puede pedir pruebas de laboratorio, y la empresa debe registrar las medidas correctivas y preventivas que tomó. El tercero recuerda que, en todos los casos, la valoración termina con un certificado de aptitud o no aptitud.',
          'El cuarto obliga a la empresa a **garantizar el cumplimiento y el seguimiento de los tratamientos** que ordene el médico; al terminar, el médico expide un nuevo certificado. El quinto es el más importante en el día a día: la empresa debe impedir que contamine los alimentos, directa o indirectamente, **una persona que se sepa o se sospeche que tiene una enfermedad que se transmite por los alimentos, que sea portadora, que tenga heridas infectadas, irritaciones cutáneas infectadas o diarrea**. Y todo manipulador que represente un riesgo de ese tipo **debe comunicarlo a la empresa**.',
        ],
      },
      {
        titulo: 'Señales que te obligan a avisar',
        parrafos: [
          'En la práctica, avisa a tu supervisor antes de entrar al área si tienes **diarrea o vómito**, **fiebre**, una **herida, quemadura o infección** en manos, brazos o cara, **secreción** de ojos, oídos o nariz, o si un médico te diagnosticó una enfermedad que se transmite por alimentos. También si convives con alguien que tiene una de esas enfermedades y tu empresa así lo establece en su procedimiento.',
          'El artículo 14, numeral 12, refuerza la regla: el personal con **afecciones de la piel o enfermedad infectocontagiosa** debe ser excluido de toda actividad directa de manipulación. Mientras dura el riesgo, la empresa puede asignarte tareas sin contacto con alimentos: caja (sin servir alimentos), inventario de productos empacados, aseo de áreas sin alimentos expuestos o labores administrativas.',
        ],
      },
      {
        titulo: 'Por qué el guante no resuelve una herida infectada',
        parrafos: [
          'Un guante puede proteger una cortada **limpia y bien cubierta** con un apósito impermeable, según el procedimiento de tu empresa. Pero la norma habla de **heridas infectadas**, y ahí la regla es la exclusión. Los guantes se rompen, se perforan y se retiran; además, la humedad dentro del guante favorece que la infección empeore. Una herida con pus, enrojecimiento o calor no se tapa: se informa y se trata.',
          'Avisar a tiempo **no es una falta**: es exactamente lo que la norma espera de ti. Ocultar un síntoma, en cambio, puede convertir un problema de una persona en un brote que afecta a decenas. Las empresas que funcionan bien hacen fácil avisar: reasignan sin castigar y registran la medida.',
        ],
      },
    ],
    proceso: {
      titulo: 'Qué hacer si llegas enfermo o te lesionas en el turno',
      pasos: [
        { titulo: 'Avisa antes de entrar', detalle: 'Informa a tu supervisor los síntomas o la herida antes de tocar cualquier alimento o utensilio.', icono: 'AlertTriangle' },
        { titulo: 'Exclusión o reasignación', detalle: 'El supervisor te excluye de la manipulación directa y te asigna, si es posible, tareas sin contacto con alimentos.', icono: 'Shuffle' },
        { titulo: 'Valoración médica', detalle: 'Si el caso lo amerita, la empresa organiza la valoración y sigue el tratamiento que ordene el médico.', icono: 'Activity' },
        { titulo: 'Registro', detalle: 'Se registra la situación y las medidas tomadas para mitigar el riesgo de contaminación.', icono: 'ClipboardList', evidencia: 'Registro de novedades de salud del personal.' },
        { titulo: 'Regreso con aptitud', detalle: 'Vuelves a manipular alimentos cuando el médico certifique que eres apto.', icono: 'BadgeCheck', evidencia: 'Nuevo certificado de aptitud.' },
      ],
    },
    caso: {
      titulo: 'Diarrea de madrugada',
      contexto: 'Una auxiliar de cocina de un hogar infantil tiene diarrea desde la madrugada. Se siente capaz de trabajar y teme que le descuenten el día. Su función de hoy es servir el almuerzo a cuarenta niños de dos a cinco años.',
      pregunta: '¿Qué debe hacer?',
      opciones: [
        { texto: 'Trabajar con tapabocas y guantes y lavarse las manos con más frecuencia.', correcta: false, retro: 'Los elementos de protección no reemplazan la exclusión. La diarrea es una de las condiciones que el artículo 11 nombra expresamente.' },
        { texto: 'Avisar a su supervisora antes de entrar y no manipular alimentos mientras tenga diarrea; la empresa la reasigna o la envía a valoración.', correcta: true, retro: 'Es lo que pide el numeral 5 del artículo 11: comunicar el riesgo, y la empresa debe impedir que contamine los alimentos. Los niños pequeños son además un grupo de alto riesgo.' },
        { texto: 'Trabajar normalmente si la diarrea mejora antes del almuerzo.', correcta: false, retro: 'Una persona puede seguir eliminando microorganismos después de que mejoran los síntomas. La decisión de regreso la toma la empresa con criterio médico.' },
      ],
    },
    errores: [
      { error: 'Ocultar una diarrea o una herida por miedo a perder el turno.', correccion: 'Avisa: la norma te obliga a comunicar el riesgo y la empresa debe reasignarte, no exponerte.' },
      { error: 'Creer que el certificado médico vale para siempre.', correccion: 'El reconocimiento médico se hace por lo menos una vez al año, y además cada vez que haya razones clínicas o epidemiológicas.' },
      { error: 'Pensar que un guante resuelve una herida infectada.', correccion: 'Una herida infectada excluye de la manipulación directa hasta que sane; el guante no reemplaza esa medida.' },
    ],
    comprueba: [
      { pregunta: '¿Cada cuánto debe hacerse el reconocimiento médico del manipulador?', respuesta: 'Por lo menos una vez al año, y además cada vez que sea necesario por razones clínicas o epidemiológicas.' },
      { pregunta: '¿Qué situaciones obligan a excluir a una persona de la manipulación de alimentos?', respuesta: 'Una enfermedad que se transmite por alimentos (sabida o sospechada), ser portador, heridas infectadas, irritaciones cutáneas infectadas o diarrea.' },
      { pregunta: '¿Qué debe hacer la empresa cuando el médico ordena un tratamiento?', respuesta: 'Garantizar su cumplimiento y seguimiento; al terminarlo, el médico expide un nuevo certificado de aptitud.' },
    ],
    resumen: [
      'El **certificado médico de aptitud** se renueva con un reconocimiento **por lo menos una vez al año**.',
      'Diarrea, heridas o irritaciones **infectadas**, ser portador o tener una enfermedad transmisible **excluyen** de la manipulación directa.',
      'El manipulador **debe avisar** y la empresa debe **reasignar y registrar**.',
    ],
    referencias: [R.res2674],
    keywords: ['estado de salud del manipulador', 'estado de salud del manipulador de alimentos', 'certificado médico manipulador de alimentos', 'examen médico manipulación de alimentos', 'por qué es importante el estado de salud del manipulador', 'resolución 2674 artículo 11'],
  },
];
