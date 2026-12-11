/**
 * Unidad 4. Plan de saneamiento (3 clases).
 */
import { R } from './refs.mjs';

const UNIDAD = 'Unidad 4. Plan de saneamiento';

export default [
  {
    titulo: 'Limpieza y desinfección',
    unidad: UNIDAD,
    duracion: 40,
    gancho: {
      titulo: 'Cloro sobre la tabla sucia',
      texto: 'En la cafetería de un colegio, la auxiliar termina de picar pollo, echa un chorro de cloro sobre la tabla, la frota con la mano un segundo y la usa de inmediato para picar fruta. Está convencida de que la desinfectó. En realidad, el cloro cayó sobre restos de grasa y carne que lo neutralizaron, no hubo tiempo de contacto y nadie sabe a qué concentración estaba. La tabla quedó oliendo a cloro y con los microorganismos casi intactos. **Limpiar y desinfectar** son dos pasos distintos, en un orden fijo, y la norma exige que estén escritos.',
    },
    objetivos: [
      'Diferenciar limpieza, desinfección y esterilización, y explicar por qué primero se limpia y después se desinfecta.',
      'Aplicar los pasos de un procedimiento de limpieza y desinfección de superficies, utensilios y equipos.',
      'Reconocer lo que el artículo 26 de la Resolución 2674 de 2013 exige que diga por escrito el programa de limpieza y desinfección.',
    ],
    conceptos: [
      { icono: 'Sparkles', termino: 'Limpieza', definicion: 'Retiro de la suciedad visible (grasa, restos de alimentos, polvo) con agua, detergente y acción mecánica. Prepara la superficie para que el desinfectante actúe.' },
      { icono: 'ShieldCheck', termino: 'Desinfección', definicion: 'Reducción de los microorganismos a un nivel seguro con un agente químico autorizado o con calor (agua caliente o vapor), sobre una superficie ya limpia.' },
      { icono: 'Timer', termino: 'Tiempo de contacto', definicion: 'Tiempo que el desinfectante debe permanecer sobre la superficie para actuar, según su ficha técnica. Si se enjuaga antes, no desinfecta.' },
      { icono: 'Percent', termino: 'Concentración de uso', definicion: 'Proporción de producto y agua indicada por el fabricante. Más concentrado no es mejor: puede dejar residuos químicos y dañar superficies.' },
    ],
    mapa: {
      centro: 'Limpieza y desinfección',
      ramas: [
        { titulo: 'Diferencias', icono: 'Split', nodos: ['Limpiar: quitar la suciedad', 'Desinfectar: reducir microorganismos', 'Esterilizar: eliminar toda forma de vida, propio de otros campos'] },
        { titulo: 'Pasos', icono: 'Workflow', nodos: ['Retirar residuos', 'Lavar con detergente y enjuagar', 'Desinfectar con concentración y tiempo', 'Enjuagar si aplica y secar'] },
        { titulo: 'Programa escrito', icono: 'FileText', nodos: ['Agentes y concentraciones', 'Tiempos de contacto', 'Equipos, implementos y periodicidad', 'Registros y responsables'] },
        { titulo: 'Seguridad', icono: 'AlertTriangle', nodos: ['No mezclar productos', 'Envase original y rotulado', 'Lejos de los alimentos'] },
      ],
    },
    secciones: [
      {
        titulo: 'El plan de saneamiento y su primer programa',
        parrafos: [
          'El **artículo 26 de la Resolución 2674 de 2013** exige que todo establecimiento que fabrique, procese, envase, almacene o expenda alimentos tenga un **plan de saneamiento** con objetivos definidos y procedimientos para disminuir los riesgos de contaminación. Debe estar **escrito** y a disposición de la autoridad sanitaria, e incluir como mínimo **procedimientos, cronogramas, registros, listas de chequeo y responsables** de cuatro programas: **limpieza y desinfección**, **desechos sólidos**, **control de plagas** y **abastecimiento de agua potable**. Esta clase trabaja el primero; las dos siguientes, los otros tres.',
          'Sobre limpieza y desinfección, la norma es precisa: los procedimientos deben responder a las necesidades del proceso y del producto, y cada establecimiento debe tener por escrito **los agentes y sustancias que usa, sus concentraciones o formas de uso, los tiempos de contacto, los equipos e implementos** necesarios y la **periodicidad**. Es decir: nadie debería desinfectar «a ojo».',
        ],
      },
      {
        titulo: 'Limpiar no es lo mismo que desinfectar',
        parrafos: [
          '**Limpiar** es retirar la suciedad visible: grasa, restos de comida, polvo, residuos de masa. Se hace con agua, detergente y fricción (cepillo, esponja). **Desinfectar** es reducir los microorganismos a un nivel seguro con un agente químico autorizado o con calor. El orden no se negocia: **primero se limpia y después se desinfecta**, porque la suciedad protege a los microorganismos y gasta el desinfectante antes de que actúe. Un desinfectante sobre una superficie sucia es dinero perdido y una falsa seguridad.',
          'La **esterilización**, que a veces aparece en las mismas búsquedas, elimina toda forma de vida microbiana y es propia de otros campos, como el instrumental quirúrgico o la industria farmacéutica. En una cocina no se esterilizan las superficies: se **limpian y desinfectan** correctamente y con la frecuencia adecuada.',
          'Para restaurantes, el **artículo 35** de la norma agrega que los utensilios se lavan con **agua potable corriente, jabón o detergente y cepillo**, con especial cuidado en las superficies de picado, y que se desinfectan con **agua caliente, vapor o sustancias químicas autorizadas**, sin dejar residuos peligrosos. Si el establecimiento no tiene agua y equipos suficientes para lavar y desinfectar, los utensilios deben ser **desechables** y de un solo uso.',
        ],
      },
      {
        titulo: 'Concentraciones, tiempos y seguridad química',
        parrafos: [
          'La concentración y el tiempo de contacto **se toman de la ficha técnica** del desinfectante que usa tu establecimiento, y deben estar escritos en el procedimiento. Mide el producto con un dosificador o una medida marcada, prepara la dilución en el recipiente indicado y rotúlala con el nombre y la fecha; muchas diluciones pierden eficacia con las horas.',
          'Los productos de limpieza y desinfección son un **peligro químico**. No mezcles productos (por ejemplo, cloro con amoníaco o con ácidos, que liberan gases tóxicos), consérvalos en su **envase original y rotulado**, y guárdalos **lejos de los alimentos**: el artículo 33 prohíbe almacenar sustancias peligrosas en la cocina, en las áreas de preparación o donde se guardan las materias primas. Usa los guantes de limpieza solo para limpiar.',
        ],
      },
    ],
    proceso: {
      titulo: 'Limpieza y desinfección de una superficie de trabajo',
      intro: 'Aplica la concentración y el tiempo de contacto que fije el procedimiento escrito de tu establecimiento.',
      pasos: [
        { titulo: 'Retirar residuos', detalle: 'Quita los restos gruesos de alimentos con una espátula o toalla y deséchalos en la caneca con tapa.', icono: 'Trash2' },
        { titulo: 'Lavar', detalle: 'Aplica agua y detergente y frota con cepillo o esponja hasta retirar la grasa y la suciedad visible.', icono: 'Sparkles' },
        { titulo: 'Enjuagar', detalle: 'Retira el detergente con agua potable.', icono: 'Waves' },
        { titulo: 'Desinfectar', detalle: 'Aplica el desinfectante a la concentración indicada y respeta el tiempo de contacto de su ficha técnica.', icono: 'Timer' },
        { titulo: 'Enjuagar si aplica y secar', detalle: 'Enjuaga solo si el producto lo exige y deja secar al aire o con toalla desechable.', icono: 'Wind' },
        { titulo: 'Registrar', detalle: 'Anota la fecha, la hora, el área y tu nombre en el registro del programa.', icono: 'ClipboardList', evidencia: 'Registro de limpieza y desinfección.' },
      ],
    },
    caso: {
      titulo: 'El desinfectante en la botella de agua',
      contexto: 'En una cocina, para ahorrar tiempo, preparan cada lunes una dilución de desinfectante en una botella de agua reciclada sin rótulo. Cada quien echa «un chorrito» en las superficies y las seca de inmediato con un trapo.',
      pregunta: '¿Cuántos problemas hay y cuál es la corrección?',
      opciones: [
        { texto: 'Ninguno grave: lo importante es que se use desinfectante.', correcta: false, retro: 'Sin concentración conocida, sin tiempo de contacto y en un envase de bebida sin rótulo, el procedimiento no desinfecta y crea un riesgo de intoxicación química.' },
        { texto: 'Varios: dilución sin control ni fecha, envase de bebida sin rótulo, sin tiempo de contacto y secado con trapo. Hay que preparar la dilución según la ficha técnica, en recipiente rotulado, respetar el tiempo de contacto y secar con toalla desechable o al aire.', correcta: true, retro: 'Correcto. El artículo 26 pide por escrito agentes, concentraciones y tiempos de contacto, y el envase de bebida invita a un error grave.' },
        { texto: 'Solo el trapo: basta con cambiarlo por uno limpio.', correcta: false, retro: 'El trapo es un problema, pero no el único: la concentración y el tiempo de contacto son los que determinan si hubo desinfección.' },
      ],
    },
    errores: [
      { error: 'Mezclar productos de limpieza, como cloro con amoníaco.', correccion: 'Nunca mezcles productos; usa cada uno según su ficha técnica y en el orden del procedimiento.' },
      { error: 'Desinfectar sin limpiar primero.', correccion: 'Primero se retira la suciedad y después se desinfecta.' },
      { error: 'Diluir el desinfectante sin medir.', correccion: 'Mide con dosificador según la concentración escrita en el procedimiento.' },
    ],
    comprueba: [
      { pregunta: '¿Cuál es la diferencia entre limpiar y desinfectar?', respuesta: 'Limpiar es retirar la suciedad visible; desinfectar es reducir los microorganismos a un nivel seguro sobre una superficie ya limpia.' },
      { pregunta: '¿Qué debe indicar por escrito el programa de limpieza y desinfección?', respuesta: 'Los agentes y sustancias, sus concentraciones o formas de uso, los tiempos de contacto, los equipos e implementos y la periodicidad.' },
      { pregunta: '¿Cuáles son los cuatro programas del plan de saneamiento?', respuesta: 'Limpieza y desinfección, desechos sólidos, control de plagas y abastecimiento de agua potable.' },
    ],
    resumen: [
      '**Primero se limpia, después se desinfecta**: la suciedad protege a los microorganismos.',
      'El programa escrito fija **agentes, concentraciones, tiempos de contacto, implementos y periodicidad**.',
      'Los químicos van en su **envase original**, rotulados y **lejos de los alimentos**; nunca se mezclan.',
    ],
    referencias: [R.res2674, R.omsCincoClaves],
    keywords: ['limpieza y desinfección', 'qué es limpieza y desinfección', 'diferencia entre limpieza y desinfección', 'limpieza y desinfección de alimentos', 'limpieza y desinfección de cocina', 'limpieza y desinfección de superficies', 'programa de limpieza y desinfección', 'plan de saneamiento resolución 2674'],
  },
  {
    titulo: 'Residuos sólidos y control integrado de plagas',
    unidad: UNIDAD,
    duracion: 40,
    gancho: {
      titulo: 'Los costales contra la pared',
      texto: 'En una panadería aparecen excrementos de roedor detrás de los costales de harina, que están apilados en el piso y pegados a la pared. El dueño llama de inmediato a una empresa para que fumigue. Una semana después, vuelven los rastros. La fumigación mató algunos animales, pero la panadería sigue ofreciendo exactamente lo que una plaga busca: comida al alcance, escondites detrás de los costales, un hueco detrás del horno y una caneca sin tapa en el patio. **Residuos y plagas** van juntos, y la norma pide controlarlos con un enfoque preventivo.',
    },
    objetivos: [
      'Aplicar las prácticas de manejo de residuos sólidos que exigen los artículos 26 y 33 de la Resolución 2674 de 2013.',
      'Explicar qué es el control integral de plagas y por qué las medidas preventivas van antes que los plaguicidas.',
      'Reconocer las señales de plagas y registrar las inspecciones.',
    ],
    conceptos: [
      { icono: 'Trash2', termino: 'Desechos sólidos', definicion: 'Residuos generados en el establecimiento (orgánicos, empaques, desechables) que deben recolectarse, almacenarse y disponerse sin contaminar alimentos, áreas ni ambiente.' },
      { icono: 'Bug', termino: 'Plaga', definicion: 'Animales como roedores, cucarachas, moscas, hormigas o palomas que pueden contaminar los alimentos con microorganismos, excrementos, pelos o restos.' },
      { icono: 'ShieldCheck', termino: 'Control integral de plagas', definicion: 'Combinación armónica de medidas de control, con énfasis en las radicales y preventivas: impedir la entrada, eliminar alimento, agua y refugio, vigilar y solo entonces controlar.' },
    ],
    mapa: {
      centro: 'Residuos y plagas',
      ramas: [
        { titulo: 'Residuos', icono: 'Trash2', nodos: ['Recipientes tapados', 'Retiro frecuente del área', 'Almacenamiento temporal separado', 'Lavado de canecas'] },
        { titulo: 'Prevenir plagas', icono: 'Lock', nodos: ['Mallas, rejillas y puertas que cierren', 'Nada en el piso ni contra la pared', 'Limpieza sin restos de comida'] },
        { titulo: 'Vigilar', icono: 'Eye', nodos: ['Excrementos y roeduras', 'Insectos vivos o muertos', 'Registro de inspecciones'] },
        { titulo: 'Controlar', icono: 'AlertTriangle', nodos: ['Empresa o persona autorizada', 'Sin exponer alimentos', 'Plaguicida como última línea'] },
      ],
    },
    secciones: [
      {
        titulo: 'Residuos sólidos: lo que pide la norma',
        parrafos: [
          'El **numeral 2 del artículo 26 de la Resolución 2674 de 2013** exige contar con la **infraestructura, elementos, áreas, recursos y procedimientos** que garanticen una eficiente recolección, conducción, manejo, almacenamiento interno, clasificación, transporte y disposición final de los desechos sólidos, con el propósito de **evitar la contaminación de los alimentos, las áreas y los equipos, y el deterioro del ambiente**.',
          'Para restaurantes, el **artículo 33** lo baja a la práctica: los residuos sólidos se **remueven con frecuencia** del área de preparación y se disponen de manera que no generen malos olores ni sirvan de refugio y alimento a plagas; debe haber **suficientes recipientes, adecuados y bien ubicados**; y los desperdicios orgánicos se guardan en recipientes de material sanitario, **debidamente tapados, alejados del lugar donde se preparan los alimentos**, y que se **retiran, lavan y desinfectan con frecuencia**.',
          'En el día a día eso significa canecas con **tapa y pedal**, identificadas; bolsas que se cambian **antes de llenarse**; un sitio de **almacenamiento temporal** limpio, cerrado y lejos de los alimentos hasta que pase la recolección; y **lavado de manos** después de manipular residuos. El aceite de cocina usado tampoco va al desagüe: se recoge y se entrega a un gestor autorizado, como disponga tu municipio.',
        ],
      },
      {
        titulo: 'Control integral de plagas: prevenir antes que fumigar',
        parrafos: [
          'El **numeral 3 del artículo 26** pide un **programa de control específico** basado en el **control integral**, es decir, la aplicación armónica de las diferentes medidas de control, **con especial énfasis en las radicales y de orden preventivo**. Dicho de otro modo: fumigar es la última línea, no la primera. Una plaga se instala donde encuentra **entrada, agua, comida y refugio**; si se le quitan esas cuatro cosas, el plaguicida se necesita poco.',
          'Las medidas preventivas son sencillas y constantes: **mallas** en ventanas, **rejillas** en desagües, **puertas** que cierren bien y sin rendijas; alimentos en **recipientes cerrados**; nada **directamente en el piso ni contra la pared** (el artículo 28 exige estibas elevadas al menos 15 cm del piso y separadas 60 cm de las paredes, para poder inspeccionar y limpiar); limpieza que no deje migas ni grasa; reparación de **huecos** en paredes, techos y alrededor de tuberías; y nada de animales en la cocina (el artículo 33 prohíbe su acceso).',
          'La **vigilancia** completa el programa: inspecciones periódicas con lista de chequeo, buscando **excrementos, roeduras, manchas de grasa en las paredes, insectos vivos o muertos, nidos** y empaques dañados, y registrando lo encontrado. Si se necesita control químico, lo hace una **empresa o persona autorizada**, con productos permitidos y **sin exponer los alimentos**, las superficies ni los utensilios; después del tratamiento, las superficies de contacto se limpian y desinfectan antes de usarse.',
        ],
      },
    ],
    proceso: {
      titulo: 'Inspección semanal de plagas',
      pasos: [
        { titulo: 'Recorre con la lista', detalle: 'Revisa bodegas, cocina, zona de residuos, desagües y alrededores siguiendo la lista de chequeo.', icono: 'ClipboardCheck' },
        { titulo: 'Busca señales', detalle: 'Excrementos, roeduras, insectos, manchas de grasa, nidos y empaques mordidos.', icono: 'Search' },
        { titulo: 'Revisa barreras', detalle: 'Mallas rotas, rejillas faltantes, puertas que no cierran, huecos nuevos.', icono: 'Lock' },
        { titulo: 'Corrige y avisa', detalle: 'Repara lo que esté a tu alcance, retira lo contaminado y avisa al responsable del programa.', icono: 'Wrench' },
        { titulo: 'Registra', detalle: 'Anota fecha, hallazgos, acciones y responsable.', icono: 'ClipboardList', evidencia: 'Registro de inspección de plagas.' },
      ],
    },
    caso: {
      titulo: 'Fumigar con todo adentro',
      contexto: 'Un restaurante programa la fumigación para un sábado en la tarde, con el servicio abierto, «para no cerrar». Las bandejas de postres y las salsas quedan en el mesón cubiertas con papel.',
      pregunta: '¿Qué debió hacer?',
      opciones: [
        { texto: 'Nada distinto: el papel protege los alimentos.', correcta: false, retro: 'El papel no evita el contacto con el plaguicida y el servicio abierto expone también a los comensales y al personal.' },
        { texto: 'Programar el control con el establecimiento cerrado, retirar o guardar los alimentos en recipientes cerrados, y limpiar y desinfectar las superficies de contacto antes de reabrir, con una empresa autorizada.', correcta: true, retro: 'Correcto. El plaguicida no debe tocar alimentos, superficies ni utensilios, y el control químico es la última línea de un programa preventivo.' },
        { texto: 'Fumigar solo la bodega y dejar la cocina.', correcta: false, retro: 'Las plagas se mueven entre áreas. El programa debe cubrir todo el establecimiento, con medidas preventivas en cada zona.' },
      ],
    },
    errores: [
      { error: 'Dejar la caneca destapada junto a la mesa de preparación.', correccion: 'Canecas con tapa, alejadas del área de preparación y vaciadas con frecuencia.' },
      { error: 'Fumigar con los alimentos expuestos.', correccion: 'El control químico se hace sin alimentos expuestos y por personal autorizado.' },
      { error: 'Apoyar costales y cajas directamente en el piso o contra la pared.', correccion: 'Usa estibas elevadas al menos 15 cm del piso y separadas 60 cm de las paredes (art. 28).' },
    ],
    comprueba: [
      { pregunta: '¿Qué significa control integral de plagas?', respuesta: 'Aplicar de forma armónica varias medidas de control, con énfasis en las radicales y preventivas, y dejar el plaguicida como última línea.' },
      { pregunta: '¿Cómo deben estar los recipientes de desperdicios orgánicos en un restaurante?', respuesta: 'De material sanitario, tapados, alejados del lugar de preparación y retirados, lavados y desinfectados con frecuencia.' },
      { pregunta: 'Nombra tres señales de plagas.', respuesta: 'Excrementos, roeduras, insectos vivos o muertos, manchas de grasa en paredes, nidos o empaques mordidos.' },
    ],
    resumen: [
      'Los **residuos** se recogen en recipientes **tapados**, se retiran con frecuencia y se almacenan **lejos de los alimentos**.',
      'Las **plagas** se controlan quitándoles **entrada, agua, comida y refugio**; el plaguicida es la **última línea**.',
      'Todo se **inspecciona y se registra** dentro del plan de saneamiento.',
    ],
    referencias: [R.res2674, R.omsCincoClaves],
    keywords: ['control integrado de plagas', 'manejo de residuos sólidos en restaurantes', 'programa de control de plagas', 'plan de saneamiento resolución 2674', 'residuos sólidos manipulación de alimentos'],
  },
  {
    titulo: 'Agua potable y materias primas seguras',
    unidad: UNIDAD,
    duracion: 40,
    gancho: {
      titulo: 'El hielo sin rótulo',
      texto: 'Un puesto de jugos naturales en un centro comercial compra la fruta en la plaza, la lava rápido y usa hielo de una bolsa sin rótulo que trae un vendedor. El agua del tanque nadie sabe cuándo se lavó. Los jugos son frescos y deliciosos, pero cada vaso lleva tres posibles fuentes de peligro: la fruta mal lavada, el hielo de origen desconocido y el agua del tanque. El agua es un ingrediente aunque no se vea. La quinta clave de la OMS es **usar agua y materias primas seguras**.',
    },
    objetivos: [
      'Explicar por qué el agua y las materias primas son fuentes de peligros biológicos y químicos.',
      'Identificar lo que el programa de abastecimiento de agua potable debe documentar según la Resolución 2674 de 2013.',
      'Aplicar criterios para elegir materias primas seguras y para lavar y desinfectar frutas y verduras.',
    ],
    conceptos: [
      { icono: 'Droplets', termino: 'Agua potable', definicion: 'Agua que cumple los requisitos fisicoquímicos y microbiológicos de la normatividad vigente para consumo humano. En la cocina se usa para beber, preparar, hacer hielo, lavar alimentos y utensilios y lavarse las manos.' },
      { icono: 'Container', termino: 'Programa de abastecimiento de agua', definicion: 'Cuarto programa del plan de saneamiento: documenta la fuente, los tratamientos, el tanque, la distribución, la limpieza y desinfección de redes y tanques, y los controles con sus registros.' },
      { icono: 'PackageCheck', termino: 'Materia prima segura', definicion: 'Alimento o insumo de origen identificado, con rótulo y registro, permiso o notificación sanitaria cuando aplica, dentro de su vida útil y en buen estado.' },
    ],
    mapa: {
      centro: 'Agua y materias primas',
      ramas: [
        { titulo: 'Usos del agua', icono: 'Droplets', nodos: ['Beber y preparar bebidas', 'Hacer hielo', 'Lavar alimentos, utensilios y manos'] },
        { titulo: 'Programa de agua', icono: 'Container', nodos: ['Fuente y tratamientos', 'Tanque: diseño, capacidad, limpieza', 'Controles fisicoquímicos y microbiológicos', 'Registros'] },
        { titulo: 'Materias primas', icono: 'PackageCheck', nodos: ['Proveedor identificado', 'Rótulo y vida útil', 'Ficha técnica disponible'] },
        { titulo: 'Frutas y verduras', icono: 'Leaf', nodos: ['Lavar con agua potable corriente', 'Desinfectar con sustancias autorizadas', 'Especial cuidado si se comen crudas'] },
      ],
    },
    secciones: [
      {
        titulo: 'El agua es un ingrediente',
        parrafos: [
          'La OMS recuerda que el agua, incluido el **hielo**, puede estar contaminada con microorganismos y sustancias químicas peligrosas, y que se necesita agua segura para **lavar frutas y verduras, agregarla a los alimentos, preparar bebidas, hacer hielo, limpiar utensilios y lavarse las manos**. Su nota sobre agua para consumo humano explica que el agua contaminada y el saneamiento deficiente contribuyen a la transmisión de enfermedades como el cólera, otras enfermedades diarreicas, la disentería, la hepatitis A y la fiebre tifoidea. Un hielo hecho con agua no potable contamina una bebida que, por lo demás, era segura.',
          'El **numeral 4 del artículo 26 de la Resolución 2674 de 2013** convierte esto en un programa del plan de saneamiento. Todo establecimiento debe tener **documentado** su abastecimiento de agua, con la **fuente** de captación o suministro, los **tratamientos** realizados, el manejo, el diseño y la capacidad del **tanque** de almacenamiento, la distribución, el **mantenimiento, limpieza y desinfección de redes y tanques**, los **controles** que garantizan los requisitos fisicoquímicos y microbiológicos de la normatividad vigente y los **registros** que lo soportan. Además, el artículo 32 exige que los restaurantes dispongan de **suficiente agua potable**.',
          'En la práctica: el tanque se mantiene **tapado**, se **lava y desinfecta** con la frecuencia que fije el programa y se registra; se conservan los **resultados de los análisis** del agua; y si el agua no viene de un acueducto confiable, el programa debe definir cómo se trata y se controla. El hielo se compra a un **proveedor identificado**, con rótulo, o se fabrica con agua potable en una máquina limpia.',
        ],
      },
      {
        titulo: 'Materias primas seguras',
        parrafos: [
          'La inocuidad de un plato no puede ser mejor que la de sus ingredientes. El **artículo 16** de la norma exige que las materias primas se reciban en condiciones que eviten su contaminación, que estén **identificadas** según la reglamentación de rotulado, que cada materia prima tenga una **ficha técnica** disponible para la autoridad, y que se **inspeccionen antes de usarse**. Y deja clara la responsabilidad: garantizar la calidad e inocuidad de las materias primas corresponde al propietario del establecimiento.',
          'Elige **proveedores confiables**, que puedas identificar y a quienes puedas exigir; compra productos con **registro, permiso o notificación sanitaria** cuando aplique; no uses alimentos **vencidos**, con empaques dañados o hinchados, ni de origen desconocido. En la clase 5.1 verás cómo revisar un pedido en la recepción.',
        ],
      },
      {
        titulo: 'Frutas y verduras',
        parrafos: [
          'Las frutas y las verduras pueden traer tierra, restos de abono, plaguicidas y microorganismos, y muchas se comen **crudas**. Por eso el **artículo 35** de la Resolución 2674 exige que los alimentos crudos que se usan en la preparación, como hortalizas, frutas, carnes y productos de la pesca, se **laven con agua potable corriente** antes de prepararse (numeral 2), y que las hortalizas y frutas que se consumen se sometan a **lavado y desinfección con sustancias autorizadas** por el Ministerio de Salud y Protección Social (numeral 3).',
          'El orden es el mismo de cualquier desinfección: **primero se lava** con agua potable corriente, frotando y retirando hojas externas, tierra y partes dañadas; **después se desinfecta** con el producto autorizado, a la concentración y el tiempo que indique su rótulo; y se escurre en un recipiente limpio, lejos de los alimentos crudos de origen animal.',
        ],
      },
    ],
    caso: {
      titulo: 'El tanque de la cafetería',
      contexto: 'En la visita de la secretaría de salud a una cafetería escolar, el administrador explica que el tanque de agua «se lava cuando se ve sucio». No hay registros, no saben cuándo fue el último lavado y nunca se ha analizado el agua.',
      pregunta: '¿Qué le falta al establecimiento?',
      opciones: [
        { texto: 'Nada, si el agua viene del acueducto municipal.', correcta: false, retro: 'El agua del acueducto puede contaminarse en el tanque y las redes del establecimiento; por eso la norma pide documentar su mantenimiento, limpieza y desinfección.' },
        { texto: 'Un programa de abastecimiento de agua documentado: fuente, tanque, frecuencia de lavado y desinfección, controles y registros.', correcta: true, retro: 'Correcto. Es lo que exige el numeral 4 del artículo 26. Lavar «cuando se ve sucio» no es un programa: no tiene frecuencia, responsable ni evidencia.' },
        { texto: 'Solo comprar agua en botellón para que los estudiantes beban.', correcta: false, retro: 'El agua del tanque se sigue usando para preparar, lavar alimentos, utensilios y manos. El programa debe cubrir todos esos usos.' },
      ],
    },
    errores: [
      { error: 'Hacer hielo con agua que no es potable.', correccion: 'El hielo se fabrica con agua potable o se compra a un proveedor identificado y con rótulo.' },
      { error: 'Comprar materias primas sin rótulo ni proveedor identificado.', correccion: 'Exige rótulo, vida útil y, cuando aplica, registro, permiso o notificación sanitaria.' },
      { error: 'Lavar el tanque sin dejar registro.', correccion: 'Registra la fecha, el procedimiento y el responsable de cada lavado y desinfección.' },
    ],
    comprueba: [
      { pregunta: '¿Para qué usos en la cocina se necesita agua potable?', respuesta: 'Para beber, preparar alimentos y bebidas, hacer hielo, lavar frutas, verduras y utensilios, y lavarse las manos.' },
      { pregunta: '¿Qué debe documentar el programa de agua potable?', respuesta: 'La fuente, los tratamientos, el tanque, la distribución, el mantenimiento y la limpieza y desinfección de redes y tanques, los controles y sus registros.' },
      { pregunta: '¿Cómo deben prepararse las frutas y verduras que se consumen?', respuesta: 'Lavándolas con agua potable corriente y desinfectándolas con sustancias autorizadas por el Ministerio de Salud y Protección Social.' },
    ],
    resumen: [
      'El **agua** y el **hielo** son ingredientes: deben ser **potables** y su abastecimiento debe estar **documentado**.',
      'Las **materias primas** vienen de proveedores identificados, con **rótulo** y **ficha técnica**.',
      'Las **frutas y verduras** se **lavan** con agua potable corriente y se **desinfectan** con sustancias autorizadas.',
    ],
    referencias: [R.res2674, R.omsCincoClaves, R.omsAgua],
    keywords: ['agua potable en manipulación de alimentos', 'use agua y materias primas seguras', 'programa de agua potable resolución 2674', 'lavado y desinfección de frutas y verduras', 'materias primas seguras', 'quinta clave de la oms'],
  },
];
