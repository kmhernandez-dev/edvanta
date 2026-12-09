/**
 * ============================================================
 *  comunidadesSalud.js — Una comunidad por enfermedad
 *
 *  Cada comunidad reúne a pacientes y cuidadores alrededor de una
 *  condición concreta. La puerta es el WhatsApp de Karla
 *  (+57 300 633 2244): la persona escribe, recibe las reglas y entra.
 *  Solo Feliz Sin Tiroides tiene además un grupo público de WhatsApp.
 *  `grupoWhatsapp` es el enlace de invitación del grupo de WhatsApp de
 *  esa comunidad (8-dic-2026: 22 de las 23 lo tienen; falta colon
 *  irritable, donde Edvanta todavía no es administradora). Los botones
 *  de entrar llevan directo al grupo (`entrar`); la comunidad sin enlace
 *  sigue entrando por el WhatsApp de Karla. El enlace también va en el
 *  espacio del grupo tras inscribirse y en el correo de bienvenida.
 *  Copia en api/lib/aula/comunidades.js (GRUPOS_WHATSAPP).
 *
 *  Reglas editoriales:
 *   · La comunidad no diagnostica, no prescribe y no sustituye al
 *     equipo tratante.
 *   · No se prometen curas ni se inventan testimonios, miembros ni
 *     resultados.
 *   · Cada comunidad enlaza a artículos que existen, a un curso real
 *     del aula y, cuando hay, a una guía que se vende en Hotmart.
 *   · La herramienta interactiva ordena información: no da un
 *     diagnóstico ni una dosis.
 *
 *  Cada comunidad se posiciona como «grupo de apoyo», que es lo que la
 *  gente busca en Google. `titulo` es el H1; `apoyo` guarda la forma
 *  corta («grupo de apoyo de migraña»), la frase «para…», el título SEO
 *  sin la marca y, si hace falta, preguntas propias. `crisis` es la
 *  respuesta a «¿Qué hago si estoy en crisis?» en las de salud mental
 *  (la misma ayuda inmediata de `noEs`). Lo arma src/lib/comunidades/seo.js.
 *
 *  Lo usan:
 *   · src/components/comunidad/BloqueComunidad.jsx (dentro del artículo);
 *   · src/components/articulos/HerramientaArticulo.jsx (interactivo);
 *   · src/pages/ComunidadesIndex.jsx y ComunidadDetalle.jsx;
 *   · scripts/prerenderizar-articulos.mjs y scripts/seo-rutas-fijas.mjs.
 * ============================================================
 */

import { FST_COMMUNITY_URL, waLink } from '../config/links.js';

const C = (slug, nombre) => ({ slug, ruta: `/comunidades/${slug}`, nombre });

/**
 * Herramientas interactivas. Tipos:
 *  · checklist: marca signos de alarma y ordena la consulta.
 *  · preparar: lista lo que conviene llevar a la cita.
 *  · quiz: resuelve mitos con respuesta razonada.
 * `antesDe` es el título de la sección del artículo donde se inserta;
 * si no existe en ese texto, se muestra al final.
 */
const HERRAMIENTAS = {
  tiroides: {
    tipo: 'preparar',
    antesDe: 'Preguntas frecuentes',
    titulo: 'Prepara tu próxima cita de tiroides',
    intro: 'Marca lo que ya tienes listo. Al final puedes enviarte la lista por WhatsApp y llevarla a la consulta.',
    items: [
      'Tu última TSH y T4 libre, con la fecha del examen.',
      'La lista de medicamentos, suplementos y horarios.',
      'Los síntomas que han cambiado en las últimas semanas.',
      'Las tres preguntas que quieres hacerle a tu médico.',
      'El nombre y la presentación de tu levotiroxina.',
    ],
    nota: 'No cambies la dosis ni la marca por tu cuenta. La lista es para conversar con tu equipo de salud.',
  },
  hipertension: {
    tipo: 'checklist',
    antesDe: 'Cuándo consultar',
    titulo: '¿Tienes algún signo de alarma ahora?',
    intro: 'Marca lo que sientas en este momento. La herramienta no mide tu presión ni reemplaza una valoración.',
    items: [
      'Dolor en el pecho que no cede.',
      'Dificultad para respirar o falta de aire en reposo.',
      'Debilidad o adormecimiento de un lado del cuerpo.',
      'Dificultad para hablar o ver.',
      'Dolor de cabeza intenso y repentino.',
      'Desmayo o confusión.',
    ],
    nota: 'Si marcaste uno o más, busca urgencias ahora. No esperes a que baje sola ni tomes medicamentos extra.',
  },
  diabetes: {
    tipo: 'checklist',
    antesDe: 'Cuándo consultar',
    titulo: 'Reconoce una posible hipoglucemia',
    intro: 'Marca lo que estés sintiendo. Si tu glucosa está por debajo de 70 mg/dl o no puedes medirla, trata la hipoglucemia como indica tu equipo.',
    items: [
      'Temblor, sudor frío o palpitaciones.',
      'Hambre intensa y náuseas.',
      'Confusión, irritabilidad o dificultad para concentrarte.',
      'Visión borrosa o mareo.',
      'Debilidad o sensación de desmayo.',
    ],
    nota: 'Si hay pérdida de conciencia o convulsión, es una emergencia: llama a urgencias. No des alimentos ni líquidos a una persona inconsciente.',
  },
  colesterol: {
    tipo: 'quiz',
    antesDe: 'Preguntas frecuentes',
    titulo: 'Cinco mitos sobre el colesterol',
    intro: 'Responde y compara con la explicación. No es un examen: es para desarmar ideas que circulan.',
    preguntas: [
      {
        q: 'El colesterol alto siempre da síntomas.',
        opciones: ['Verdadero', 'Falso'],
        correcta: 1,
        explica: 'Casi siempre es silencioso. Se detecta con un perfil lipídico, no por cómo se siente la persona.',
      },
      {
        q: 'Comer huevo todos los días sube el colesterol de forma segura.',
        opciones: ['Verdadero', 'Falso'],
        correcta: 1,
        explica: 'En la mayoría de las personas el colesterol de los alimentos influye menos que la grasa saturada, el peso y la genética. La respuesta individual varía.',
      },
      {
        q: 'Si el colesterol baja, se puede suspender la estatina sin hablar con el médico.',
        opciones: ['Verdadero', 'Falso'],
        correcta: 1,
        explica: 'No. Al suspenderla, el colesterol suele volver a subir. Cualquier cambio se decide con quien prescribió el tratamiento.',
      },
      {
        q: 'Los triglicéridos altos se relacionan con el alcohol y el exceso de azúcar.',
        opciones: ['Verdadero', 'Falso'],
        correcta: 0,
        explica: 'Sí. El alcohol, las bebidas azucaradas, el exceso de calorías y la falta de actividad pueden elevarlos.',
      },
      {
        q: 'Caminar y reducir el sedentarismo ayuda al perfil lipídico.',
        opciones: ['Verdadero', 'Falso'],
        correcta: 0,
        explica: 'Sí, sobre todo a los triglicéridos y al colesterol HDL. No sustituye el medicamento cuando está indicado.',
      },
    ],
    nota: 'Los valores y las metas se interpretan con el riesgo cardiovascular de cada persona.',
  },
  insuficienciaCardiaca: {
    tipo: 'checklist',
    antesDe: 'Cuándo consultar',
    titulo: 'Signos de descompensación',
    intro: 'Marca lo que notes en los últimos días. Anota también tu peso de hoy si te pesas en casa.',
    items: [
      'Aumento de peso de 2 kg o más en tres días.',
      'Hinchazón nueva o mayor en piernas y tobillos.',
      'Falta de aire al acostarte o necesidad de dormir con más almohadas.',
      'Cansancio o ahogo con actividades que antes hacías sin problema.',
      'Tos seca persistente o sibilancias.',
      'Orinar mucho menos de lo habitual.',
    ],
    nota: 'Si hay dolor en el pecho, desmayo o dificultad para respirar en reposo, busca urgencias. No aumentes diuréticos por tu cuenta.',
  },
  asma: {
    tipo: 'checklist',
    antesDe: 'Cuándo consultar',
    titulo: '¿Está empeorando tu asma?',
    intro: 'Marca lo que aplique. El objetivo es reconocer una crisis antes de que sea grave.',
    items: [
      'Necesitas el inhalador de rescate más de dos veces por semana.',
      'Te despiertas por la noche con tos o silbidos.',
      'La actividad física se te hace difícil por falta de aire.',
      'El alivio con el inhalador dura poco.',
      'Cuesta terminar una frase por falta de aire.',
      'Los labios o las uñas se ven azulados.',
    ],
    nota: 'Los dos últimos son signos de gravedad: busca urgencias. No uses el inhalador de rescate como único tratamiento de fondo.',
  },
  epoc: {
    tipo: 'checklist',
    antesDe: 'Cuándo consultar',
    titulo: 'Signos de una exacerbación de EPOC',
    intro: 'Marca lo que hayas notado. Una exacerbación puede empezar con cambios pequeños.',
    items: [
      'Más falta de aire que de costumbre.',
      'Más tos o más flema, o flema que cambia de color.',
      'Sibilancias nuevas o más intensas.',
      'Necesitas más inhalador de rescate.',
      'Fiebre o malestar general.',
      'Confusión o somnolencia inusual.',
    ],
    nota: 'La confusión, la somnolencia o la dificultad para respirar en reposo requieren urgencias. No inicies antibióticos sin valoración.',
  },
  obesidad: {
    tipo: 'preparar',
    antesDe: 'Preguntas frecuentes',
    titulo: 'Prepara tu consulta de peso y metabolismo',
    intro: 'Marca lo que ya tienes. Sirve para llegar con información concreta, sin juicios.',
    items: [
      'Tu peso actual y una medida de cintura.',
      'Los medicamentos y suplementos que tomas.',
      'Qué has intentado antes y qué pasó.',
      'Cómo duermes y cuánto te mueves en una semana.',
      'Tus horarios de comida y quién cocina en casa.',
      'Qué te gustaría lograr y para qué.',
    ],
    nota: 'El objetivo no es una cifra de báscula: es mejorar salud, función y calidad de vida sin dietas extremas.',
  },
  higadoGraso: {
    tipo: 'preparar',
    antesDe: 'Preguntas frecuentes',
    titulo: 'Prepara tu cita por hígado graso',
    intro: 'Marca lo que tengas a mano. Ayuda a que la conversación no se quede en «baje de peso».',
    items: [
      'Tus exámenes de hígado (ALT, AST, GGT) y la fecha.',
      'Ecografía o elastografía, si te las hicieron.',
      'Tu peso, cintura y consumo de alcohol.',
      'Medicamentos, incluidas vitaminas y analgésicos.',
      'Antecedentes de diabetes, colesterol alto o presión alta.',
      'Tus preguntas sobre alimentación y ejercicio.',
    ],
    nota: 'No suspendas medicamentos ni empieces suplementos «para el hígado» sin revisión.',
  },
  gastritis: {
    tipo: 'quiz',
    antesDe: 'Preguntas frecuentes',
    titulo: 'Mitos de la gastritis y el reflujo',
    intro: 'Responde y lee la explicación. La dieta y el tratamiento dependen de la causa.',
    preguntas: [
      {
        q: 'La leche cura la gastritis.',
        opciones: ['Verdadero', 'Falso'],
        correcta: 1,
        explica: 'Puede calmar por un momento, pero no cura ni elimina la causa. En algunas personas empeora la distensión o el reflujo.',
      },
      {
        q: 'Helicobacter pylori se trata con antibióticos.',
        opciones: ['Verdadero', 'Falso'],
        correcta: 0,
        explica: 'Sí, con un esquema indicado por el médico y confirmación de erradicación cuando corresponde.',
      },
      {
        q: 'Los antiinflamatorios pueden producir gastritis o úlceras.',
        opciones: ['Verdadero', 'Falso'],
        correcta: 0,
        explica: 'Sí, sobre todo los AINE como ibuprofeno, naproxeno y diclofenaco, y más aún en personas mayores o con anticoagulantes.',
      },
      {
        q: 'Toda persona con ardor necesita endoscopia de inmediato.',
        opciones: ['Verdadero', 'Falso'],
        correcta: 1,
        explica: 'No siempre. Hay señales de alarma que sí la indican: sangrado, anemia, dificultad para tragar, pérdida de peso o vómitos persistentes.',
      },
    ],
    nota: 'El café, el alcohol y las comidas grasas no afectan igual a todos. La prueba y el registro ayudan más que las listas rígidas.',
  },
  colonIrritable: {
    tipo: 'checklist',
    antesDe: 'Cuándo consultar',
    titulo: 'Señales que no se explican solo por colon irritable',
    intro: 'Marca lo que tengas. El colon irritable no causa sangrado, fiebre ni pérdida de peso sin otra explicación.',
    items: [
      'Sangre en las heces o heces negras.',
      'Fiebre sin causa clara.',
      'Pérdida de peso involuntaria.',
      'Anemia o fatiga marcada.',
      'Síntomas que empezaron después de los 50 años.',
      'Despertar por dolor o diarrea nocturna.',
    ],
    nota: 'Si marcaste alguno, coméntalo pronto con tu médico. No lo atribuyas al colon irritable sin valoración.',
  },
  estrenimiento: {
    tipo: 'checklist',
    antesDe: 'Cuándo consultar',
    titulo: 'Señales de alarma del estreñimiento',
    intro: 'Marca lo que aplique. El estreñimiento común mejora con hábitos; estas señales piden consulta.',
    items: [
      'Sangre en las heces.',
      'Dolor abdominal intenso o vómitos.',
      'Pérdida de peso sin explicación.',
      'Estreñimiento nuevo después de los 50 años.',
      'Heces muy delgadas de forma persistente.',
      'Necesidad de laxantes durante semanas sin control.',
    ],
    nota: 'No uses laxantes estimulantes todos los días sin revisión. La fibra y el agua solo ayudan si se aumentan de forma gradual.',
  },
  infeccionUrinaria: {
    tipo: 'checklist',
    antesDe: 'Cuándo consultar',
    titulo: '¿Es una infección complicada?',
    intro: 'Marca lo que sientas. La cistitis simple no suele dar fiebre alta ni dolor en el costado.',
    items: [
      'Fiebre o escalofríos.',
      'Dolor en la espalda o el costado.',
      'Vómitos o náuseas intensas.',
      'Confusión o somnolencia.',
      'Embarazo o inmunosupresión.',
      'Síntomas en un hombre o en un niño pequeño.',
    ],
    nota: 'Estos casos necesitan valoración. No reutilices antibióticos de una infección anterior.',
  },
  artrosis: {
    tipo: 'preparar',
    antesDe: 'Preguntas frecuentes',
    titulo: 'Prepara tu cita por dolor articular',
    intro: 'Marca lo que ya sepas. Describir bien el dolor cambia la decisión clínica.',
    items: [
      'Desde cuándo y en qué articulación empezó.',
      'Qué lo mejora y qué lo empeora.',
      'Si hay rigidez al levantarte y cuánto dura.',
      'Qué medicamentos o analgésicos has usado.',
      'Si hay hinchazón, enrojecimiento o calor.',
      'Qué actividades dejaste de hacer por el dolor.',
    ],
    nota: 'La hinchazón con fiebre o un dolor súbito e intenso requieren valoración pronto.',
  },
  migrana: {
    tipo: 'checklist',
    antesDe: 'Cuándo consultar',
    titulo: 'Cefaleas que requieren urgencia',
    intro: 'Marca lo que aplique. No todo dolor de cabeza es migraña.',
    items: [
      'Es el peor dolor de cabeza de tu vida.',
      'Empezó de forma súbita, como un golpe.',
      'Viene con fiebre y rigidez de cuello.',
      'Hay debilidad, adormecimiento o dificultad para hablar.',
      'Hay pérdida de visión o visión doble.',
      'Empezó después de un golpe en la cabeza.',
    ],
    nota: 'Si marcaste alguno, busca urgencias. No esperes a que pase con analgésicos.',
  },
  ansiedad: {
    tipo: 'preparar',
    antesDe: 'Preguntas frecuentes',
    titulo: 'Ordena lo que sientes y lo que necesitas',
    intro: 'Marca lo que aplique. No es un diagnóstico; es una forma de llegar a la consulta con palabras claras.',
    items: [
      'Cómo duermo y cuántas veces despierto.',
      'Qué situaciones me aceleran el corazón o me quitan el aire.',
      'Cuánto tiempo llevo así y qué ha cambiado.',
      'Qué he intentado: ejercicio, terapia, medicamentos, alcohol.',
      'Si tengo pensamientos de hacerme daño.',
      'Qué apoyo tengo en casa o en mi trabajo.',
    ],
    nota: 'Si tienes pensamientos de quitarte la vida, busca ayuda inmediata: línea 106 en Colombia o urgencias.',
  },
  gota: {
    tipo: 'checklist',
    antesDe: 'Preguntas frecuentes',
    titulo: 'Durante un ataque de gota',
    intro: 'Marca lo que aplique. El manejo temprano cambia la duración del ataque.',
    items: [
      'Dolor intenso en una articulación, sobre todo el dedo gordo.',
      'Enrojecimiento y calor en la zona.',
      'Hinchazón que impide mover la articulación.',
      'Fiebre o escalofríos.',
      'Ataques que repiten cada vez más seguido.',
      'Tomas diuréticos o tienes enfermedad renal.',
    ],
    nota: 'La fiebre con una articulación muy inflamada puede ser una infección: requiere valoración urgente. No empieces alopurinol por tu cuenta durante el ataque.',
  },
  renal: {
    tipo: 'checklist',
    antesDe: 'Cuándo consultar',
    titulo: 'Signos de alarma en la enfermedad renal',
    intro: 'Marca lo que notes. La enfermedad renal avanzada puede descompensarse rápido.',
    items: [
      'Menos orina de lo habitual o ausencia de orina.',
      'Hinchazón nueva de piernas, cara o abdomen.',
      'Falta de aire en reposo o al acostarse.',
      'Vómito persistente o incapacidad para comer o beber.',
      'Confusión, somnolencia o debilidad marcada.',
      'Dolor en el pecho o palpitaciones con mareo.',
    ],
    nota: 'Si marcaste uno o más, busca valoración hoy. No aumentes ni suspendas medicamentos por tu cuenta.',
  },
  fibrilacion: {
    tipo: 'checklist',
    antesDe: 'Cuándo consultar',
    titulo: 'Signos de alarma con fibrilación auricular',
    intro: 'Marca lo que sientas ahora. La fibrilación auricular puede complicarse con un ACV o una arritmia grave.',
    items: [
      'Debilidad o adormecimiento de un lado del cuerpo.',
      'Dificultad para hablar o entender.',
      'Pérdida súbita de visión o visión doble.',
      'Dolor en el pecho o presión que no cede.',
      'Desmayo o casi desmayo.',
      'Falta de aire intensa o repentina.',
      'Sangrado que no se detiene si tomas anticoagulante.',
    ],
    nota: 'Los primeros cuatro son signos de accidente cerebrovascular: llama a urgencias de inmediato. No esperes a que pase.',
  },
  saludMental: {
    tipo: 'preparar',
    antesDe: 'Preguntas frecuentes',
    titulo: 'Prepara tu consulta de salud mental',
    intro: 'Marca lo que ya tengas. No es un diagnóstico; es una forma de llegar con información clara.',
    items: [
      'Desde cuándo te sientes así y cómo ha cambiado.',
      'Cómo duermes, comes y te concentras.',
      'Qué situaciones empeoran los síntomas.',
      'Qué has intentado: terapia, medicamentos, ejercicio, alcohol.',
      'Si tienes pensamientos de hacerte daño o de quitarte la vida.',
      'Qué apoyo tienes y qué te gustaría lograr.',
    ],
    nota: 'Si tienes pensamientos de quitarte la vida, busca ayuda inmediata: línea 106 en Colombia o urgencias.',
  },
  piel: {
    tipo: 'preparar',
    antesDe: 'Preguntas frecuentes',
    titulo: 'Prepara tu consulta de dermatología',
    intro: 'Marca lo que tengas a mano. Una buena descripción ahorra tratamientos equivocados.',
    items: [
      'Desde cuándo apareció y si cambió de tamaño o forma.',
      'Qué productos usas en la piel y desde cuándo.',
      'Si hay picazón, dolor, pus o sangrado.',
      'Qué tratamientos has probado y por cuánto tiempo.',
      'Si hay antecedentes de alergia, asma o eccema.',
      'Si estás embarazada o planeas un embarazo.',
    ],
    nota: 'No compartas cremas ni medicamentos con otras personas. Si hay fiebre, ampollas o enrojecimiento extenso, busca valoración urgente.',
  },
  hueso: {
    tipo: 'preparar',
    antesDe: 'Preguntas frecuentes',
    titulo: 'Prepara tu consulta de hueso y menopausia',
    intro: 'Marca lo que ya tengas. La osteoporosis se decide con historia, densidad ósea y riesgo de fractura.',
    items: [
      'Tu última densitometría ósea (DXA) y la fecha.',
      'Fracturas previas y cómo ocurrieron.',
      'Medicamentos, sobre todo corticoides y protectores gástricos.',
      'Calcio y vitamina D que consumes o suplementas.',
      'Caídas recientes, mareos o problemas de vista.',
      'Menopausia, cirugías y antecedentes familiares de fractura.',
    ],
    nota: 'No empieces ni suspendas tratamiento para el hueso sin revisión. El calcio solo no trata la osteoporosis establecida.',
  },
  calculos: {
    tipo: 'checklist',
    antesDe: 'Cuándo es una urgencia',
    titulo: 'Signos de alarma en un cálculo renal',
    intro: 'Marca lo que aplique. Un cálculo con infección o con el riñón bloqueado puede ser una urgencia.',
    items: [
      'Fiebre o escalofríos con dolor de costado.',
      'Vómito que impide beber o tomar analgésicos.',
      'Ausencia de orina.',
      'Dolor que no cede con el tratamiento indicado.',
      'Embarazo con cólico renal.',
      'Un solo riñón o enfermedad renal conocida.',
    ],
    nota: 'Si marcaste uno o más, busca urgencias. La fiebre con obstrucción requiere antibióticos y drenaje urgente.',
  },
};

export const COMUNIDADES = [
  {
    slug: 'tiroides',
    nombre: 'Tiroides',
    titulo: 'Grupo de apoyo de tiroides: hipotiroidismo, Hashimoto y vivir sin tiroides',
    resumen: 'Comunidad de pacientes tiroideos: levotiroxina, síntomas, Hashimoto, tiroidectomía y acompañamiento educativo. Acceso por WhatsApp.',
    intro: [
      'Reúne a personas con hipotiroidismo, Hashimoto, hipertiroidismo, nódulos o que viven sin tiroides después de una cirugía. La comunidad es el espacio donde las dudas del día a día se conversan sin juicios y sin promesas milagrosas.',
      'Aquí no se ajustan dosis ni se interpretan exámenes por chat. Se comparte experiencia, se ordenan preguntas y se aprende a llegar mejor a la consulta. La información clínica sale de los artículos revisados y del equipo tratante de cada persona.',
    ],
    paraQuien: ['Personas con una condición tiroidea', 'Familiares y cuidadores', 'Quienes empiezan con levotiroxina'],
    queEncuentras: [
      'Experiencias reales sobre levotiroxina, horarios, café, calcio, hierro y cambios de marca.',
      'Ideas para la fatiga, el sueño, el estreñimiento, el cabello y el ánimo, sin dietas restrictivas.',
      'Acompañamiento para preparar consultas y controles.',
    ],
    reglas: [
      'No se comparten dosis ni se recomiendan cambios de tratamiento.',
      'No se publican datos clínicos de otras personas ni capturas de exámenes sin permiso.',
      'Se respeta la experiencia de cada persona y no se vende nada dentro del grupo.',
    ],
    noEs: 'No es un consultorio ni un servicio de urgencias. Si hay dificultad para respirar, dolor en el pecho o pérdida de conciencia, hay que buscar atención médica inmediata.',
    articulos: [
      'como-tomar-levotiroxina-correctamente',
      'alimentos-suplementos-levotiroxina',
      'hashimoto-e-hipotiroidismo',
      'tsh-y-t4-libre',
      'estrenimiento-e-hipotiroidismo',
      'caida-del-cabello-y-tiroides',
      'insomnio-y-tiroides',
      'vivir-sin-tiroides',
      'levotiroxina-para-que-sirve',
    ],
    // Artículos de Feliz Sin Tiroides que muestran el bloque del grupo de
    // apoyo (sin la herramienta ni la lista «para empezar»).
    cluster: [
      'recien-diagnosticado-con-hipotiroidismo',
      'guia-para-recien-diagnosticados-con-hipotiroidismo',
      'diferencia-hipotiroidismo-e-hipertiroidismo',
      'hipotiroidismo-subclinico',
      'cambios-de-peso-e-hipotiroidismo',
      'piel-seca-e-hipotiroidismo',
      'preguntas-control-hipotiroidismo',
      'levotiroxina-y-cafe',
      'levotiroxina-hierro-calcio',
      'levotiroxina-con-comida',
      'olvide-tomar-levotiroxina',
      'viajar-con-levotiroxina',
      'cambio-de-marca-levotiroxina',
      'levotiroxina-y-antiacidos',
      'levotiroxina-trabajo-por-turnos',
      'como-guardar-levotiroxina',
      'primera-consulta-despues-de-tiroidectomia',
      'regreso-a-casa-despues-de-tiroidectomia',
      'cansancio-despues-de-tiroidectomia',
      'caida-del-cabello-despues-de-tiroidectomia',
      'como-acompanar-a-alguien-sin-tiroides',
      'organizar-controles-despues-de-tiroidectomia',
      'preguntas-control-cancer-de-tiroides',
      'como-evaluar-consejos-de-alimentacion-para-hashimoto',
      'hashimoto-y-gluten',
      'hashimoto-y-yodo',
      'selenio-y-hashimoto',
      'dieta-antiinflamatoria-hashimoto',
      'leer-etiqueta-suplemento-hashimoto',
      'alimentacion-e-hipotiroidismo',
      'menu-semanal-hipotiroidismo',
      'lista-de-compras-hipotiroidismo',
      'desayunos-compatibles-levotiroxina',
      'almuerzos-antiinflamatorios-hipotiroidismo',
      'cenas-ligeras-hipotiroidismo',
      'snacks-saludables-tiroides',
      'sopas-y-cremas-tiroides',
      'ensaladas-completas-tiroides',
      'proteinas-saludables-tiroides',
      'postres-saludables-tiroides',
      'batch-cooking-tiroides',
      'infusion-jengibre-curcuma-tiroides',
      'te-verde-tiroides-beneficios-precauciones',
      'batido-antiinflamatorio-tiroides',
      'caldo-de-huesos-tiroides',
      'semillas-de-lino-tiroides',
      'aloe-vera-tiroides-digestion',
      'magnesio-relajacion-muscular-tiroides',
      'adaptogenos-tiroides-ashwagandha',
      'aceites-esenciales-tiroides-mitos',
      'vinagre-de-manzana-tiroides',
      'diario-emocional-hipotiroidismo',
      'cambios-de-animo-hipotiroidismo-consulta',
      'niebla-mental-e-hipotiroidismo',
      'cansancio-emocional-hipotiroidismo',
      'diario-de-sueno-hipotiroidismo',
      'despertares-nocturnos-tiroides',
      'diario-de-sintomas-o-emocional',
    ],
    curso: { ruta: '/curso-de-autocuidado-de-la-tiroides', nombre: 'Autocuidado de la tiroides' },
    guia: { ruta: '/guia/levotiroxina-sin-sorpresas', nombre: 'Levotiroxina sin sorpresas', publico: 'pacientes' },
    guiaPro: { ruta: '/guia/seguridad-del-medicamento', nombre: 'Seguridad del medicamento' },
    grupo: FST_COMMUNITY_URL,
    grupoWhatsapp: 'https://chat.whatsapp.com/EBk67w0Xy88FFWpZVmmdJf',
    herramienta: HERRAMIENTAS.tiroides,
    mensaje: 'Hola Karla, vengo de la comunidad de tiroides en edvanta.co y quiero entrar al grupo de pacientes. ¿Me compartes las reglas?',
    keywords: ['grupo de apoyo de tiroides', 'grupo de apoyo hipotiroidismo', 'foro de hipotiroidismo', 'grupo de apoyo Hashimoto', 'comunidad de pacientes tiroideos', 'grupo de WhatsApp de tiroides'],
    apoyo: {
      corto: 'tiroides',
      para: 'personas con hipotiroidismo, Hashimoto u otra condición de la tiroides',
      seo: 'Grupo de apoyo de tiroides e hipotiroidismo',
      preguntas: [
        ['¿Es un foro de hipotiroidismo?', 'Funciona como un foro de pacientes, pero por WhatsApp y con reglas: se conversan dudas y experiencias sobre hipotiroidismo, Hashimoto, levotiroxina y la vida sin tiroides, sin ajustar dosis ni interpretar exámenes por chat. Además existe el grupo público de Feliz Sin Tiroides.'],
      ],
    },
  },
  {
    slug: 'hipertension-arterial',
    nombre: 'Hipertensión arterial',
    titulo: 'Grupo de apoyo para personas con hipertensión arterial (presión alta)',
    resumen: 'Comunidad para personas con presión alta: medición en casa, adherencia, sal, potasio y acompañamiento. Acceso por WhatsApp con Karla.',
    intro: [
      'La presión alta casi nunca se siente. Por eso la comunidad se centra en medir bien, entender los números y sostener el tratamiento cuando la vida se complica.',
      'Se habla de mediciones, horarios, efectos secundarios, sal, potasio y cómo preparar la consulta. Cada caso se resuelve con el equipo tratante; aquí se comparte experiencia y educación.',
    ],
    paraQuien: ['Personas con hipertensión', 'Quienes miden la presión en casa', 'Cuidadores y familiares'],
    queEncuentras: [
      'Cómo tomar la presión en casa y cómo leer el promedio.',
      'Qué hacer con el olvido de una dosis y cómo organizar la rutina.',
      'Ideas de alimentación con menos sal sin comida insípida.',
    ],
    reglas: [
      'No se ajustan dosis ni se cambian medicamentos por chat.',
      'No se comparten cifras de presión de otras personas sin permiso.',
      'No se promueven productos milagro ni suplementos para «limpiar la sangre».',
    ],
    noEs: 'No es un servicio de urgencias. Con dolor en el pecho, falta de aire, debilidad de un lado del cuerpo o dificultad para hablar, hay que acudir a urgencias.',
    articulos: [
      'presion-alta-sintomas-y-como-bajarla',
      'presion-arterial-normal-por-edad',
      'como-tomar-la-presion-arterial-en-casa',
      'alimentos-para-bajar-la-presion-alta',
      'medicamentos-para-la-presion-alta',
      'crisis-hipertensiva-que-hacer',
      'presion-alta-en-el-embarazo',
      'amlodipino-para-que-sirve',
      'losartan-para-que-sirve',
      'enalapril-para-que-sirve',
      'hidroclorotiazida-para-que-sirve',
      'presion-alta-preguntas-frecuentes',
      'guias-de-hipertension-2024-2025-que-cambia',
    ],
    curso: { ruta: '/curso-de-farmacoterapia-de-la-hipertension-arterial', nombre: 'Farmacoterapia de la Hipertensión Arterial' },
    guia: { ruta: '/guia/atencion-farmaceutica-hipertension-arterial', nombre: 'Atención farmacéutica en hipertensión', publico: 'profesionales' },
    guiaPro: { ruta: '/guia/atencion-farmaceutica-hipertension-arterial', nombre: 'Atención farmacéutica en hipertensión' },
    grupoWhatsapp: 'https://chat.whatsapp.com/BfQovlkgfmIDwAO6h2U1pj',
    herramienta: HERRAMIENTAS.hipertension,
    mensaje: 'Hola Karla, vengo de la comunidad de hipertensión en edvanta.co y quiero entrar. ¿Me compartes las reglas?',
    keywords: ['grupo de apoyo hipertensión', 'grupo de apoyo presión alta', 'comunidad de pacientes hipertensos', 'grupo de WhatsApp de hipertensión'],
    apoyo: {
      corto: 'hipertensión',
      para: 'personas con hipertensión arterial (presión alta)',
      seo: 'Grupo de apoyo para personas con presión alta',
    },
  },
  {
    slug: 'diabetes-tipo-2',
    nombre: 'Diabetes tipo 2',
    titulo: 'Grupo de apoyo para personas con diabetes tipo 2 y prediabetes',
    resumen: 'Comunidad de pacientes con diabetes tipo 2: metformina, iSGLT2, GLP-1, hipoglucemias, alimentación y acompañamiento por WhatsApp.',
    intro: [
      'Vivir con diabetes tipo 2 es tomar decisiones todos los días: comer, moverse, medir la glucosa, recordar el medicamento y llegar a los controles. La comunidad existe para que esas decisiones no se tomen a solas.',
      'No se interpretan glucometrías sueltas ni se cambian dosis. Se comparten estrategias para la rutina, la alimentación y las consultas, con información revisada y sin culpa.',
    ],
    paraQuien: ['Personas con diabetes tipo 2', 'Personas con prediabetes', 'Cuidadores y familiares'],
    queEncuentras: [
      'Ideas de desayunos, compras y platos que no disparan la glucosa.',
      'Cómo reconocer y actuar ante una hipoglucemia.',
      'Cómo organizar medicamentos, controles y preguntas para la cita.',
    ],
    reglas: [
      'No se dan dosis ni se cambian insulinas o pastillas por chat.',
      'No se comparten datos de glucosa de otras personas sin permiso.',
      'No se promueven productos «que curan la diabetes».',
    ],
    noEs: 'No es un consultorio. Ante una hipoglucemia grave, pérdida de conciencia o dificultad para respirar, hay que buscar urgencias.',
    articulos: [
      'sintomas-de-diabetes-tipo-2',
      'diabetes-tipo-2-tratamiento',
      'medicamentos-diabetes-tipo-2-preguntas-frecuentes',
      'desayunos-para-diabeticos',
      'resistencia-a-la-insulina-sintomas',
      'metformina-para-que-sirve',
      'semaglutida-para-que-sirve',
      'tirzepatida-para-que-sirve',
      'empagliflozina-para-que-sirve',
      'dapagliflozina-para-que-sirve',
    ],
    curso: { ruta: '/curso-de-farmacoterapia-de-la-diabetes', nombre: 'Farmacoterapia de la Diabetes' },
    guia: { ruta: '/guia/farmacocinetica-clinica-aplicada', nombre: 'Farmacocinética clínica aplicada', publico: 'profesionales' },
    guiaPro: { ruta: '/guia/farmacocinetica-clinica-aplicada', nombre: 'Farmacocinética clínica aplicada' },
    grupoWhatsapp: 'https://chat.whatsapp.com/FSdupEkOaqf1IpViuxbTf0',
    herramienta: HERRAMIENTAS.diabetes,
    mensaje: 'Hola Karla, vengo de la comunidad de diabetes tipo 2 en edvanta.co y quiero entrar. ¿Me compartes las reglas?',
    keywords: ['grupo de apoyo diabetes', 'grupo de apoyo para diabéticos', 'grupo de WhatsApp para diabéticos', 'grupo de apoyo diabetes tipo 2', 'comunidad de pacientes diabéticos'],
    apoyo: {
      corto: 'diabetes tipo 2',
      para: 'personas con diabetes tipo 2 o prediabetes',
      seo: 'Grupo de apoyo de diabetes tipo 2 por WhatsApp',
      preguntas: [
        ['¿Es un grupo de WhatsApp para diabéticos?', 'Sí. Es un grupo de apoyo por WhatsApp para personas con diabetes tipo 2 o prediabetes y sus cuidadores. Se conversan la alimentación, la rutina, los controles y las hipoglucemias, sin cambiar insulinas ni pastillas por chat.'],
      ],
    },
  },
  {
    slug: 'colesterol-alto',
    nombre: 'Colesterol alto',
    titulo: 'Grupo de apoyo para personas con colesterol y triglicéridos altos',
    resumen: 'Comunidad para personas con colesterol o triglicéridos altos: estatinas, alimentación, efectos musculares y seguimiento por WhatsApp.',
    intro: [
      'El colesterol alto no se siente, pero se puede medir, entender y tratar. La comunidad reúne a personas que quieren saber qué significa su perfil lipídico y cómo sostener el plan sin miedo.',
      'Se conversa sobre estatinas, dolor muscular, alimentación, alcohol, triglicéridos y controles. Las decisiones de tratamiento se toman con quien prescribe.',
    ],
    paraQuien: ['Personas con colesterol LDL alto', 'Personas con triglicéridos altos', 'Quienes toman estatinas y tienen dudas'],
    queEncuentras: [
      'Cómo leer un perfil lipídico sin quedarse solo con el colesterol total.',
      'Qué hacer si aparece dolor muscular con una estatina.',
      'Ideas de alimentación y compras para bajar grasa saturada.',
    ],
    reglas: [
      'No se suspenden ni se cambian estatinas por chat.',
      'No se promueven suplementos «para limpiar las arterias».',
      'No se comparten exámenes de otras personas sin permiso.',
    ],
    noEs: 'No es un consultorio. El dolor en el pecho, la falta de aire o la debilidad súbita requieren urgencias.',
    articulos: [
      'colesterol-alto-sintomas-y-causas',
      'trigliceridos-altos-que-hacer',
      'estatinas-efectos-secundarios',
      'alimentos-para-bajar-el-colesterol',
      'atorvastatina-para-que-sirve',
      'rosuvastatina-para-que-sirve',
      'dislipidemias-manejo-farmacologico',
    ],
    curso: { ruta: '/curso-de-farmacologia-cardiovascular', nombre: 'Farmacología Cardiovascular' },
    guia: { ruta: '/guia/seguridad-del-medicamento', nombre: 'Seguridad del medicamento', publico: 'profesionales' },
    guiaPro: { ruta: '/guia/seguridad-del-medicamento', nombre: 'Seguridad del medicamento' },
    grupoWhatsapp: 'https://chat.whatsapp.com/CZS3OTPvWvh4sCuNrrWWYT',
    herramienta: HERRAMIENTAS.colesterol,
    mensaje: 'Hola Karla, vengo de la comunidad de colesterol alto en edvanta.co y quiero entrar. ¿Me compartes las reglas?',
    keywords: ['grupo de apoyo colesterol alto', 'grupo de apoyo triglicéridos altos', 'comunidad de colesterol', 'grupo de WhatsApp de colesterol'],
    apoyo: {
      corto: 'colesterol alto',
      para: 'personas con colesterol o triglicéridos altos',
      seo: 'Grupo de apoyo para colesterol y triglicéridos altos',
    },
  },
  {
    slug: 'insuficiencia-cardiaca',
    nombre: 'Insuficiencia cardíaca',
    titulo: 'Grupo de apoyo para personas con insuficiencia cardíaca y sus cuidadores',
    resumen: 'Comunidad para personas con insuficiencia cardíaca: peso diario, diuréticos, sal, signos de alarma y acompañamiento por WhatsApp.',
    intro: [
      'La insuficiencia cardíaca se cuida entre consultas. Pesar, mirar los tobillos, tomar los medicamentos y reconocer los cambios a tiempo mejora la vida y evita hospitalizaciones.',
      'La comunidad acompaña ese trabajo diario. No se ajustan diuréticos ni se cambian dosis: se comparten rutinas, señales de alarma y preguntas para el equipo tratante.',
    ],
    paraQuien: ['Personas con insuficiencia cardíaca', 'Familiares y cuidadores', 'Quienes toman diuréticos'],
    queEncuentras: [
      'Cómo registrar el peso y detectar una descompensación temprano.',
      'Ideas para comer con menos sal sin perder sabor.',
      'Cómo organizar varios medicamentos y horarios.',
    ],
    reglas: [
      'No se aumentan ni se suspenden diuréticos por chat.',
      'No se comparten pesos ni exámenes de otras personas sin permiso.',
      'No se promueven productos milagro para el corazón.',
    ],
    noEs: 'No es un servicio de urgencias. Ante dolor en el pecho, desmayo o falta de aire en reposo, hay que acudir de inmediato.',
    articulos: [
      'insuficiencia-cardiaca-sintomas-y-tratamiento',
      'insuficiencia-cardiaca-medicamentos-preguntas-frecuentes',
      'furosemida-para-que-sirve',
      'falla-cardiaca-guia-esc-2026-cambios',
    ],
    curso: { ruta: '/curso-de-farmacoterapia-de-la-insuficiencia-cardiaca', nombre: 'Farmacoterapia de la Insuficiencia Cardíaca' },
    guia: { ruta: '/guia/seguridad-del-medicamento', nombre: 'Seguridad del medicamento', publico: 'profesionales' },
    guiaPro: { ruta: '/guia/seguridad-del-medicamento', nombre: 'Seguridad del medicamento' },
    grupoWhatsapp: 'https://chat.whatsapp.com/CGxJPUNiF3967e9SQFGCfp',
    herramienta: HERRAMIENTAS.insuficienciaCardiaca,
    mensaje: 'Hola Karla, vengo de la comunidad de insuficiencia cardíaca en edvanta.co y quiero entrar. ¿Me compartes las reglas?',
    keywords: ['grupo de apoyo insuficiencia cardíaca', 'grupo de apoyo para pacientes cardíacos', 'comunidad de insuficiencia cardíaca', 'grupo de apoyo para cuidadores de pacientes cardíacos'],
    apoyo: {
      corto: 'insuficiencia cardíaca',
      para: 'personas con insuficiencia cardíaca',
      seo: 'Grupo de apoyo para insuficiencia cardíaca',
    },
  },
  {
    slug: 'asma',
    nombre: 'Asma',
    titulo: 'Grupo de apoyo para personas con asma: inhaladores, crisis y control',
    resumen: 'Comunidad de personas con asma: técnica de inhalación, control, crisis, desencadenantes y acompañamiento por WhatsApp.',
    intro: [
      'El asma se controla, no se «aguanta». La mayoría de las crisis se pueden prevenir cuando el inhalador de fondo se usa bien y la técnica se revisa.',
      'La comunidad comparte cómo vivir con asma sin que el miedo a la crisis organice todo. No se cambian inhaladores ni dosis por chat.',
    ],
    paraQuien: ['Personas con asma', 'Padres y cuidadores de niños con asma', 'Quienes usan inhalador'],
    queEncuentras: [
      'Cómo revisar la técnica del inhalador y de la cámara.',
      'Cómo reconocer una crisis y cuándo ir a urgencias.',
      'Ideas para controlar polvo, humo y otros desencadenantes.',
    ],
    reglas: [
      'No se cambian inhaladores ni dosis por chat.',
      'No se comparten datos clínicos de otras personas sin permiso.',
      'No se promueven productos «que curan el asma».',
    ],
    noEs: 'No es un servicio de urgencias. Si cuesta hablar, los labios se ven azulados o el inhalador no alivia, hay que buscar urgencias.',
    articulos: [
      'asma-bronquial-sintomas-y-tratamiento',
      'inhaladores-para-el-asma-preguntas-frecuentes',
      'budesonida-formoterol-mart-air-gina-2026',
      'salbutamol-para-que-sirve',
      'prednisona-para-que-sirve',
    ],
    curso: { ruta: '/curso-de-farmacoterapia-del-asma-y-la-epoc', nombre: 'Farmacoterapia del Asma y la EPOC' },
    guia: { ruta: '/guia/problemas-farmacoterapeuticos', nombre: 'Problemas farmacoterapéuticos', publico: 'profesionales' },
    guiaPro: { ruta: '/guia/problemas-farmacoterapeuticos', nombre: 'Problemas farmacoterapéuticos' },
    grupoWhatsapp: 'https://chat.whatsapp.com/EIyU5CIiu3n5OksuonUzPX',
    herramienta: HERRAMIENTAS.asma,
    mensaje: 'Hola Karla, vengo de la comunidad de asma en edvanta.co y quiero entrar. ¿Me compartes las reglas?',
    keywords: ['grupo de apoyo asma', 'comunidad de asma', 'grupo de WhatsApp de asma', 'comunidad de pacientes asmáticos'],
    apoyo: {
      corto: 'asma',
      para: 'personas con asma',
      seo: 'Grupo de apoyo para personas con asma',
    },
  },
  {
    slug: 'epoc',
    nombre: 'EPOC',
    titulo: 'Grupo de apoyo para personas con EPOC: vivir mejor con la enfermedad pulmonar',
    resumen: 'Comunidad para personas con EPOC: inhaladores, exacerbaciones, ejercicio, vacunas y acompañamiento educativo por WhatsApp.',
    intro: [
      'La EPOC cambia la respiración, pero no define a la persona. La comunidad reúne a quienes conviven con ella para compartir rutinas, ejercicios y señales de alarma.',
      'La rehabilitación, la vacunación y el uso correcto de inhaladores son parte del cuidado. No se inician antibióticos ni corticoides por chat.',
    ],
    paraQuien: ['Personas con EPOC', 'Quienes conviven con humo de leña o tabaco', 'Cuidadores'],
    queEncuentras: [
      'Cómo reconocer una exacerbación antes de que sea grave.',
      'Ideas de actividad física adaptada y respiración.',
      'Cómo organizar inhaladores y vacunas.',
    ],
    reglas: [
      'No se inician antibióticos ni corticoides por chat.',
      'No se cambian inhaladores ni dosis por chat.',
      'No se estigmatiza a quien fuma o fumó.',
    ],
    noEs: 'No es un servicio de urgencias. La confusión, la somnolencia o la falta de aire en reposo requieren atención inmediata.',
    articulos: [
      'epoc-que-es-sintomas-y-tratamiento',
      'inhaladores-para-el-asma-preguntas-frecuentes',
    ],
    curso: { ruta: '/curso-de-farmacoterapia-del-asma-y-la-epoc', nombre: 'Farmacoterapia del Asma y la EPOC' },
    guia: { ruta: '/guia/problemas-farmacoterapeuticos', nombre: 'Problemas farmacoterapéuticos', publico: 'profesionales' },
    guiaPro: { ruta: '/guia/problemas-farmacoterapeuticos', nombre: 'Problemas farmacoterapéuticos' },
    grupoWhatsapp: 'https://chat.whatsapp.com/EwGdlzw75R6Lrtu02uemqT',
    herramienta: HERRAMIENTAS.epoc,
    mensaje: 'Hola Karla, vengo de la comunidad de EPOC en edvanta.co y quiero entrar. ¿Me compartes las reglas?',
    keywords: ['grupo de apoyo EPOC', 'comunidad de EPOC', 'grupo de apoyo enfermedad pulmonar', 'comunidad de pacientes con EPOC'],
    apoyo: {
      corto: 'EPOC',
      para: 'personas con EPOC',
      seo: 'Grupo de apoyo para personas con EPOC',
    },
  },
  {
    slug: 'obesidad',
    nombre: 'Obesidad y metabolismo',
    titulo: 'Grupo de apoyo para la obesidad y la salud metabólica, sin juicios',
    resumen: 'Comunidad para personas con obesidad: hábitos, medicamentos, mitos, salud metabólica y acompañamiento sin juicios por WhatsApp.',
    intro: [
      'La obesidad no es falta de voluntad. Es una condición con causas biológicas, sociales y emocionales. La comunidad existe para hablar de salud sin básculas como castigo.',
      'Se conversan hábitos sostenibles, medicamentos cuando están indicados, sueño, movimiento y cómo llegar a la consulta sin vergüenza. No se venden dietas ni productos milagro.',
    ],
    paraQuien: ['Personas con obesidad', 'Personas con resistencia a la insulina', 'Quienes buscan hábitos sostenibles'],
    queEncuentras: [
      'Ideas de comida realista, compras y porciones sin dietas extremas.',
      'Cómo hablar de peso con el equipo de salud sin sentirse juzgado.',
      'Qué esperar de los medicamentos para la obesidad cuando están indicados.',
    ],
    reglas: [
      'No se promueven dietas milagro, ayunos extremos ni productos sin registro.',
      'No se juzga el cuerpo ni las decisiones de nadie.',
      'No se dan dosis de medicamentos por chat.',
    ],
    noEs: 'No es un programa de pérdida de peso ni un consultorio. Los medicamentos requieren valoración y seguimiento.',
    articulos: [
      'como-bajar-de-peso-de-forma-saludable',
      'deficit-calorico-como-calcularlo',
      'ayuno-intermitente-funciona',
      'ozempic-para-bajar-de-peso',
      'orlistat-para-bajar-de-peso',
      'pastillas-para-adelgazar-riesgos',
      'resistencia-a-la-insulina-sintomas',
      'semaglutida-para-que-sirve',
      'tirzepatida-para-que-sirve',
      'menu-semanal-saludable-para-bajar-de-peso',
      'ozempic-wegovy-mounjaro-aprobados-colombia',
      'liraglutida-vs-semaglutida-vs-tirzepatida',
    ],
    curso: { ruta: '/curso-de-farmacologia-endocrina', nombre: 'Farmacología Endocrina' },
    guia: { ruta: '/guia/sana-tu-metabolismo', nombre: 'Sana tu metabolismo', publico: 'pacientes' },
    guiaPro: { ruta: '/guia/seguridad-del-medicamento', nombre: 'Seguridad del medicamento' },
    grupoWhatsapp: 'https://chat.whatsapp.com/HnvLDicDBkK4Fg1UL09hrY',
    herramienta: HERRAMIENTAS.obesidad,
    mensaje: 'Hola Karla, vengo de la comunidad de obesidad y metabolismo en edvanta.co y quiero entrar. ¿Me compartes las reglas?',
    keywords: ['grupo de apoyo obesidad', 'grupo de apoyo para bajar de peso', 'comunidad de obesidad', 'grupo de WhatsApp para bajar de peso', 'comunidad de salud metabólica'],
    apoyo: {
      corto: 'obesidad',
      para: 'personas con obesidad o resistencia a la insulina',
      seo: 'Grupo de apoyo para la obesidad y bajar de peso',
    },
  },
  {
    slug: 'higado-graso',
    nombre: 'Hígado graso',
    titulo: 'Grupo de apoyo para personas con hígado graso',
    resumen: 'Comunidad para personas con hígado graso: peso, alimentación, alcohol, exámenes y seguimiento educativo por WhatsApp.',
    intro: [
      'El hígado graso suele descubrirse por una ecografía o por exámenes alterados, no por síntomas. La comunidad ayuda a entender qué sigue y cómo cuidar el hígado sin extremismos.',
      'Se habla de peso, alimentación, alcohol, ejercicio y controles. No se suspenden medicamentos ni se recomiendan suplementos «hepáticos» por chat.',
    ],
    paraQuien: ['Personas con hígado graso', 'Personas con exámenes del hígado alterados', 'Cuidadores'],
    queEncuentras: [
      'Cómo interpretar ALT, AST y GGT sin alarmarse de más.',
      'Ideas de alimentación y actividad física sostenibles.',
      'Qué preguntar en la próxima consulta.',
    ],
    reglas: [
      'No se recomiendan suplementos ni «detox» por chat.',
      'No se suspenden medicamentos sin el prescriptor.',
      'No se comparten exámenes de otras personas sin permiso.',
    ],
    noEs: 'No es un consultorio. El dolor abdominal intenso, la ictericia o el vómito con sangre requieren urgencias.',
    articulos: [
      'higado-graso-sintomas-y-tratamiento',
      'alimentos-para-bajar-el-colesterol',
    ],
    curso: { ruta: '/curso-de-farmacologia-gastrointestinal', nombre: 'Farmacología Gastrointestinal' },
    guia: { ruta: '/guia/seguridad-del-medicamento', nombre: 'Seguridad del medicamento', publico: 'profesionales' },
    guiaPro: { ruta: '/guia/seguridad-del-medicamento', nombre: 'Seguridad del medicamento' },
    grupoWhatsapp: 'https://chat.whatsapp.com/IBpPHcY7yE280Ax20y4KAY',
    herramienta: HERRAMIENTAS.higadoGraso,
    mensaje: 'Hola Karla, vengo de la comunidad de hígado graso en edvanta.co y quiero entrar. ¿Me compartes las reglas?',
    keywords: ['grupo de apoyo hígado graso', 'comunidad de hígado graso', 'comunidad de pacientes con hígado graso', 'grupo de WhatsApp de hígado graso'],
    apoyo: {
      corto: 'hígado graso',
      para: 'personas con hígado graso',
      seo: 'Grupo de apoyo para personas con hígado graso',
    },
  },
  {
    slug: 'gastritis-y-reflujo',
    nombre: 'Gastritis y reflujo',
    titulo: 'Grupo de apoyo para gastritis y reflujo gastroesofágico',
    resumen: 'Comunidad para personas con gastritis o reflujo: síntomas, alimentación, omeprazol, Helicobacter pylori y acompañamiento por WhatsApp.',
    intro: [
      'El ardor, la plenitud y el reflujo afectan la comida, el sueño y el trabajo. La comunidad ayuda a separar mitos de lo que sí tiene evidencia y a llegar mejor a la consulta.',
      'Se habla de comidas, horarios, antiinflamatorios, café, alcohol y tratamiento. No se indican antibióticos ni antisecretores por chat.',
    ],
    paraQuien: ['Personas con gastritis', 'Personas con reflujo', 'Quienes toman omeprazol'],
    queEncuentras: [
      'Qué alimentos y hábitos suelen ayudar y cuáles no.',
      'Cómo registrar síntomas y desencadenantes.',
      'Qué preguntar si el tratamiento no funciona.',
    ],
    reglas: [
      'No se indican antibióticos ni omeprazol por chat.',
      'No se comparten endoscopias de otras personas sin permiso.',
      'No se promueven «desintoxicaciones» ni dietas extremas.',
    ],
    noEs: 'No es un consultorio. El vómito con sangre, las heces negras, la dificultad para tragar o la pérdida de peso requieren valoración urgente.',
    articulos: [
      'gastritis-sintomas-causas-tratamiento',
      'dieta-para-la-gastritis',
      'omeprazol-para-que-sirve',
      'reflujo-gastroesofagico-sintomas',
    ],
    curso: { ruta: '/curso-de-farmacologia-gastrointestinal', nombre: 'Farmacología Gastrointestinal' },
    guia: { ruta: '/guia/desinflama-tu-estomago-21-dias', nombre: 'Desinflama tu estómago en 21 días', publico: 'pacientes' },
    guiaPro: { ruta: '/guia/problemas-farmacoterapeuticos', nombre: 'Problemas farmacoterapéuticos' },
    grupoWhatsapp: 'https://chat.whatsapp.com/CUzBkbRg0Gq7VErWhxm899',
    herramienta: HERRAMIENTAS.gastritis,
    mensaje: 'Hola Karla, vengo de la comunidad de gastritis y reflujo en edvanta.co y quiero entrar. ¿Me compartes las reglas?',
    keywords: ['grupo de apoyo gastritis', 'grupo de apoyo reflujo', 'comunidad de pacientes con gastritis', 'grupo de WhatsApp de gastritis'],
    apoyo: {
      corto: 'gastritis y reflujo',
      para: 'personas con gastritis o reflujo',
      seo: 'Grupo de apoyo para gastritis y reflujo',
    },
  },
  {
    slug: 'colon-irritable',
    nombre: 'Colon irritable',
    titulo: 'Grupo de apoyo para personas con colon irritable',
    resumen: 'Comunidad para personas con colon irritable: síntomas, dieta FODMAP, estrés, seguimiento y acompañamiento por WhatsApp.',
    intro: [
      'El colon irritable no daña el intestino, pero puede condicionar la vida diaria. La comunidad ayuda a ordenar síntomas, probar cambios con método y dejar de perseguir dietas contradictorias.',
      'Se habla de fibra, FODMAP, estrés, sueño y seguimiento. No se diagnostica ni se descartan otras causas por chat.',
    ],
    paraQuien: ['Personas con colon irritable', 'Personas con hinchazón y cambios del ritmo intestinal', 'Cuidadores'],
    queEncuentras: [
      'Cómo registrar síntomas y alimentos sin obsesionarse.',
      'Qué es la dieta baja en FODMAP y por qué no es para siempre.',
      'Ideas para el estrés y el sueño que influyen en el intestino.',
    ],
    reglas: [
      'No se diagnostica ni se descartan enfermedades por chat.',
      'No se recomiendan dietas restrictivas sin acompañamiento.',
      'No se comparten estudios de otras personas sin permiso.',
    ],
    noEs: 'No es un consultorio. La sangre en heces, la fiebre, la pérdida de peso o el dolor nocturno requieren valoración.',
    articulos: [
      'colon-irritable-sintomas-y-dieta',
      'gastritis-sintomas-causas-tratamiento',
      'buscapina-para-que-sirve',
    ],
    curso: { ruta: '/curso-de-farmacologia-gastrointestinal', nombre: 'Farmacología Gastrointestinal' },
    guia: { ruta: '/guia/guia-de-probioticos', nombre: 'Guía de probióticos', publico: 'pacientes' },
    guiaPro: { ruta: '/guia/problemas-farmacoterapeuticos', nombre: 'Problemas farmacoterapéuticos' },
    herramienta: HERRAMIENTAS.colonIrritable,
    mensaje: 'Hola Karla, vengo de la comunidad de colon irritable en edvanta.co y quiero entrar. ¿Me compartes las reglas?',
    keywords: ['grupo de apoyo colon irritable', 'grupo de apoyo síndrome de intestino irritable', 'comunidad de colon irritable', 'comunidad de pacientes con colon irritable'],
    apoyo: {
      corto: 'colon irritable',
      para: 'personas con colon irritable (síndrome de intestino irritable)',
      seo: 'Grupo de apoyo para personas con colon irritable',
    },
  },
  {
    slug: 'estrenimiento',
    nombre: 'Estreñimiento',
    titulo: 'Grupo de apoyo para personas con estreñimiento',
    resumen: 'Comunidad para personas con estreñimiento: fibra, agua, laxantes, causas y acompañamiento educativo por WhatsApp.',
    intro: [
      'El estreñimiento es frecuente y muchas veces se trata con laxantes sin revisar la causa. La comunidad ayuda a ordenar hábitos, entender los tipos de laxantes y consultar a tiempo.',
      'Se habla de fibra, agua, movimiento, horarios y medicamentos que lo producen. No se indican laxantes ni enemas por chat.',
    ],
    paraQuien: ['Personas con estreñimiento', 'Personas que usan laxantes con frecuencia', 'Cuidadores'],
    queEncuentras: [
      'Cómo aumentar la fibra sin inflamarse.',
      'Qué diferencia hay entre laxantes formadores, osmóticos y estimulantes.',
      'Cuándo el estreñimiento necesita consulta.',
    ],
    reglas: [
      'No se indican laxantes ni enemas por chat.',
      'No se promueven «detox» ni colonterapias.',
      'No se comparten datos clínicos de otras personas sin permiso.',
    ],
    noEs: 'No es un consultorio. La sangre en heces, el dolor intenso, los vómitos o la pérdida de peso requieren valoración.',
    articulos: [
      'estrenimiento-cronico-que-hacer',
      'fibra-y-estrenimiento-hipotiroidismo',
      'estrenimiento-e-hipotiroidismo',
    ],
    curso: { ruta: '/curso-de-farmacologia-gastrointestinal', nombre: 'Farmacología Gastrointestinal' },
    guia: { ruta: '/guia/desinflama-tu-estomago-21-dias', nombre: 'Desinflama tu estómago en 21 días', publico: 'pacientes' },
    guiaPro: { ruta: '/guia/problemas-farmacoterapeuticos', nombre: 'Problemas farmacoterapéuticos' },
    grupoWhatsapp: 'https://chat.whatsapp.com/HqE9LPesMzSJbec5RDXz5l',
    herramienta: HERRAMIENTAS.estrenimiento,
    mensaje: 'Hola Karla, vengo de la comunidad de estreñimiento en edvanta.co y quiero entrar. ¿Me compartes las reglas?',
    keywords: ['grupo de apoyo estreñimiento', 'grupo de apoyo estreñimiento crónico', 'comunidad de estreñimiento', 'comunidad de pacientes con estreñimiento'],
    apoyo: {
      corto: 'estreñimiento',
      para: 'personas con estreñimiento',
      seo: 'Grupo de apoyo para personas con estreñimiento',
    },
  },
  {
    slug: 'infeccion-urinaria',
    nombre: 'Infección urinaria',
    titulo: 'Grupo de apoyo para infecciones urinarias de repetición',
    resumen: 'Comunidad para personas con infecciones urinarias recurrentes: síntomas, antibióticos, prevención y acompañamiento por WhatsApp.',
    intro: [
      'La infección urinaria es una de las consultas más frecuentes, y también una de las más automedicadas. La comunidad ayuda a reconocer síntomas, evitar antibióticos sobrantes y prevenir recaídas.',
      'Se habla de hidratación, higiene, relaciones sexuales, menopausia y cuándo consultar. No se indican antibióticos por chat.',
    ],
    paraQuien: ['Personas con infecciones urinarias', 'Personas con infecciones recurrentes', 'Cuidadores'],
    queEncuentras: [
      'Cómo diferenciar una cistitis simple de una infección complicada.',
      'Por qué no hay que reutilizar antibióticos de otra vez.',
      'Medidas de prevención con evidencia y sin mitos.',
    ],
    reglas: [
      'No se indican antibióticos ni se interpretan urocultivos por chat.',
      'No se comparten resultados de otras personas sin permiso.',
      'No se promueven productos «que eliminan la bacteria» sin respaldo.',
    ],
    noEs: 'No es un consultorio. La fiebre, el dolor en el costado, los vómitos o los síntomas en el embarazo requieren valoración.',
    articulos: [
      'infeccion-urinaria-sintomas-tratamiento',
      'nitrofurantoina-para-que-sirve',
      'fosfomicina-para-que-sirve',
      'trimetoprim-sulfametoxazol-para-que-sirve',
      'ciprofloxacino-para-que-sirve',
    ],
    curso: { ruta: '/curso-de-farmacologia-renal', nombre: 'Farmacología Renal' },
    guia: { ruta: '/guia/stewardship-farmaceutico-proa', nombre: 'Stewardship farmacéutico y PROA', publico: 'profesionales' },
    guiaPro: { ruta: '/guia/stewardship-farmaceutico-proa', nombre: 'Stewardship farmacéutico y PROA' },
    grupoWhatsapp: 'https://chat.whatsapp.com/EgG995912tv55D9nhlfQmy',
    herramienta: HERRAMIENTAS.infeccionUrinaria,
    mensaje: 'Hola Karla, vengo de la comunidad de infección urinaria en edvanta.co y quiero entrar. ¿Me compartes las reglas?',
    keywords: ['grupo de apoyo infección urinaria', 'grupo de apoyo infecciones urinarias recurrentes', 'grupo de apoyo cistitis', 'comunidad de infección urinaria'],
    apoyo: {
      corto: 'infección urinaria',
      para: 'personas con infecciones urinarias de repetición',
      seo: 'Grupo de apoyo para infecciones urinarias de repetición',
    },
  },
  {
    slug: 'artrosis-y-dolor-cronico',
    nombre: 'Artrosis y dolor crónico',
    titulo: 'Grupo de apoyo para personas con dolor crónico y artrosis',
    resumen: 'Comunidad para personas con artrosis o dolor crónico: movimiento, analgésicos, seguridad y acompañamiento por WhatsApp.',
    intro: [
      'El dolor crónico no se resuelve solo con pastillas. La comunidad reúne a personas con artrosis, dolor lumbar, fibromialgia y otros dolores persistentes para compartir movimiento seguro, descanso y estrategias reales.',
      'Se habla de ejercicio, peso, calor, analgésicos, sueño y consultas. No se indican opioides ni se cambian dosis por chat.',
    ],
    paraQuien: ['Personas con artrosis', 'Personas con dolor crónico', 'Cuidadores'],
    queEncuentras: [
      'Cómo moverse sin miedo y sin aumentar el dolor.',
      'Qué analgésicos tienen riesgos y por qué.',
      'Cómo preparar la consulta y describir el dolor.',
    ],
    reglas: [
      'No se indican opioides ni se cambian dosis por chat.',
      'No se promueven productos «regeneradores de cartílago» sin evidencia.',
      'No se juzga la capacidad física de nadie.',
    ],
    noEs: 'No es un consultorio. El dolor súbito intenso, la fiebre con hinchazón o la pérdida de fuerza requieren valoración.',
    articulos: [
      'artrosis-sintomas-y-tratamiento',
      'dolor-de-rodilla-causas-y-cuidados',
      'fibromialgia-sintomas-y-tratamiento',
      'dolor-cronico-manejo-farmacologico-seguro',
      'ibuprofeno-para-que-sirve',
      'diclofenaco-para-que-sirve',
      'meloxicam-para-que-sirve',
      'tramadol-para-que-sirve',
      'naproxeno-para-que-sirve',
      'etoricoxib-para-que-sirve',
      'celecoxib-para-que-sirve',
      'metocarbamol-para-que-sirve',
    ],
    curso: { ruta: '/curso-de-farmacologia-del-sistema-nervioso-central', nombre: 'Farmacología del Sistema Nervioso Central' },
    guia: { ruta: '/guia/seguridad-del-medicamento', nombre: 'Seguridad del medicamento', publico: 'profesionales' },
    guiaPro: { ruta: '/guia/seguridad-del-medicamento', nombre: 'Seguridad del medicamento' },
    grupoWhatsapp: 'https://chat.whatsapp.com/L599T3MCUTH9H375RaEQ4c',
    herramienta: HERRAMIENTAS.artrosis,
    mensaje: 'Hola Karla, vengo de la comunidad de artrosis y dolor crónico en edvanta.co y quiero entrar. ¿Me compartes las reglas?',
    keywords: ['grupo de apoyo dolor crónico', 'grupo de apoyo artrosis', 'comunidad de pacientes con dolor crónico', 'comunidad de artrosis'],
    apoyo: {
      corto: 'dolor crónico y artrosis',
      para: 'personas con dolor crónico o artrosis',
      seo: 'Grupo de apoyo para dolor crónico y artrosis',
    },
  },
  {
    slug: 'migrana',
    nombre: 'Migraña',
    titulo: 'Grupo de apoyo para personas con migraña',
    resumen: 'Comunidad para personas con migraña: desencadenantes, crisis, triptanes, prevención y acompañamiento por WhatsApp.',
    intro: [
      'La migraña no es «solo un dolor de cabeza». La comunidad ayuda a identificar patrones, ordenar el diario de crisis y entender las opciones de tratamiento sin normalizar el sufrimiento.',
      'Se habla de sueño, alimentación, estrés, triptanes y prevención. No se indica tratamiento abortivo ni preventivo por chat.',
    ],
    paraQuien: ['Personas con migraña', 'Personas con cefalea frecuente', 'Cuidadores'],
    queEncuentras: [
      'Cómo llevar un diario de crisis útil.',
      'Qué desencadenantes sí importan y cuáles son mitos.',
      'Cómo preparar la consulta cuando el dolor es frecuente.',
    ],
    reglas: [
      'No se indican triptanes ni preventivos por chat.',
      'No se comparten datos clínicos de otras personas sin permiso.',
      'No se promueven productos milagro para el dolor de cabeza.',
    ],
    noEs: 'No es un consultorio. La cefalea súbita e intensa, con fiebre, debilidad o pérdida de visión requiere urgencias.',
    articulos: [
      'migrana-sintomas-y-tratamiento',
      'ibuprofeno-para-que-sirve',
      'acetaminofen-para-que-sirve',
    ],
    curso: { ruta: '/curso-de-farmacologia-del-sistema-nervioso-central', nombre: 'Farmacología del Sistema Nervioso Central' },
    guia: { ruta: '/guia/seguridad-del-medicamento', nombre: 'Seguridad del medicamento', publico: 'profesionales' },
    guiaPro: { ruta: '/guia/seguridad-del-medicamento', nombre: 'Seguridad del medicamento' },
    grupoWhatsapp: 'https://chat.whatsapp.com/Eam3GjYuUWw9wJmY9zJk4W',
    herramienta: HERRAMIENTAS.migrana,
    mensaje: 'Hola Karla, vengo de la comunidad de migraña en edvanta.co y quiero entrar. ¿Me compartes las reglas?',
    keywords: ['grupo de apoyo migraña', 'comunidad de migraña', 'grupo de WhatsApp de migraña', 'comunidad de pacientes con migraña'],
    apoyo: {
      corto: 'migraña',
      para: 'personas con migraña o cefalea frecuente',
      seo: 'Grupo de apoyo para personas con migraña',
    },
  },
  {
    slug: 'ansiedad-e-insomnio',
    nombre: 'Ansiedad e insomnio',
    titulo: 'Grupo de apoyo para personas con ansiedad e insomnio',
    resumen: 'Comunidad para personas con ansiedad o insomnio: rutinas, terapia, medicamentos, sueño y acompañamiento por WhatsApp.',
    intro: [
      'La ansiedad y el insomnio se alimentan entre sí. La comunidad reúne a personas que quieren entender qué les pasa y probar cambios sostenibles sin sentir que «todo está en su cabeza».',
      'Se habla de rutinas, terapia, medicamentos, cafeína y pantallas. No se diagnostica ni se indican ansiolíticos o antidepresivos por chat.',
    ],
    paraQuien: ['Personas con ansiedad', 'Personas con insomnio', 'Cuidadores'],
    queEncuentras: [
      'Rutinas de sueño realistas y qué hacer si no funcionan.',
      'Cómo hablar de ansiedad con el equipo de salud.',
      'Ideas para el día a día sin romanticismo ni culpa.',
    ],
    reglas: [
      'No se diagnostica ni se indican psicofármacos por chat.',
      'No se comparten datos clínicos de otras personas sin permiso.',
      'No se promueven «curas» con suplementos ni dietas.',
    ],
    noEs: 'No es un servicio de crisis. Si hay pensamientos de hacerse daño, hay que buscar ayuda inmediata (línea 106 en Colombia) o urgencias.',
    articulos: [
      'ansiedad-sintomas-fisicos',
      'sertralina-para-que-sirve',
      'valeriana-para-dormir',
      'insomnio-y-tiroides',
    ],
    curso: { ruta: '/curso-de-psicofarmacologia', nombre: 'Psicofarmacología' },
    guia: { ruta: '/guia/entrevista-farmaceutica-avanzada', nombre: 'Entrevista farmacéutica avanzada', publico: 'profesionales' },
    guiaPro: { ruta: '/guia/entrevista-farmaceutica-avanzada', nombre: 'Entrevista farmacéutica avanzada' },
    grupoWhatsapp: 'https://chat.whatsapp.com/JyEPDRpbzCgFncuAKMLiNx',
    herramienta: HERRAMIENTAS.ansiedad,
    mensaje: 'Hola Karla, vengo de la comunidad de ansiedad e insomnio en edvanta.co y quiero entrar. ¿Me compartes las reglas?',
    keywords: ['grupo de apoyo para la ansiedad', 'grupo de apoyo para personas con ansiedad', 'grupo de apoyo ansiedad WhatsApp', 'grupo de apoyo insomnio', 'comunidad de ansiedad'],
    apoyo: {
      corto: 'ansiedad e insomnio',
      para: 'personas con ansiedad o insomnio',
      seo: 'Grupo de apoyo para la ansiedad y el insomnio',
      crisis: 'Si tienes pensamientos de hacerte daño, busca ayuda de inmediato: en Colombia, la línea 106 o el servicio de urgencias más cercano. El grupo de apoyo no es un servicio de crisis.',
    },
  },
  {
    slug: 'gota-y-acido-urico',
    nombre: 'Gota y ácido úrico',
    titulo: 'Grupo de apoyo para gota y ácido úrico alto',
    resumen: 'Comunidad para personas con gota o ácido úrico alto: crisis, alopurinol, colchicina, alimentación y acompañamiento por WhatsApp.',
    intro: [
      'La gota duele, pero se puede controlar. La comunidad ayuda a entender por qué sube el ácido úrico, cómo se trata una crisis y cómo se previene la siguiente.',
      'Se habla de carnes, mariscos, alcohol, bebidas azucaradas, peso y medicamentos. No se indican dosis ni se empieza alopurinol por chat.',
    ],
    paraQuien: ['Personas con gota', 'Personas con ácido úrico alto', 'Cuidadores'],
    queEncuentras: [
      'Qué hacer durante una crisis y qué evitar.',
      'Cómo funciona el alopurinol y por qué no se empieza en plena crisis sin indicación.',
      'Ideas de alimentación sin prohibiciones imposibles.',
    ],
    reglas: [
      'No se indican dosis ni se inicia alopurinol por chat.',
      'No se promueven «dietas para eliminar el ácido úrico» extremas.',
      'No se comparten exámenes de otras personas sin permiso.',
    ],
    noEs: 'No es un consultorio. La fiebre con una articulación inflamada puede ser una infección y requiere valoración urgente.',
    articulos: [
      'gota-sintomas-y-tratamiento',
      'alopurinol-para-que-sirve',
      'dieta-para-el-acido-urico',
    ],
    curso: { ruta: '/curso-de-farmacologia-renal', nombre: 'Farmacología Renal' },
    guia: { ruta: '/guia/seguridad-del-medicamento', nombre: 'Seguridad del medicamento', publico: 'profesionales' },
    guiaPro: { ruta: '/guia/seguridad-del-medicamento', nombre: 'Seguridad del medicamento' },
    grupoWhatsapp: 'https://chat.whatsapp.com/KNtHwGQrUstGcJe06W3urV',
    herramienta: HERRAMIENTAS.gota,
    mensaje: 'Hola Karla, vengo de la comunidad de gota y ácido úrico en edvanta.co y quiero entrar. ¿Me compartes las reglas?',
    keywords: ['grupo de apoyo gota', 'grupo de apoyo ácido úrico', 'comunidad de pacientes con gota', 'comunidad de ácido úrico'],
    apoyo: {
      corto: 'gota y ácido úrico',
      para: 'personas con gota o ácido úrico alto',
      seo: 'Grupo de apoyo para gota y ácido úrico alto',
    },
  },
  {
    slug: 'enfermedad-renal-cronica',
    nombre: 'Enfermedad renal crónica',
    titulo: 'Grupo de apoyo para personas con enfermedad renal crónica (insuficiencia renal)',
    resumen: 'Comunidad para personas con enfermedad renal crónica: creatinina, albuminuria, dieta, medicamentos y acompañamiento por WhatsApp.',
    intro: [
      'La enfermedad renal crónica se cuida entre consultas: presión, glucosa, sal, medicamentos y controles. La comunidad reúne a personas que quieren entender sus exámenes y sostener el plan sin miedo.',
      'No se interpretan exámenes sueltos ni se ajustan dosis por chat. Se comparten experiencias, ideas de alimentación y preguntas para el equipo tratante.',
    ],
    paraQuien: ['Personas con enfermedad renal crónica', 'Personas con diabetes o hipertensión', 'Cuidadores'],
    queEncuentras: [
      'Cómo leer la creatinina, la TFGe y la albuminuria sin alarmarse de más.',
      'Ideas para comer con menos sodio y controlar potasio o fósforo.',
      'Cómo revisar medicamentos y evitar los que dañan el riñón.',
    ],
    reglas: [
      'No se ajustan dosis ni se interpretan exámenes por chat.',
      'No se promueven «limpiezas renales» ni suplementos milagro.',
      'No se comparten resultados de otras personas sin permiso.',
    ],
    noEs: 'No es un consultorio. La disminución de la orina, la hinchazón con falta de aire o la confusión requieren valoración urgente.',
    articulos: [
      'enfermedad-renal-cronica-sintomas-y-etapas',
      'creatinina-alta-que-significa',
      'dieta-para-enfermedad-renal-cronica',
      'insuficiencia-renal-ajuste-farmacos',
    ],
    curso: { ruta: '/curso-de-farmacologia-renal', nombre: 'Farmacología Renal' },
    guiaPro: { ruta: '/guia/seguridad-del-medicamento', nombre: 'Seguridad del medicamento' },
    grupoWhatsapp: 'https://chat.whatsapp.com/DH7bnwCIq7H8Tqhf4WLezQ',
    herramienta: HERRAMIENTAS.renal,
    mensaje: 'Hola Karla, vengo de la comunidad de enfermedad renal crónica en edvanta.co y quiero entrar. ¿Me compartes las reglas?',
    keywords: ['grupo de apoyo para personas con insuficiencia renal', 'grupo de apoyo enfermedad renal crónica', 'grupo de apoyo riñón', 'comunidad de pacientes renales'],
    apoyo: {
      corto: 'enfermedad renal crónica',
      para: 'personas con enfermedad renal crónica o insuficiencia renal',
      seo: 'Grupo de apoyo para personas con insuficiencia renal',
    },
  },
  {
    slug: 'fibrilacion-auricular',
    nombre: 'Fibrilación auricular',
    titulo: 'Grupo de apoyo para fibrilación auricular y personas anticoaguladas',
    resumen: 'Comunidad para personas con fibrilación auricular o anticoaguladas: síntomas, ACV, INR, sangrados y acompañamiento por WhatsApp.',
    intro: [
      'Vivir con fibrilación auricular implica aprender a escuchar el ritmo, entender el riesgo de ACV y convivir con un anticoagulante. La comunidad acompaña ese aprendizaje.',
      'Se habla de palpitaciones, controles, INR, procedimientos y viajes. No se ajustan dosis ni se suspenden anticoagulantes por chat.',
    ],
    paraQuien: ['Personas con fibrilación auricular', 'Personas anticoaguladas', 'Cuidadores'],
    queEncuentras: [
      'Cómo reconocer un ritmo irregular y cuándo buscar urgencias.',
      'Cómo organizar el anticoagulante, los controles y los viajes.',
      'Qué preguntar antes de una cirugía o una endodoncia.',
    ],
    reglas: [
      'No se suspenden ni se cambian anticoagulantes por chat.',
      'No se comparten exámenes o INR de otras personas sin permiso.',
      'No se promueven remedios «para la arritmia» sin respaldo.',
    ],
    noEs: 'No es un servicio de urgencias. El dolor de pecho, el desmayo o los signos de ACV requieren atención inmediata.',
    articulos: [
      'fibrilacion-auricular-sintomas-y-tratamiento',
      'anticoagulantes-cuidados-y-riesgos',
      'warfarina-dieta-e-inr',
      'apixaban-para-que-sirve',
      'anticoagulacion-manejo-farmaceutico',
    ],
    curso: { ruta: '/curso-de-farmacologia-cardiovascular', nombre: 'Farmacología Cardiovascular' },
    guiaPro: { ruta: '/guia/seguridad-del-medicamento', nombre: 'Seguridad del medicamento' },
    grupoWhatsapp: 'https://chat.whatsapp.com/Lj8kb7P8y6t6cgbSx5ypNH',
    herramienta: HERRAMIENTAS.fibrilacion,
    mensaje: 'Hola Karla, vengo de la comunidad de fibrilación auricular en edvanta.co y quiero entrar. ¿Me compartes las reglas?',
    keywords: ['grupo de apoyo fibrilación auricular', 'grupo de apoyo anticoagulados', 'comunidad de pacientes con arritmia', 'comunidad de fibrilación auricular'],
    apoyo: {
      corto: 'fibrilación auricular',
      para: 'personas con fibrilación auricular o que toman anticoagulantes',
      seo: 'Grupo de apoyo para fibrilación auricular',
    },
  },
  {
    slug: 'salud-mental',
    nombre: 'Salud mental',
    titulo: 'Grupo de apoyo para la depresión y la ansiedad',
    resumen: 'Comunidad para personas con depresión, ansiedad o insomnio: apoyo, terapia, medicamentos y acompañamiento por WhatsApp.',
    intro: [
      'La salud mental no es un lujo ni un tema del que haya que avergonzarse. La comunidad reúne a personas que conviven con depresión, ansiedad o insomnio y quieren sostener su tratamiento sin sentirse solas.',
      'No se diagnostica ni se indican psicofármacos por chat. Se comparte experiencia, se ordenan preguntas y se recuerda que pedir ayuda es parte del cuidado.',
    ],
    paraQuien: ['Personas con depresión o ansiedad', 'Personas con insomnio', 'Cuidadores'],
    queEncuentras: [
      'Ideas para ordenar síntomas y llevar un registro útil.',
      'Cómo hablar de salud mental con el equipo y con la familia.',
      'Rutinas de sueño y hábitos que acompañan el tratamiento.',
    ],
    reglas: [
      'No se diagnostica ni se indican psicofármacos por chat.',
      'No se comparten datos clínicos de otras personas sin permiso.',
      'No se promueven «curas» con suplementos ni dietas.',
    ],
    noEs: 'No es un servicio de crisis. Si hay pensamientos de hacerse daño, hay que buscar ayuda inmediata: línea 106 en Colombia o urgencias.',
    articulos: [
      'depresion-sintomas-y-tratamiento',
      'insomnio-que-hacer',
      'ataque-de-panico-sintomas',
      'ansiedad-sintomas-fisicos',
      'sertralina-para-que-sirve',
      'valeriana-para-dormir',
    ],
    curso: { ruta: '/curso-de-psicofarmacologia', nombre: 'Psicofarmacología' },
    guiaPro: { ruta: '/guia/entrevista-farmaceutica-avanzada', nombre: 'Entrevista farmacéutica avanzada' },
    grupoWhatsapp: 'https://chat.whatsapp.com/BAqIf6cjG58KpBTdwXeLs3',
    herramienta: HERRAMIENTAS.saludMental,
    mensaje: 'Hola Karla, vengo de la comunidad de salud mental en edvanta.co y quiero entrar. ¿Me compartes las reglas?',
    keywords: ['grupo de apoyo depresión y ansiedad', 'grupo de apoyo depresión y ansiedad WhatsApp', 'grupo de apoyo emocional gratis', 'grupo de apoyo para personas con depresión', 'grupo de apoyo salud mental'],
    apoyo: {
      corto: 'depresión y ansiedad',
      para: 'personas con depresión, ansiedad o insomnio',
      seo: 'Grupo de apoyo para depresión y ansiedad por WhatsApp',
      crisis: 'Si tienes pensamientos de hacerte daño, busca ayuda de inmediato: en Colombia, la línea 106 o el servicio de urgencias más cercano. El grupo de apoyo no es un servicio de crisis.',
    },
  },
  {
    slug: 'piel-y-dermatologia',
    nombre: 'Piel y dermatología',
    titulo: 'Grupo de apoyo para acné, dermatitis atópica y otros problemas de la piel',
    resumen: 'Comunidad para personas con acné, dermatitis atópica u hongos en la piel: cuidados, tratamientos y acompañamiento por WhatsApp.',
    intro: [
      'La piel se ve y se siente: un brote de acné, una dermatitis que pica o un hongo que no cede afecta el ánimo y la vida diaria. La comunidad reúne a personas que quieren cuidar su piel con información clara.',
      'No se diagnostica por foto ni se recomiendan tratamientos de otras personas. Se comparten hábitos, preguntas y experiencias para llegar mejor a la consulta.',
    ],
    paraQuien: ['Personas con acné', 'Personas con dermatitis atópica', 'Personas con hongos en la piel'],
    queEncuentras: [
      'Cómo describir una lesión y qué llevar a la consulta.',
      'Cuidados diarios de la piel y del cuero cabelludo.',
      'Qué tratamientos tienen respaldo y cuáles son mitos.',
    ],
    reglas: [
      'No se diagnostica por foto ni se indican medicamentos por chat.',
      'No se comparten fotos de otras personas sin permiso.',
      'No se promueven productos milagro ni «detox» de la piel.',
    ],
    noEs: 'No es un consultorio. La fiebre con ampollas, el enrojecimiento extenso o una lesión que sangra requieren valoración urgente.',
    articulos: [
      'acne-sintomas-y-tratamiento',
      'dermatitis-atopica-sintomas-y-cuidados',
      'hongos-en-la-piel-sintomas-y-tratamiento',
      'fluconazol-para-que-sirve',
    ],
    guiaPro: { ruta: '/guia/seguridad-del-medicamento', nombre: 'Seguridad del medicamento' },
    grupoWhatsapp: 'https://chat.whatsapp.com/J8Tg6rBA0RIE1USCuKPQMh',
    herramienta: HERRAMIENTAS.piel,
    mensaje: 'Hola Karla, vengo de la comunidad de piel y dermatología en edvanta.co y quiero entrar. ¿Me compartes las reglas?',
    keywords: ['grupo de apoyo acné', 'grupo de apoyo dermatitis atópica', 'comunidad de dermatitis atópica', 'comunidad de dermatología'],
    apoyo: {
      corto: 'acné y dermatitis atópica',
      para: 'personas con acné, dermatitis atópica u hongos en la piel',
      seo: 'Grupo de apoyo para acné y dermatitis atópica',
    },
  },
  {
    slug: 'osteoporosis-y-menopausia',
    nombre: 'Osteoporosis y menopausia',
    titulo: 'Grupo de apoyo para la menopausia y la osteoporosis',
    resumen: 'Comunidad para personas con osteoporosis o en menopausia: hueso, calcio, vitamina D, sofocos y acompañamiento por WhatsApp.',
    intro: [
      'La menopausia y la osteoporosis se cruzan en la vida real: sofocos, sueño, cambios de peso y miedo a las fracturas. La comunidad reúne a personas que quieren cuidar el hueso y el bienestar sin alarmismo.',
      'Se habla de densitometría, calcio, vitamina D, ejercicio de fuerza, terapia hormonal y caídas. No se ajustan tratamientos ni se indican hormonas por chat.',
    ],
    paraQuien: ['Personas con osteoporosis', 'Personas en menopausia', 'Cuidadores'],
    queEncuentras: [
      'Cómo interpretar una densitometría y qué preguntar.',
      'Ideas de ejercicio de fuerza y equilibrio seguras.',
      'Cómo organizar calcio, vitamina D y otros medicamentos.',
    ],
    reglas: [
      'No se indica terapia hormonal ni se ajustan dosis por chat.',
      'No se promueven «regeneradores de hueso» ni curas milagro.',
      'No se comparten resultados de otras personas sin permiso.',
    ],
    noEs: 'No es un consultorio. Una fractura por caída, el dolor de espalda súbito o la pérdida de fuerza requieren valoración.',
    articulos: [
      'osteoporosis-sintomas-y-tratamiento',
      'menopausia-sintomas-y-cuidados',
      'calcio-y-vitamina-d-osteoporosis',
    ],
    curso: { ruta: '/curso-de-farmacologia-endocrina', nombre: 'Farmacología Endocrina' },
    guiaPro: { ruta: '/guia/seguridad-del-medicamento', nombre: 'Seguridad del medicamento' },
    grupoWhatsapp: 'https://chat.whatsapp.com/IlAWza7HNxTFtAro0N7P52',
    herramienta: HERRAMIENTAS.hueso,
    mensaje: 'Hola Karla, vengo de la comunidad de osteoporosis y menopausia en edvanta.co y quiero entrar. ¿Me compartes las reglas?',
    keywords: ['grupo de apoyo menopausia', 'grupo de apoyo osteoporosis', 'comunidad de menopausia', 'comunidad de pacientes con osteoporosis'],
    apoyo: {
      corto: 'menopausia y osteoporosis',
      para: 'personas en la menopausia o con osteoporosis',
      seo: 'Grupo de apoyo para la menopausia y la osteoporosis',
    },
  },
  {
    slug: 'calculos-renales',
    nombre: 'Cálculos renales',
    titulo: 'Grupo de apoyo para cálculos renales (piedras en el riñón)',
    resumen: 'Comunidad para personas con cálculos renales: cólico, prevención, dieta, agua y acompañamiento por WhatsApp.',
    intro: [
      'Un cálculo renal puede ser un episodio de dolor intenso y también una señal para cambiar hábitos. La comunidad reúne a personas que quieren prevenir el siguiente y entender su tipo de cálculo.',
      'Se habla de agua, sal, calcio, oxalato, ácido úrico y procedimientos. No se indican analgésicos ni se interpretan imágenes por chat.',
    ],
    paraQuien: ['Personas con cálculos renales', 'Personas con cálculos recurrentes', 'Cuidadores'],
    queEncuentras: [
      'Cómo prevenir según el tipo de cálculo.',
      'Qué hacer durante un cólico y cuándo ir a urgencias.',
      'Ideas para beber más agua y reducir sal sin obsesionarse.',
    ],
    reglas: [
      'No se indican medicamentos ni se interpretan imágenes por chat.',
      'No se promueven «piedras que se disuelven» con remedios caseros.',
      'No se comparten estudios de otras personas sin permiso.',
    ],
    noEs: 'No es un servicio de urgencias. La fiebre con dolor de costado, la ausencia de orina o el vómito persistente requieren atención inmediata.',
    articulos: [
      'calculos-renales-sintomas-y-tratamiento',
      'dieta-para-calculos-renales',
      'dieta-para-el-acido-urico',
    ],
    curso: { ruta: '/curso-de-farmacologia-renal', nombre: 'Farmacología Renal' },
    guiaPro: { ruta: '/guia/seguridad-del-medicamento', nombre: 'Seguridad del medicamento' },
    grupoWhatsapp: 'https://chat.whatsapp.com/EIpiS9tHfaeAance3rHA3X',
    herramienta: HERRAMIENTAS.calculos,
    mensaje: 'Hola Karla, vengo de la comunidad de cálculos renales en edvanta.co y quiero entrar. ¿Me compartes las reglas?',
    keywords: ['grupo de apoyo cálculos renales', 'grupo de apoyo piedras en el riñón', 'comunidad de pacientes con cálculos', 'comunidad de cálculos renales'],
    apoyo: {
      corto: 'cálculos renales',
      para: 'personas con cálculos renales (piedras en el riñón)',
      seo: 'Grupo de apoyo para cálculos renales',
    },
  },
].map((c) => {
  const whatsapp = whatsappDe(c);
  // `entrar`: el grupo de WhatsApp si ya existe; si no, el chat con Karla.
  return { ...c, ruta: `/comunidades/${c.slug}`, whatsapp, entrar: c.grupoWhatsapp || whatsapp, entraAlGrupo: Boolean(c.grupoWhatsapp) };
});

function whatsappDe(c) {
  return waLink(`${c.mensaje} Vengo de: https://edvanta.co/comunidades/${c.slug}`);
}

/** Índice por slug. */
export const COMUNIDAD_POR_SLUG = new Map(COMUNIDADES.map((c) => [c.slug, c]));

export const comunidadDeSlug = (slug) => COMUNIDAD_POR_SLUG.get(slug) || null;

/**
 * Artículo → comunidad, para el bloque del grupo de apoyo dentro del
 * artículo. Primero los artículos «para empezar» (`articulos`) y después
 * los del mismo tema (`cluster`), que solo muestran el bloque.
 */
const ARTICULO_A_COMUNIDAD = new Map();
for (const lista of ['articulos', 'cluster']) {
  for (const c of COMUNIDADES) {
    for (const slug of c[lista] || []) {
      if (!ARTICULO_A_COMUNIDAD.has(slug)) ARTICULO_A_COMUNIDAD.set(slug, c);
    }
  }
}

export const comunidadDeArticulo = (slug) => ARTICULO_A_COMUNIDAD.get(slug) || null;

/** La herramienta del artículo: solo en los artículos «para empezar» de su comunidad. */
export const herramientaDeArticulo = (slug) => {
  const c = comunidadDeArticulo(slug);
  return c?.herramienta && c.articulos.includes(slug) ? c.herramienta : null;
};

/** Direcciones absolutas de las comunidades, para los datos estructurados. */
export const rutasDeComunidades = COMUNIDADES.map((c) => c.ruta);

/** Comunidades relacionadas por curso, para el enlazado interno del hub. */
export const comunidadesPorCurso = (rutaDeCurso) => COMUNIDADES.filter((c) => c.curso?.ruta === rutaDeCurso);

export const META_COMUNIDADES = {
  titulo: 'Grupos de apoyo para pacientes por WhatsApp, gratis | Edvanta',
  h1: 'Grupos de apoyo para pacientes y cuidadores, uno por enfermedad',
  descripcion: 'Grupos de apoyo gratis por WhatsApp para pacientes y cuidadores: diabetes, hipertensión, tiroides, depresión y ansiedad, migraña, dolor crónico y más.',
};

/** Preguntas frecuentes del índice de grupos de apoyo (/comunidades). */
export const PREGUNTAS_COMUNIDADES = [
  ['¿Qué es un grupo de apoyo para pacientes?', 'Es un espacio donde personas con la misma enfermedad, y sus cuidadores, comparten experiencias, dudas y aprendizajes. En Edvanta cada grupo se organiza por enfermedad, tiene reglas claras y se acompaña con artículos revisados por una química farmacéutica.'],
  ['¿Los grupos de apoyo son gratis?', 'Sí. Entrar no cuesta nada y dentro de los grupos no se vende nada.'],
  ['¿Los grupos son en línea o presenciales?', 'En línea, por WhatsApp. Participas desde el celular, a tu ritmo y sin obligación de escribir.'],
  ['¿Cómo elijo mi grupo de apoyo?', 'Busca tu enfermedad en la lista y entra a su página para ver qué se comparte y cuáles son las reglas. Si no sabes cuál elegir, escribe a Karla por WhatsApp y te orienta.'],
  ['¿Un grupo de apoyo reemplaza al médico?', 'No. Los grupos no diagnostican, no ajustan dosis y no atienden urgencias. Ayudan a llegar mejor preparado a la consulta con tu equipo de salud.'],
];
