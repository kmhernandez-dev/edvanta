/**
 * Unidad 2. Higiene personal y prácticas higiénicas (3 clases).
 */
import { R } from './refs.mjs';

const UNIDAD = 'Unidad 2. Higiene personal y prácticas higiénicas';

export default [
  {
    titulo: 'Lavado de manos: cuándo y cómo',
    unidad: UNIDAD,
    duracion: 40,
    gancho: {
      titulo: 'Las papas, la basura y la ensalada',
      texto: 'Una auxiliar de cocina pela papas, saca la bolsa de basura al patio, contesta el celular y vuelve a armar las ensaladas del almuerzo. No se lava las manos porque «no tocó carne cruda». En diez minutos sus manos pasaron por tierra, residuos, un teléfono y la manija de la puerta, y todo eso terminó sobre lechuga que nadie va a cocinar. Las manos son el vehículo más frecuente de contaminación en una cocina. Lavarlas bien toma menos de un minuto; saber **cuándo** hacerlo es lo que marca la diferencia.',
    },
    objetivos: [
      'Identificar los momentos en los que la Resolución 2674 de 2013 y la OMS exigen lavarse las manos durante la manipulación de alimentos.',
      'Aplicar la técnica correcta de lavado, con agua, jabón y al menos 20 segundos de fricción.',
      'Diferenciar el lavado de manos del manipulador de alimentos del lavado de manos clínico de los servicios de salud.',
    ],
    conceptos: [
      { icono: 'Droplets', termino: 'Lavado de manos', definicion: 'Retiro de la suciedad y de buena parte de los microorganismos de las manos con agua corriente, jabón y fricción, seguido de enjuague y secado completo.' },
      { icono: 'ShieldCheck', termino: 'Desinfección de manos', definicion: 'Paso adicional con un producto desinfectante que la norma vuelve obligatorio cuando el riesgo de la etapa del proceso lo justifica. Se hace sobre manos ya limpias.' },
      { icono: 'Shuffle', termino: 'Contaminación por las manos', definicion: 'Paso de microorganismos de una superficie, un alimento crudo, la basura o el cuerpo al alimento a través de las manos del manipulador.' },
    ],
    mapa: {
      centro: 'Lavado de manos',
      ramas: [
        { titulo: 'Cuándo (norma)', icono: 'Landmark', nodos: ['Antes de comenzar el trabajo', 'Cada vez que sales y regresas al área', 'Después de tocar algo que pueda contaminar'] },
        { titulo: 'Cuándo (OMS)', icono: 'Globe', nodos: ['Antes y durante la preparación', 'Después del baño y de tocar crudos', 'Después de basura, nariz, cigarrillo o animales'] },
        { titulo: 'Cómo', icono: 'Hand', nodos: ['Agua corriente y jabón', 'Al menos 20 segundos de fricción', 'Enjuague y secado con toalla desechable'] },
        { titulo: 'No confundir', icono: 'XCircle', nodos: ['El guante no reemplaza el lavado', 'El gel no sirve con manos sucias', 'El lavado clínico tiene sus propios momentos'] },
      ],
    },
    secciones: [
      {
        titulo: 'Cuándo lavarte las manos',
        parrafos: [
          'El **numeral 4 del artículo 14 de la Resolución 2674 de 2013** exige lavarse las manos con agua y jabón desinfectante en tres momentos: **antes de comenzar el trabajo**, **cada vez que salgas y regreses al área asignada** y **después de manipular cualquier material u objeto que pudiera contaminar el alimento**. Agrega que la **desinfección** de las manos es obligatoria cuando los riesgos de la etapa del proceso lo justifiquen, como en el armado de alimentos listos para consumo.',
          'El manual de la OMS sobre las cinco claves concreta esos momentos: antes de manipular alimentos y con frecuencia durante la preparación; después de ir al baño; después de manipular carne roja, aves o pescado crudos; después de sonarte la nariz, tocar la basura o manipular productos de limpieza; y después de fumar o tocar animales. A esa lista súmale lo que más se olvida en la vida real: **el celular, el dinero, las manijas y la cara**.',
          'La Resolución 2674 también lo pide entre operaciones: su artículo 20, sobre contaminación cruzada, exige lavarse las manos **entre una y otra operación** cuando haya riesgo de contaminación, y prohíbe que quien manipuló materias primas toque el producto terminado sin antes cambiarse y tomar las precauciones higiénicas.',
        ],
      },
      {
        titulo: 'Cómo lavarlas bien',
        parrafos: [
          'Un lavado eficaz tiene cinco pasos: **mojar** las manos con agua corriente; aplicar **jabón** y frotar durante **al menos 20 segundos**, como recomienda la OMS, sin olvidar las yemas de los dedos, las uñas, los pulgares, las muñecas y los espacios entre los dedos; **enjuagar** con agua corriente; **secar** por completo con toalla limpia, de preferencia de papel desechable; y cerrar la llave sin volver a ensuciarte, con la misma toalla o con un grifo de accionamiento no manual si lo hay.',
          'Los errores más comunes no están en el jabón sino en el tiempo y en el secado. Un lavado de cinco segundos solo moja las manos. Secarse en el delantal, en el pantalón o en un trapo de uso general vuelve a contaminarlas. Por eso el lavamanos del área debe tener siempre jabón, toallas desechables y una caneca con tapa.',
          'El **gel antibacterial** no reemplaza el lavado cuando las manos tienen grasa, harina, tierra o restos de alimento: la suciedad impide que actúe. Puede usarse como complemento sobre manos limpias y secas si el procedimiento de tu empresa lo indica.',
        ],
      },
      {
        titulo: 'Lavado de manos en alimentos y lavado clínico',
        parrafos: [
          'Si buscas «lavado de manos» encontrarás muchas veces los **«cinco momentos»** y el **lavado clínico o quirúrgico**. Esos términos vienen de las guías de higiene de manos de la OMS para la **atención en salud** (2009): los cinco momentos son antes de tocar a un paciente, antes de un procedimiento limpio o aséptico, después del riesgo de exposición a líquidos corporales, después de tocar a un paciente y después de tocar su entorno. El lavado quirúrgico es todavía más exigente y se hace antes de una cirugía.',
          'En la manipulación de alimentos la lógica es la misma (cortar la transmisión por las manos), pero los momentos son los de la cocina: inicio de labores, regreso al área, después de crudos, basura, baño o dinero. Si trabajas en el **servicio de alimentación de un hospital o una clínica**, convivirás con los dos protocolos: el del personal asistencial y el tuyo. Cumple el que corresponde a tu tarea.',
        ],
      },
    ],
    proceso: {
      titulo: 'Técnica de lavado de manos del manipulador',
      pasos: [
        { titulo: 'Mojar', detalle: 'Moja las manos y las muñecas con agua corriente.', icono: 'Droplets' },
        { titulo: 'Enjabonar', detalle: 'Aplica jabón suficiente para cubrir toda la superficie de las manos.', icono: 'Droplet' },
        { titulo: 'Frotar 20 segundos', detalle: 'Frota palmas, dorsos, entre los dedos, pulgares, yemas, uñas y muñecas durante al menos 20 segundos.', icono: 'Timer' },
        { titulo: 'Enjuagar', detalle: 'Retira todo el jabón con agua corriente, de los dedos hacia las muñecas.', icono: 'Waves' },
        { titulo: 'Secar y cerrar', detalle: 'Seca por completo con toalla desechable y cierra la llave con la toalla; bótala en la caneca con tapa.', icono: 'CheckCircle2' },
      ],
    },
    caso: {
      titulo: 'Cobrar y servir',
      contexto: 'En una cafetería pequeña, la misma persona recibe el dinero, entrega los cambios y sirve los jugos y las empanadas. Entre cliente y cliente no hay tiempo de ir al lavamanos.',
      pregunta: '¿Cuál es la solución más adecuada?',
      opciones: [
        { texto: 'Usar gel antibacterial después de cada cobro.', correcta: false, retro: 'El gel no corrige el problema de fondo. La Resolución 2674 (art. 35, num. 5) dice que el personal que prepara o sirve alimentos no debe manipular dinero simultáneamente.' },
        { texto: 'Separar funciones: una persona cobra y otra sirve; si no es posible, servir siempre con pinzas o utensilios y lavarse las manos antes de tocar alimentos sin empacar.', correcta: true, retro: 'Es la medida que pide la norma. Separar funciones elimina el cruce entre dinero y alimento; los utensilios para servir están exigidos en el art. 35, num. 7.' },
        { texto: 'Usar el mismo par de guantes para cobrar y servir.', correcta: false, retro: 'Un guante que toca dinero se contamina igual que una mano. Además, el guante no exime del lavado de manos.' },
      ],
    },
    errores: [
      { error: 'Lavarse solo con agua o en menos de 20 segundos.', correccion: 'Usa jabón y frota al menos 20 segundos todas las zonas de las manos.' },
      { error: 'Secarse en el delantal o en un trapo de uso general.', correccion: 'Sécate con toalla desechable; el delantal y los trapos acumulan microorganismos.' },
      { error: 'Usar gel en lugar de lavarse cuando las manos están sucias.', correccion: 'Con suciedad visible, grasa o restos de alimento, el único método eficaz es el lavado con agua y jabón.' },
    ],
    comprueba: [
      { pregunta: '¿En qué tres momentos exige la Resolución 2674 el lavado de manos?', respuesta: 'Antes de comenzar el trabajo, cada vez que se sale y se regresa al área, y después de manipular cualquier material u objeto que pueda contaminar el alimento.' },
      { pregunta: '¿Cuánto tiempo debe durar la fricción con jabón?', respuesta: 'Al menos 20 segundos, según la OMS.' },
      { pregunta: '¿De dónde vienen los «cinco momentos» del lavado de manos?', respuesta: 'De las guías de higiene de manos de la OMS para la atención en salud; en alimentos se aplican los momentos propios de la cocina.' },
    ],
    resumen: [
      'Lávate las manos **antes de empezar**, **al regresar al área** y **después de tocar algo que contamine**: crudos, basura, baño, dinero, celular.',
      'Agua, jabón, **20 segundos**, enjuague y **toalla desechable**.',
      'El **guante** y el **gel** no reemplazan el lavado.',
    ],
    referencias: [R.res2674, R.omsCincoClaves, R.omsHigieneManos],
    keywords: ['lavado de manos', 'qué es el lavado de manos', 'lavado de manos manipulación de alimentos', 'cuándo lavarse las manos', 'pasos del lavado de manos', 'lavado de manos 5 momentos', 'lavado de manos clínico', 'lavado de manos en salud'],
  },
  {
    titulo: 'Dotación y presentación personal',
    unidad: UNIDAD,
    duracion: 40,
    gancho: {
      titulo: 'La camiseta negra del mesero',
      texto: 'Un mesero que también prepara bebidas llega a su turno con camiseta negra, reloj, una argolla y el gorro en el bolsillo. Le parece exagerado que le pidan cambiarse: «la ropa está limpia». El problema es que en una prenda negra no se ve si está limpia, el reloj y la argolla acumulan suciedad que el lavado de manos no alcanza, y un cabello por fuera del gorro puede terminar en el vaso de un cliente. La **dotación** no es un uniforme de imagen: protege el alimento de quien lo manipula.',
    },
    objetivos: [
      'Describir los requisitos de la vestimenta de trabajo que fija el artículo 14 de la Resolución 2674 de 2013.',
      'Aplicar las reglas sobre cabello, maquillaje, uñas, joyas, lentes y calzado.',
      'Explicar por qué cada requisito previene un peligro físico o biológico concreto.',
    ],
    conceptos: [
      { icono: 'Shirt', termino: 'Vestimenta de trabajo', definicion: 'Ropa de uso exclusivo en el área, de color claro, sin botones ni bolsillos por encima de la cintura, que la empresa entrega en número suficiente.' },
      { icono: 'HardHat', termino: 'Protección del cabello', definicion: 'Malla, gorro u otro medio efectivo que mantenga el cabello recogido y totalmente cubierto, más cubiertas para barba, bigote o patillas.' },
      { icono: 'Hand', termino: 'Presentación personal', definicion: 'Uñas cortas, limpias y sin esmalte; sin maquillaje, reloj, anillos, aretes ni joyas durante el trabajo.' },
    ],
    mapa: {
      centro: 'Dotación del manipulador',
      ramas: [
        { titulo: 'Vestimenta', icono: 'Shirt', nodos: ['Color claro, nunca gris', 'Cierres o broches, no botones', 'Sin bolsillos sobre la cintura', 'No se sale ni se entra con ella'] },
        { titulo: 'Cabeza y cara', icono: 'HardHat', nodos: ['Cabello recogido y cubierto', 'Cubiertas para barba y bigote', 'Sin maquillaje'] },
        { titulo: 'Manos', icono: 'Hand', nodos: ['Uñas cortas, limpias, sin esmalte', 'Sin reloj, anillos ni joyas', 'Lentes sujetos a la cabeza'] },
        { titulo: 'Pies', icono: 'ShieldCheck', nodos: ['Calzado cerrado', 'Resistente e impermeable', 'Tacón bajo'] },
      ],
    },
    secciones: [
      {
        titulo: 'La vestimenta de trabajo',
        parrafos: [
          'El **numeral 2 del artículo 14 de la Resolución 2674 de 2013** describe cómo debe ser la ropa de trabajo: **de color claro**, para ver fácilmente si está limpia; con **cierres, cremalleras o broches** en lugar de botones u otros accesorios que puedan caer al alimento; **sin bolsillos por encima de la cintura**, donde se guardan lapiceros, celulares o cigarrillos que terminan cayendo; y, si se usa delantal, **atado al cuerpo** de forma segura. La norma es tajante: **en ningún caso se aceptan colores grises** ni otros que impidan evidenciar la limpieza.',
          'El mismo numeral hace responsable a la **empresa** de entregar la dotación **en número suficiente** para que cada persona pueda cambiarse según el tipo de trabajo. Si tu dotación se ensucia a media jornada (por ejemplo, al despostar o al manipular masa), debes poder cambiarla.',
          'El **numeral 3** agrega una regla que se incumple todos los días: el manipulador **no puede salir ni ingresar al establecimiento con la vestimenta de trabajo**. La ropa de la cocina no va al bus, a la tienda ni a la casa: allí recoge polvo, humo y microorganismos que luego entran al área.',
        ],
      },
      {
        titulo: 'Cabello, cara, manos y pies',
        parrafos: [
          'El **numeral 5** exige mantener el **cabello recogido y totalmente cubierto** con malla, gorro u otro medio efectivo, y usar **cubiertas para barba, bigote o patillas**. También prohíbe el **maquillaje**, que puede desprenderse y caer al alimento. Un gorro que deja la nuca o los mechones de la frente por fuera no cumple.',
          'El **numeral 7** pide **uñas cortas, limpias y sin esmalte**: debajo de una uña larga se acumulan restos y microorganismos que el lavado no retira, y el esmalte se descascara. El **numeral 8** prohíbe **reloj, anillos, aretes, joyas u otros accesorios** mientras se trabaja, y exige que los **lentes** se aseguren a la cabeza con bandas, cadenas u otros medios ajustables. Tampoco hay excepción para la argolla de matrimonio: también acumula suciedad y puede caer en una preparación.',
          'El **numeral 9** pide **calzado cerrado, de material resistente e impermeable y de tacón bajo**. Protege al manipulador de quemaduras, cortes y caídas en pisos húmedos, y evita que el calzado absorba agua sucia y la lleve por toda el área.',
        ],
      },
      {
        titulo: 'Por qué cada regla tiene sentido',
        parrafos: [
          'Cada requisito corta un peligro concreto: el color claro hace visible la suciedad (biológico); los broches y la ausencia de bolsillos evitan que caigan objetos al alimento (físico); el cabello cubierto, las uñas cortas y la ausencia de joyas reducen pelos, fragmentos y microorganismos (físico y biológico); el maquillaje y el esmalte evitan partículas y químicos en el alimento (físico y químico).',
          'Las mismas reglas aplican a los **visitantes**: el numeral 14 dice que deben cumplir estrictamente las prácticas de higiene y portar la vestimenta y dotación adecuada, **suministrada por la empresa**. El técnico de la nevera, el proveedor que entra a la bodega o el dueño que pasa por la cocina también se ponen el gorro.',
        ],
      },
    ],
    caso: {
      titulo: 'La dotación que vuelve a casa',
      contexto: 'En un restaurante, los cocineros llegan con la dotación puesta desde la casa para ahorrar tiempo y se van con ella al terminar. La empresa entregó dos juegos por persona y los lavan en sus casas.',
      pregunta: '¿Qué está incumpliendo y cómo se corrige?',
      opciones: [
        { texto: 'Nada, mientras la dotación se lave todos los días.', correcta: false, retro: 'El numeral 3 del artículo 14 prohíbe salir e ingresar al establecimiento con la vestimenta de trabajo, aunque se lave a diario.' },
        { texto: 'Incumple el numeral 3: deben cambiarse dentro del establecimiento, al llegar y al salir, y la empresa debe disponer dónde hacerlo y una dotación suficiente.', correcta: true, retro: 'Correcto. La ropa de trabajo no debe estar expuesta a la calle ni al transporte. Un vestier o un área de cambio resuelve el problema.' },
        { texto: 'Solo deben ponerse un delantal limpio encima al llegar.', correcta: false, retro: 'El delantal no cubre toda la ropa expuesta a la calle; la norma pide cambiarse.' },
      ],
    },
    errores: [
      { error: 'Usar la dotación en la calle o en el transporte.', correccion: 'Cámbiate dentro del establecimiento al llegar y al salir.' },
      { error: 'Dejar mechones de cabello por fuera del gorro.', correccion: 'El cabello va recogido y totalmente cubierto, incluida la nuca y la frente.' },
      { error: 'Pensar que la argolla de matrimonio es la excepción.', correccion: 'La norma prohíbe anillos, aretes y joyas sin excepciones durante el trabajo.' },
    ],
    comprueba: [
      { pregunta: '¿Por qué la vestimenta debe ser de color claro?', respuesta: 'Para que se vea fácilmente si está limpia; la norma no acepta colores grises ni otros que oculten la suciedad.' },
      { pregunta: '¿Qué dice la norma sobre los lentes?', respuesta: 'Que deben asegurarse a la cabeza con bandas, cadenas u otros medios ajustables.' },
      { pregunta: '¿Quién entrega la dotación y en qué cantidad?', respuesta: 'La empresa, en número suficiente para permitir el cambio según el tipo de trabajo.' },
    ],
    resumen: [
      'Vestimenta **clara**, con **broches**, **sin bolsillos** sobre la cintura y **solo dentro** del establecimiento.',
      '**Cabello cubierto**, sin maquillaje, **uñas cortas sin esmalte** y **sin joyas**.',
      'Calzado **cerrado, impermeable y de tacón bajo**; los **visitantes** cumplen las mismas reglas.',
    ],
    referencias: [R.res2674],
    keywords: ['dotación manipulador de alimentos', 'presentación personal manipulador de alimentos', 'uniforme manipulación de alimentos', 'vestimenta de trabajo resolución 2674', 'prácticas higiénicas manipulador de alimentos'],
  },
  {
    titulo: 'Guantes, tapabocas y comportamientos prohibidos',
    unidad: UNIDAD,
    duracion: 40,
    gancho: {
      titulo: 'Los guantes que tocaron todo',
      texto: 'En una panadería, la cajera usa guantes «por higiene». Con los mismos guantes cobra, recibe billetes, contesta el teléfono, abre la nevera y entrega pan sin empacar. Los clientes se sienten tranquilos al verla con guantes, pero el guante tocó lo mismo que habría tocado una mano sin lavar. Los **elementos de protección** solo funcionan si se usan bien, y la norma tiene reglas precisas sobre cuándo y cómo. También tiene una lista de comportamientos que están prohibidos sin excepción en el área de alimentos.',
    },
    objetivos: [
      'Aplicar las reglas del artículo 14 de la Resolución 2674 de 2013 sobre el uso de guantes y tapabocas.',
      'Reconocer los comportamientos prohibidos en las áreas donde se manipulan alimentos.',
      'Explicar por qué el manejo de dinero y la manipulación de alimentos deben separarse.',
    ],
    conceptos: [
      { icono: 'Hand', termino: 'Guantes de manipulación', definicion: 'Elemento opcional que, si se usa, debe estar limpio, sin roturas, ser de un material apropiado para la tarea y recibir el mismo cuidado higiénico que las manos. No exime del lavado.' },
      { icono: 'Wind', termino: 'Tapabocas desechable', definicion: 'Elemento que cubre nariz y boca y que es obligatorio cuando el riesgo del proceso lo exige, sobre todo en las etapas finales de alimentos listos para consumo.' },
      { icono: 'XCircle', termino: 'Comportamientos prohibidos', definicion: 'Comer, beber, masticar, fumar o escupir en las áreas de manipulación, y sentarse o acostarse donde la ropa de trabajo pueda contaminarse.' },
    ],
    mapa: {
      centro: 'Protección y conducta',
      ramas: [
        { titulo: 'Guantes', icono: 'Hand', nodos: ['Limpios y sin roturas', 'Material apropiado para la tarea', 'Se cambian al cambiar de tarea', 'No reemplazan el lavado'] },
        { titulo: 'Tapabocas', icono: 'Wind', nodos: ['Desechable', 'Cubre nariz y boca', 'Obligatorio según el riesgo', 'Clave en alimentos listos para consumo'] },
        { titulo: 'Prohibido', icono: 'XCircle', nodos: ['Comer, beber o masticar', 'Fumar o escupir', 'Sentarse en el pasto o el andén con la dotación'] },
        { titulo: 'Dinero', icono: 'Calculator', nodos: ['Quien prepara o sirve no cobra a la vez', 'Servir con pinzas o cucharas', 'Separar funciones'] },
      ],
    },
    secciones: [
      {
        titulo: 'Guantes: una ayuda, no un permiso',
        parrafos: [
          'El **numeral 10 del artículo 14 de la Resolución 2674 de 2013** dice que, **de ser necesario** el uso de guantes, deben mantenerse **limpios, sin roturas ni desperfectos** y ser tratados **con el mismo cuidado higiénico que las manos sin protección**. El material debe ser apropiado para la operación, y debe evitarse la humedad y la contaminación en su interior para prevenir afecciones en la piel. Y cierra con una frase que conviene memorizar: **el uso de guantes no exime al operario de la obligación de lavarse las manos**.',
          'En la práctica, eso significa: lavarte las manos **antes** de ponerte los guantes; **cambiarlos** cada vez que cambies de tarea (de crudos a listos para consumo, de cobrar a servir, de sacar la basura a picar), cuando se rompan y cuando se ensucien; no tocar con ellos el celular, la cara, el cabello ni el dinero; y desecharlos al quitártelos, no guardarlos en el bolsillo para «reutilizarlos».',
          'El tipo de guante depende de la tarea: guantes desechables de nitrilo o de otro material apto para alimentos para el armado de platos listos; guantes de malla o anticorte para el deshuese o el uso de cuchillos; guantes de caucho más gruesos para la limpieza con productos químicos. Los guantes de limpieza **nunca** se usan para manipular alimentos.',
        ],
      },
      {
        titulo: 'Tapabocas: cuándo es obligatorio',
        parrafos: [
          'El **numeral 6** establece que, **dependiendo del riesgo de contaminación** del proceso o la preparación, será obligatorio usar **tapabocas desechable cubriendo nariz y boca** mientras se manipula el alimento. La norma pide evaluar sobre todo el riesgo de los alimentos de **riesgo alto y medio en salud pública** en sus **etapas finales**, cuando ya están **listos para el consumo** y expuestos: ensaladas, postres, porciones de pollo cocido, salsas frías, alimentos que no se van a cocinar de nuevo.',
          'Un tapabocas sirve si cubre **nariz y boca** todo el tiempo. Bajarlo para hablar, dejarlo en el cuello o en la frente, o usar el mismo durante toda la jornada lo vuelve inútil y hasta contaminante. Cámbialo cuando esté húmedo o sucio, y lávate las manos después de manipularlo.',
        ],
      },
      {
        titulo: 'Lo que está prohibido en el área',
        parrafos: [
          'El **numeral 11** prohíbe **comer, beber o masticar cualquier objeto o producto, fumar o escupir** en las áreas donde se manipulan alimentos. Eso incluye el tinto en la mesa de preparación, el chicle, «probar» con los dedos y la fruta que se pica para uno mismo mientras se trabaja. Comer y beber se hace en el área destinada para ello, y al regresar te lavas las manos.',
          'El **numeral 13** prohíbe **sentarse, acostarse, inclinarse o similares en el pasto, andenes o lugares** donde la ropa de trabajo pueda contaminarse. Y el **numeral 12** recuerda que quien tenga **afecciones de la piel o una enfermedad infectocontagiosa** se excluye de toda manipulación directa.',
          'Para restaurantes y establecimientos gastronómicos, el **artículo 35** agrega dos reglas que evitan problemas como el de la cajera del inicio: el personal que prepara o sirve alimentos **no debe manipular dinero simultáneamente** (numeral 5), y los alimentos se sirven **con utensilios** como pinzas o cucharas, evitando el contacto con las manos (numeral 7).',
        ],
      },
    ],
    caso: {
      titulo: 'La ensalada del mediodía',
      contexto: 'En el servicio de alimentación de una empresa, un auxiliar arma 120 porciones de ensalada de pollo frío. Usa guantes y tapabocas. A mitad de la tarea contesta una llamada sosteniendo el celular con la mano enguantada y se baja el tapabocas para hablar. Después sigue armando porciones.',
      pregunta: '¿Qué debió hacer?',
      opciones: [
        { texto: 'Nada más: tenía guantes y tapabocas puestos durante toda la tarea.', correcta: false, retro: 'Los elementos de protección dejaron de proteger cuando el guante tocó el celular y el tapabocas bajó de la nariz y la boca.' },
        { texto: 'Lavarse el guante con jabón y seguir.', correcta: false, retro: 'Los guantes desechables no se lavan para reutilizarlos. Se retiran, se desechan y se reemplazan después de lavarse las manos.' },
        { texto: 'Evitar contestar en el área; si lo hizo, retirar los guantes, lavarse las manos, ponerse guantes nuevos y un tapabocas limpio antes de volver a la ensalada.', correcta: true, retro: 'Correcto. La ensalada es un alimento listo para consumo de alto riesgo que no se va a cocinar: cualquier contaminación llega directo al comensal.' },
      ],
    },
    errores: [
      { error: 'Usar el mismo par de guantes para tareas distintas.', correccion: 'Cambia los guantes, previo lavado de manos, cada vez que cambies de tarea o se ensucien o rompan.' },
      { error: 'Bajarse el tapabocas para hablar o dejarlo en el cuello.', correccion: 'El tapabocas cubre nariz y boca todo el tiempo; si se humedece o ensucia, se cambia.' },
      { error: 'Tomar tinto o comer en la mesa de preparación.', correccion: 'Se come y se bebe en el área destinada; al volver, lavado de manos.' },
    ],
    comprueba: [
      { pregunta: '¿El uso de guantes reemplaza el lavado de manos?', respuesta: 'No. La Resolución 2674 dice expresamente que el uso de guantes no exime de la obligación de lavarse las manos.' },
      { pregunta: '¿Cuándo es obligatorio el tapabocas según la norma?', respuesta: 'Cuando el riesgo del proceso lo exija, en especial en las etapas finales de alimentos de riesgo alto o medio que ya están listos para el consumo.' },
      { pregunta: '¿Puede la misma persona cobrar y servir alimentos a la vez en un restaurante?', respuesta: 'No simultáneamente. El artículo 35 dice que quien prepara o sirve alimentos no debe manipular dinero al mismo tiempo.' },
    ],
    resumen: [
      'Los **guantes** se usan limpios, se cambian con cada tarea y **no reemplazan el lavado de manos**.',
      'El **tapabocas** cubre **nariz y boca** y es clave en alimentos **listos para consumo**.',
      'Prohibido **comer, beber, masticar, fumar o escupir** en el área; **dinero y alimentos** no se manipulan a la vez.',
    ],
    referencias: [R.res2674],
    keywords: ['tipos de guantes para manipulación de alimentos', 'uso de guantes en manipulación de alimentos', 'tapabocas manipulación de alimentos', 'comportamientos prohibidos manipulador de alimentos', 'prácticas higiénicas resolución 2674'],
  },
];
