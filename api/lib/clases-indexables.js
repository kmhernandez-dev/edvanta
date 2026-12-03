// Qué clases abiertas se indexan en Google (plan de recuperación del core
// update, fase 1, paso 5: seo/plan-recuperacion-core-update.md).
//
// De 1.583 clases en el sitemap, solo 55 tuvieron alguna impresión en
// Search Console entre sep y dic de 2026. Las de plantilla sin impresiones
// siguen abiertas para quien estudia, pero con «noindex, follow» y fuera del
// sitemap hasta reescribirlas a mano. Una clase reescrita se suma aquí.

/**
 * Cursos con todas sus clases escritas a mano (contenido/experiencias).
 * Revisión del 2-dic-2026 sobre el sitio publicado: ninguna de sus clases
 * lleva texto de plantilla (scripts/lib/experiencias-automaticas.mjs) y el
 * texto que se ve coincide con los archivos escritos. Un curso entra aquí
 * solo cuando todas sus clases pasan esa revisión.
 */
export const CURSOS_ESCRITOS_A_MANO = new Set([
  // Línea de calidad
  'curso-de-gestion-de-calidad-farmaceutica',
  'curso-de-auditoria-de-calidad-farmaceutica',
  'curso-de-buenas-practicas-de-manufactura-bpm',
  'curso-de-control-de-calidad-de-medicamentos',
  'curso-de-validaciones-y-calificaciones',
  // Farmacología
  'curso-de-farmacologia-cardiovascular',
  'curso-de-farmacologia-endocrina',
  'curso-de-farmacologia-respiratoria',
  'curso-de-farmacologia-del-sistema-nervioso-central',
  // Farmacoterapia
  'curso-de-farmacoterapia-de-la-diabetes',
  'curso-de-farmacoterapia-de-la-hipertension-arterial',
  'curso-de-farmacoterapia-de-la-insuficiencia-cardiaca',
  // 15 de sus clases mostraban el curso de alimentos; la migración 195 las
  // restauró y la revisión del 2-dic confirmó las 38 en el sitio.
  'curso-de-farmacoterapia-del-asma-y-la-epoc',
  // Pacientes
  'curso-de-autocuidado-de-la-tiroides',
  // Reescritos a mano desde el 2-dic-2026 (curación curso por curso)
  'curso-de-manipulacion-de-alimentos', // migración 196; 15 clases verificadas en el sitio
  'curso-de-gestion-documental-de-tramites-ante-el-invima', // migración 197; 34 clases verificadas
  'curso-de-asuntos-regulatorios-farmaceuticos-en-colombia', // migración 198; 33 clases verificadas
  'curso-de-gestion-de-desviaciones-y-capa', // migración 199; 35 clases verificadas
  'curso-de-buenas-practicas-de-laboratorio-bpl', // migración 201; 35 clases verificadas
]);

/** Clases de plantilla que Google ya mostraba (GSC, 3 meses al 2-dic-2026). */
export const CLASES_CON_IMPRESIONES = new Set([
  '/curso-de-anticoagulantes-y-antiagregantes/clase/hemostasia-primaria-activacion-y-agregacion-plaquetaria',
  '/curso-de-aseguramiento-de-la-calidad-farmaceutica/clase/introduccion-demostrar-que-el-proceso-y-los-datos-son',
  '/curso-de-asuntos-regulatorios-farmaceuticos-en-colombia/clase/informacion-y-publicidad-de-medicamentos-resolucion-1896',
  '/curso-de-bioequivalencia-y-requisitos-regulatorios-en-colombia/clase/bcs-solubilidad-permeabilidad-y-las-cuatro-clases',
  '/curso-de-bioequivalencia-y-requisitos-regulatorios-en-colombia/clase/medicamentos-de-estrecho-margen-terapeutico',
  '/curso-de-buenas-practicas-de-manufactura-bpm/clase/despeje-de-linea',
  '/curso-de-buenas-practicas-de-manufactura-bpm/clase/equipos-calificacion-dq-iq-oq-pq-limpieza-mantenimiento',
  '/curso-de-buenas-practicas-de-manufactura-bpm/clase/informes-tecnicos-de-la-oms-informe-32-trs-823-trs-961-y-trs',
  '/curso-de-buenas-practicas-de-manufactura-bpm/clase/resolucion-1160-de-2016-manuales-y-guias-de-inspeccion',
  '/curso-de-control-de-calidad-de-medicamentos/clase/ausencia-de-microorganismos-especificos-patogenos',
  '/curso-de-control-de-calidad-de-medicamentos/clase/cromatografia-liquida-de-alta-eficiencia-hplc',
  '/curso-de-control-de-calidad-de-medicamentos/clase/zona-climatica-ivb-normativa-colombiana-y-vida-util',
  '/curso-de-estudios-de-estabilidad-de-medicamentos/clase/estabilidad-de-biologicos-ich-q5c-y-resolucion-3690-de-2016',
  '/curso-de-farmacologia-cardiovascular/clase/diureticos-de-asa-digoxina-e-ivabradina',
  '/curso-de-farmacologia-cardiovascular/clase/terapias-no-estatinicas-ezetimiba-acido-bempedoico-ipcsk9',
  '/curso-de-farmacologia-gastrointestinal/clase/evaluacion-de-causalidad-rucam-recam-y-manejo',
  '/curso-de-farmacologia-oncologica/clase/clasificacion-general-de-los-antineoplasicos-citotoxicos',
  '/curso-de-farmacologia-oncologica/clase/medicamentos-peligrosos-lista-niosh-2024-y-estandar-usp-800',
  '/curso-de-farmacologia-renal/clase/cuenta-de-alto-costo-situacion-de-la-erc-en-colombia',
  '/curso-de-farmacologia-respiratoria/clase/gpc-epoc-minsalud-guia-no-28-2014-recomendaciones-y-brechas',
  '/curso-de-farmacoterapia-de-la-diabetes/clase/metformina-mecanismo-indicaciones-dosificacion-y-ajuste',
  '/curso-de-farmacoterapia-de-la-diabetes/clase/obesidad-y-diabetes-tipo-2-tratamiento-farmacologico',
  '/curso-de-farmacoterapia-de-la-hipertension-arterial/clase/caso-hta-aparentemente-resistente-en-un-paciente',
  '/curso-de-farmacoterapia-de-la-hipertension-arterial/clase/crisis-hipertensivas-emergencia-hipertensiva-frente',
  '/curso-de-farmacoterapia-de-la-hipertension-arterial/clase/tiazidas-y-similares-hidroclorotiazida-clortalidona',
  '/curso-de-farmacoterapia-de-la-insuficiencia-cardiaca/clase/clasificacion-por-fevi-fevir-fevilr-fevip-y-fevi-mejorada',
  '/curso-de-farmacoterapia-de-la-insuficiencia-cardiaca/clase/farmacos-que-causan-o-empeoran-la-insuficiencia-cardiaca',
  '/curso-de-farmacoterapia-del-asma-y-la-epoc/clase/asma-definicion-fenotipos-y-criterios-diagnosticos-segun',
  '/curso-de-gestion-de-desviaciones-y-capa/clase/arbol-de-causas-y-verificacion-de-hipotesis',
  '/curso-de-gestion-de-desviaciones-y-capa/clase/metodo-kepner-tregoe-de-analisis-de-problemas',
  '/curso-de-gestion-documental-de-tramites-ante-el-invima/clase/consulta-de-registros-sanitarios-basica-avanzada-e-invimagil',
  '/curso-de-gestion-documental-de-tramites-ante-el-invima/clase/cum-ium-y-datos-abiertos-del-invima',
  '/curso-de-inmunoterapia-oncologica/clase/inmunoedicion-y-mecanismos-de-evasion-inmune',
  '/curso-de-inmunoterapia-oncologica/clase/pseudoprogresion-hiperprogresion-y-criterios-irecist',
  '/curso-de-inmunoterapia-oncologica/clase/validacion-farmaceutica-y-seguimiento-farmacoterapeutico',
  '/curso-de-medicamentos-vitales-no-disponibles/clase/introduccion-a-la-unidad-modalidades-y-secuencia-invima-vuce',
  '/curso-de-medicamentos-vitales-no-disponibles/clase/papel-del-fondo-nacional-de-estupefacientes-en-mvnd',
  '/curso-de-psicofarmacologia/clase/tdah-metilfenidato-y-atomoxetina',
  '/curso-de-registro-sanitario-de-medicamentos-ante-el-invima/clase/biosimilares-en-colombia-contexto-y-productos-aprobados',
  '/curso-de-registro-sanitario-de-medicamentos-ante-el-invima/clase/caso-practico-consulta-de-registro-sanitario-y-cum',
  '/curso-de-registro-sanitario-de-medicamentos-ante-el-invima/clase/cum-concepto-estructura-y-uso-en-el-sistema-de-salud',
  '/curso-de-registro-sanitario-de-medicamentos-ante-el-invima/clase/sistema-de-tramites-en-linea-e-invima-a-un-clic',
  '/curso-de-registro-sanitario-de-productos-fitoterapeuticos/clase/definiciones-y-clasificacion-pfm-pft-y-pfti',
  '/curso-de-registro-sanitario-de-productos-fitoterapeuticos/clase/del-decreto-2266-de-2004-al-decreto-1156-de-2018',
  '/curso-de-registro-sanitario-de-productos-fitoterapeuticos/clase/listado-de-plantas-medicinales-aceptadas-con-fines',
  '/curso-de-registro-sanitario-de-vacunas/clase/flujo-de-notificacion-en-colombia-upgd-ins-invima',
  '/curso-de-regulacion-de-medicamentos-biosimilares/clase/de-la-guia-oms-2009-a-la-revision-2022-trs-1043-anexo-3',
  '/curso-de-regulacion-de-medicamentos-homeopaticos/clase/farmacopeas-homeopaticas-aceptadas-en-colombia-hab-ghp-hpus',
  '/curso-de-regulacion-del-cannabis-medicinal/clase/psicoactivo-vs-no-psicoactivo-y-limite-de-fiscalizacion',
  '/curso-de-terapias-dirigidas-en-oncologia/clase/bevacizumab-antiangiogenesis-y-sus-toxicidades',
  '/curso-de-terapias-dirigidas-en-oncologia/clase/caso-progresion-con-osimertinib-y-uso-de-la-biopsia-liquida',
  '/curso-de-terapias-dirigidas-en-oncologia/clase/introduccion-al-curso-de-la-quimioterapia-a-la-terapia',
  '/curso-de-terapias-dirigidas-en-oncologia/clase/pbs-mipres-presupuestos-maximos-y-cuenta-de-alto-costo',
]);

/** ¿Se indexa esta clase? Recibe la ruta «/curso-de-x/clase/y». */
export function claseIndexable(ruta) {
  const curso = String(ruta).split('/')[1];
  return CURSOS_ESCRITOS_A_MANO.has(curso) || CLASES_CON_IMPRESIONES.has(ruta);
}
