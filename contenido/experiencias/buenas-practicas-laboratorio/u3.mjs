/**
 * Unidad 3. Instalaciones, equipos y metrología (7 clases).
 */
import { R } from './refs.mjs';

const UNIDAD = 'Unidad 3. Instalaciones, equipos y metrología';

export default [
  {
    titulo: 'Introducción a la unidad: infraestructura que garantiza resultados confiables',
    unidad: UNIDAD,
    duracion: 20,
    gancho: {
      titulo: 'El termómetro que nadie calibró',
      texto: 'Un estudio de estabilidad de doce meses depende de una cámara a 30 °C. Al cerrarlo, alguien nota que el termómetro de la cámara no se calibra hace tres años. Doce meses de datos quedan en duda por un instrumento de pocos pesos. Las instalaciones y los equipos son la parte silenciosa del laboratorio: nadie los mira hasta que un resultado los pone en evidencia.',
    },
    objetivos: [
      'Explicar cómo las instalaciones, el ambiente y los equipos afectan la validez del dato.',
      'Relacionar calificación, calibración, mantenimiento y trazabilidad.',
      'Reconocer la ruta de la unidad.',
    ],
    conceptos: [
      { icono: 'Building2', termino: 'Instalación adecuada', definicion: 'Espacio de tamaño, construcción y ubicación apropiados para las funciones y operaciones que se hacen en él.' },
      { icono: 'Gauge', termino: 'Calificación de equipos', definicion: 'Probar y documentar que un equipo cumple lo requerido y funciona bien para su uso previsto.' },
      { icono: 'Ruler', termino: 'Trazabilidad metrológica', definicion: 'Relación de un resultado con una referencia a través de una cadena documentada de calibraciones, cada una con su incertidumbre.' },
    ],
    mapa: {
      centro: 'Infraestructura confiable',
      ramas: [
        { titulo: 'Espacios', icono: 'Building2', nodos: ['Áreas separadas', 'Almacenes adecuados', 'Seguridad'] },
        { titulo: 'Ambiente', icono: 'Thermometer', nodos: ['Temperatura y humedad', 'Iluminación y energía', 'Monitoreo y registro'] },
        { titulo: 'Equipos', icono: 'Settings', nodos: ['Calificación', 'Calibración y verificación', 'Mantenimiento'] },
        { titulo: 'Medición', icono: 'Ruler', nodos: ['Trazabilidad al SI', 'Incertidumbre', 'Certificados'] },
      ],
    },
    secciones: [
      {
        titulo: 'Por qué importan tanto',
        parrafos: [
          'El manual de BPL pide que las instalaciones tengan **tamaño, construcción y ubicación adecuados**, y que las **condiciones ambientales** (iluminación, energía, temperatura, humedad y presión del aire) sean apropiadas, controladas y documentadas, para que no **invaliden los resultados**. Un dato correcto obtenido en un ambiente fuera de control no se puede defender.',
          'Los **equipos** deben diseñarse, ubicarse, **calibrarse, calificarse, verificarse y mantenerse** según las operaciones. Todo equipo debe tener una **identificación única** y un rótulo que indique su estado. Y la medición debe poder relacionarse con una referencia conocida: de eso trata la **trazabilidad**.',
        ],
      },
      {
        titulo: 'La ruta de la unidad',
        parrafos: [
          'Empieza con el **diseño de las áreas** y sigue con el **control ambiental**. Después, la **calificación** de equipos en cuatro etapas (DQ, IQ, OQ y PQ), el **mantenimiento** y la hoja de vida. Cierra con la **metrología** en Colombia y la lectura de un **certificado de calibración**, dos temas que separan al laboratorio que cree en un certificado del que sabe leerlo.',
          'Una idea recorre la unidad: cada instrumento que influye en el resultado necesita una **historia**: cuándo se calificó, cuándo se calibró, quién lo hizo, qué pasó entre tanto y cuándo toca de nuevo.',
        ],
      },
    ],
    caso: {
      titulo: 'Doce meses en duda',
      contexto: 'La cámara de estabilidad tenía su termómetro sin calibrar. Al calibrarlo, muestra un error de +1,5 °C.',
      pregunta: '¿Qué se hace con el estudio?',
      opciones: [
        { texto: 'Nada: el estudio ya terminó.', correcta: false, retro: 'Se evalúa el impacto sobre todos los resultados generados en la condición fuera de control.' },
        { texto: 'Evaluar el impacto con los registros, investigar desde cuándo, y decidir si los datos se sostienen o se repite el estudio.', correcta: true, retro: 'Correcto. La decisión se apoya en datos y queda documentada.' },
        { texto: 'Sumar 1,5 °C a los registros.', correcta: false, retro: 'Corregir con una cifra sin sustento no repara el control que faltó.' },
      ],
    },
    errores: [
      { error: 'Pensar que la infraestructura no afecta el resultado.', correccion: 'El ambiente y los equipos son parte del método.' },
      { error: 'Calificar una vez y olvidar.', correccion: 'La calificación se mantiene con verificación, mantenimiento y recalificación.' },
      { error: 'Guardar certificados sin leerlos.', correccion: 'Léelos: ahí está el error, la incertidumbre y el alcance.' },
    ],
    comprueba: [
      { pregunta: '¿Qué condiciones ambientales menciona el manual?', respuesta: 'Iluminación, energía, temperatura, humedad y presión del aire.' },
      { pregunta: '¿Qué debe tener todo equipo usado en un ensayo?', respuesta: 'Identificación única y un rótulo con su estado de calibración.' },
      { pregunta: '¿Qué es la trazabilidad metrológica?', respuesta: 'La relación del resultado con una referencia mediante una cadena documentada de calibraciones.' },
    ],
    resumen: [
      'Instalaciones, **ambiente** y **equipos** son parte del resultado.',
      'Todo equipo tiene **identidad**, **estado** e **historia**.',
      'La **trazabilidad** conecta la medición con una referencia conocida.',
    ],
    referencias: [R.res3619, R.trs957],
    keywords: ['infraestructura laboratorio control de calidad', 'instalaciones laboratorio bpl', 'equipos laboratorio bpl', 'calificación y calibración', 'trazabilidad metrológica'],
  },
  {
    titulo: 'Diseño y distribución de áreas del laboratorio',
    unidad: UNIDAD,
    duracion: 25,
    gancho: {
      titulo: 'El café al lado del HPLC',
      texto: 'Una muestra llega a recepción, pasa por el pasillo donde está la cafetera, se abre en la mesa donde otro analista pesa un antibiótico y termina junto al refrigerador de reactivos. El resultado puede ser correcto, pero nadie puede asegurar que no se contaminó. El **diseño del laboratorio** decide, antes de que llegue la muestra, qué tan fácil es que algo salga mal.',
    },
    objetivos: [
      'Describir los requisitos de diseño y separación de áreas.',
      'Planear almacenes y servicios de apoyo.',
      'Reconocer áreas que requieren diseño especial.',
    ],
    conceptos: [
      { icono: 'DoorOpen', termino: 'Flujo', definicion: 'Recorrido de muestras, personas, materiales y residuos dentro del laboratorio.' },
      { icono: 'ShieldCheck', termino: 'Área dedicada', definicion: 'Espacio o equipo separado para sustancias altamente tóxicas o genotóxicas, o para microbiología.' },
      { icono: 'Warehouse', termino: 'Almacén controlado', definicion: 'Espacio con acceso restringido y condiciones monitoreadas para muestras, reactivos y estándares.' },
    ],
    mapa: {
      centro: 'Diseño del laboratorio',
      ramas: [
        { titulo: 'Áreas', icono: 'DoorOpen', nodos: ['Recepción', 'Fisicoquímica', 'Microbiología', 'Oficinas y descanso'] },
        { titulo: 'Separación', icono: 'ShieldCheck', nodos: ['Tóxicos y genotóxicos', 'Microbiología aparte', 'Animales aislados'] },
        { titulo: 'Almacenes', icono: 'Warehouse', nodos: ['Muestras', 'Retenidas', 'Reactivos y estándares', 'Gases e inflamables'] },
        { titulo: 'Seguridad', icono: 'HardHat', nodos: ['Campanas', 'Duchas y extintores', 'Salidas y señales'] },
      ],
    },
    secciones: [
      {
        titulo: 'Separar para proteger el dato y a las personas',
        parrafos: [
          'El manual pide que las **salas de descanso** y refrigerios estén separadas de las áreas de laboratorio, que los **vestieres y baños** sean de fácil acceso y que haya **equipos de seguridad** bien ubicados. Las mesas, estaciones y **campanas** deben permitir hacer el trabajo con orden. El diseño se piensa con **flujos**: de muestras, de personas, de materiales y de residuos, sin cruces innecesarios.',
          'Algunas actividades requieren **áreas dedicadas**: sustancias altamente tóxicas o genotóxicas (en unidad o equipo separado, como aislador o flujo laminar); la **microbiología**, en una unidad diseñada para ello; y, si hay animales, instalaciones **aisladas** con entrada y aire independientes. Mezclar esas actividades en la misma mesa es una fuente conocida de contaminación cruzada.',
        ],
      },
      {
        titulo: 'Almacenes y servicios de apoyo',
        parrafos: [
          'El manual exige almacenes **separados y organizados** para muestras, **muestras retenidas**, reactivos, accesorios, sustancias y materiales de referencia. Donde se necesite, con **refrigeración (2–8 °C)** y **congelación (−20 °C)**, con condiciones **monitoreadas y registradas** y acceso restringido. Los **inflamables, ácidos, bases, oxidantes** y sustancias autoinflamables van separados; las sustancias controladas, **bajo llave y con registro**; y los **gases**, en instalación dedicada.',
          'También hacen falta **archivos** que protejan los documentos, un lugar para el **lavado** de material y rutas de **evacuación** y de manejo de derrames. Un buen plano se valida con una pregunta: si una persona nueva entra por primera vez, ¿entiende por dónde va cada cosa?',
        ],
      },
    ],
    caso: {
      titulo: 'Rediseñar con poco espacio',
      contexto: 'Un laboratorio pequeño comparte una sola mesa entre pesaje, preparación de muestras y microbiología.',
      pregunta: '¿Qué priorizas?',
      opciones: [
        { texto: 'Cambiar el orden del día para no coincidir.', correcta: false, retro: 'Un horario ayuda, pero no separa físicamente actividades incompatibles; deja el riesgo de contaminación cruzada.' },
        { texto: 'Separar microbiología en una unidad o espacio adecuado y ordenar los flujos, documentando los controles mientras se adecúa.', correcta: true, retro: 'Correcto. Se atienden primero las separaciones críticas y se controla lo demás.' },
        { texto: 'Poner un letrero de «no mezclar».', correcta: false, retro: 'Un letrero no es un control de ingeniería ni de proceso.' },
      ],
    },
    errores: [
      { error: 'Diseñar para el equipo y no para el flujo.', correccion: 'Dibuja el recorrido de la muestra y de los residuos.' },
      { error: 'Guardar estándares junto a reactivos comunes.', correccion: 'Usa almacenes separados con control y acceso restringido.' },
      { error: 'Olvidar archivos y descanso.', correccion: 'Protege los registros y separa las áreas de descanso.' },
    ],
    comprueba: [
      { pregunta: '¿Dónde deben estar las salas de descanso?', respuesta: 'Separadas de las áreas del laboratorio.' },
      { pregunta: '¿Qué temperaturas de almacenamiento menciona el manual?', respuesta: 'Refrigeración de 2 a 8 °C y congelación a −20 °C.' },
      { pregunta: '¿Qué sustancias se almacenan bajo llave y con registro?', respuesta: 'Las sustancias controladas, narcóticas y psicotrópicas.' },
    ],
    resumen: [
      'El diseño se hace con **flujos** y **separaciones**.',
      'Áreas **dedicadas** para tóxicos, genotóxicos y microbiología.',
      'Almacenes **separados**, monitoreados y con acceso restringido.',
    ],
    referencias: [R.res3619, R.trs957],
    keywords: ['diseño de laboratorio', 'áreas laboratorio control de calidad', 'distribución de laboratorio bpl', 'almacenamiento de muestras', 'flujo de laboratorio'],
  },
  {
    titulo: 'Monitoreo y control de condiciones ambientales',
    unidad: UNIDAD,
    duracion: 25,
    gancho: {
      titulo: 'La madrugada del calor',
      texto: 'Entre las 2 y las 5 de la mañana, el aire acondicionado del cuarto de estándares se apaga. El sistema registra 31 °C, por encima del límite de 25. A las 8, alguien ve la lectura, la anota como «falla del equipo» y vuelve a encenderlo. Nadie revisa qué había adentro. Un registro sin acción es solo una fotografía del problema.',
    },
    objetivos: [
      'Diseñar un programa de monitoreo ambiental con límites y registros.',
      'Distinguir entre límite de alerta, límite de acción y excursión.',
      'Gestionar una excursión con evaluación de impacto.',
    ],
    conceptos: [
      { icono: 'Thermometer', termino: 'Monitoreo ambiental', definicion: 'Medición y registro planificados de las condiciones que pueden afectar los ensayos o el almacenamiento.' },
      { icono: 'AlertTriangle', termino: 'Excursión', definicion: 'Momento en que una condición sale de los límites establecidos.' },
      { icono: 'Gauge', termino: 'Límites de alerta y acción', definicion: 'El de alerta pide atención; el de acción exige intervenir y evaluar el impacto.' },
    ],
    mapa: {
      centro: 'Control ambiental',
      ramas: [
        { titulo: 'Qué medir', icono: 'Thermometer', nodos: ['Temperatura y humedad', 'Presión e iluminación', 'Energía y vibración si aplica'] },
        { titulo: 'Cómo', icono: 'Gauge', nodos: ['Instrumentos calibrados', 'Frecuencia definida', 'Alertas y registros'] },
        { titulo: 'Límites', icono: 'AlertTriangle', nodos: ['Alerta', 'Acción', 'Criterio escrito'] },
        { titulo: 'Excursión', icono: 'Search', nodos: ['Qué se afectó', 'Cuánto tiempo', 'Decidir y documentar'] },
      ],
    },
    secciones: [
      {
        titulo: 'Un programa que sirve',
        parrafos: [
          'El manual exige que las condiciones ambientales se **revisen, controlen y documenten**, y que no invaliden los resultados; e incluye entre los procedimientos el **monitoreo de las condiciones ambientales** y de las **condiciones de almacenamiento**. La ISO/IEC 17025 lo pide en su numeral 6.3. Un programa define **qué** se mide, **dónde**, con **qué instrumento** (calibrado), con **qué frecuencia**, los **límites** y **quién** responde.',
          'Los límites salen del ensayo o del producto: la farmacopea, la especificación del reactivo, el manual del equipo o la etiqueta del estándar. Conviene tener un límite de **alerta**, que pide mirar, y uno de **acción**, que exige actuar. El registro debe permitir ver **cuándo** y **cuánto** se salió, no solo el promedio del día.',
        ],
      },
      {
        titulo: 'Qué hacer cuando algo se sale',
        parrafos: [
          'Una **excursión** no se cierra con «se normalizó». Cuatro preguntas: ¿**qué** había en el área (muestras, reactivos, estándares, ensayos en curso)?, ¿**cuánto** duró y qué tan lejos llegó?, ¿**qué** efecto puede tener, según la estabilidad del producto y el método?, ¿**qué** se hace con lo afectado? Se documenta con números y se decide: se acepta con justificación, se repite el ensayo o se descarta.',
          'Después viene la mejora: ¿por qué falló el sistema de aviso?, ¿hay un plan de respaldo?, ¿los límites son correctos? Un buen registro de excursiones, revisado por tendencias, anticipa el problema: si el mismo cuarto se sale cada madrugada, el problema es el equipo, no el clima.',
        ],
      },
    ],
    caso: {
      titulo: 'Tres horas a 31 °C',
      contexto: 'En el cuarto había sustancias de referencia con límite de 25 °C. El fabricante indica que toleran hasta 30 °C por periodos cortos.',
      pregunta: '¿Qué decisión documentas?',
      opciones: [
        { texto: 'Descartarlas todas sin revisar.', correcta: false, retro: 'Sin evaluar la información del fabricante y la duración, la decisión no tiene sustento.' },
        { texto: 'Usarlas como si nada.', correcta: false, retro: 'Superó incluso la tolerancia de 30 °C; debe evaluarse el impacto antes de usarlas.' },
        { texto: 'Evaluar con la información del fabricante, la duración y la magnitud; restringir su uso hasta decidir y, si hace falta, reanalizarlas antes de usarlas.', correcta: true, retro: 'Correcto. La decisión se basa en datos y queda documentada.' },
      ],
    },
    errores: [
      { error: 'Anotar la lectura y no actuar.', correccion: 'Define límites de acción y responsables.' },
      { error: 'Medir con un instrumento sin calibrar.', correccion: 'El instrumento de monitoreo también se calibra.' },
      { error: 'Usar solo promedios.', correccion: 'Registra máximos, mínimos y duración.' },
    ],
    comprueba: [
      { pregunta: '¿Qué pide el manual de BPL sobre las condiciones ambientales?', respuesta: 'Revisarlas, controlarlas y documentarlas para que no invaliden los resultados.' },
      { pregunta: '¿Qué diferencia hay entre el límite de alerta y el de acción?', respuesta: 'El de alerta pide atención; el de acción exige intervenir y evaluar el impacto.' },
      { pregunta: '¿Qué cuatro preguntas responden una excursión?', respuesta: 'Qué había, cuánto duró, qué efecto puede tener y qué se hace con lo afectado.' },
    ],
    resumen: [
      'El programa define **qué, dónde, con qué, cuánto y quién**.',
      'Usa límites de **alerta** y de **acción**; registra magnitud y duración.',
      'Una **excursión** se evalúa, se documenta y se mejora.',
    ],
    referencias: [R.res3619, R.une17025],
    keywords: ['monitoreo ambiental laboratorio', 'control de temperatura y humedad', 'excursión de temperatura', 'condiciones ambientales iso 17025', 'límites de alerta y acción'],
  },
  {
    titulo: 'Calificación de equipos: DQ, IQ, OQ y PQ',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: 'El HPLC que llegó perfecto',
      texto: 'El equipo nuevo se instaló, se encendió y dio un cromatograma bonito. El proveedor dejó un sobre con papeles. Todos felices. Seis meses después, el inspector pregunta: «¿dónde está la evidencia de que este equipo funciona, para **este** uso, en **este** laboratorio?». El sobre no responde. La **calificación** es la historia que un equipo cuenta sobre sí mismo.',
    },
    objetivos: [
      'Describir las cuatro etapas de calificación y qué demuestra cada una.',
      'Definir los criterios y la documentación de cada etapa.',
      'Reconocer cuándo se puede omitir la calificación de diseño y cuándo recalificar.',
    ],
    conceptos: [
      { icono: 'ClipboardList', termino: 'DQ (calificación del diseño)', definicion: 'Verificación documentada de que las especificaciones operacionales y funcionales y los criterios de selección del equipo corresponden a su uso previsto.' },
      { icono: 'Wrench', termino: 'IQ y OQ', definicion: 'IQ: el equipo está instalado correctamente. OQ: se desempeña según lo planeado en todos los intervalos de operación previstos.' },
      { icono: 'CheckCircle2', termino: 'PQ (calificación del desempeño)', definicion: 'El equipo opera de manera consistente y reproducible dentro de lo definido durante periodos prolongados.' },
    ],
    mapa: {
      centro: 'Calificar un equipo',
      ramas: [
        { titulo: 'DQ', icono: 'ClipboardList', nodos: ['Requisitos del usuario', 'Especificaciones', 'Selección del proveedor'] },
        { titulo: 'IQ', icono: 'Wrench', nodos: ['Instalación y servicios', 'Documentos y partes', 'Seguridad'] },
        { titulo: 'OQ', icono: 'Gauge', nodos: ['Pruebas de funcionamiento', 'Intervalos de operación', 'Alarmas'] },
        { titulo: 'PQ', icono: 'CheckCircle2', nodos: ['Uso rutinario', 'Consistencia', 'Método real'] },
        { titulo: 'Recalificar', icono: 'Repeat', nodos: ['Cambio o reparación', 'Traslado', 'Resultado sospechoso'] },
      ],
    },
    secciones: [
      {
        titulo: 'Las cuatro etapas',
        parrafos: [
          'El manual pide que los equipos se sometan a las calificaciones de **diseño, instalación, operación y desempeño**. La **DQ** responde «¿este equipo es el correcto para lo que necesito?». La **IQ** comprueba que está **instalado** como corresponde (ubicación, servicios, componentes, manuales y seguridad). La **OQ** comprueba que **funciona** según lo planeado en todos los intervalos previstos. La **PQ** demuestra que, con el uso real, es **consistente y reproducible** durante el tiempo.',
          'Si es un **instrumento estándar** disponible en el mercado, la DQ puede **omitirse**, porque las otras tres pueden bastar para demostrar un diseño adecuado. Lo que **no** se omite es documentar por qué.',
        ],
      },
      {
        titulo: 'Criterios, documentos y recalificación',
        parrafos: [
          'Cada etapa tiene un **protocolo** con pruebas, criterios de aceptación y quién las hace; un **informe** con datos, desviaciones y conclusión, y una **aprobación** antes de usar el equipo. Las pruebas deben reflejar **tu** uso: si tu método trabaja entre 1 y 3 ml/min, no sirve calificar solo a 1. Los registros se guardan con el equipo.',
          'La calificación **caduca** cuando cambia algo importante: una reparación mayor, un traslado o **reinstalación**, un cambio de componente crítico, o cuando el equipo sale del control del laboratorio. También cuando da resultados sospechosos, ha sufrido sobrecarga o está fuera de límites: se **retira de servicio**, se rotula y no se usa hasta repararlo y recalificarlo.',
        ],
      },
    ],
    caso: {
      titulo: 'La mudanza del laboratorio',
      contexto: 'Se traslada el HPLC a una sala nueva. El proveedor dice que «si no se movió el interior, no hay que recalificar».',
      pregunta: '¿Qué decides?',
      opciones: [
        { texto: 'Creer al proveedor y seguir trabajando.', correcta: false, retro: 'El manual indica que al reinstalar un equipo se requiere recalificarlo para asegurar que funciona.' },
        { texto: 'Recalificar la instalación, la operación y el desempeño en la nueva ubicación y documentarlo.', correcta: true, retro: 'Correcto. El traslado cambia servicios, vibración y ambiente.' },
        { texto: 'Solo cambiar el rótulo de ubicación.', correcta: false, retro: 'El rótulo no demuestra que el equipo funciona donde está.' },
      ],
    },
    errores: [
      { error: 'Aceptar el certificado del proveedor como calificación completa.', correccion: 'Verifica que responda a tu uso y a tu protocolo.' },
      { error: 'Calificar y no volver a mirar.', correccion: 'Recalifica tras cambios y verifica periódicamente.' },
      { error: 'Probar solo un punto del intervalo.', correccion: 'Prueba los extremos del intervalo que usas.' },
    ],
    comprueba: [
      { pregunta: '¿Qué demuestra la PQ?', respuesta: 'Que el equipo opera de manera consistente y reproducible en el uso real durante el tiempo.' },
      { pregunta: '¿Cuándo puede omitirse la DQ?', respuesta: 'Cuando es un instrumento estándar disponible comercialmente; se documenta la razón.' },
      { pregunta: '¿Cuándo se recalifica?', respuesta: 'Tras traslados, reinstalación, reparaciones mayores o resultados sospechosos.' },
    ],
    resumen: [
      '**DQ, IQ, OQ y PQ**: correcto, instalado, funciona y es consistente.',
      'Protocolo, informe y **aprobación** antes de usar.',
      '**Recalifica** cuando algo importante cambia.',
    ],
    referencias: [R.res3619, R.trs957],
    keywords: ['calificación de equipos', 'dq iq oq pq', 'calificación hplc', 'calificación de instrumentos analíticos', 'protocolo de calificación'],
  },
  {
    titulo: 'Mantenimiento, verificación intermedia y hoja de vida de equipos',
    unidad: UNIDAD,
    duracion: 25,
    gancho: {
      titulo: 'La balanza que «siempre anduvo bien»',
      texto: 'Una balanza se usó cinco años sin fallar. Nadie anotaba verificaciones porque «siempre da bien». Un día mostró 0,0002 g de error. ¿Desde cuándo? No se sabe. La falta de registro no es ausencia de problema: es ausencia de **evidencia**. La **hoja de vida** convierte la memoria de un equipo en pruebas.',
    },
    objetivos: [
      'Diferenciar calibración, verificación y mantenimiento.',
      'Planear verificaciones intermedias y mantenimiento.',
      'Construir y usar la hoja de vida de un equipo.',
    ],
    conceptos: [
      { icono: 'Wrench', termino: 'Mantenimiento', definicion: 'Actividades planificadas para que el equipo siga funcionando; después se verifica su desempeño.' },
      { icono: 'CheckCircle2', termino: 'Verificación intermedia', definicion: 'Comprobación entre calibraciones de que el equipo sigue dentro de lo aceptable.' },
      { icono: 'FileText', termino: 'Hoja de vida', definicion: 'Registro de la identidad, calificaciones, calibraciones, mantenimientos, fallas y reparaciones de un equipo.' },
    ],
    mapa: {
      centro: 'Vida de un equipo',
      ramas: [
        { titulo: 'Verificar', icono: 'CheckCircle2', nodos: ['Balanza: a diario', 'pHmetro: antes de usar', 'Según el plan'] },
        { titulo: 'Calibrar', icono: 'Ruler', nodos: ['Según el plan', 'Con trazabilidad', 'Con certificado'] },
        { titulo: 'Mantener', icono: 'Wrench', nodos: ['Preventivo', 'Correctivo', 'Verificar después'] },
        { titulo: 'Registrar', icono: 'FileText', nodos: ['Hoja de vida', 'Fallas y reparaciones', 'Próximas fechas'] },
      ],
    },
    secciones: [
      {
        titulo: 'Tres actividades distintas',
        parrafos: [
          'La **verificación** comprueba que el equipo sigue funcionando bien entre calibraciones: el manual da ejemplos claros: los **pHmetros** se verifican antes de usar con soluciones amortiguadoras certificadas, y las **balanzas** se verifican a **diario** y con pesas de ensayo con regularidad, además de una recalificación anual con pesas certificadas. La **calibración** compara el instrumento con un patrón y determina el error y la incertidumbre. El **mantenimiento** previene o repara fallas, y debe ir seguido de una verificación del desempeño.',
          'Solo el **personal autorizado** opera los equipos, y los procedimientos de uso, mantenimiento, verificación, calificación y calibración deben estar a mano, con la lista de fechas en que toca cada cosa.',
        ],
      },
      {
        titulo: 'La hoja de vida, paso a paso',
        parrafos: [
          'El manual pide registros con, al menos: la **identidad** del equipo; fabricante, modelo y serie; la **calificación, verificación o calibración** requerida; la **ubicación**; las instrucciones del fabricante; fechas, resultados, **certificados, ajustes, criterios** y próxima fecha; el **mantenimiento** realizado y planeado, y la **historia** de daños, fallas o reparaciones. Es la respuesta a la pregunta «¿qué ha pasado con este equipo?».',
          'Cuando un equipo falla o da resultados dudosos, se **retira de servicio** y se marca; se evalúa el **impacto** en los resultados anteriores (desde la última verificación correcta) y solo vuelve tras repararse y recalificarse. Sin la hoja de vida, esa evaluación es imposible.',
        ],
      },
    ],
    caso: {
      titulo: 'El error de la balanza',
      contexto: 'La verificación de hoy muestra un error fuera de criterio. La última verificación correcta fue hace tres días. Se hicieron 40 pesadas en ese periodo.',
      pregunta: '¿Qué haces?',
      opciones: [
        { texto: 'Ajustar la balanza y continuar.', correcta: false, retro: 'Ajustar no dice nada sobre las pesadas de los tres días anteriores.' },
        { texto: 'Retirarla, evaluar el impacto en las 40 pesadas con la hoja de vida y los resultados, documentar y volver a usarla después de recalificar.', correcta: true, retro: 'Correcto. El periodo desde la última verificación correcta define qué se evalúa.' },
        { texto: 'Repetir solo las pesadas de hoy.', correcta: false, retro: 'Las anteriores también pueden estar afectadas.' },
      ],
    },
    errores: [
      { error: 'Confundir calibración con ajuste.', correccion: 'Calibrar es comparar; ajustar es modificar. Son acciones distintas y se registran aparte.' },
      { error: 'Verificar sin registrar.', correccion: 'Lo que no se registra no se puede demostrar.' },
      { error: 'No evaluar hacia atrás.', correccion: 'Tras una falla, evalúa todo lo hecho desde la última verificación correcta.' },
    ],
    comprueba: [
      { pregunta: '¿Con qué frecuencia se verifica una balanza según el manual?', respuesta: 'A diario y, con regularidad, con pesas de ensayo; además, una recalificación anual.' },
      { pregunta: '¿Qué contiene la hoja de vida de un equipo?', respuesta: 'Identidad, calificaciones, calibraciones, mantenimientos, fallas, reparaciones y fechas próximas.' },
      { pregunta: '¿Qué se evalúa cuando un equipo falla?', respuesta: 'El impacto en los resultados obtenidos desde la última verificación correcta.' },
    ],
    resumen: [
      '**Verificar, calibrar y mantener** son tareas distintas.',
      'La **hoja de vida** es la memoria del equipo.',
      'Ante una falla: retirar, evaluar el **impacto hacia atrás** y recalificar.',
    ],
    referencias: [R.res3619, R.trs957],
    keywords: ['mantenimiento de equipos de laboratorio', 'verificación intermedia', 'hoja de vida de equipos', 'verificación de balanza', 'verificación de phmetro'],
  },
  {
    titulo: 'Metrología, calibración y trazabilidad metrológica en Colombia',
    unidad: UNIDAD,
    duracion: 30,
    gancho: {
      titulo: 'Tres laboratorios, tres kilos distintos',
      texto: 'Tres laboratorios pesan la misma muestra y obtienen 100,2, 99,8 y 100,0 g. ¿Quién tiene razón? La respuesta no es «el mejor equipo», sino «el que puede mostrar con qué comparó su balanza y qué tan seguro está». Eso es la **metrología**: la ciencia de medir de forma que distintas personas, en distintos lugares, puedan **comparar** resultados con confianza.',
    },
    objetivos: [
      'Explicar qué son la calibración y la trazabilidad metrológica.',
      'Describir el sistema metrológico colombiano: INM, SICAL y ONAC.',
      'Asegurar la trazabilidad en el laboratorio.',
    ],
    conceptos: [
      { icono: 'Ruler', termino: 'Calibración', definicion: 'Operación que, bajo condiciones específicas, establece la relación entre los valores que indica un instrumento y los de un patrón, con sus incertidumbres.' },
      { icono: 'Network', termino: 'Trazabilidad metrológica', definicion: 'Propiedad de un resultado que se relaciona con una referencia mediante una cadena ininterrumpida y documentada de calibraciones (Decreto 1595 de 2015).' },
      { icono: 'Sigma', termino: 'Incertidumbre', definicion: 'Intervalo que expresa la duda razonable sobre el valor medido; acompaña siempre al resultado.' },
    ],
    mapa: {
      centro: 'Metrología',
      ramas: [
        { titulo: 'La cadena', icono: 'Network', nodos: ['SI', 'Patrones nacionales', 'Laboratorio', 'Tu instrumento'] },
        { titulo: 'Instituciones', icono: 'Landmark', nodos: ['INM', 'ONAC', 'SICAL'] },
        { titulo: 'En el laboratorio', icono: 'FlaskConical', nodos: ['Plan de calibración', 'Materiales certificados', 'Rótulo de estado'] },
        { titulo: 'El resultado', icono: 'Sigma', nodos: ['Valor', 'Incertidumbre', 'Referencia'] },
      ],
    },
    secciones: [
      {
        titulo: 'La cadena que une un instrumento con el mundo',
        parrafos: [
          'El **Decreto 1595 de 2015** define la trazabilidad metrológica como la propiedad de un resultado por la cual puede relacionarse con una **referencia** mediante una **cadena ininterrumpida y documentada de calibraciones**, cada una de las cuales contribuye a la **incertidumbre**. En la práctica: tu balanza se compara con una pesa; esa pesa, con un patrón; ese patrón, con el patrón nacional; y este, con el **Sistema Internacional de Unidades (SI)**. Si falta un eslabón, la cadena se rompe.',
          'El manual de BPL lo pide en dos frases: el resultado de un análisis debe ser trazable a una **sustancia de referencia primaria** cuando corresponda, y toda calibración o calificación debe ser trazable a **materiales de referencia certificados** y a unidades del SI. Por eso importa a quién le compras la calibración y qué dice su certificado.',
        ],
      },
      {
        titulo: 'Quién hace qué en Colombia',
        parrafos: [
          'El **Instituto Nacional de Metrología (INM)**, creado por el Decreto 4175 de 2011, coordina la metrología científica e industrial y **disemina la trazabilidad** al SI. El **Subsistema Nacional de la Calidad (SICAL)**, regulado por el Decreto 1595 de 2015, reúne normalización, reglamentación, acreditación, metrología y vigilancia. **ONAC** acredita a los laboratorios que calibran y ensayan.',
          'En tu laboratorio, la trazabilidad se asegura con un **plan de calibración** (qué, con qué frecuencia, con quién y criterio), proveedores **competentes** (por ejemplo, laboratorios acreditados en el alcance que necesitas), **materiales de referencia certificados**, rótulos con el **estado** y la próxima fecha, y una **evaluación** de cada certificado antes de poner el equipo en uso.',
        ],
      },
    ],
    caso: {
      titulo: 'El proveedor más barato',
      contexto: 'Un proveedor ofrece calibrar las balanzas a menor costo. Su certificado no indica patrones ni incertidumbre.',
      pregunta: '¿Lo aceptas?',
      opciones: [
        { texto: 'Sí: el certificado dice «calibrado».', correcta: false, retro: 'Sin patrones ni incertidumbre no hay trazabilidad demostrable.' },
        { texto: 'No: se elige un proveedor competente, con trazabilidad e incertidumbre documentadas, idealmente acreditado en el alcance.', correcta: true, retro: 'Correcto. La trazabilidad se compra con evidencia, no con una etiqueta.' },
        { texto: 'Aceptarlo para equipos poco importantes.', correcta: false, retro: 'Si el equipo afecta un resultado, necesita trazabilidad; si no, no necesita calibración.' },
      ],
    },
    errores: [
      { error: 'Creer que «calibrado» es suficiente.', correccion: 'Exige patrones, incertidumbre y trazabilidad.' },
      { error: 'Romper la cadena con un patrón vencido.', correccion: 'Controla la vigencia de patrones y materiales de referencia.' },
      { error: 'Calibrar solo por fecha.', correccion: 'Define el plazo según el uso, la historia y el riesgo.' },
    ],
    comprueba: [
      { pregunta: '¿Cómo define el Decreto 1595 de 2015 la trazabilidad metrológica?', respuesta: 'Como la propiedad de un resultado que se relaciona con una referencia mediante una cadena ininterrumpida y documentada de calibraciones.' },
      { pregunta: '¿Qué hace el INM?', respuesta: 'Coordina la metrología científica e industrial y disemina la trazabilidad al SI.' },
      { pregunta: '¿A qué deben ser trazables las calibraciones según el manual de BPL?', respuesta: 'A materiales de referencia certificados y a unidades del SI.' },
    ],
    resumen: [
      'La **trazabilidad** une tu instrumento con una referencia por una cadena documentada.',
      'En Colombia: **INM** (trazabilidad), **SICAL** (sistema) y **ONAC** (acreditación).',
      'Exige **patrones, incertidumbre y vigencia** a cada calibración.',
    ],
    referencias: [R.decreto1595, R.res3619, R.onacPresentacion],
    keywords: ['trazabilidad metrológica', 'metrología colombia', 'instituto nacional de metrología', 'calibración de equipos laboratorio', 'sical decreto 1595'],
  },
  {
    titulo: 'Interpretación de certificados de calibración',
    unidad: UNIDAD,
    duracion: 25,
    gancho: {
      titulo: 'El papel que nadie leyó',
      texto: 'Al archivar un certificado de calibración de un termómetro, alguien pone un sello de «aceptado». Dice: error de +0,8 °C a 25 °C, incertidumbre ±0,3 °C. El criterio del laboratorio para ese uso es ±0,5 °C. El termómetro **no cumplía**, y se usó un año. El certificado estaba; lo que faltó fue **leerlo**.',
    },
    objetivos: [
      'Identificar los elementos de un certificado de calibración.',
      'Decidir si un equipo es apto comparando error, incertidumbre y criterio.',
      'Documentar la decisión y sus consecuencias.',
    ],
    conceptos: [
      { icono: 'FileCheck', termino: 'Certificado de calibración', definicion: 'Documento con los resultados de la calibración de un instrumento, sus condiciones, los patrones usados y la incertidumbre.' },
      { icono: 'Crosshair', termino: 'Error', definicion: 'Diferencia entre el valor que indica el instrumento y el valor del patrón.' },
      { icono: 'Target', termino: 'Criterio de aceptación', definicion: 'Límite definido por el laboratorio, según el uso, para decidir si el equipo sirve.' },
    ],
    mapa: {
      centro: 'Leer un certificado',
      ramas: [
        { titulo: 'Qué mirar', icono: 'Search', nodos: ['Equipo y serie', 'Fecha y condiciones', 'Patrones y trazabilidad', 'Resultados e incertidumbre'] },
        { titulo: 'Decidir', icono: 'Scale', nodos: ['Error frente a criterio', 'Contar la incertidumbre', 'Apto, ajustar o retirar'] },
        { titulo: 'Documentar', icono: 'FileText', nodos: ['Quién decidió', 'Qué equipo y periodo', 'Próxima fecha'] },
        { titulo: 'Si no cumple', icono: 'AlertTriangle', nodos: ['Retirar', 'Evaluar impacto', 'Corregir'] },
      ],
    },
    secciones: [
      {
        titulo: 'Lo que debe decir',
        parrafos: [
          'Un certificado útil identifica el **equipo** (marca, modelo, serie), al **laboratorio** que calibró, la **fecha**, las **condiciones** (temperatura, humedad), los **patrones** y su trazabilidad, los **resultados** (valor indicado, valor del patrón y error), la **incertidumbre** y el factor de cobertura, y quién firmó. Si el laboratorio es acreditado, lo indica con su alcance. Las condiciones importan: no es lo mismo calibrar a 20 °C que usar a 35 °C.',
          'Una distinción útil: el **error** dice cuánto se aparta el instrumento; la **incertidumbre** dice qué tan seguro se está de ese error. Con un error de +0,4 y una incertidumbre de ±0,3, el valor real podría estar entre +0,1 y +0,7. Por eso, al decidir, se toma en cuenta la incertidumbre y no solo el error.',
        ],
      },
      {
        titulo: 'Cómo decidir',
        parrafos: [
          'Primero, el **criterio**: lo fija el laboratorio según el uso (farmacopea, método, especificación). Luego se comparan: si el error **más la incertidumbre** queda dentro del criterio, el equipo es **apto**; si se sale, se **ajusta y se recalibra** o se **retira**; y si queda en el límite, se documenta una regla de decisión (por ejemplo, aceptar solo dentro de cierto margen). Todo se firma con fecha.',
          'Si el equipo estaba fuera de criterio, hay que mirar **hacia atrás**: qué mediciones se hicieron y qué impacto tienen. Y hacia **adelante**: si el error es constante, quizá baste una corrección documentada; si varía, el equipo no es confiable. Guardar el certificado sin esta lectura es como guardar un resultado sin mirarlo.',
        ],
      },
    ],
    caso: {
      titulo: 'Error en el límite',
      contexto: 'Una balanza tiene un error de 0,10 mg, incertidumbre de ±0,08 mg y el criterio es ±0,15 mg.',
      pregunta: '¿Qué decides?',
      opciones: [
        { texto: 'Es apta: 0,10 es menor que 0,15.', correcta: false, retro: 'Al sumar la incertidumbre (0,18) supera el criterio; hace falta una regla de decisión.' },
        { texto: 'Aplicar la regla de decisión: con la incertidumbre, el límite se supera; se ajusta y recalibra, o se restringe su uso, y se documenta.', correcta: true, retro: 'Correcto. La incertidumbre forma parte de la decisión.' },
        { texto: 'Retirarla sin más.', correcta: false, retro: 'Puede ajustarse y recalibrarse; retirar sin evaluar no es la única opción.' },
      ],
    },
    errores: [
      { error: 'Archivar sin leer.', correccion: 'Revisa el certificado y firma la decisión antes de usar el equipo.' },
      { error: 'Ignorar la incertidumbre.', correccion: 'Considérala al comparar con el criterio.' },
      { error: 'No mirar hacia atrás.', correccion: 'Evalúa las mediciones hechas con un equipo fuera de criterio.' },
    ],
    comprueba: [
      { pregunta: '¿Qué diferencia hay entre error e incertidumbre?', respuesta: 'El error es cuánto se aparta el instrumento; la incertidumbre, qué tan seguro se está de ese valor.' },
      { pregunta: '¿Qué tres decisiones son posibles?', respuesta: 'Apto, ajustar y recalibrar, o retirar; con una regla para el caso límite.' },
      { pregunta: '¿Qué se hace si el equipo estaba fuera de criterio?', respuesta: 'Evaluar el impacto en las mediciones anteriores y corregir.' },
    ],
    resumen: [
      'Un certificado tiene **equipo, patrones, resultados e incertidumbre**.',
      'Decide comparando **error más incertidumbre** con el **criterio**.',
      'Documenta la decisión y mira **hacia atrás** si no cumple.',
    ],
    referencias: [R.iso17025, R.decreto1595, R.res3619],
    keywords: ['certificado de calibración', 'cómo leer un certificado de calibración', 'error e incertidumbre', 'criterio de aceptación calibración', 'regla de decisión metrología'],
  },
];
