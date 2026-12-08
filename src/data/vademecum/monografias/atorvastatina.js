import { F } from '../fuentes.js';

/** Monografía: atorvastatina (atorvastatina cálcica). Verificada el 12-nov-2026. */
export default {
  tipo: 'medicamento',
  slug: 'atorvastatina',
  nombre: 'Atorvastatina',
  titulo: 'Atorvastatina: farmacología, seguridad muscular y atención farmacéutica en dislipidemia',
  grupo: 'medicamentos-para-la-dislipidemia',
  clase: 'Inhibidor de la HMG-CoA reductasa (estatina)',
  atc: 'C10AA05',
  marcas: ['Lipitor'],
  vias: ['Oral'],
  mecanismo: 'Inhibe de forma competitiva la HMG-CoA reductasa, reduce la síntesis hepática de colesterol y aumenta los receptores LDL, con mayor captación y catabolismo de LDL.',
  actualizado: '2026-11-12',
  resumenCorto: 'estatina de alta intensidad; reduce LDL y eventos cardiovasculares, con miopatía y elevación de transaminasas como riesgos a vigilar.',
  resumen: 'La atorvastatina es una estatina de alta intensidad que reduce el colesterol LDL al inhibir la HMG-CoA reductasa y aumentar los receptores LDL hepáticos. Tiene evidencia de reducción de eventos cardiovasculares en prevención primaria y secundaria. Su manejo exige vigilar síntomas musculares, función hepática, interacciones por CYP3A4 y adherencia a largo plazo.',
  datosClave: [
    ['Clase', 'Inhibidor de la HMG-CoA reductasa [1]'],
    ['Código ATC', 'C10AA05 [1]'],
    ['Dosis habitual', '10 a 80 mg una vez al día; alta intensidad 40 a 80 mg [1]'],
    ['Metabolismo', 'Hepático, principalmente CYP3A4 [1]'],
    ['Semivida', 'Aproximadamente 14 horas, con metabolitos activos de vida media más larga [1]'],
    ['Colombia', 'Múltiples registros vigentes, solo y en combinaciones [4]'],
  ],
  secciones: [
    {
      id: 'farmacoquimica',
      titulo: 'Farmacoquímica',
      bloques: [
        'La atorvastatina es una estatina sintética que se administra como atorvastatina cálcica. La molécula libre tiene fórmula C33H35FN2O5 y un peso molecular de 558,6. Su estructura contiene un anillo de pirrol con un grupo fluorofenilo y una cadena hidroxiácida que imita el mevalonato, el sustrato de la HMG-CoA reductasa [1].',
        'La forma cálcica mejora la estabilidad de la molécula. La atorvastatina es lipofílica, lo que facilita su entrada al hepatocito y su acción sobre la enzima diana [1].',
      ],
    },
    {
      id: 'farmacodinamia',
      titulo: 'Farmacodinamia',
      bloques: [
        'La HMG-CoA reductasa es la enzima limitante de la síntesis de colesterol. La atorvastatina la inhibe de forma competitiva y reduce la producción hepática de colesterol. Como respuesta, el hepatocito aumenta la expresión de receptores LDL en su superficie y capta más LDL del plasma [1].',
        'El resultado es una reducción del colesterol LDL, del colesterol total, de la apolipoproteína B y de los triglicéridos, con un aumento variable del colesterol HDL. La reducción del LDL se observa a las 2 semanas y alcanza su máximo a las 4 semanas [1].',
        'La magnitud del descenso depende de la dosis: la atorvastatina 10 mg reduce el LDL alrededor de 39 % y la de 80 mg alrededor de 50 a 60 % en los estudios de dosis-respuesta [1].',
      ],
    },
    {
      id: 'farmacocinetica',
      titulo: 'Farmacocinética',
      bloques: [
        { tabla: {
          columnas: ['Parámetro', 'Valor'],
          filas: [
            ['Absorción', 'Oral, rápida; la biodisponibilidad sistémica es baja por el primer paso hepático [1]'],
            ['Concentración máxima', 'Alrededor de 1 a 2 horas [1]'],
            ['Metabolismo', 'Hepático, principalmente por CYP3A4; metabolitos activos [1]'],
            ['Semivida', 'Aproximadamente 14 horas; la actividad inhibidora se prolonga por los metabolitos [1]'],
            ['Eliminación', 'Biliar y fecal; menos del 2 % por la orina [1]'],
            ['Alimentos', 'No modifican de forma clínicamente relevante la exposición [1]'],
            ['Insuficiencia renal', 'No requiere ajuste [1]'],
            ['Insuficiencia hepática', 'Usar con precaución; contraindicada en enfermedad hepática activa [1]'],
          ],
        } },
      ],
    },
    {
      id: 'indicaciones',
      titulo: 'Indicaciones',
      bloques: [
        'Según la ficha técnica europea, la atorvastatina está indicada en [1]:',
        { lista: [
          'Hipercolesterolemia primaria, incluida la hipercolesterolemia familiar heterocigótica y la hiperlipidemia mixta, en adultos y niños desde los 10 años, como complemento de la dieta.',
          'Hipercolesterolemia familiar homocigótica en adultos, en combinación con otros tratamientos hipolipemiantes o cuando estos no están disponibles.',
          'Prevención de eventos cardiovasculares en adultos con alto riesgo de un primer evento, como complemento de la corrección de otros factores de riesgo.',
        ] },
        'La indicación no es solo “colesterol alto”: depende del riesgo cardiovascular y de la meta de LDL [1,8].',
      ],
    },
    {
      id: 'posologia',
      titulo: 'Posología y administración',
      bloques: [
        { tabla: {
          columnas: ['Contexto', 'Dosis', 'Frecuencia'],
          filas: [
            ['Inicio habitual', '10 a 20 mg', 'Una vez al día [1]'],
            ['Alta intensidad', '40 a 80 mg', 'Una vez al día [1]'],
            ['Hipercolesterolemia familiar heterocigótica', '10 mg, ajustar cada 4 semanas hasta 80 mg', 'Una vez al día [1]'],
            ['Niños desde 10 años con hipercolesterolemia familiar', '10 mg, ajustar hasta 80 mg', 'Una vez al día [1]'],
          ],
        } },
        { lista: [
          'Se toma una vez al día, a cualquier hora, con o sin comida [1].',
          'La dosis se ajusta a intervalos de 4 semanas o más según el LDL y la tolerancia [1].',
          'No requiere ajuste en insuficiencia renal [1].',
          'En pacientes que reciben elbasvir/grazoprevir o letermovir, la dosis no debe superar 20 mg al día [1].',
        ] },
      ],
    },
    {
      id: 'contraindicaciones-y-advertencias',
      titulo: 'Contraindicaciones y advertencias',
      bloques: [
        'Contraindicaciones de la ficha técnica [1]:',
        { lista: [
          'Hipersensibilidad a la atorvastatina o a los excipientes.',
          'Enfermedad hepática activa o elevación persistente e injustificada de transaminasas superior a 3 veces el límite superior normal.',
          'Embarazo, lactancia y mujeres en edad fértil sin anticoncepción adecuada.',
          'Tratamiento concomitante con glecaprevir/pibrentasvir.',
        ] },
        'Advertencias principales [1]:',
        { lista: [
          'Miopatía y rabdomiólisis: raras, pero potencialmente graves. El riesgo aumenta con dosis altas, insuficiencia renal, hipotiroidismo, edad avanzada, alcohol, ejercicio extremo y ciertas interacciones.',
          'Miopatía necrosante inmunomediada: debilidad proximal persistente con CK elevada que no mejora al suspender la estatina.',
          'Hepatotoxicidad: controlar transaminasas antes de iniciar y si aparecen síntomas; suspender si la elevación persistente supera 3 veces el límite superior normal.',
          'Ictus hemorrágico: en pacientes con ictus hemorrágico previo o infarto lacunar, el balance beneficio-riesgo de la dosis de 80 mg es incierto.',
          'Diabetes: las estatinas pueden elevar la glucemia; el beneficio cardiovascular supera el riesgo en la mayoría de los pacientes.',
          'Enfermedad pulmonar intersticial y miastenia grave: raras; suspender si se sospechan.',
        ] },
      ],
    },
    {
      id: 'interacciones',
      titulo: 'Interacciones',
      bloques: [
        { tabla: {
          columnas: ['Medicamento', 'Efecto', 'Qué hacer'],
          filas: [
            ['Inhibidores potentes de CYP3A4 (claritromicina, itraconazol, ritonavir, ciclosporina)', 'Aumentan la exposición a atorvastatina y el riesgo de miopatía', 'Evitar o reducir la dosis y vigilar [1]'],
            ['Gemfibrozilo y otros fibratos', 'Aumentan el riesgo de miopatía', 'Usar la dosis más baja posible y vigilar [1]'],
            ['Ezetimiba', 'Puede aumentar el riesgo de eventos musculares', 'Vigilancia clínica [1]'],
            ['Ácido fusídico sistémico', 'Riesgo de rabdomiólisis, incluso mortal', 'Suspender la estatina durante el tratamiento y 7 días después [1]'],
            ['Colchicina y daptomicina', 'Mayor riesgo de miopatía', 'Precaución y vigilancia [1]'],
            ['Warfarina', 'Puede alterar el tiempo de protrombina', 'Controlar el INR al iniciar o cambiar la dosis [1]'],
            ['Digoxina', 'Aumento leve de su concentración', 'Vigilar [1]'],
            ['Anticonceptivos orales', 'Aumento de noretindrona y etinilestradiol', 'Considerar la relevancia clínica [1]'],
            ['Zumo de pomelo en grandes cantidades', 'Aumenta la exposición a atorvastatina', 'Evitar grandes cantidades [1]'],
          ],
        } },
      ],
    },
    {
      id: 'reacciones-adversas',
      titulo: 'Reacciones adversas',
      bloques: [
        'Las reacciones más frecuentes son mialgia, artralgia, diarrea, dispepsia, náuseas, estreñimiento, cefalea y elevación de transaminasas [1].',
        { lista: [
          'Frecuentes: nasofaringitis, reacciones alérgicas, hiperglucemia, cefalea, dolor faringolaríngeo, epistaxis, estreñimiento, flatulencia, dispepsia, náuseas, diarrea, mialgia, artralgia, espasmos musculares, dolor de espalda, fatiga y pruebas hepáticas anormales.',
          'Poco frecuentes: hipoglucemia, aumento de peso, pesadillas, insomnio, mareo, parestesia, disgeusia, visión borrosa, acúfenos, vómitos, pancreatitis, hepatitis, urticaria, alopecia, dolor de cuello y edema periférico.',
          'Raras: trombocitopenia, neuropatía periférica, colestasis, angioedema, eritema multiforme, síndrome de Stevens-Johnson, necrólisis epidérmica tóxica, miopatía, miositis, rabdomiólisis, rotura muscular y tendinopatía.',
          'Muy raras o de frecuencia no conocida: anafilaxia, insuficiencia hepática, síndrome tipo lupus, miopatía necrosante inmunomediada, miastenia grave y enfermedad pulmonar intersticial.',
        ] },
      ],
    },
    {
      id: 'embarazo-y-lactancia',
      titulo: 'Embarazo y lactancia',
      bloques: [
        { lista: [
          'Embarazo: contraindicada. El colesterol es esencial para el desarrollo fetal y la inhibición de la HMG-CoA reductasa puede afectarlo; suspender antes de la concepción o al confirmar el embarazo [1].',
          'Lactancia: contraindicada; se desconoce si pasa a la leche humana y podría causar reacciones graves en el lactante [1].',
          'Fertilidad: los estudios en animales no muestran efectos sobre la fertilidad [1].',
        ] },
      ],
    },
    {
      id: 'evidencia',
      titulo: 'Evidencia clínica',
      bloques: [
        { subtitulo: 'Prevención primaria en hipertensión: ASCOT-LLA' },
        'En el estudio ASCOT-LLA, 10.305 pacientes hipertensos con colesterol promedio o inferior al promedio y otros factores de riesgo recibieron atorvastatina 10 mg o placebo. El estudio se detuvo antes de lo previsto porque la atorvastatina redujo de forma significativa los eventos coronarios y los accidentes cerebrovasculares [2].',
        { subtitulo: 'Prevención secundaria: TNT' },
        'El estudio TNT incluyó a 10.001 pacientes con enfermedad coronaria estable y los aleatorizó a atorvastatina 80 mg o 10 mg. La dosis intensiva redujo los eventos cardiovasculares mayores frente a la dosis baja durante un seguimiento medio de 4,9 años [3].',
        'Estos ensayos, junto con el metaanálisis de CTT, sostienen la idea de que “más descenso de LDL, más beneficio” en pacientes de riesgo, siempre que se tolere y se mantenga la adherencia [2,3,7].',
      ],
    },
    {
      id: 'regulacion',
      titulo: 'Situación regulatoria',
      bloques: [
        { lista: [
          'Colombia: el CUM registra múltiples presentaciones de atorvastatina, sola y en combinaciones [4].',
          'Unión Europea: la atorvastatina está autorizada para las indicaciones descritas [1].',
          'Estados Unidos: la FDA tiene etiquetas vigentes de atorvastatina y de sus combinaciones [1].',
        ] },
      ],
    },
    {
      id: 'atencion-farmaceutica',
      titulo: 'Atención farmacéutica (modelo de Minnesota)',
      destacado: true,
      bloques: [
        'Con la atorvastatina, la atención farmacéutica se centra en la indicación, la meta de LDL, los síntomas musculares y la adherencia. La revisión sigue el orden de Minnesota: indicación, efectividad, seguridad y adherencia [5].',
        { subtitulo: '1. Valoración de las necesidades' },
        { tabla: {
          columnas: ['Necesidad', 'Qué revisar con la atorvastatina'],
          filas: [
            ['Indicación', 'Riesgo cardiovascular, LDL basal, meta y causas secundarias [1,8]'],
            ['Efectividad', 'LDL de control, dosis, tiempo desde el ajuste y adherencia [1]'],
            ['Seguridad', 'Síntomas musculares, CK si están indicadas, transaminasas, glucemia e interacciones [1]'],
            ['Adherencia', 'Miedo a efectos adversos, costo, número de tabletas y creencias [5]'],
          ],
        } },
        { subtitulo: '2. Problemas relacionados con la farmacoterapia más probables' },
        { tabla: {
          columnas: ['Categoría de PRF', 'Situación típica', 'Intervención'],
          filas: [
            ['Necesita farmacoterapia adicional', 'LDL fuera de meta con la dosis máxima tolerada', 'Proponer ezetimiba o derivar [1,8]'],
            ['Medicamento inefectivo', 'No alcanza la meta a pesar de buena adherencia', 'Revisar la intensidad y las causas secundarias [1]'],
            ['Reacción adversa', 'Mialgia con CK elevada o síntomas limitantes', 'Suspender, evaluar y proponer una alternativa [1]'],
            ['Reacción adversa', 'Elevación de transaminasas', 'Revisar la causa y ajustar según la ficha [1]'],
            ['Incumplimiento', 'Abandono por miedo al hígado o al músculo', 'Explicar el balance beneficio-riesgo y acordar un plan [5]'],
          ],
        } },
        { subtitulo: '3. Plan de cuidado y seguimiento' },
        { lista: [
          'Meta de LDL acordada con el paciente y el equipo [8].',
          'Educación: tomar a la misma hora, no suspender por un dolor leve sin consultar y reportar debilidad o dolor intenso [1].',
          'Control de lípidos a las 4 a 12 semanas del inicio o del ajuste, y luego según la estabilidad [8].',
          'Revisión de interacciones y de la función hepática cuando esté indicada [1].',
          'Registro del estado de cada problema según el modelo [5].',
        ] },
      ],
    },
    {
      id: 'experiencia-farmacoterapeutica',
      titulo: 'Experiencia farmacoterapéutica',
      destacado: true,
      bloques: [
        'La atorvastatina se toma sin un beneficio que se sienta el mismo día. Esa característica, junto con los mensajes sobre “el hígado” y “los músculos”, explica muchas suspensiones [5,6].',
        { subtitulo: 'Lo que conviene explorar con la atorvastatina' },
        { lista: [
          'Qué ha escuchado sobre las estatinas y qué teme [1].',
          'Si ha tenido dolor, calambres o debilidad muscular y en qué circunstancias [1].',
          'Si ha suspendido la estatina por su cuenta y por qué [5].',
          'El costo, el número de tabletas y la rutina diaria [4].',
          'El uso de zumo de pomelo, suplementos o medicamentos nuevos que puedan interactuar [1].',
        ] },
        { subtitulo: 'Preguntas para la entrevista' },
        { lista: [
          '¿Qué espera que la atorvastatina haga por su corazón?',
          '¿Ha notado dolores o calambres musculares desde que la toma?',
          '¿Ha dejado alguna dosis por miedo a los efectos?',
          '¿Toma otros medicamentos o suplementos que no le haya comentado al médico?',
        ] },
      ],
    },
  ],
  referencias: [F.ftAtorvastatina, F.ascotLla, F.tnt, F.invimaCum, F.cipolle2012, F.ramalho2012, F.ctt2010, F.escDislipidemia2019],
  enlaces: [
    ['Atorvastatina: para qué sirve', '/articulos/atorvastatina-para-que-sirve'],
    ['Dislipidemias: manejo farmacológico', '/articulos/dislipidemias-manejo-farmacologico'],
    ['Alimentos para bajar el colesterol', '/articulos/alimentos-para-bajar-el-colesterol'],
  ],
  seo: {
    titulo: 'Atorvastatina: farmacología y atención farmacéutica',
    descripcion: 'Atorvastatina: mecanismo, farmacocinética, indicaciones, miopatía, interacciones, evidencia de ASCOT-LLA y TNT, y atención farmacéutica.',
  },
};
