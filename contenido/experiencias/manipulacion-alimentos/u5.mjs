/**
 * Unidad 5. Recepción, almacenamiento y registros (3 clases).
 */
import { R } from './refs.mjs';

const UNIDAD = 'Unidad 5. Recepción, almacenamiento y registros';

export default [
  {
    titulo: 'Recepción de materias primas',
    unidad: UNIDAD,
    duracion: 40,
    gancho: {
      titulo: 'El pescado de las once',
      texto: 'A las 11:00 a. m. llega a un restaurante el pedido de pescado para el almuerzo. Viene en una caja de icopor sin hielo, el proveedor tiene prisa y el cocinero necesita el pescado ya. La auxiliar mete el termómetro: el pescado está muy por encima de la temperatura de refrigeración. Recibirlo «para no quedarse sin almuerzo» habría puesto en riesgo a todos los clientes del día. Lo rechaza, lo registra y llama al proveedor. La **recepción** es el primer punto de control de la cocina: lo que entra mal, contamina todo lo que toca.',
    },
    objetivos: [
      'Aplicar los criterios de inspección de una materia prima en la recepción: rótulo, vida útil, empaque, temperatura, características y transporte.',
      'Decidir cuándo aceptar y cuándo rechazar un producto, y cómo registrarlo.',
      'Relacionar la recepción con los requisitos de los artículos 16 y 35 de la Resolución 2674 de 2013.',
    ],
    conceptos: [
      { icono: 'Truck', termino: 'Recepción', definicion: 'Momento en que la materia prima entra al establecimiento y se inspecciona antes de aceptarla. Es el primer punto de control de la inocuidad.' },
      { icono: 'Tag', termino: 'Rótulo', definicion: 'Información del empaque que identifica el producto: nombre, fabricante, lote, fecha de vencimiento, condiciones de conservación y registro, permiso o notificación sanitaria cuando aplica. Sin rótulo no hay trazabilidad.' },
      { icono: 'FileText', termino: 'Ficha técnica', definicion: 'Documento del proveedor que describe la materia prima y sus especificaciones. La Resolución 2674 exige que cada materia prima la tenga disponible para la autoridad.' },
      { icono: 'XCircle', termino: 'Rechazo', definicion: 'Decisión de no aceptar un producto que no cumple los criterios, con registro de la causa y aviso al proveedor.' },
    ],
    mapa: {
      centro: 'Recepción',
      ramas: [
        { titulo: 'Documentos', icono: 'FileText', nodos: ['Rótulo completo', 'Fecha de vencimiento', 'Registro o notificación sanitaria si aplica'] },
        { titulo: 'Producto', icono: 'Package', nodos: ['Empaque íntegro y limpio', 'Color, olor y textura propios', 'Sin señales de plagas'] },
        { titulo: 'Temperatura', icono: 'Thermometer', nodos: ['Refrigerados fríos', 'Congelados duros', 'Medir con termómetro y registrar'] },
        { titulo: 'Decisión', icono: 'CheckCircle2', nodos: ['Aceptar y guardar primero lo frío', 'Rechazar y registrar', 'Avisar al proveedor'] },
      ],
    },
    secciones: [
      {
        titulo: 'Lo que exige la norma en la recepción',
        parrafos: [
          'El **artículo 16 de la Resolución 2674 de 2013** establece que la recepción de materias primas debe hacerse en condiciones que **eviten su contaminación, alteración y daños físicos**, y que las materias primas deben estar **debidamente identificadas** de conformidad con la reglamentación de rotulado (la norma cita la Resolución 5109 de 2005 o las que la modifiquen o sustituyan). Exige también que cada materia prima tenga una **ficha técnica** y que se **inspeccione antes de usarse**, con análisis de laboratorio cuando se requiera.',
          'Para restaurantes, el **artículo 35** agrega que el recibo de insumos e ingredientes se hace en un **lugar limpio y protegido de la contaminación ambiental**, y que se almacenan en recipientes adecuados. Nada de recibir el pedido sobre el andén o dejar las cajas en el piso del patio mientras se termina otra tarea.',
        ],
      },
      {
        titulo: 'Qué revisar en cada pedido',
        parrafos: [
          '**Rótulo**: nombre del producto, fabricante, lote, fecha de vencimiento y condiciones de conservación; en los alimentos empacados, el registro, permiso o notificación sanitaria cuando aplica. **Vida útil**: no recibas productos vencidos ni tan próximos a vencer que no alcances a usarlos. **Empaque**: íntegro, limpio, sin roturas, abolladuras graves en latas, hinchazones ni fugas. Una lata hinchada se rechaza siempre.',
          '**Temperatura**: los refrigerados deben llegar **fríos** y los congelados, **duros**, sin señales de haberse descongelado y vuelto a congelar (cristales grandes de hielo, líquido congelado en el fondo, bloques deformados). Mide con termómetro y **registra** la lectura. **Características**: color, olor y textura propios del alimento; el pescado fresco, por ejemplo, tiene ojos brillantes, agallas rojas y carne firme. **Transporte**: vehículo limpio, sin mezclar alimentos con productos químicos y con la cadena de frío que el producto requiere.',
          'Revisa **antes de firmar**. Firmar el recibido sin abrir las cajas es aceptar lo que venga, y después es difícil demostrar que el problema venía del proveedor.',
        ],
      },
      {
        titulo: 'Aceptar, rechazar y guardar',
        parrafos: [
          'Rechaza el producto si llega **vencido, sin rótulo, con el empaque roto o hinchado, fuera de temperatura**, con señales de **deterioro** o de **plagas**. Registra el rechazo con la fecha, el producto, la causa y quién lo decidió, y avisa al proveedor. Un buen registro de rechazos sirve para evaluar proveedores y para demostrarle a la autoridad que la recepción funciona.',
          'Una vez aceptado, guarda **primero los congelados y los refrigerados**: cada minuto fuera del frío suma tiempo en la zona de peligro. Después, los productos secos. Retira los empaques externos sucios (cajas de cartón del transporte) antes de entrar a la bodega o a la cocina, y rotula lo que se trasvasa. La materia prima y el producto terminado ocupan espacios separados, como pide el artículo 16.',
        ],
      },
    ],
    proceso: {
      titulo: 'Recepción de un pedido refrigerado',
      pasos: [
        { titulo: 'Prepara', detalle: 'Ten listo el termómetro limpio, el formato de recepción y el espacio en la nevera antes de que llegue el proveedor.', icono: 'ClipboardList' },
        { titulo: 'Revisa el vehículo', detalle: 'Limpio, con frío si el producto lo requiere y sin químicos junto a los alimentos.', icono: 'Truck' },
        { titulo: 'Inspecciona', detalle: 'Rótulo, vencimiento, empaque, características y temperatura de cada producto.', icono: 'Search' },
        { titulo: 'Decide', detalle: 'Acepta lo que cumple; rechaza lo que no y avisa al proveedor.', icono: 'CheckCircle2' },
        { titulo: 'Guarda y registra', detalle: 'Lleva de inmediato los productos fríos a refrigeración y diligencia el formato con temperaturas y novedades.', icono: 'Snowflake', evidencia: 'Formato de recepción de materias primas.' },
      ],
    },
    caso: {
      titulo: 'El proveedor de confianza',
      contexto: 'Un proveedor que trabaja con la cafetería hace años entrega quesos y jamones en bolsas sin rótulo, porque «los corta en su bodega para dar mejor precio». Siempre han estado bien y es más barato que la marca empacada.',
      pregunta: '¿Qué debe hacer la cafetería?',
      opciones: [
        { texto: 'Seguir recibiendo: la confianza en el proveedor reemplaza el rótulo.', correcta: false, retro: 'Sin rótulo no hay identificación, lote ni fecha de vencimiento, y la Resolución 2674 exige que las materias primas estén debidamente identificadas.' },
        { texto: 'Exigir producto identificado y rotulado, con ficha técnica y condiciones de conservación; si no puede cumplir, cambiar de proveedor.', correcta: true, retro: 'Correcto. La identificación es la base de la trazabilidad: si hay un problema, permite saber qué lote fue y retirarlo.' },
        { texto: 'Rotular las bolsas en la cafetería con la fecha de llegada.', correcta: false, retro: 'Rotular lo que se trasvasa dentro del establecimiento es una buena práctica, pero no reemplaza la identificación del producto que exige la recepción.' },
      ],
    },
    errores: [
      { error: 'Firmar el recibido sin abrir las cajas.', correccion: 'Inspecciona antes de firmar: rótulo, vencimiento, empaque, temperatura y características.' },
      { error: 'Dejar el pedido en la puerta mientras se termina otra tarea.', correccion: 'Recibe en un lugar limpio y protegido y guarda primero lo refrigerado y congelado.' },
      { error: 'Aceptar productos sin rótulo porque el proveedor es conocido.', correccion: 'Exige productos identificados; sin rótulo no hay trazabilidad.' },
    ],
    comprueba: [
      { pregunta: '¿Qué revisas en el rótulo de una materia prima?', respuesta: 'Nombre del producto, fabricante, lote, fecha de vencimiento, condiciones de conservación y, cuando aplica, registro, permiso o notificación sanitaria.' },
      { pregunta: '¿Cuándo debes rechazar un producto?', respuesta: 'Si llega vencido, sin rótulo, con el empaque roto o hinchado, fuera de temperatura o con señales de deterioro o plagas.' },
      { pregunta: '¿Qué se guarda primero después de recibir?', respuesta: 'Los congelados y los refrigerados, para no prolongar su tiempo fuera del frío.' },
    ],
    resumen: [
      'La **recepción** es el primer punto de control: lo que entra mal, contamina lo demás.',
      'Revisa **rótulo, vida útil, empaque, temperatura, características y transporte** antes de firmar.',
      '**Rechaza y registra** lo que no cumple; guarda **primero lo frío**.',
    ],
    referencias: [R.res2674, R.omsCincoClaves],
    keywords: ['recepción de materias primas', 'qué es la recepción de materias primas', 'recepción de materias primas en un restaurante', 'recepción de materias primas en cocina', 'formato recepción de materias primas', 'control de recepción de materias primas', 'recepción y almacenamiento de materias primas'],
  },
  {
    titulo: 'Almacenamiento seco, refrigerado y congelado',
    unidad: UNIDAD,
    duracion: 40,
    gancho: {
      titulo: 'El desinfectante junto a las gaseosas',
      texto: 'En la tienda de un colegio, alguien guarda desinfectante diluido en una botella de gaseosa vacía, en el mismo estante de las bebidas. En la bodega, los bultos de azúcar están en el piso contra la pared y las cajas nuevas de galletas quedaron delante de las viejas, que se vencieron. En la nevera, el yogur comparte bandeja con carne cruda. Ninguno de esos errores se ve como una emergencia, hasta que un niño toma de la botella equivocada. Un buen **almacenamiento** evita la contaminación, el deterioro y las pérdidas, y la norma tiene reglas muy concretas para lograrlo.',
    },
    objetivos: [
      'Aplicar los principios generales de almacenamiento de la Resolución 2674 de 2013: rotación, orden, separación de piso y paredes, identificación y registros.',
      'Organizar el almacenamiento seco, refrigerado y congelado según el tipo de alimento.',
      'Prevenir el almacenamiento conjunto de alimentos y sustancias químicas.',
    ],
    conceptos: [
      { icono: 'Repeat', termino: 'PEPS', definicion: 'Primero en entrar, primero en salir: control de rotación que la norma exige para que lo que llegó antes se use antes.' },
      { icono: 'Boxes', termino: 'Estibas', definicion: 'Plataformas o tarimas limpias y en buen estado que mantienen los productos elevados al menos 15 cm del piso y, en pilas, separados 60 cm de las paredes.' },
      { icono: 'Snowflake', termino: 'Almacenamiento en frío', definicion: 'Refrigeración por debajo de 5 °C, según la OMS, y congelación a -18 °C o menos, según la Resolución 2674, con control y registro de temperatura.' },
      { icono: 'Archive', termino: 'Área de productos vencidos o devueltos', definicion: 'Lugar exclusivo e identificado para lo vencido o devuelto, con libro de registro. Esos productos nunca se reprocesan para consumo humano.' },
    ],
    mapa: {
      centro: 'Almacenamiento',
      ramas: [
        { titulo: 'Principios', icono: 'Repeat', nodos: ['PEPS', 'Todo identificado y con registro', 'Solo actividades de almacenamiento'] },
        { titulo: 'Seco', icono: 'Warehouse', nodos: ['Fresco, seco, ventilado y limpio', 'Estibas a 15 cm del piso', 'Pilas a 60 cm de las paredes'] },
        { titulo: 'Frío', icono: 'Snowflake', nodos: ['Refrigerar por debajo de 5 °C', 'Congelar a -18 °C o menos', 'Crudos abajo, listos arriba'] },
        { titulo: 'Separar', icono: 'Split', nodos: ['Químicos fuera de la cocina y la bodega', 'Vencidos en área exclusiva', 'Materia prima y producto terminado aparte'] },
      ],
    },
    secciones: [
      {
        titulo: 'Los principios del artículo 28',
        parrafos: [
          'El **artículo 28 de la Resolución 2674 de 2013** fija las condiciones de almacenamiento. Pide llevar un **control de primeras entradas y primeras salidas (PEPS)** para garantizar la rotación, y dar salida periódica a productos inútiles, en desuso, obsoletos o fuera de especificaciones, que son focos de contaminación. Pide **identificar claramente** los insumos, materias primas y productos terminados, y llevar **registros** para conocer su uso, procedencia, calidad y tiempo de vida.',
          'El mismo artículo exige almacenar **ordenadamente en pilas o estibas con una separación mínima de 60 centímetros de las paredes perimetrales**, sobre palés o tarimas limpias y en buen estado, **elevadas del piso por lo menos 15 centímetros**, para permitir la inspección, la limpieza y el control de plagas. Y prohíbe hacer en los sitios de almacenamiento **actividades diferentes** al almacenamiento.',
          'Para lo **vencido o devuelto**, la norma exige un **área o depósito exclusivo**, claramente identificado, con un **libro de registro** de fechas, cantidades, salidas y destino final. Esos productos **en ningún caso pueden reprocesarse** para elaborar alimentos para consumo humano.',
        ],
      },
      {
        titulo: 'Seco, refrigerado y congelado',
        parrafos: [
          'El **almacenamiento seco** (granos, harinas, azúcar, enlatados, pastas) requiere un lugar **fresco, seco, ventilado, limpio y protegido de plagas**, con los productos en recipientes cerrados o en su empaque original íntegro y sobre estibas. Revisa granos y harinas antes de usarlos: gorgojos, telarañas o humedad son motivo de descarte.',
          'En **refrigeración**, la OMS recomienda mantener los alimentos **por debajo de 5 °C**. Organiza la nevera con los **crudos abajo** y los **listos para consumo arriba**, todo **tapado y rotulado** con la fecha de apertura o preparación, y no la llenes hasta el tope: la norma pide tener en cuenta la **circulación del aire**. El artículo 35 recuerda que los perecederos (lácteos, carnes, productos de la pesca) no se almacenan junto con preparados listos para el consumo.',
          'En **congelación**, la Resolución 2674 exige **-18 °C o menos**. Mantén los congelados **duros**, bien empacados para evitar quemaduras por frío, y rotulados. Recuerda que lo descongelado **no se vuelve a congelar** (art. 16, num. 5). En los equipos de frío se lleva **control de temperatura**, y los dispositivos de registro se inspeccionan y se verifica su exactitud a intervalos regulares.',
        ],
      },
      {
        titulo: 'Los químicos, siempre aparte',
        parrafos: [
          'Los productos de limpieza, desinfección y control de plagas son un peligro químico. El **artículo 33** prohíbe almacenar **sustancias peligrosas en la cocina, en las áreas de preparación o donde se guardan las materias primas**. Guárdalos en un lugar **separado**, en su **envase original y rotulado**, y nunca en envases de alimentos o bebidas: una botella de gaseosa con desinfectante es una intoxicación esperando a ocurrir.',
          'Lo mismo aplica a los objetos personales: el bolso, la chaqueta o los medicamentos del personal no van en la bodega ni en la nevera de los alimentos, sino en el lugar destinado para ello.',
        ],
      },
    ],
    caso: {
      titulo: 'La bodega del casino',
      contexto: 'En el casino de alimentación de una empresa, la bodega seca tiene los bultos de arroz en el piso, contra la pared, y las cajas nuevas de enlatados delante de las anteriores. En un rincón hay productos vencidos mezclados con los buenos y una caneca de desengrasante.',
      pregunta: '¿Cuál es la corrección completa?',
      opciones: [
        { texto: 'Barrer la bodega y botar los vencidos.', correcta: false, retro: 'Ayuda, pero no resuelve la rotación, la separación del piso y las paredes ni la presencia del químico.' },
        { texto: 'Subir los bultos a estibas a 15 cm del piso y a 60 cm de las paredes, aplicar PEPS, retirar el desengrasante a su lugar separado y llevar los vencidos a un área exclusiva con registro hasta su disposición.', correcta: true, retro: 'Correcto. Son los requisitos del artículo 28 y la prohibición del artículo 33 sobre sustancias peligrosas en las áreas de almacenamiento.' },
        { texto: 'Reprocesar los enlatados vencidos en las sopas de la semana para no perderlos.', correcta: false, retro: 'La norma prohíbe en cualquier caso reprocesar productos vencidos para consumo humano.' },
      ],
    },
    errores: [
      { error: 'Guardar químicos en envases de alimentos o bebidas.', correccion: 'Químicos en su envase original, rotulados y en un lugar separado de los alimentos.' },
      { error: 'Poner lo nuevo delante de lo antiguo.', correccion: 'Aplica PEPS: lo que llegó primero sale primero.' },
      { error: 'Volver a congelar algo descongelado sin cocinarlo.', correccion: 'Lo descongelado no se recongela; se cocina y, si sobra, se maneja como alimento cocido.' },
    ],
    comprueba: [
      { pregunta: '¿A qué distancia del piso y de las paredes se almacenan las estibas?', respuesta: 'Elevadas al menos 15 cm del piso y, en pilas, separadas mínimo 60 cm de las paredes perimetrales (art. 28).' },
      { pregunta: '¿A qué temperatura se refrigera y se congela?', respuesta: 'Refrigeración por debajo de 5 °C (OMS) y congelación a -18 °C o menos (Resolución 2674).' },
      { pregunta: '¿Qué se hace con los productos vencidos?', respuesta: 'Se guardan en un área exclusiva e identificada, con libro de registro, hasta su destino final; nunca se reprocesan para consumo humano.' },
    ],
    resumen: [
      '**PEPS**, identificación y registros: lo que entra primero sale primero.',
      'Estibas a **15 cm del piso** y **60 cm de las paredes**; frío **por debajo de 5 °C** y congelación a **-18 °C o menos**.',
      '**Químicos** fuera de cocina y bodega; **vencidos** en área exclusiva y **nunca** reprocesados.',
    ],
    referencias: [R.res2674, R.omsCincoClaves],
    keywords: ['almacenamiento seco refrigerado y congelado', 'guía de almacenamiento seco refrigerado y congelado', 'almacenamiento de alimentos resolución 2674', 'método peps alimentos', 'temperatura de congelación -18', 'almacenamiento de materias primas'],
  },
  {
    titulo: 'Registros, autocontrol y caso integrador',
    unidad: UNIDAD,
    duracion: 40,
    gancho: {
      titulo: 'La planilla perfecta',
      texto: 'En un restaurante, la planilla de temperaturas de la nevera tiene la misma letra, el mismo lapicero y la misma temperatura, 4 °C, en los treinta días del mes. La inspectora pregunta quién la diligencia y a qué hora. Silencio. La planilla se llena cada viernes «para tenerla al día». Esa planilla no prueba nada; al contrario, demuestra que nadie vigila la nevera. Los **registros** existen para que el control sea real: medir, anotar en el momento y reaccionar cuando algo se sale del límite. Esta clase cierra el curso con el **autocontrol** y un caso que integra todo lo aprendido.',
    },
    objetivos: [
      'Explicar qué es el autocontrol del manipulador según el parágrafo 2 del artículo 13 de la Resolución 2674 de 2013.',
      'Diligenciar registros válidos como evidencia y actuar cuando un control se sale del límite.',
      'Integrar en un caso real las prácticas de salud, recepción, temperaturas, saneamiento y registros.',
    ],
    conceptos: [
      { icono: 'Gauge', termino: 'Punto de control', definicion: 'Etapa del proceso a cargo del manipulador donde se vigila un parámetro (temperatura, tiempo, concentración, limpieza) para prevenir un peligro.' },
      { icono: 'Ruler', termino: 'Límite', definicion: 'Valor que separa lo aceptable de lo inaceptable en un punto de control, por ejemplo, la nevera por debajo de 5 °C o la cocción a 70 °C en el centro.' },
      { icono: 'RefreshCw', termino: 'Acción correctiva', definicion: 'Lo que se hace cuando un punto de control se sale del límite: corregir, decidir qué pasa con el alimento, registrar y avisar.' },
      { icono: 'ClipboardList', termino: 'Registro', definicion: 'Evidencia escrita, diligenciada en el momento, con datos reales, fecha, hora y firma, de que un control se hizo.' },
    ],
    mapa: {
      centro: 'Autocontrol',
      ramas: [
        { titulo: 'Vigilar', icono: 'Eye', nodos: ['Conocer los puntos a tu cargo', 'Medir con instrumentos confiables', 'Con la frecuencia definida'] },
        { titulo: 'Registrar', icono: 'ClipboardList', nodos: ['En el momento', 'Datos reales', 'Fecha, hora y firma'] },
        { titulo: 'Corregir', icono: 'RefreshCw', nodos: ['Acción inmediata', 'Decidir sobre el alimento', 'Avisar al supervisor'] },
        { titulo: 'Registros típicos', icono: 'Files', nodos: ['Temperaturas y cocción', 'Recepción y rechazos', 'Limpieza, plagas, agua y capacitación'] },
      ],
    },
    secciones: [
      {
        titulo: 'El autocontrol que pide la norma',
        parrafos: [
          'El **parágrafo 2 del artículo 13 de la Resolución 2674 de 2013** dice que el manipulador de alimentos debe ser entrenado para **comprender y manejar el control de los puntos del proceso que están bajo su responsabilidad** y la importancia de su **vigilancia o monitoreo**, y que además debe **conocer los límites** de esos puntos y las **acciones correctivas** cuando haya desviaciones. Eso es el **autocontrol**: no esperar a que el supervisor o la inspectora encuentren el problema, sino vigilar, registrar y corregir desde el propio puesto.',
          'Los puntos de control más comunes en una cocina son los que has estudiado en el curso: la **temperatura** de neveras, congeladores y equipos calientes; la **cocción** a 70 °C; el **tiempo** a temperatura ambiente; la **recepción** de materias primas; la **concentración** de los desinfectantes; y la **limpieza** de áreas y equipos. Para cada uno, tu empresa debe definir el límite, la frecuencia de vigilancia, el registro y la acción correctiva.',
        ],
      },
      {
        titulo: 'Registros que sirven como evidencia',
        parrafos: [
          'El plan de saneamiento (art. 26) exige **registros** y **listas de chequeo** de sus cuatro programas; el almacenamiento (art. 28) exige registros de uso, procedencia y vida de los productos, y el **control de temperatura** de los equipos de frío; y la capacitación (arts. 12 y 13) se demuestra con evidencias. Los registros que suelen llevarse son: temperaturas de neveras, congeladores y baños de María; control de cocción; recepción y rechazos; limpieza y desinfección; inspección de plagas; lavado de tanques y análisis del agua; novedades de salud del personal; y capacitación, con asistencia, temas y horas.',
          'Un registro vale si se diligencia **en el momento**, con **datos reales**, con **fecha, hora y firma** de quien hizo el control. Llenarlo al final del día o de la semana «de memoria» no sirve como evidencia y, si la autoridad lo detecta, pone en duda todo el sistema. Si te equivocas, tacha con una línea que deje leer el dato anterior, escribe el correcto y firma; no uses corrector ni arranques hojas. Un registro con una desviación bien manejada vale más que una planilla perfecta e imposible.',
        ],
      },
      {
        titulo: 'Qué hacer cuando algo se sale del límite',
        parrafos: [
          'Cuando un control se sale del límite, sigue cuatro pasos. **Corrige de inmediato**: por ejemplo, traslada los alimentos a otra nevera que sí cumpla o sigue cocinando la tanda. **Decide qué pasa con el alimento afectado** junto con tu supervisor: usarlo, reprocesarlo cuando sea seguro (como continuar una cocción) o desecharlo, según el tiempo y la temperatura a la que estuvo expuesto. **Registra** la desviación y la acción tomada. **Avisa** a tu supervisor para que se corrija la causa: reparar el equipo, ajustar el procedimiento o reforzar la capacitación.',
        ],
      },
      {
        titulo: 'Caso integrador',
        parrafos: [
          'Eres el manipulador encargado del turno de la mañana en el servicio de alimentación de una clínica. A las 6:30 a. m. encuentras cuatro situaciones a la vez: un compañero llega con diarrea desde la noche; la nevera de lácteos y postres marca 9 °C; llega el pedido de pollo y el proveedor tiene prisa; y la caneca de la cocina está destapada junto a la mesa donde se arman los desayunos.',
          'La respuesta guía, aplicando el curso: el compañero **informa** y pasa a tareas sin contacto con alimentos o va a valoración (art. 11); los alimentos de la nevera de lácteos **se trasladan** a otra que cumpla, se **registra** la desviación y el supervisor decide con criterio qué productos se desechan según el tiempo fuera de rango; el pollo **se inspecciona** y se recibe solo si cumple rótulo, empaque y temperatura, y va de inmediato a refrigeración, abajo y tapado; la caneca **se tapa y se aleja** de la mesa de desayunos, y te **lavas las manos** antes de volver a los alimentos; todo queda **registrado** y el supervisor gestiona la reparación de la nevera. Ninguna de esas acciones es heroica: son las prácticas de cada clase, aplicadas con orden.',
        ],
      },
    ],
    caso: {
      titulo: 'Prioridades a las 6:30',
      contexto: 'En el caso integrador (compañero con diarrea, nevera de postres a 9 °C, pedido de pollo esperando y caneca destapada junto a la mesa de desayunos), tu supervisor todavía no ha llegado y tienes que empezar por algo.',
      pregunta: '¿Cuál es el orden más razonable?',
      opciones: [
        { texto: 'Recibir primero el pollo para no hacer esperar al proveedor y después revisar lo demás.', correcta: false, retro: 'Mientras recibes, la nevera sigue fuera de rango, la caneca sigue junto a los desayunos y tu compañero podría estar manipulando alimentos.' },
        { texto: 'Excluir de inmediato al compañero con diarrea de la manipulación, trasladar los alimentos de la nevera y tapar y alejar la caneca; luego recibir e inspeccionar el pollo; registrar todo y avisar al supervisor.', correcta: true, retro: 'Correcto. Primero se cortan los riesgos que ya están activos sobre los alimentos y las personas; la recepción puede esperar unos minutos sin comprometer la inocuidad si el proveedor mantiene el frío.' },
        { texto: 'Esperar al supervisor para que decida.', correcta: false, retro: 'El parágrafo 2 del artículo 13 espera que el manipulador conozca los límites y las acciones correctivas de su puesto. Esperar deja correr el riesgo.' },
      ],
    },
    errores: [
      { error: 'Llenar los registros al final del turno, de memoria.', correccion: 'Diligencia cada registro en el momento del control, con datos reales, hora y firma.' },
      { error: 'Corregir sin registrar la desviación.', correccion: 'Registra la desviación y la acción: es la evidencia de que el sistema funciona.' },
      { error: 'Pensar que el registro es solo para la visita de la secretaría.', correccion: 'El registro sirve para detectar tendencias, corregir equipos y procedimientos, y proteger a los consumidores todos los días.' },
    ],
    comprueba: [
      { pregunta: '¿Qué debe conocer el manipulador según el parágrafo 2 del artículo 13?', respuesta: 'Los puntos del proceso a su cargo, la importancia de vigilarlos, sus límites y las acciones correctivas cuando haya desviaciones.' },
      { pregunta: '¿Qué hace válido un registro?', respuesta: 'Que se diligencie en el momento, con datos reales, fecha, hora y firma de quien hizo el control.' },
      { pregunta: '¿Cuáles son los cuatro pasos ante una desviación?', respuesta: 'Corregir de inmediato, decidir qué pasa con el alimento afectado, registrar la desviación y la acción, y avisar al supervisor.' },
    ],
    resumen: [
      'El **autocontrol** es vigilar, registrar y corregir los **puntos de control** de tu puesto.',
      'Un registro vale si se llena **en el momento**, con **datos reales**, **hora y firma**.',
      'Ante una desviación: **corregir, decidir, registrar y avisar**.',
    ],
    referencias: [R.res2674, R.omsCincoClaves],
    keywords: ['manipulación de alimentos registro', 'registros de manipulación de alimentos', 'autocontrol manipulador de alimentos', 'formato de control de temperatura de neveras', 'acciones correctivas manipulación de alimentos', 'caso práctico manipulación de alimentos'],
  },
];
