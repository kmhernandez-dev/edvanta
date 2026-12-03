import { F } from '../fuentes.js';
import { crearMonografia, T, L } from '../lib/crear.js';
import { CURSOS, GUIAS } from '../lib/ofertas.js';

/** Butilescopolamina (hioscina). Verificada el 16-nov-2026 y actualizada el 2-dic-2026: ficha técnica de CIMA (Buscapina 10 mg, revisada en octubre de 2026) y CUM del INVIMA (20 registros con ATC A03BB01 y 15 con A03DB04). */
export default crearMonografia({
  slug: 'butilescopolamina',
  actualizado: '2026-12-03',
  nombre: 'Butilescopolamina (hioscina)',
  titulo: 'Butilescopolamina (hioscina): farmacología y atención farmacéutica',
  grupo: 'medicamentos-para-el-aparato-digestivo',
  clase: 'Antiespasmódico antimuscarínico',
  atc: 'A03BB01',
  marcas: ['Buscapina', 'Butilescopolamina'],
  vias: ['Oral'],
  mecanismo: 'Acción espasmolítica sobre el músculo liso digestivo; puede tener efectos anticolinérgicos periféricos por bloqueo ganglionar visceral y actividad antimuscarínica.',
  resumenCorto: 'antiespasmódico para los cólicos digestivos; casi no se absorbe por vía oral y está contraindicado en glaucoma de ángulo estrecho y retención urinaria.',
  resumen: 'La butilescopolamina, también llamada butilbromuro de hioscina, es un antiespasmódico que relaja el músculo liso del tubo digestivo. La ficha técnica española, revisada en octubre de 2026, la indica para el dolor abdominal leve a moderado por cólicos digestivos en adultos y adolescentes mayores de 12 años. Por vía oral se absorbe muy poco, lo que limita sus efectos sistémicos, pero conserva el perfil anticolinérgico: está contraindicada en glaucoma de ángulo estrecho no tratado, hipertrofia prostática, retención urinaria, taquicardia y obstrucción intestinal. En Colombia se comercializa sola y combinada con paracetamol, ibuprofeno o dipirona. La atención farmacéutica se centra en distinguir un cólico simple de un abdomen agudo.',
  datosClave: [
    ['Clase', 'Antiespasmódico antimuscarínico [FT]'],
    ['Código ATC', 'A03BB01 [CUM]'],
    ['Dosis habitual', '10 a 20 mg, 3 a 5 veces al día; máximo 100 mg al día, desde los 12 años [FT]'],
    ['Absorción oral', 'Muy baja: biodisponibilidad absoluta menor del 1 % [FT]'],
    ['Semivida', '6,2 a 10,6 horas [FT]'],
    ['Colombia', '20 registros vigentes con el código ATC A03BB01 [CUM]'],
  ],
  quimica: ['Se usa como bromuro de butilescopolamina; la presentación de referencia son comprimidos recubiertos de 10 mg [FT].', 'Su alta polaridad explica la absorción oral muy baja: cerca del 8 % se absorbe y la biodisponibilidad absoluta es menor del 1 % [FT].'],
  dinamia: [
    'Ejerce una acción espasmolítica sobre el músculo liso del tracto gastrointestinal. Como derivado de amonio cuaternario no pasa al sistema nervioso central; la acción anticolinérgica periférica resulta del bloqueo ganglionar en la pared visceral y de la actividad antimuscarínica [FT].',
    { mapa: {
      centro: 'Butilescopolamina',
      ramas: [
        { titulo: 'Digestivo', icono: 'Activity', nodos: ['Espasmos', 'Cólico'] },
        { titulo: 'Absorción', icono: 'Droplet', nodos: ['Muy baja', 'Sobre todo heces'] },
        { titulo: 'Anticolinérgico', icono: 'AlertTriangle', nodos: ['Boca seca', 'Taquicardia', 'Retención urinaria'] },
      ],
    } },
  ],
  cinetica: [T(['Parámetro', 'Valor'], [
    ['Absorción oral', 'Cerca del 8 %; biodisponibilidad absoluta menor del 1 % [FT]'],
    ['Semivida terminal', '6,2 a 10,6 horas [FT]'],
    ['Eliminación', 'Cerca del 90 % en heces; 2 % a 5 % por orina tras la vía oral [FT]'],
  ])],
  indicaciones: ['Alivio sintomático del dolor abdominal leve a moderado asociado a espasmos (cólicos) del tracto gastrointestinal en adultos y adolescentes mayores de 12 años [FT].'],
  posologia: [T(['Situación', 'Dosis'], [
    ['Adultos y mayores de 12 años', '1 a 2 comprimidos de 10 mg, 3 a 5 veces al día [FT]'],
    ['De 6 a 12 años', 'Solo bajo supervisión médica [FT]'],
    ['Menores de 6 años', 'No indicada con esta presentación [FT]'],
    ['Máximo diario', '100 mg [FT]'],
    ['Duración', 'No usar de forma continuada sin conocer la causa; reevaluar si el dolor persiste más de 3 días o empeora [FT]'],
  ])],
  contraindicaciones: [
    'Contraindicada en [FT]:',
    L(['Hipersensibilidad al principio activo o a algún excipiente.', 'Glaucoma de ángulo estrecho no tratado.', 'Hipertrofia prostática y retención urinaria por patología uretroprostática.', 'Estenosis mecánica digestiva, estenosis de píloro, íleo paralítico u obstructivo y megacolon.', 'Taquicardia y miastenia grave.']),
    { alerta: { tono: 'alto', titulo: 'No ocultar un abdomen agudo', texto: 'Si el dolor abdominal es grave, de origen desconocido o se acompaña de fiebre, vómito, cambios en las deposiciones, dolor a la palpación, hipotensión, desmayo o sangre en las heces, hay que consultar de inmediato [FT].' } },
  ],
  interacciones: [T(['Medicamento', 'Efecto', 'Qué hacer'], [
    ['Tricíclicos, tetracíclicos, antihistamínicos, antipsicóticos, quinidina, amantadina, disopiramida, tiotropio, ipratropio', 'Suma efecto anticolinérgico', 'Vigilar [FT]'],
    ['Metoclopramida', 'Se reduce el efecto de ambos sobre el tubo digestivo', 'Evitar la combinación [FT]'],
    ['Betaadrenérgicos', 'Más taquicardia', 'Vigilar [FT]'],
    ['Digoxina', 'Puede alterar su efecto', 'Vigilar [FT]'],
  ])],
  adversas: [
    'Poco frecuentes: reacciones cutáneas, urticaria, prurito, taquicardia, boca seca y sudoración anormal [FT].',
    L(['Raras: retención urinaria [FT].', 'Frecuencia no conocida: shock anafiláctico, disnea e hipersensibilidad [FT].', 'Puede causar confusión, visión borrosa o somnolencia que afecten la conducción [FT].']),
  ],
  embarazo: [L(['Embarazo: evitar como precaución por datos limitados [FT].', 'Lactancia: los anticolinérgicos pueden inhibirla y no se excluye riesgo para el lactante; decidir caso a caso [FT].'])],
  evidencia: [
    'La ficha técnica sustenta su uso en el cólico digestivo; en un estudio citado, 20 mg redujeron el dolor de forma clínicamente relevante a los 45 minutos, frente a 60 con placebo. Su baja absorción oral limita los efectos sistémicos, pero no elimina las contraindicaciones anticolinérgicas [FT].',
    { triangulo: {
      titulo: 'Antes de dispensar un antiespasmódico',
      centro: 'Cólico simple',
      vertices: [
        { titulo: 'Ojos', icono: 'Eye', texto: 'Sin glaucoma de ángulo estrecho no tratado [FT].' },
        { titulo: 'Próstata', icono: 'Droplets', texto: 'Sin hipertrofia prostática ni retención urinaria [FT].' },
        { titulo: 'Abdomen', icono: 'ShieldAlert', texto: 'Sin signos de alarma de abdomen agudo [FT].' },
      ],
    } },
  ],
  regulacion: [L(['Colombia: 20 registros sanitarios vigentes con el código ATC A03BB01 (butilescopolamina) y 15 con el A03DB04 (butilescopolamina y analgésicos). Hay combinaciones con paracetamol (Buscapina Compositum NF), ibuprofeno (Buscapina Fem) y dipirona. Consulta del 2-dic-2026 [CUM].', 'España: autorizada como Buscapina 10 mg comprimidos recubiertos [FT].'])],
  atencion: {
    intro: 'La butilescopolamina se pide por su nombre comercial para cualquier dolor de barriga. La intervención clave es separar el cólico simple del dolor que necesita consulta [FT,MN].',
    necesidades: [
      ['Indicación', 'Cólico digestivo leve a moderado, desde los 12 años [FT]'],
      ['Efectividad', 'Alivio del cólico [FT]'],
      ['Seguridad', 'Glaucoma, próstata, taquicardia, signos de alarma [FT]'],
      ['Interacciones', 'Otros anticolinérgicos, metoclopramida, digoxina [FT]'],
    ],
    prf: [
      ['Seguridad', 'Dolor abdominal intenso con fiebre', 'Remitir sin dispensar [FT]'],
      ['Reacción adversa', 'Hombre mayor que no puede orinar', 'Suspender y remitir [FT]'],
      ['Interacción', 'Uso junto con metoclopramida', 'Explicar que se anulan [FT]'],
    ],
    plan: ['Preguntar por signos de alarma en cada dispensación [FT].', 'Revisar qué analgésico trae la combinación (paracetamol, ibuprofeno o dipirona) y sus propias contraindicaciones [CUM].', 'Registrar el estado de cada problema [MN].'],
  },
  experiencia: {
    intro: 'La «Buscapina» es parte del botiquín familiar. Esa familiaridad hace que se tome para dolores que no son cólicos y retrase consultas necesarias [EX].',
    preguntas: ['¿Cómo es el dolor y desde cuándo lo tiene?', '¿Tiene fiebre o vómito?', '¿Toma la hioscina sola o combinada con paracetamol, ibuprofeno o dipirona?'],
    quiz: {
      pregunta: '¿En cuál de estas personas está contraindicada la butilescopolamina?',
      opciones: [
        { texto: 'Hombre con hiperplasia prostática y retención urinaria', correcta: true, retro: 'Es una contraindicación de la ficha técnica [FT].' },
        { texto: 'Adulto con cólico intestinal leve sin signos de alarma', correcta: false, retro: 'El cólico digestivo es su indicación [FT].' },
        { texto: 'Adolescente de 15 años con retortijones sin otros antecedentes', correcta: false, retro: 'La indicación incluye a los mayores de 12 años [FT].' },
      ],
    },
  },
  ofertas: [CURSOS.gastro, GUIAS.problemas],
  refs: { FT: F.ftButilescopolamina, CUM: F.invimaCumDic02, MN: F.cipolle2012, EX: F.ramalho2012 },
  enlaces: [['Buscapina: para qué sirve', '/articulos/buscapina-para-que-sirve'], ['Dipirona (metamizol): farmacología', '/vademecum/dipirona'], ['Medicamentos para el aparato digestivo', '/vademecum/medicamentos-para-el-aparato-digestivo']],
  seo: {
    titulo: 'Butilescopolamina (hioscina): farmacología',
    descripcion: 'Butilescopolamina o hioscina (Buscapina): mecanismo, dosis, contraindicaciones, signos de alarma, combinaciones con analgésicos y consejería.',
  },
});
