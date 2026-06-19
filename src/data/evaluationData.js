export const MODEL_VERSION = 2;
export const MAX_SCORE = 180;

export const RISK_RANGES = [
  {
    level: 'low',
    label: 'Riesgo bajo',
    min: 0,
    max: 45,
    description:
      'La organizacion presenta baja exposicion regulatoria inicial, sin perjuicio de mantener controles minimos de cumplimiento.',
  },
  {
    level: 'medium',
    label: 'Riesgo medio',
    min: 46,
    max: 90,
    description:
      'La organizacion presenta factores moderados de exposicion regulatoria y deberia fortalecer controles, documentacion y procedimientos.',
  },
  {
    level: 'high',
    label: 'Riesgo alto',
    min: 91,
    max: 135,
    description:
      'La organizacion presenta factores relevantes de exposicion regulatoria y requiere una revision prioritaria de su programa de proteccion de datos.',
  },
  {
    level: 'critical',
    label: 'Riesgo critico',
    min: 136,
    max: MAX_SCORE,
    description:
      'La organizacion presenta multiples factores criticos de exposicion regulatoria y deberia ejecutar acciones inmediatas de cumplimiento y mitigacion.',
  },
];

export const defaultScoringQuestions = [
  {
    id: 'alcance_tratamiento',
    criterion: 'A. Alcance del tratamiento',
    label: '¿A cuantos titulares de datos personales afecta el tratamiento?',
    options: [
      { id: 'alcance_menos_1000', label: 'Menos de 1.000 titulares', points: 0 },
      { id: 'alcance_1000_10000', label: '1.000 a 10.000 titulares', points: 3 },
      { id: 'alcance_10001_100000', label: '10.001 a 100.000 titulares', points: 6 },
      { id: 'alcance_100001_1000000', label: '100.001 a 1.000.000 titulares', points: 9 },
      { id: 'alcance_mas_1000000', label: 'Mas de 1.000.000 titulares', points: 12 },
    ],
  },
  {
    id: 'impacto_riesgo',
    criterion: 'B. Impacto y riesgo del tratamiento',
    label: '¿El tratamiento puede generar efectos relevantes sobre los titulares?',
    options: [
      { id: 'impacto_no_relevante', label: 'No genera efectos relevantes', points: 0 },
      { id: 'impacto_perfilamiento_basico', label: 'Perfilamiento basico', points: 4 },
      { id: 'impacto_perfilamiento_automatizado', label: 'Perfilamiento automatizado', points: 8 },
      { id: 'impacto_decisiones_automatizadas', label: 'Decisiones automatizadas', points: 12 },
      { id: 'impacto_efectos_juridicos', label: 'Decisiones automatizadas con efectos juridicos o significativos', points: 16 },
    ],
  },
  {
    id: 'volumen_sensibilidad',
    criterion: 'C. Volumen y sensibilidad de datos',
    label: '¿Que tipo de datos personales trata principalmente?',
    options: [
      { id: 'datos_contacto', label: 'Datos basicos de contacto', points: 0 },
      { id: 'datos_financieros_laborales', label: 'Datos financieros o laborales', points: 10 },
      { id: 'datos_ubicacion', label: 'Datos de ubicacion', points: 10 },
      { id: 'datos_biometricos', label: 'Datos biometricos', points: 20 },
      { id: 'datos_salud_especiales', label: 'Datos de salud o categorias especiales', points: 20 },
    ],
  },
  {
    id: 'vulnerabilidad_titulares',
    criterion: 'D. Vulnerabilidad de titulares',
    label: '¿Trata datos de titulares en situacion de vulnerabilidad?',
    options: [
      { id: 'vulnerabilidad_no', label: 'No', points: 0 },
      { id: 'vulnerabilidad_ocasional', label: 'Ocasionalmente', points: 8 },
      { id: 'vulnerabilidad_frecuente', label: 'Frecuentemente', points: 16 },
    ],
  },
  {
    id: 'cantidad_denuncias',
    criterion: 'E. Cantidad de denuncias recibidas',
    label: '¿Cuantas denuncias, quejas o reclamos relacionados con proteccion de datos recibio en los ultimos 12 meses?',
    options: [
      { id: 'denuncias_ninguna', label: 'Ninguna', points: 0 },
      { id: 'denuncias_1_5', label: '1 a 5', points: 4 },
      { id: 'denuncias_6_20', label: '6 a 20', points: 8 },
      { id: 'denuncias_21_50', label: '21 a 50', points: 12 },
      { id: 'denuncias_mas_50', label: 'Mas de 50', points: 16 },
    ],
  },
  {
    id: 'criticidad_denuncias',
    criterion: 'F. Criticidad de denuncias recibidas',
    label: 'Las denuncias recibidas se relacionan principalmente con:',
    options: [
      { id: 'criticidad_no_aplica', label: 'No aplica', points: 0 },
      { id: 'criticidad_errores_menores', label: 'Errores administrativos menores', points: 5 },
      { id: 'criticidad_acceso_indebido', label: 'Acceso indebido a informacion', points: 10 },
      { id: 'criticidad_uso_no_autorizado', label: 'Uso no autorizado de datos personales', points: 15 },
      { id: 'criticidad_vulneraciones_graves', label: 'Vulneraciones graves de derechos', points: 20 },
    ],
  },
  {
    id: 'actualizaciones_regulatorias',
    criterion: 'G. Actualizaciones regulatorias sectoriales',
    label: '¿Su sector ha tenido cambios regulatorios relevantes en los ultimos 24 meses?',
    options: [
      { id: 'regulacion_no', label: 'No', points: 0 },
      { id: 'regulacion_desconoce', label: 'No lo se', points: 4 },
      { id: 'regulacion_si', label: 'Si', points: 8 },
    ],
  },
  {
    id: 'innovacion_tecnologica',
    criterion: 'H. Innovacion tecnologica',
    label: '¿Utiliza tecnologias innovadoras para tratar datos personales?',
    options: [
      { id: 'tecnologia_ninguna', label: 'Ninguna', points: 0 },
      { id: 'tecnologia_analitica', label: 'Analitica avanzada', points: 4 },
      { id: 'tecnologia_big_data', label: 'Big Data', points: 8 },
      { id: 'tecnologia_ia_generativa', label: 'Inteligencia artificial generativa', points: 12 },
      { id: 'tecnologia_ia_intensiva', label: 'IA combinada con biometria, IoT o monitoreo intensivo', points: 16 },
    ],
  },
  {
    id: 'procedimientos_control',
    criterion: 'I. Procedimientos de control',
    label: '¿Cual es el nivel de madurez de su programa de proteccion de datos?',
    options: [
      { id: 'control_completo', label: 'Programa completo implementado', points: 0 },
      { id: 'control_parcial', label: 'Parcialmente implementado', points: 10 },
      { id: 'control_desarrollo', label: 'En desarrollo', points: 15 },
      { id: 'control_inexistente', label: 'No existe programa formal', points: 20 },
    ],
  },
  {
    id: 'recursos_disponibles',
    criterion: 'J. Recursos disponibles',
    label: '¿Cuenta con recursos dedicados para cumplir obligaciones de proteccion de datos?',
    options: [
      { id: 'recursos_equipo_interno', label: 'Equipo especializado interno', points: 0 },
      { id: 'recursos_consultoria', label: 'Consultoria externa permanente', points: 3 },
      { id: 'recursos_responsable_parcial', label: 'Responsable parcial', points: 6 },
      { id: 'recursos_sin_dedicados', label: 'Sin recursos dedicados', points: 12 },
    ],
  },
  {
    id: 'vulneraciones_seguridad',
    criterion: 'K. Vulneraciones de seguridad reportadas',
    label: '¿Cuantas vulneraciones de seguridad relacionadas con datos personales tuvo en los ultimos 24 meses?',
    options: [
      { id: 'brechas_ninguna', label: 'Ninguna', points: 0 },
      { id: 'brechas_una_menor', label: '1 incidente menor', points: 6 },
      { id: 'brechas_2_3', label: '2 a 3 incidentes', points: 12 },
      { id: 'brechas_mas_3', label: 'Mas de 3 incidentes', points: 18 },
      { id: 'brechas_grave_reportable', label: 'Brecha grave reportable a la autoridad', points: 24 },
    ],
  },
];

export const defaultAdminConfig = {
  modelVersion: MODEL_VERSION,
  scoringQuestions: defaultScoringQuestions,
};
