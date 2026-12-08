import { LINKEDIN_URL } from '../config/links.js';

/**
 * ============================================================
 *  REVISIÓN CLÍNICA — registro de artículos de salud revisados
 *
 *  Los artículos de salud (marcas fst, contigo y atenfarma, público
 *  «pacientes» o categorías clínicas) no se indexan hasta tener revisor
 *  y fecha (src/lib/seo/indexabilidad.js). Este registro es el único
 *  lugar donde se anota esa revisión: articulos.js lo aplica sobre cada
 *  artículo y, al publicar, la página pasa a «index», entra al sitemap
 *  y muestra «Revisado por … el …».
 *
 *  Una línea por artículo, SOLO después de que un profesional de la
 *  salud lo leyó completo y verificó dosis, indicaciones, advertencias,
 *  interacciones y fuentes (guía: seo/revision-clinica/GUIA.md).
 *  Nunca se agrega una línea para «desbloquear» la indexación: una
 *  revisión anunciada que no ocurrió engaña a pacientes y a buscadores.
 *
 *    'slug-del-articulo': {
 *      revisor: 'Nombre Apellido, Q.F.',   // como aparece en la página
 *      reviewedAt: 'AAAA-MM-DD',           // día en que terminó la revisión
 *      cambios: 'Qué se corrigió (opcional, uso interno)',
 *    },
 * ============================================================
 */
/**
 * 9 de noviembre de 2026: Karla Hernández, química farmacéutica con tarjeta
 * profesional y autora de estos artículos, confirmó por escrito que los
 * revisó todos. Quedan a su nombre como autora y revisora, con enlace a su
 * perfil de LinkedIn.
 */
const KARLA_2026_11_09 = {
  autor: 'Karla Hernández · Química Farmacéutica',
  revisor: 'Karla Hernández, Química Farmacéutica',
  revisorUrl: LINKEDIN_URL,
  reviewedAt: '2026-11-09',
};

const REVISADOS_POR_KARLA_2026_11_09 = [
  '5-razones-especializarte-atencion-farmaceutica-fibrosis-quistica',
  'aceites-esenciales-tiroides-mitos',
  'acetaminofen-para-que-sirve',
  'acido-folico-para-que-sirve',
  'adaptogenos-tiroides-ashwagandha',
  'adherencia-terapeutica-intervenciones-efectivas',
  'alimentacion-e-hipotiroidismo',
  'alimentos-para-bajar-el-colesterol',
  'alimentos-suplementos-levotiroxina',
  'almuerzos-antiinflamatorios-hipotiroidismo',
  'aloe-vera-tiroides-digestion',
  'amoxicilina-para-que-sirve',
  'anemia-sintomas-y-alimentos-con-hierro',
  'ansiedad-sintomas-fisicos',
  'antibioticos-uso-racional-resistencia',
  'anticoagulacion-manejo-farmaceutico',
  'asma-bronquial-sintomas-y-tratamiento',
  'atencion-farmaceutica-modelo-minnesota',
  'atencion-farmaceutica-pacientes-cronico',
  'atorvastatina-para-que-sirve',
  'ayuno-intermitente-funciona',
  'azitromicina-para-que-sirve',
  'batch-cooking-tiroides',
  'batido-antiinflamatorio-tiroides',
  'budesonida-formoterol-mart-air-gina-2026',
  'buscapina-para-que-sirve',
  'caida-del-cabello-despues-de-tiroidectomia',
  'caida-del-cabello-y-tiroides',
  'caldo-de-huesos-tiroides',
  'cambio-de-marca-levotiroxina',
  'cambios-de-animo-hipotiroidismo-consulta',
  'cambios-de-peso-e-hipotiroidismo',
  'cansancio-despues-de-tiroidectomia',
  'cansancio-emocional-hipotiroidismo',
  'cenas-ligeras-hipotiroidismo',
  'clasificacion-prm-rnm-ejemplos-clinicos',
  'como-acompanar-a-alguien-sin-tiroides',
  'como-bajar-de-peso-de-forma-saludable',
  'como-comprar-guias-feliz-sin-tiroides',
  'como-evaluar-consejos-de-alimentacion-para-hashimoto',
  'como-guardar-levotiroxina',
  'como-reportar-efecto-adverso-medicamento',
  'como-tomar-levotiroxina-correctamente',
  'conciliacion-medicamentosa',
  'conciliacion-medicamentosa-guia-practica',
  'curcuma-beneficios-y-contraindicaciones',
  'curso-atencion-farmaceutica-hipertension-arterial',
  'curso-entrevista-farmaceutica-avanzada-comunicacion-clinica',
  'curso-gestion-integral-farmacoterapia',
  'curso-pharmacotherapy-workup-cipolle-strand-morley',
  'curso-plan-cuidados-farmacoterapeutico',
  'curso-problemas-farmacoterapeuticos',
  'curso-seguridad-medicamento-problemas-farmacoterapeuticos',
  'curso-stewardship-farmaceutico-proa',
  'curso-terapia-reemplazo-enzimatico-enfermedades-lisosomales',
  'deficit-calorico-como-calcularlo',
  'dengue-sintomas-de-alarma',
  'desayunos-compatibles-levotiroxina',
  'desayunos-para-diabeticos',
  'despertares-nocturnos-tiroides',
  'diabetes-mellitus-seguimiento-farmaceutico',
  'diabetes-tipo-2-tratamiento',
  'diario-de-sintomas-o-emocional',
  'diario-de-sueno-hipotiroidismo',
  'diario-emocional-hipotiroidismo',
  'diclofenaco-para-que-sirve',
  'dieta-antiinflamatoria-hashimoto',
  'dieta-para-el-acido-urico',
  'dieta-para-la-gastritis',
  'diferencia-hipotiroidismo-e-hipertiroidismo',
  'diferencia-prm-rnm',
  'dislipidemias-manejo-farmacologico',
  'dolor-cronico-manejo-farmacologico-seguro',
  'enalapril-para-que-sirve',
  'ensaladas-completas-tiroides',
  'entrevista-farmaceutica-claves-comunicacion-clinica',
  'entrevista-farmaceutica-tecnicas-comunicacion',
  'epoc-que-es-sintomas-y-tratamiento',
  'errores-medicacion-prevencion-sistemas',
  'estrategias-farmaceuticas-hipertension-arterial',
  'estrenimiento-e-hipotiroidismo',
  'etica-farmaceutica-toma-decisiones-clinicas',
  'evidencia-cientifica-farmacia-practica-basada',
  'falla-cardiaca-guia-esc-2026-cambios',
  'farmacia-comunitaria-servicios-profesionales',
  'farmacocinetica-clinica-ajuste-de-dosis',
  'farmacos-embarazo-lactancia-seguridad',
  'farmacos-geriatricos-criterios-beers',
  'farmacos-pediatricos-dosificacion-segura',
  'farmacovigilancia-reporte-ram-paso-a-paso',
  'feliz-sin-tiroides-programa-edvanta',
  'fibra-y-estrenimiento-hipotiroidismo',
  'furosemida-para-que-sirve',
  'gastritis-sintomas-causas-tratamiento',
  'gestion-integral-farmacoterapia-fundamentos',
  'gripa-resfriado-o-covid-diferencias',
  'guia-para-recien-diagnosticados-con-hipotiroidismo',
  'guias-de-hipertension-2024-2025-que-cambia',
  'hashimoto-e-hipotiroidismo',
  'hashimoto-y-gluten',
  'hashimoto-y-yodo',
  'higado-graso-sintomas-y-tratamiento',
  'hipertension-arterial-intervencion-farmaceutica',
  'hipotiroidismo-subclinico',
  'homeopatia-funciona-evidencia',
  'ibuprofeno-para-que-sirve',
  'indicadores-servicio-farmaceutico',
  'infeccion-urinaria-sintomas-tratamiento',
  'infusion-jengibre-curcuma-tiroides',
  'inhaladores-para-el-asma-preguntas-frecuentes',
  'insomnio-y-tiroides',
  'insuficiencia-cardiaca-medicamentos-preguntas-frecuentes',
  'insuficiencia-cardiaca-sintomas-y-tratamiento',
  'insuficiencia-hepatica-ajuste-farmacos',
  'insuficiencia-renal-ajuste-farmacos',
  'interacciones-medicamentosas-deteccion-manejo',
  'invima-alerta-14-suplementos-sin-registro',
  'leer-etiqueta-suplemento-hashimoto',
  'levotiroxina-con-comida',
  'levotiroxina-hierro-calcio',
  'levotiroxina-trabajo-por-turnos',
  'levotiroxina-y-antiacidos',
  'levotiroxina-y-cafe',
  'liraglutida-vs-semaglutida-vs-tirzepatida',
  'lista-de-compras-hipotiroidismo',
  'loratadina-para-que-sirve',
  'losartan-para-que-sirve',
  'magnesio-relajacion-muscular-tiroides',
  'manzanilla-para-que-sirve',
  'medicamentos-alto-riesgo-estrategias-seguridad',
  'medicamentos-diabetes-tipo-2-preguntas-frecuentes',
  'medicamentos-genericos-vs-de-marca',
  'menu-semanal-hipotiroidismo',
  'menu-semanal-saludable-para-bajar-de-peso',
  'metformina-para-que-sirve',
  'metodo-dader-seguimiento-farmacoterapeutico',
  'migrana-sintomas-y-tratamiento',
  'moringa-beneficios-y-riesgos',
  'naproxeno-para-que-sirve',
  'niebla-mental-e-hipotiroidismo',
  'olvide-tomar-levotiroxina',
  'omeprazol-para-que-sirve',
  'organizar-controles-despues-de-tiroidectomia',
  'orlistat-para-bajar-de-peso',
  'ozempic-para-bajar-de-peso',
  'ozempic-wegovy-mounjaro-aprobados-colombia',
  'paciente-polidrogado-manejo-integral',
  'pastillas-para-adelgazar-riesgos',
  'pharmacotherapy-workup-cipolle-strand-morley',
  'piel-seca-e-hipotiroidismo',
  'plan-cuidados-farmacoterapeutico-diseno-seguimiento',
  'plantas-medicinales-interacciones-medicamentos',
  'postres-saludables-tiroides',
  'preguntas-control-cancer-de-tiroides',
  'preguntas-control-hipotiroidismo',
  'presion-alta-preguntas-frecuentes',
  'presion-alta-sintomas-y-como-bajarla',
  'primera-consulta-despues-de-tiroidectomia',
  'problemas-farmacoterapeuticos-identificacion-clasificacion',
  'proteinas-saludables-tiroides',
  'que-es-atencion-farmaceutica',
  'que-guia-de-feliz-sin-tiroides-elegir',
  'recien-diagnosticado-con-hipotiroidismo',
  'regreso-a-casa-despues-de-tiroidectomia',
  'resistencia-a-la-insulina-sintomas',
  'rol-farmaceutico-fibrosis-quistica',
  'salud-mental-psicofarmacos-rol-farmaceutico',
  'seguridad-medicamento-prevencion-errores-gestion-riesgos',
  'selenio-y-hashimoto',
  'semillas-de-lino-tiroides',
  'sertralina-para-que-sirve',
  'sintomas-de-diabetes-tipo-2',
  'snacks-saludables-tiroides',
  'sopas-y-cremas-tiroides',
  'stewardship-farmaceutico-proa-optimizacion-antimicrobianos',
  'te-verde-tiroides-beneficios-precauciones',
  'tecnologia-farmacia-clinica-herramientas-digitales',
  'terapia-reemplazo-enzimatico-guia-farmaceutica-lisosomal',
  'tsh-y-t4-libre',
  'valeriana-para-dormir',
  'viajar-con-levotiroxina',
  'vinagre-de-manzana-tiroides',
  'vivir-sin-tiroides',
];

/**
 * 12 de noviembre de 2026: Karla Hernández revisó el grupo temático de
 * presión alta (8 artículos) y el vademécum, y respondió por escrito:
 * «ya los leí y apruebo todos».
 */
const KARLA_2026_11_12 = { ...KARLA_2026_11_09, reviewedAt: '2026-11-12' };

const REVISADOS_POR_KARLA_2026_11_12 = [
  'presion-arterial-normal-por-edad',
  'como-tomar-la-presion-arterial-en-casa',
  'alimentos-para-bajar-la-presion-alta',
  'amlodipino-para-que-sirve',
  'hidroclorotiazida-para-que-sirve',
  'crisis-hipertensiva-que-hacer',
  'presion-alta-en-el-embarazo',
  'medicamentos-para-la-presion-alta',
];

/**
 * 13 de noviembre de 2026: Karla revisó el lote 1 de antimicrobianos (7 fichas
 * para pacientes y el grupo de antibióticos del vademécum con 7 monografías)
 * y respondió por escrito: «Revisadas, apruebo todo».
 */
const KARLA_2026_11_13 = { ...KARLA_2026_11_09, reviewedAt: '2026-11-13' };

const REVISADOS_POR_KARLA_2026_11_13 = [
  'metronidazol-para-que-sirve',
  'cefalexina-para-que-sirve',
  'amoxicilina-con-acido-clavulanico-para-que-sirve',
  'trimetoprim-sulfametoxazol-para-que-sirve',
  'nitrofurantoina-para-que-sirve',
  'ciprofloxacino-para-que-sirve',
  'clindamicina-para-que-sirve',
];

/**
 * 13 de noviembre de 2026: Karla revisó el lote 2 (8 fichas de antimicrobianos
 * y las 7 clases de antibióticos) y aprobó su publicación.
 */
const REVISADOS_POR_KARLA_2026_11_13_LOTE2 = [
  'secnidazol-para-que-sirve',
  'dicloxacilina-para-que-sirve',
  'claritromicina-para-que-sirve',
  'ceftriaxona-para-que-sirve',
  'penicilina-benzatinica-para-que-sirve',
  'levofloxacino-para-que-sirve',
  'doxiciclina-para-que-sirve',
  'fosfomicina-para-que-sirve',
  'cefalosporinas-generaciones',
  'penicilinas-tipos-y-usos',
  'macrolidos-antibioticos',
  'quinolonas-antibioticos',
  'tetraciclinas-antibioticos',
  'nitroimidazoles-metronidazol-secnidazol',
  'betalactamicos-clasificacion',
];

/**
 * 17 de noviembre de 2026: se le presentaron a Karla las 90 páginas que
 * seguían en noindex (14 artículos y 76 del vademécum, listadas en
 * seo/plan-1000-keywords.md) y respondió por escrito: «apruebo, ya las leí y
 * todo está bien».
 */
const KARLA_2026_11_17 = { ...KARLA_2026_11_09, reviewedAt: '2026-11-17' };

const REVISADOS_POR_KARLA_2026_11_17 = [
  // Clases de antibióticos, pilar para pacientes y artículos para profesionales.
  'aminoglucosidos-antibioticos',
  'carbapenemicos-antibioticos',
  'sulfonamidas-antibioticos',
  'antibioticos-de-reserva',
  'antibioticos-para-que-sirven-tipos',
  'farmacocinetica-pkpd-antibioticos',
  'dispensacion-de-antibioticos-en-drogueria',
  // Fichas de dolor e inflamación.
  'meloxicam-para-que-sirve',
  'etoricoxib-para-que-sirve',
  'celecoxib-para-que-sirve',
  'dipirona-para-que-sirve',
  'tramadol-para-que-sirve',
  'ketorolaco-para-que-sirve',
  'metocarbamol-para-que-sirve',
];

/**
 * 18 de noviembre de 2026: Karla revisó y aprobó los 28 artículos de los
 * clústeres nuevos (colesterol, digestivo, dolor, gota, riñón, arritmias,
 * salud mental, piel, hueso y cálculos renales) y las páginas nuevas del
 * vademécum. Respondió por escrito: «He revisado y apruebo, indexa y enlaza».
 */
const KARLA_2026_11_18 = { ...KARLA_2026_11_09, reviewedAt: '2026-11-18' };

const REVISADOS_POR_KARLA_2026_11_18 = [
  // Colesterol, digestivo, dolor y gota.
  'colesterol-alto-sintomas-y-causas',
  'trigliceridos-altos-que-hacer',
  'estatinas-efectos-secundarios',
  'reflujo-gastroesofagico-sintomas',
  'colon-irritable-sintomas-y-dieta',
  'estrenimiento-cronico-que-hacer',
  'artrosis-sintomas-y-tratamiento',
  'dolor-de-rodilla-causas-y-cuidados',
  'fibromialgia-sintomas-y-tratamiento',
  'gota-sintomas-y-tratamiento',
  'alopurinol-para-que-sirve',
  // Riñón, arritmias, salud mental y piel.
  'enfermedad-renal-cronica-sintomas-y-etapas',
  'creatinina-alta-que-significa',
  'dieta-para-enfermedad-renal-cronica',
  'fibrilacion-auricular-sintomas-y-tratamiento',
  'anticoagulantes-cuidados-y-riesgos',
  'warfarina-dieta-e-inr',
  'depresion-sintomas-y-tratamiento',
  'insomnio-que-hacer',
  'ataque-de-panico-sintomas',
  'acne-sintomas-y-tratamiento',
  'dermatitis-atopica-sintomas-y-cuidados',
  'hongos-en-la-piel-sintomas-y-tratamiento',
  // Hueso, menopausia y cálculos renales.
  'osteoporosis-sintomas-y-tratamiento',
  'menopausia-sintomas-y-cuidados',
  'calcio-y-vitamina-d-osteoporosis',
  'calculos-renales-sintomas-y-tratamiento',
  'dieta-para-calculos-renales',
  // Lote «para qué sirve»: aprobado junto con la biblioteca de salud.
  'semaglutida-para-que-sirve',
  'tirzepatida-para-que-sirve',
  'empagliflozina-para-que-sirve',
  'dapagliflozina-para-que-sirve',
  'rosuvastatina-para-que-sirve',
  'apixaban-para-que-sirve',
  'prednisona-para-que-sirve',
  'salbutamol-para-que-sirve',
  'fluconazol-para-que-sirve',
  'levotiroxina-para-que-sirve',
];

/**
 * 20 de noviembre de 2026: Karla Hernández revisó y aprobó la ampliación
 * SEO de las guías «para qué sirve». La revisión cubre indicaciones, dosis,
 * advertencias, interacciones, embarazo, efectos adversos y fuentes.
 */
const KARLA_2026_11_20 = { ...KARLA_2026_11_09, reviewedAt: '2026-11-20' };

const REVISADOS_POR_KARLA_2026_11_20 = [
  'acetaminofen-para-que-sirve',
  'acido-folico-para-que-sirve',
  'alopurinol-para-que-sirve',
  'amlodipino-para-que-sirve',
  'amoxicilina-con-acido-clavulanico-para-que-sirve',
  'amoxicilina-para-que-sirve',
  'antibioticos-para-que-sirven-tipos',
  'apixaban-para-que-sirve',
  'atorvastatina-para-que-sirve',
  'azitromicina-para-que-sirve',
  'buscapina-para-que-sirve',
  'cefalexina-para-que-sirve',
  'ceftriaxona-para-que-sirve',
  'celecoxib-para-que-sirve',
  'ciprofloxacino-para-que-sirve',
  'claritromicina-para-que-sirve',
  'clindamicina-para-que-sirve',
  'dapagliflozina-para-que-sirve',
  'diclofenaco-para-que-sirve',
  'dicloxacilina-para-que-sirve',
  'dipirona-para-que-sirve',
  'doxiciclina-para-que-sirve',
  'empagliflozina-para-que-sirve',
  'enalapril-para-que-sirve',
  'etoricoxib-para-que-sirve',
  'fluconazol-para-que-sirve',
  'fosfomicina-para-que-sirve',
  'furosemida-para-que-sirve',
  'hidroclorotiazida-para-que-sirve',
  'ibuprofeno-para-que-sirve',
  'ketorolaco-para-que-sirve',
  'levofloxacino-para-que-sirve',
  'levotiroxina-para-que-sirve',
  'loratadina-para-que-sirve',
  'losartan-para-que-sirve',
  'manzanilla-para-que-sirve',
  'meloxicam-para-que-sirve',
  'metformina-para-que-sirve',
  'metocarbamol-para-que-sirve',
  'metronidazol-para-que-sirve',
  'naproxeno-para-que-sirve',
  'nitrofurantoina-para-que-sirve',
  'omeprazol-para-que-sirve',
  'penicilina-benzatinica-para-que-sirve',
  'prednisona-para-que-sirve',
  'rosuvastatina-para-que-sirve',
  'salbutamol-para-que-sirve',
  'secnidazol-para-que-sirve',
  'semaglutida-para-que-sirve',
  'sertralina-para-que-sirve',
  'tirzepatida-para-que-sirve',
  'tramadol-para-que-sirve',
  'trimetoprim-sulfametoxazol-para-que-sirve',
];

/**
 * 21 de noviembre de 2026: Karla Hernández revisó las 100 fichas «para qué
 * sirve» de medicamentos de alto costo (src/data/articulosAltoCosto.js) y
 * respondió por escrito: «apruebo las 100 fichas y despliega todo». Las
 * escribió el equipo editorial de Edvanta con la ficha técnica de CIMA y el
 * CUM del INVIMA; Karla queda como revisora, no como autora.
 */
const KARLA_REVISORA_2026_11_21 = {
  revisor: KARLA_2026_11_09.revisor,
  revisorUrl: KARLA_2026_11_09.revisorUrl,
  reviewedAt: '2026-11-21',
};

const REVISADOS_POR_KARLA_2026_11_21 = [
  'abacavir-para-que-sirve',
  'abatacept-para-que-sirve',
  'abemaciclib-para-que-sirve',
  'abiraterona-para-que-sirve',
  'adalimumab-para-que-sirve',
  'agalsidasa-para-que-sirve',
  'alglucosidasa-alfa-para-que-sirve',
  'anastrozol-para-que-sirve',
  'atezolizumab-para-que-sirve',
  'azacitidina-para-que-sirve',
  'baricitinib-para-que-sirve',
  'belimumab-para-que-sirve',
  'bevacizumab-para-que-sirve',
  'bictegravir-emtricitabina-tenofovir-para-que-sirve',
  'bortezomib-para-que-sirve',
  'cabotegravir-rilpivirina-para-que-sirve',
  'cabozantinib-para-que-sirve',
  'capecitabina-para-que-sirve',
  'carboplatino-para-que-sirve',
  'carfilzomib-para-que-sirve',
  'certolizumab-para-que-sirve',
  'cetuximab-para-que-sirve',
  'ciclofosfamida-para-que-sirve',
  'cisplatino-para-que-sirve',
  'cladribina-para-que-sirve',
  'daratumumab-para-que-sirve',
  'darunavir-para-que-sirve',
  'dasatinib-para-que-sirve',
  'dimetilfumarato-para-que-sirve',
  'docetaxel-para-que-sirve',
  'dolutegravir-para-que-sirve',
  'doxorrubicina-para-que-sirve',
  'durvalumab-para-que-sirve',
  'eculizumab-para-que-sirve',
  'efavirenz-para-que-sirve',
  'elexacaftor-tezacaftor-ivacaftor-para-que-sirve',
  'eltrombopag-para-que-sirve',
  'emicizumab-para-que-sirve',
  'enzalutamida-para-que-sirve',
  'etanercept-para-que-sirve',
  'everolimus-para-que-sirve',
  'factor-ix-para-que-sirve',
  'factor-viii-para-que-sirve',
  'filgrastim-para-que-sirve',
  'fingolimod-para-que-sirve',
  'fluorouracilo-para-que-sirve',
  'gemcitabina-para-que-sirve',
  'glecaprevir-pibrentasvir-para-que-sirve',
  'golimumab-para-que-sirve',
  'hidroxicarbamida-para-que-sirve',
  'ibrutinib-para-que-sirve',
  'idursulfasa-para-que-sirve',
  'imatinib-para-que-sirve',
  'imiglucerasa-para-que-sirve',
  'infliximab-para-que-sirve',
  'interferon-beta-para-que-sirve',
  'ipilimumab-para-que-sirve',
  'irinotecan-para-que-sirve',
  'lamivudina-para-que-sirve',
  'laronidasa-para-que-sirve',
  'ledipasvir-sofosbuvir-para-que-sirve',
  'leflunomida-para-que-sirve',
  'lenalidomida-para-que-sirve',
  'lenvatinib-para-que-sirve',
  'letrozol-para-que-sirve',
  'natalizumab-para-que-sirve',
  'nilotinib-para-que-sirve',
  'nivolumab-para-que-sirve',
  'nusinersen-para-que-sirve',
  'ocrelizumab-para-que-sirve',
  'ofatumumab-para-que-sirve',
  'olaparib-para-que-sirve',
  'osimertinib-para-que-sirve',
  'oxaliplatino-para-que-sirve',
  'paclitaxel-para-que-sirve',
  'palbociclib-para-que-sirve',
  'pegfilgrastim-para-que-sirve',
  'pembrolizumab-para-que-sirve',
  'pemetrexed-para-que-sirve',
  'pertuzumab-para-que-sirve',
  'pomalidomida-para-que-sirve',
  'raltegravir-para-que-sirve',
  'ribociclib-para-que-sirve',
  'risdiplam-para-que-sirve',
  'rituximab-para-que-sirve',
  'ruxolitinib-para-que-sirve',
  'sofosbuvir-velpatasvir-para-que-sirve',
  'sorafenib-para-que-sirve',
  'sunitinib-para-que-sirve',
  'tamoxifeno-para-que-sirve',
  'temozolomida-para-que-sirve',
  'tenofovir-para-que-sirve',
  'teriflunomida-para-que-sirve',
  'tocilizumab-para-que-sirve',
  'tofacitinib-para-que-sirve',
  'trastuzumab-deruxtecan-para-que-sirve',
  'trastuzumab-para-que-sirve',
  'upadacitinib-para-que-sirve',
  'vedolizumab-para-que-sirve',
  'venetoclax-para-que-sirve',
];

/**
 * 22 de noviembre de 2026: Karla Hernández revisó las 13 guías de condición
 * de alto costo (src/data/articulosCondiciones.js) y las 51 monografías
 * oncológicas del vademécum (src/data/vademecum/altoCosto). Al pedirle su
 * aprobación escrita de ambos lotes respondió: «revisadas». Las escribió el
 * equipo editorial de Edvanta; Karla queda como revisora, no como autora.
 */
const KARLA_REVISORA_2026_11_22 = { ...KARLA_REVISORA_2026_11_21, reviewedAt: '2026-11-22' };

const GUIAS_REVISADAS_POR_KARLA_2026_11_22 = [
  'cancer-de-mama-sintomas-tratamiento-y-medicamentos',
  'cancer-colorrectal-sintomas-tratamiento-y-medicamentos',
  'cancer-de-pulmon-sintomas-tratamiento-y-medicamentos',
  'cancer-de-prostata-sintomas-tratamiento-y-medicamentos',
  'leucemia-mieloide-cronica-sintomas-tratamiento-y-medicamentos',
  'mieloma-multiple-sintomas-tratamiento-y-medicamentos',
  'linfoma-no-hodgkin-sintomas-tratamiento-y-medicamentos',
  'linfoma-de-hodgkin-sintomas-tratamiento-y-medicamentos',
  'artritis-reumatoide-sintomas-tratamiento-y-medicamentos', 'vih-sintomas-tratamiento-y-medicamentos',
  'hepatitis-c-sintomas-tratamiento-y-medicamentos',
  'esclerosis-multiple-sintomas-tratamiento-y-medicamentos', 'hemofilia-sintomas-tratamiento-y-medicamentos',
];

/**
 * 1 de diciembre de 2026: artículo reescrito en el lote 1 del workflow
 * /edvanta-articulos (capturas del portal del INVIMA, vigencia indefinida de
 * los registros de medicamentos por el Decreto 1474 de 2023, NSA/PSA/RSA de
 * la Resolución 2674 de 2013). Se le presentaron a Karla las afirmaciones
 * legales con su fuente y respondió por escrito «Sí, publícalo».
 */
const KARLA_2026_12_01 = { ...KARLA_2026_11_09, reviewedAt: '2026-12-01' };

const REVISADOS_POR_KARLA_2026_12_01 = [
  'como-consultar-registro-sanitario-invima',
];

/**
 * 3 de diciembre de 2026: Karla aprobó por escrito publicar las correcciones de
 * buscapina («Sí, publícalas») después de ver las afirmaciones con su fuente:
 * composición de cada presentación según el CUM (la Buscapina Compositum NF
 * lleva paracetamol, no dipirona) y la ficha de la AEMPS revisada en octubre de
 * 2026. Cubre los artículos de buscapina y dipirona y la monografía de
 * butilescopolamina del vademécum.
 */
const KARLA_2026_12_03 = { ...KARLA_2026_11_09, reviewedAt: '2026-12-03' };

const REVISADOS_POR_KARLA_2026_12_03 = [
  'buscapina-para-que-sirve',
  'dipirona-para-que-sirve',
];

/**
 * 6 de diciembre de 2026: Karla aprobó por escrito publicar amoxicilina
 * reescrita («Sí, publícala») después de ver las afirmaciones con su fuente:
 * ficha técnica de Clamoxyl (AEMPS, revisión de diciembre de 2024), guía de
 * faringitis estreptocócica de los CDC (18-nov-2025) y presentaciones del CUM
 * (ATC J01CA04, 72 registros vigentes).
 */
const KARLA_2026_12_06 = { ...KARLA_2026_11_09, reviewedAt: '2026-12-06' };

const REVISADOS_POR_KARLA_2026_12_06 = [
  'amoxicilina-para-que-sirve',
];

/**
 * 7 de diciembre de 2026: Karla aprobó por escrito publicar diclofenaco y
 * cefalexina reescritos («Sí, publícalos») después de ver las afirmaciones con
 * su fuente: fichas de la AEMPS (Diclofenaco Normon 50 mg, ago-2025; Voltadol
 * gel, ago-2024), revisión Cochrane CD004768 (2015), etiqueta FDA de
 * cefalexina (oct-2026), guía de los CDC (nov-2025) y el CUM.
 */
const KARLA_2026_12_07 = { ...KARLA_2026_11_09, reviewedAt: '2026-12-07' };

const REVISADOS_POR_KARLA_2026_12_07 = [
  'diclofenaco-para-que-sirve',
  'cefalexina-para-que-sirve',
];

/**
 * 8 de diciembre de 2026: Karla aprobó por escrito («mejora») la limpieza de
 * restos de plantilla en 46 fichas «para qué sirve», después de ver la muestra
 * de omeprazol: solo se quitó texto generado (sección «Errores frecuentes»
 * genérica, 3 preguntas copiadas del cuerpo, enlace a sí mismo y la frase de
 * grupo farmacológico). No se agregó ninguna afirmación clínica.
 */
const KARLA_2026_12_08 = { ...KARLA_2026_11_09, reviewedAt: '2026-12-08' };

const LIMPIADOS_POR_KARLA_2026_12_08 = [
'acetaminofen-para-que-sirve',
  'alopurinol-para-que-sirve',
  'amlodipino-para-que-sirve',
  'amoxicilina-con-acido-clavulanico-para-que-sirve',
  'apixaban-para-que-sirve',
  'atorvastatina-para-que-sirve',
  'azitromicina-para-que-sirve',
  'ceftriaxona-para-que-sirve',
  'celecoxib-para-que-sirve',
  'ciprofloxacino-para-que-sirve',
  'claritromicina-para-que-sirve',
  'clindamicina-para-que-sirve',
  'dapagliflozina-para-que-sirve',
  'dicloxacilina-para-que-sirve',
  'dipirona-para-que-sirve',
  'doxiciclina-para-que-sirve',
  'empagliflozina-para-que-sirve',
  'enalapril-para-que-sirve',
  'etoricoxib-para-que-sirve',
  'fluconazol-para-que-sirve',
  'fosfomicina-para-que-sirve',
  'furosemida-para-que-sirve',
  'hidroclorotiazida-para-que-sirve',
  'ibuprofeno-para-que-sirve',
  'ketorolaco-para-que-sirve',
  'levofloxacino-para-que-sirve',
  'levotiroxina-para-que-sirve',
  'loratadina-para-que-sirve',
  'losartan-para-que-sirve',
  'meloxicam-para-que-sirve',
  'metformina-para-que-sirve',
  'metocarbamol-para-que-sirve',
  'metronidazol-para-que-sirve',
  'naproxeno-para-que-sirve',
  'nitrofurantoina-para-que-sirve',
  'omeprazol-para-que-sirve',
  'penicilina-benzatinica-para-que-sirve',
  'prednisona-para-que-sirve',
  'rosuvastatina-para-que-sirve',
  'salbutamol-para-que-sirve',
  'secnidazol-para-que-sirve',
  'semaglutida-para-que-sirve',
  'sertralina-para-que-sirve',
  'tirzepatida-para-que-sirve',
  'tramadol-para-que-sirve',
  'trimetoprim-sulfametoxazol-para-que-sirve',
];

export const REVISION_CLINICA = Object.fromEntries([
  ...REVISADOS_POR_KARLA_2026_11_09.map((slug) => [slug, KARLA_2026_11_09]),
  ...REVISADOS_POR_KARLA_2026_11_12.map((slug) => [slug, KARLA_2026_11_12]),
  ...REVISADOS_POR_KARLA_2026_11_13.map((slug) => [slug, KARLA_2026_11_13]),
  ...REVISADOS_POR_KARLA_2026_11_13_LOTE2.map((slug) => [slug, KARLA_2026_11_13]),
  ...REVISADOS_POR_KARLA_2026_11_17.map((slug) => [slug, KARLA_2026_11_17]),
  ...REVISADOS_POR_KARLA_2026_11_18.map((slug) => [slug, KARLA_2026_11_18]),
  ...REVISADOS_POR_KARLA_2026_11_20.map((slug) => [slug, KARLA_2026_11_20]),
  ...REVISADOS_POR_KARLA_2026_11_21.map((slug) => [slug, KARLA_REVISORA_2026_11_21]),
  ...GUIAS_REVISADAS_POR_KARLA_2026_11_22.map((slug) => [slug, KARLA_REVISORA_2026_11_22]),
  ...REVISADOS_POR_KARLA_2026_12_01.map((slug) => [slug, KARLA_2026_12_01]),
  ...REVISADOS_POR_KARLA_2026_12_03.map((slug) => [slug, KARLA_2026_12_03]),
  ...REVISADOS_POR_KARLA_2026_12_06.map((slug) => [slug, KARLA_2026_12_06]),
  ...REVISADOS_POR_KARLA_2026_12_07.map((slug) => [slug, KARLA_2026_12_07]),
  ...LIMPIADOS_POR_KARLA_2026_12_08.map((slug) => [slug, KARLA_2026_12_08]),
]);

/**
 * Páginas de enfermedades tiroideas (src/data/enfermedades.js), también de
 * Karla. El 9 de noviembre de 2026, al preguntarle si las había revisado,
 * respondió por escrito: «todo ya lo aprobé». enfermedades.js aplica este
 * registro sobre cada página.
 */
export const REVISION_ENFERMEDADES = Object.fromEntries([
  'hipotiroidismo', 'hipertiroidismo', 'hashimoto', 'nodulos-tiroideos', 'cancer-de-tiroides',
  'vivir-sin-tiroides', 'salud-metabolica', 'levotiroxina', 'nutricion-tiroidea',
].map((slug) => [slug, KARLA_2026_11_09]));

/**
 * Vademécum (src/data/vademecum/): grupos terapéuticos y monografías de
 * medicamentos. Mismas reglas: una línea por página, solo después de que
 * una química farmacéutica la lea completa y verifique dosis, indicaciones,
 * advertencias, interacciones y referencias.
 *
 * 12-nov-2026: Karla aprobó por escrito los 6 grupos y las 22 monografías
 * («ya los leí y apruebo todos»). Una página nueva del vademécum entra
 * sin línea aquí, y por tanto sin índice, hasta su propia revisión.
 */
export const REVISION_VADEMECUM = Object.fromEntries([
  'medicamentos-para-la-obesidad', 'medicamentos-para-la-hipertension-arterial', 'medicamentos-para-la-diabetes-tipo-2',
  'medicamentos-oncologicos-de-alto-costo', 'medicamentos-para-la-dislipidemia', 'medicamentos-anticoagulantes',
  'semaglutida', 'tirzepatida', 'liraglutida', 'orlistat', 'naltrexona-bupropion', 'setmelanotida',
  'losartan', 'enalapril', 'amlodipino', 'hidroclorotiazida',
  'metformina', 'empagliflozina', 'sitagliptina',
  'trastuzumab', 'imatinib', 'pembrolizumab',
  'atorvastatina', 'rosuvastatina', 'ezetimiba',
  'warfarina', 'apixaban', 'rivaroxaban',
].map((slug) => [slug, KARLA_2026_11_12]).concat([
  // 13-nov-2026: grupo de antibióticos y sus 7 monografías («Revisadas, apruebo todo»).
  'antibioticos-de-uso-ambulatorio',
  'amoxicilina-acido-clavulanico', 'cefalexina', 'clindamicina', 'ciprofloxacino', 'metronidazol',
  'trimetoprim-sulfametoxazol', 'nitrofurantoina',
].map((slug) => [slug, KARLA_2026_11_13])).concat([
  // 17-nov-2026: 7 grupos y 69 monografías («apruebo, ya las leí y todo está bien»).
  'medicamentos-para-el-dolor-y-la-inflamacion',
  'meloxicam', 'etoricoxib', 'celecoxib', 'ketorolaco', 'dipirona', 'tramadol', 'metocarbamol',
  'diclofenaco', 'ibuprofeno', 'naproxeno', 'acetaminofen', 'alopurinol', 'colchicina',
  'medicamentos-para-el-aparato-digestivo',
  'omeprazol', 'esomeprazol', 'lansoprazol', 'metoclopramida', 'domperidona', 'ondansetron',
  'dimenhidrinato', 'butilescopolamina', 'simeticona', 'loperamida', 'bisacodilo', 'lactulosa',
  'corticoides-sistemicos',
  'prednisona', 'prednisolona', 'dexametasona', 'betametasona', 'hidrocortisona',
  'alergia-y-vias-respiratorias',
  'loratadina', 'cetirizina', 'desloratadina', 'clorfeniramina', 'hidroxizina', 'montelukast', 'salbutamol', 'acetilcisteina',
  'salud-mental-y-sistema-nervioso',
  'sertralina', 'fluoxetina', 'amitriptilina', 'trazodona', 'quetiapina', 'clonazepam', 'pregabalina', 'gabapentina',
  'antimicoticos-antivirales-y-antiparasitarios',
  'fluconazol', 'clotrimazol', 'nistatina', 'ketoconazol', 'aciclovir', 'albendazol', 'ivermectina',
  'medicamentos-para-la-tiroides',
  'levotiroxina',
  // Monografías nuevas dentro de grupos ya revisados.
  'secnidazol', 'dicloxacilina', 'claritromicina', 'ceftriaxona', 'penicilina-benzatinica',
  'levofloxacino', 'doxiciclina', 'fosfomicina', 'amoxicilina', 'azitromicina',
  'valsartan', 'carvedilol', 'metoprolol', 'espironolactona', 'furosemida',
].map((slug) => [slug, KARLA_2026_11_17])).concat([
  // 18-nov-2026: grupo renal, finerenona y las monografías de diabetes.
  'medicamentos-para-la-enfermedad-renal-cronica',
  'finerenona', 'dapagliflozina', 'gliclazida',
].map((slug) => [slug, KARLA_2026_11_18])).concat([
  // 22-nov-2026: 51 monografías oncológicas de alto costo («revisadas»), escritas por el equipo editorial.
  'nivolumab', 'atezolizumab', 'durvalumab', 'ipilimumab', 'tamoxifeno', 'letrozol', 'anastrozol',
  'enzalutamida', 'abiraterona', 'trastuzumab-deruxtecan', 'pertuzumab', 'bevacizumab', 'cetuximab',
  'rituximab', 'daratumumab', 'carfilzomib', 'bortezomib', 'nilotinib', 'dasatinib', 'osimertinib',
  'palbociclib', 'ribociclib', 'abemaciclib', 'lenalidomida', 'pomalidomida', 'ibrutinib', 'venetoclax',
  'olaparib', 'ruxolitinib', 'everolimus', 'sunitinib', 'sorafenib', 'lenvatinib', 'cabozantinib',
  'capecitabina', 'docetaxel', 'paclitaxel', 'carboplatino', 'cisplatino', 'doxorrubicina', 'ciclofosfamida',
  'oxaliplatino', 'azacitidina', 'gemcitabina', 'irinotecan', 'fluorouracilo', 'pemetrexed', 'temozolomida',
  'hidroxicarbamida', 'filgrastim', 'pegfilgrastim',
].map((slug) => [slug, KARLA_REVISORA_2026_11_22])).concat([
  // 3-dic-2026: monografía actualizada con la ficha AEMPS de octubre de 2026.
  'butilescopolamina',
].map((slug) => [slug, KARLA_2026_12_03])));
