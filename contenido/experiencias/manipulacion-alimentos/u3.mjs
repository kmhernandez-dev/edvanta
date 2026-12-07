/**
 * Unidad 3. Las cinco claves y el control de temperaturas (3 clases).
 */
import { R } from './refs.mjs';

const UNIDAD = 'Unidad 3. Las cinco claves y el control de temperaturas';

export default [
  {
    titulo: 'Separe crudos y cocinados: la contaminación cruzada',
    unidad: UNIDAD,
    duracion: 40,
    gancho: {
      titulo: 'El pollo que goteó sobre la gelatina',
      texto: 'En el servicio de alimentación de una clínica, alguien pone a descongelar una bandeja de pollo crudo en el estante de arriba de la nevera, sin tapa, «solo por esta noche». Abajo están las gelatinas del almuerzo de los pacientes. Durante la noche, el jugo del pollo gotea sobre ellas. Al día siguiente se sirven frías, tal como estaban. Nadie cocinó la gelatina, así que nada destruyó lo que cayó encima. Así funciona la **contaminación cruzada**: el peligro no estaba en la gelatina, llegó a ella.',
    },
    objetivos: [
      'Explicar qué es la contaminación cruzada y por qué es especialmente peligrosa en los alimentos listos para consumo.',
      'Aplicar las medidas de separación de la OMS y de la Resolución 2674 de 2013 en la recepción, el almacenamiento, la preparación y el servicio.',
      'Organizar una nevera, una mesa de trabajo y un juego de utensilios para evitar el cruce entre crudos y cocinados.',
    ],
    conceptos: [
      { icono: 'Shuffle', termino: 'Contaminación cruzada', definicion: 'Paso de microorganismos de un alimento crudo, o de sus jugos, a un alimento listo para consumo, directamente o a través de manos, tablas, cuchillos, paños, superficies o equipos.' },
      { icono: 'CheckCircle2', termino: 'Alimento listo para consumo', definicion: 'El que se come sin una cocción posterior que destruya los microorganismos: ensaladas, frutas picadas, postres, panes, carnes ya cocidas, salsas frías.' },
      { icono: 'Layers', termino: 'Separación', definicion: 'Mantener aparte crudos y listos para consumo en el espacio, en el tiempo y en los utensilios, para que no haya contacto directo ni indirecto.' },
    ],
    mapa: {
      centro: 'Separar crudos y cocinados',
      ramas: [
        { titulo: 'Vías de cruce', icono: 'Shuffle', nodos: ['Contacto directo', 'Jugos que gotean', 'Manos, tablas, cuchillos y paños'] },
        { titulo: 'Nevera', icono: 'Snowflake', nodos: ['Crudos abajo, listos arriba', 'Todo tapado', 'Recipientes separados'] },
        { titulo: 'Mesa y utensilios', icono: 'Wrench', nodos: ['Tablas y cuchillos distintos', 'Lavar y desinfectar entre usos', 'Tablas de material sanitario'] },
        { titulo: 'Personas', icono: 'Users', nodos: ['Lavado de manos entre operaciones', 'Quien toca crudo no toca listo sin precauciones', 'Flujo de trabajo en un solo sentido'] },
      ],
    },
    secciones: [
      {
        titulo: 'La segunda clave de la OMS',
        parrafos: [
          'La OMS resume la inocuidad en **cinco claves**: mantenga la limpieza; **separe alimentos crudos y cocinados**; cocine completamente; mantenga los alimentos a temperaturas seguras; y use agua y materias primas seguras. Esta clase trabaja la segunda. Su lógica es simple: la carne roja, las aves, el pescado y los mariscos crudos, así como sus jugos, pueden traer microorganismos peligrosos. Mientras ese alimento se vaya a cocinar, la cocción los destruye. El problema empieza cuando esos microorganismos pasan a algo que **ya no se va a cocinar**.',
          'La contaminación cruzada puede ser **directa** (el pollo crudo toca la ensalada), **por goteo** (los jugos caen desde un estante superior) o **indirecta**, que es la más frecuente: la misma tabla, el mismo cuchillo, el mismo paño o las mismas manos pasan de lo crudo a lo listo sin lavarse ni desinfectarse. La OMS advierte que no basta con que una tabla «parezca limpia»: los microorganismos no se ven.',
        ],
      },
      {
        titulo: 'Lo que exige la Resolución 2674 de 2013',
        parrafos: [
          'El **artículo 20** de la norma está dedicado a la **prevención de la contaminación cruzada**. Exige tomar medidas eficaces para evitar el contacto directo o indirecto de los alimentos con materias primas en fases iniciales; que las personas que manipulan materias primas o productos semielaborados **no toquen el producto terminado** hasta cambiarse de indumentaria y tomar las precauciones higiénicas; que el manipulador **se lave las manos entre una y otra operación** cuando haya riesgo; que las operaciones sigan un flujo **secuencial y continuo** sin cruces; y que todo equipo o utensilio que tocó materias primas o material contaminado **se limpie y desinfecte** antes de volver a usarse.',
          'Para restaurantes, el **artículo 35** agrega que los alimentos perecederos (leche y derivados, carnes y sus preparados, productos de la pesca) deben almacenarse en **recipientes separados**, en refrigeración o congelación, y **no junto con productos preparados o listos para el consumo** (numeral 4). Y que las superficies donde se pica deben ser de **material sanitario**, de preferencia plástico, nailon, polietileno o teflón, en buen estado (numeral 8).',
        ],
      },
      {
        titulo: 'Cómo separar en la práctica',
        parrafos: [
          'En la **nevera**, lo crudo va **abajo** y lo listo para consumo **arriba**, todo en recipientes **tapados**. Si tienes varias neveras, destina una a crudos. En la **mesa de trabajo**, usa **tablas y cuchillos diferentes** para crudos y para listos; muchos establecimientos usan colores (por ejemplo, rojo para carnes y verde para verduras) para que nadie se confunda. Si solo hay una tabla, se **lava y desinfecta** antes de cambiar de alimento, y se pica primero lo que no se va a cocinar.',
          'Usa **paños distintos** o, mejor, toallas desechables para las superficies de crudos. Lávate las manos después de manipular crudos y antes de tocar cualquier alimento listo. La separación también aplica en la **recepción** (el pedido de carne no se apoya sobre las cajas de pan), en el **transporte** (en recipientes cerrados) y en la **exhibición** (vitrinas separadas o con barreras). Y no olvides el **flujo**: lo ideal es que el alimento avance del área sucia (recepción, lavado, despiece) al área limpia (armado y servido) sin devolverse.',
        ],
      },
    ],
    proceso: {
      titulo: 'Cómo ordenar una nevera para evitar el goteo',
      pasos: [
        { titulo: 'Estante superior', detalle: 'Alimentos listos para consumo: postres, ensaladas, carnes cocidas, salsas preparadas, todo tapado y rotulado.', icono: 'CheckCircle2' },
        { titulo: 'Estantes medios', detalle: 'Lácteos, huevos y productos que se van a cocinar pero no gotean.', icono: 'Package' },
        { titulo: 'Estante inferior', detalle: 'Carnes, aves y pescados crudos en recipientes cerrados y con bandeja para recoger jugos.', icono: 'Container' },
        { titulo: 'Circulación', detalle: 'Deja espacio entre recipientes para que el aire frío circule; no llenes la nevera hasta el tope.', icono: 'Wind' },
        { titulo: 'Revisión diaria', detalle: 'Revisa derrames, limpia de inmediato y verifica que todo siga tapado y en su lugar.', icono: 'Eye', evidencia: 'Registro de limpieza y temperatura de la nevera.' },
      ],
    },
    caso: {
      titulo: 'Una sola tabla en la cocina',
      contexto: 'En un restaurante pequeño hay una sola tabla de picar de madera, agrietada. Por la mañana se despresa el pollo y, después de limpiarla con un trapo, se pican el tomate y la cebolla para el pico de gallo que se sirve crudo.',
      pregunta: '¿Qué cambio es el más importante?',
      opciones: [
        { texto: 'Pasar el trapo con más cuidado entre el pollo y las verduras.', correcta: false, retro: 'Un trapo no desinfecta y además transporta microorganismos de una superficie a otra.' },
        { texto: 'Tener tablas de material sanitario y en buen estado, separadas para crudos y para listos; si se comparte una, lavarla y desinfectarla antes de cambiar y picar primero lo que no se cocina.', correcta: true, retro: 'Es lo que piden los artículos 20 y 35 de la Resolución 2674: superficies sanitarias en buen estado y utensilios limpios y desinfectados antes de volver a usarse. Las grietas de la madera retienen restos difíciles de limpiar.' },
        { texto: 'Cocinar el pico de gallo para que sea seguro.', correcta: false, retro: 'Cambiaría el plato sin resolver el problema: la misma tabla seguiría contaminando otros alimentos listos para consumo.' },
      ],
    },
    errores: [
      { error: 'Usar la misma tabla y el mismo cuchillo para pollo crudo y para la ensalada.', correccion: 'Usa utensilios distintos o lávalos y desinféctalos antes de cambiar de alimento.' },
      { error: 'Poner la carne cruda encima de los alimentos listos en la nevera.', correccion: 'Crudos abajo y en recipientes cerrados; listos arriba y tapados.' },
      { error: 'Limpiar con el mismo paño las superficies de crudos y de cocinados.', correccion: 'Usa paños distintos o toallas desechables y desinfecta las superficies.' },
    ],
    comprueba: [
      { pregunta: '¿Por qué la contaminación cruzada es tan peligrosa en una ensalada?', respuesta: 'Porque la ensalada no se va a cocinar: nada destruye los microorganismos que le llegan desde un alimento crudo.' },
      { pregunta: '¿Dónde van los alimentos crudos en la nevera?', respuesta: 'En la parte de abajo, en recipientes cerrados, para que sus jugos no goteen sobre los alimentos listos para consumo.' },
      { pregunta: '¿De qué material deben ser las superficies de picado según la Resolución 2674?', respuesta: 'De material sanitario, de preferencia plástico, nailon, polietileno o teflón, y en buen estado.' },
    ],
    resumen: [
      'La **contaminación cruzada** lleva los microorganismos de lo **crudo** a lo **listo para consumo**.',
      'Separa en la **nevera** (crudos abajo), en los **utensilios** (tablas y cuchillos distintos) y en las **manos** (lavado entre operaciones).',
      'El **artículo 20** y el **artículo 35** de la Resolución 2674 convierten esas medidas en obligación.',
    ],
    referencias: [R.omsCincoClaves, R.res2674],
    keywords: ['contaminación cruzada', 'qué es la contaminación cruzada en alimentos', 'separar alimentos crudos y cocinados', 'tipos de contaminación en manipulación de alimentos', 'cómo evitar la contaminación cruzada', 'cinco claves de la oms'],
  },
  {
    titulo: 'Cocine completamente: 70 °C y el recalentado',
    unidad: UNIDAD,
    duracion: 40,
    gancho: {
      titulo: 'Dorado por fuera, crudo por dentro',
      texto: 'Un restaurante de comidas rápidas fríe pollo apanado en tandas grandes. A la hora del almuerzo la fila no avanza y el cocinero saca las presas en cuanto el apanado se ve dorado. Por fuera, perfectas; por dentro, las presas más gruesas siguen rosadas junto al hueso. El color del apanado mide el aceite, no el centro de la pieza. Ese día una mesa de cuatro personas pasó la noche en urgencias. La tercera clave de la OMS es **cocinar completamente**, y la única forma segura de saber si se logró es medir.',
    },
    objetivos: [
      'Explicar por qué la cocción completa a 70 °C protege contra la mayoría de los microorganismos peligrosos.',
      'Usar correctamente un termómetro de punzón para verificar la cocción y el recalentado.',
      'Identificar los alimentos que exigen más vigilancia y los errores que dejan zonas mal cocidas.',
    ],
    conceptos: [
      { icono: 'Flame', termino: 'Cocción completa', definicion: 'Calentamiento suficiente para que todas las partes del alimento, incluido su centro, alcancen una temperatura que destruya los microorganismos peligrosos. La OMS indica 70 °C.' },
      { icono: 'Thermometer', termino: 'Temperatura interna', definicion: 'La que se mide en la parte más gruesa del alimento, que es la última en calentarse. Es la que importa para la inocuidad.' },
      { icono: 'RefreshCw', termino: 'Recalentado', definicion: 'Volver a calentar un alimento ya cocido y enfriado hasta que esté completamente caliente en todo su volumen antes de servirlo.' },
    ],
    mapa: {
      centro: 'Cocinar completamente',
      ramas: [
        { titulo: 'La regla', icono: 'Thermometer', nodos: ['70 °C en el centro', 'Sopas y guisos: que hiervan', 'Jugos claros, no rosados'] },
        { titulo: 'Más vigilancia', icono: 'AlertTriangle', nodos: ['Carnes molidas y en trozos grandes', 'Aves y huevos', 'Pescados y mariscos'] },
        { titulo: 'Termómetro', icono: 'Gauge', nodos: ['Parte más gruesa, sin tocar hueso', 'Esperar a que se estabilice', 'Lavar y desinfectar entre alimentos'] },
        { titulo: 'Recalentar', icono: 'RefreshCw', nodos: ['Hasta que esté caliente en todo su volumen', 'A medias no sirve', 'Una sola vez'] },
      ],
    },
    secciones: [
      {
        titulo: 'Por qué 70 °C',
        parrafos: [
          'La cocción correcta destruye casi todos los microorganismos peligrosos. El **manual de la OMS sobre las cinco claves** explica que los estudios han demostrado que cocinar los alimentos hasta que alcanzan **70 °C** ayuda a garantizar que sean seguros para el consumo, y que a esa temperatura se destruyen incluso concentraciones altas de microorganismos **en unos 30 segundos**. La clave está en que esa temperatura se alcance **en todas las partes del alimento**, no solo en la superficie.',
          'Los alimentos que exigen más vigilancia son las **carnes rojas, las aves, los huevos y los pescados y mariscos**. En las piezas enteras de carne roja, los microorganismos suelen estar en la superficie, pero en la **carne molida**, en los rellenos, en las aves enteras y en las piezas grandes pueden estar en el interior, que es la última parte en calentarse.',
        ],
      },
      {
        titulo: 'Cómo saber si quedó bien cocido',
        parrafos: [
          'La OMS da señales prácticas: en **sopas y guisos**, llevarlos a **ebullición**; en las **carnes y aves**, que los jugos salgan **claros y no rosados**. Son útiles, pero en piezas grandes, en tandas numerosas o con alimentos para grupos vulnerables, la forma segura de saberlo es el **termómetro de punzón**.',
          'Para medir bien: introduce el termómetro en la **parte más gruesa** de la pieza, **sin tocar el hueso** (que conduce el calor de manera distinta) ni el fondo del recipiente; espera a que la lectura **se estabilice**; mide **varias piezas** de la tanda, empezando por la más grande; y **lava y desinfecta** el termómetro entre un alimento y otro, sobre todo al pasar de crudo a cocido. Si tu establecimiento lleva control de cocción, **registra** la lectura con la hora y tu firma.',
          'Un termómetro que mide mal es peor que no tenerlo, porque da falsa seguridad. Verifícalo con la frecuencia que fije tu empresa; la Resolución 2674 exige que la exactitud de los instrumentos de medición se compruebe a intervalos regulares.',
        ],
      },
      {
        titulo: 'Recalentar y descongelar',
        parrafos: [
          'Si un alimento se cocinó, se enfrió y se guardó, hay que **recalentarlo completamente** antes de servirlo: hasta que esté caliente en todo su volumen, no solo tibio en el borde. Recalentar a medias no destruye lo que pudo multiplicarse durante el almacenamiento. Lo prudente es recalentar **una sola vez** solo la porción que se va a servir.',
          'La cocción empieza bien desde la descongelación. Los alimentos congelados, sobre todo las carnes y las aves, deben **descongelarse por completo antes de cocinarlos**, porque un centro todavía congelado no llega a la temperatura segura en el tiempo previsto. La OMS recomienda descongelar en la nevera o en un lugar fresco, y si se usa el microondas, cocinar de inmediato. La Resolución 2674 exige que la descongelación sea **a velocidad controlada** y que lo descongelado **no se vuelva a congelar** (art. 16, num. 5).',
        ],
      },
    ],
    proceso: {
      titulo: 'Verificar la cocción de una tanda de pollo',
      pasos: [
        { titulo: 'Elige las piezas', detalle: 'Toma la pieza más grande y gruesa de la tanda, y al menos otra pieza al azar.', icono: 'Search' },
        { titulo: 'Inserta el termómetro', detalle: 'En la parte más gruesa, sin tocar el hueso ni el recipiente.', icono: 'Thermometer' },
        { titulo: 'Espera la lectura', detalle: 'Deja que la temperatura se estabilice antes de leer.', icono: 'Timer' },
        { titulo: 'Decide', detalle: 'Si alguna pieza no llega a 70 °C en el centro, toda la tanda sigue cocinándose y se vuelve a medir.', icono: 'CheckCircle2' },
        { titulo: 'Limpia y registra', detalle: 'Lava y desinfecta el termómetro y anota la temperatura, la hora y tu nombre.', icono: 'ClipboardList', evidencia: 'Registro de control de cocción.' },
      ],
    },
    caso: {
      titulo: 'El pernil para el evento',
      contexto: 'Un servicio de banquetes hornea un pernil de cerdo grande para un evento de 80 personas. La piel está dorada y crocante y el reloj del horno marca el tiempo de la receta. El jefe de cocina tiene prisa por empezar a porcionar.',
      pregunta: '¿Qué debe hacer antes de porcionar?',
      opciones: [
        { texto: 'Confiar en el tiempo de la receta y en el color de la piel.', correcta: false, retro: 'El tiempo depende del tamaño real de la pieza, de si estaba bien descongelada y del horno. El color mide la superficie, no el centro.' },
        { texto: 'Medir con termómetro en la parte más gruesa, sin tocar el hueso, y seguir horneando hasta que el centro alcance la temperatura segura.', correcta: true, retro: 'Es la única forma de verificar una pieza grande. Si el centro no llega, se sigue cocinando y se vuelve a medir.' },
        { texto: 'Cortar una tajada del borde y ver si está jugosa.', correcta: false, retro: 'El borde es la parte que más rápido se calienta; no dice nada del centro.' },
      ],
    },
    errores: [
      { error: 'Juzgar la cocción por el color externo del alimento.', correccion: 'Verifica la temperatura interna con termómetro en la parte más gruesa.' },
      { error: 'Medir en la parte más delgada de la pieza o tocando el hueso.', correccion: 'Mide en el centro de la parte más gruesa, sin tocar el hueso ni el recipiente.' },
      { error: 'Usar el mismo termómetro entre crudo y cocido sin lavarlo.', correccion: 'Lava y desinfecta el termómetro entre alimentos.' },
    ],
    comprueba: [
      { pregunta: '¿Qué temperatura indica la OMS para la cocción completa?', respuesta: '70 °C en todas las partes del alimento, incluido el centro.' },
      { pregunta: '¿Dónde se introduce el termómetro?', respuesta: 'En la parte más gruesa de la pieza, sin tocar el hueso ni el recipiente.' },
      { pregunta: '¿Qué dice la Resolución 2674 sobre volver a congelar lo descongelado?', respuesta: 'Que las materias primas descongeladas no pueden recongelarse; además, la descongelación debe ser a velocidad controlada.' },
    ],
    resumen: [
      'Cocinar **completamente** es llegar a **70 °C en el centro** del alimento.',
      'El **termómetro** en la parte más gruesa es más confiable que el color o el tiempo.',
      '**Recalienta** hasta que todo esté caliente y **no recongeles** lo descongelado.',
    ],
    referencias: [R.omsCincoClaves, R.res2674],
    keywords: ['cocine completamente', 'cocine completamente los alimentos', 'clave 3 cocine completamente', 'temperatura de cocción segura', 'temperaturas seguras de cocción', 'termómetro de cocina alimentos', 'recalentar alimentos de forma segura'],
  },
  {
    titulo: 'Temperaturas seguras: la zona de peligro',
    unidad: UNIDAD,
    duracion: 40,
    gancho: {
      titulo: 'Cuatro horas en la camioneta',
      texto: 'Un servicio de catering cocina arroz con pollo a las 9:00 a. m. para un almuerzo empresarial. Lo empaca en ollas, las sube a una camioneta y lo sirve a la 1:00 p. m. Nadie midió nada: el arroz «todavía estaba tibio». Tibio es justo el problema. Durante cuatro horas estuvo en la **zona de peligro**, el rango de temperatura en el que las bacterias se multiplican más rápido. La cocción de la mañana fue perfecta; el tiempo y la temperatura de después lo echaron a perder. Esta clase trata de la cuarta clave de la OMS: **mantener los alimentos a temperaturas seguras**.',
    },
    objetivos: [
      'Explicar qué es la zona de peligro de temperatura (5 °C a 60 °C) y por qué el tiempo en ella es decisivo.',
      'Aplicar las reglas de la OMS para mantener alimentos calientes, enfriar, refrigerar y descongelar.',
      'Controlar y registrar las temperaturas de neveras, congeladores y equipos de mantenimiento en caliente.',
    ],
    conceptos: [
      { icono: 'AlertTriangle', termino: 'Zona de peligro', definicion: 'Rango entre 5 °C y 60 °C en el que, según la OMS, los microorganismos se multiplican con gran rapidez.' },
      { icono: 'Snowflake', termino: 'Cadena de frío', definicion: 'Mantener los alimentos refrigerados o congelados sin interrupciones desde la recepción hasta su uso. La Resolución 2674 fija la congelación en -18 °C o menos.' },
      { icono: 'Clock', termino: 'Regla de las 2 horas', definicion: 'Recomendación de la OMS de no dejar alimentos cocinados a temperatura ambiente más de 2 horas.' },
    ],
    mapa: {
      centro: 'Temperaturas seguras',
      ramas: [
        { titulo: 'Zona de peligro', icono: 'AlertTriangle', nodos: ['Entre 5 °C y 60 °C', 'Multiplicación rápida', 'Tiempo acumulado'] },
        { titulo: 'Caliente', icono: 'Flame', nodos: ['Más de 60 °C hasta servir', 'Baño de María y termos calientes', 'Medir y registrar'] },
        { titulo: 'Frío', icono: 'Snowflake', nodos: ['Refrigerar por debajo de 5 °C', 'Congelar a -18 °C o menos', 'No llenar la nevera hasta el tope'] },
        { titulo: 'Transiciones', icono: 'Timer', nodos: ['Máximo 2 horas a temperatura ambiente', 'Enfriar rápido en recipientes poco profundos', 'Descongelar en la nevera'] },
      ],
    },
    secciones: [
      {
        titulo: 'La zona de peligro y el tiempo',
        parrafos: [
          'El manual de la OMS sobre las cinco claves explica que los microorganismos se multiplican con gran rapidez cuando el alimento se mantiene **entre 5 °C y 60 °C**: es la **zona de peligro**. Por debajo de 5 °C el crecimiento se hace más lento o se detiene, y por encima de 60 °C se detiene, aunque algunos microorganismos peligrosos aún pueden crecer por debajo de 5 °C. Por eso la nevera **frena**, pero no esteriliza.',
          'Lo que importa no es solo la temperatura sino el **tiempo acumulado** en la zona de peligro. Un alimento que pasa veinte minutos en la mesa durante el emplatado, una hora en el transporte y otra hora en el bufé tibio ya acumuló más de dos horas. La OMS lo resume en una regla: **no dejes alimentos cocinados a temperatura ambiente más de 2 horas**.',
        ],
      },
      {
        titulo: 'Las reglas de la OMS en la cocina',
        parrafos: [
          'Las recomendaciones de la cuarta clave son concretas: **refrigera lo antes posible** los alimentos cocinados y los perecederos, de preferencia **por debajo de 5 °C**; mantén la comida **muy caliente, a más de 60 °C**, hasta servirla; **no guardes alimentos mucho tiempo**, aunque estén en la nevera; y **no descongeles a temperatura ambiente**. Los alimentos para lactantes y niños pequeños, idealmente, no deberían almacenarse.',
          'Para **enfriar** rápido una preparación grande, divídela en **recipientes poco profundos** y llévala a refrigeración apenas deje de humear; una olla grande en la nevera tarda horas en enfriar el centro y además calienta todo lo que está a su alrededor. Nunca dejes la olla «enfriando» sobre el mesón toda la noche. Para **descongelar**, usa la nevera (planificando con tiempo) o, si usas el microondas, cocina de inmediato.',
          'La **Resolución 2674 de 2013** convierte esto en requisitos del establecimiento. En su artículo 28 exige que el almacenamiento en refrigeración o congelación tenga en cuenta la temperatura, la humedad y la **circulación del aire**; que se lleve un **control de temperatura**; que los dispositivos de registro se **inspeccionen y se compruebe su exactitud** a intervalos regulares; y que **la temperatura de congelación sea de -18 °C o menor**.',
        ],
      },
      {
        titulo: 'Controlar y registrar',
        parrafos: [
          'Un control de temperaturas funciona si se **mide**, se **registra** y se **reacciona**. Mide la temperatura de neveras, congeladores, cuartos fríos y equipos de mantenimiento en caliente (baños de María, vitrinas calientes) **al inicio de cada turno** y en los momentos críticos, como la recepción, el transporte y el servicio. Anota la lectura, la hora y tu nombre en el momento, no al final del día.',
          'Si una lectura está por fuera del límite, actúa: traslada los alimentos a otro equipo que cumpla, avisa al supervisor, decide con él qué pasa con lo afectado según el tiempo que estuvo fuera de rango, y registra la desviación y la acción. En la unidad 5 verás cómo se organiza ese **autocontrol**.',
        ],
      },
    ],
    caso: {
      titulo: 'El bufé de la tarde',
      contexto: 'En un hotel, el bufé del almuerzo se monta a las 12:00 m. Los platos calientes están en bandejas sobre agua tibia porque el baño de María se dañó la semana pasada. A las 3:00 p. m. sobra la mitad del pollo en salsa y alguien propone guardarlo para la cena.',
      pregunta: '¿Qué es lo correcto?',
      opciones: [
        { texto: 'Guardarlo en la nevera y recalentarlo bien en la noche.', correcta: false, retro: 'El pollo pasó tres horas en la zona de peligro. El recalentado no elimina todo lo que pudo multiplicarse, y algunas bacterias producen toxinas que resisten el calor.' },
        { texto: 'Desechar el sobrante, reparar el baño de María o servir porciones más pequeñas que se repongan desde la cocina a más de 60 °C, y registrar la desviación.', correcta: true, retro: 'Correcto. El problema de fondo es un equipo que no mantiene la temperatura: hay que corregirlo, no compensarlo con recalentados.' },
        { texto: 'Servirlo en la cena solo si todavía huele bien.', correcta: false, retro: 'El olor no indica inocuidad. El criterio es el tiempo y la temperatura.' },
      ],
    },
    errores: [
      { error: 'Dejar la olla enfriando toda la noche sobre el mesón.', correccion: 'Divide en recipientes poco profundos y refrigera apenas deje de humear.' },
      { error: 'Descongelar la carne en el lavaplatos o al aire libre.', correccion: 'Descongela en la nevera o en el microondas y, en este caso, cocina de inmediato.' },
      { error: 'Llenar la nevera sin dejar circular el aire.', correccion: 'Deja espacio entre recipientes; la norma exige tener en cuenta la circulación del aire.' },
    ],
    comprueba: [
      { pregunta: '¿Cuál es la zona de peligro según la OMS?', respuesta: 'Entre 5 °C y 60 °C, donde los microorganismos se multiplican con gran rapidez.' },
      { pregunta: '¿Cuánto tiempo puede estar un alimento cocinado a temperatura ambiente?', respuesta: 'No más de 2 horas, según la OMS.' },
      { pregunta: '¿A qué temperatura exige la Resolución 2674 la congelación?', respuesta: 'A -18 °C o menos (art. 28).' },
    ],
    resumen: [
      'La **zona de peligro** va de **5 °C a 60 °C**: lo que cuenta es el **tiempo acumulado** en ella.',
      'Caliente a **más de 60 °C**, refrigerado **por debajo de 5 °C**, congelado a **-18 °C o menos**, y **máximo 2 horas** a temperatura ambiente.',
      'Las temperaturas se **miden, se registran y se corrigen** en cada turno.',
    ],
    referencias: [R.omsCincoClaves, R.res2674],
    keywords: ['temperaturas seguras para los alimentos', 'zona de peligro de los alimentos', 'manejo de temperaturas seguras en alimentos', 'mantener temperaturas seguras', 'temperatura de refrigeración de alimentos', 'temperatura de congelación resolución 2674', 'cadena de frío alimentos'],
  },
];
