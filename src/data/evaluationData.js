// Configuración base (versión 1) para evaluación de gran escala.
export const defaultDirectQualificationOptions = [
  {
    id: 'salud',
    title: 'Datos de salud',
    description: 'Historial médico, diagnósticos o información clínica',
    icon: '🧬',
  },
  {
    id: 'perfilamiento',
    title: 'Perfilamiento automatizado',
    description: 'Decisiones automatizadas basadas en comportamiento',
    icon: '🤖',
  },
  {
    id: 'nuevo',
    title: 'Perfilamiento avanzado',
    description: 'Decisiones automatizadas basadas en comportamiento',
    icon: 'Q',
  },
  {
    id: 'video',
    title: 'Videovigilancia',
    description: 'Uso de cámaras para monitoreo continuo',
    icon: '📹',
  },
  {
    id: 'biometricos',
    title: 'Biométricos o geolocalización',
    description: 'Huella, rostro o ubicación en tiempo real',
    icon: '📍',
  },
  {
    id: 'menores',
    title: 'Datos de menores',
    description: 'Información de niños o adolescentes',
    icon: '👶',
  },
  {
    id: 'financiero',
    title: 'Información financiera',
    description: 'Datos bancarios, créditos o ingresos',
    icon: '💳',
  },
  {
    id: 'transferencias',
    title: 'Transferencias sistemáticas',
    description: 'Envío recurrente de datos a terceros',
    icon: '🔄',
  },
  {
    id: 'telecom',
    title: 'Telecomunicaciones',
    description: 'Operadores o gestión masiva de comunicaciones',
    icon: '📡',
  },
  {
    id: 'educacion',
    title: 'Instituciones educativas',
    description: 'Tratamiento de datos de estudiantes',
    icon: '🎓',
  },
];

export const defaultScoringQuestions = [
  {
    id: 'titulares',
    label: 'Número de titulares',
    options: [
      { label: '<10k', points: 1 },
      { label: '10k–100k', points: 2 },
      { label: '>100k', points: 4 },
    ],
  },
  {
    id: 'volumen',
    label: 'Volumen de datos',
    options: [
      { label: 'hasta 10', points: 0.5 },
      { label: '11–30', points: 1 },
      { label: '31–100', points: 2 },
      { label: '>100', points: 3 },
    ],
  },
  {
    id: 'categoria',
    label: 'Categoría de datos',
    options: [
      { label: 'básicos', points: 0.5 },
      { label: '1 categoría especial', points: 2 },
      { label: 'múltiples', points: 3 },
    ],
  },
  {
    id: 'frecuencia',
    label: 'Frecuencia',
    options: [
      { label: 'puntual', points: 0.5 },
      { label: 'periódica', points: 1 },
      { label: 'continua', points: 2 },
    ],
  },
  {
    id: 'permanencia',
    label: 'Permanencia',
    options: [
      { label: 'ocasional', points: 0.5 },
      { label: 'temporal', points: 1 },
      { label: 'prolongada', points: 2 },
    ],
  },
  {
    id: 'alcance',
    label: 'Alcance',
    options: [
      { label: 'local', points: 1 },
      { label: 'nacional', points: 2 },
      { label: 'internacional', points: 3 },
    ],
  },
];

export const SCORE_THRESHOLD = 6;

export const defaultAdminConfig = {
  directOptions: defaultDirectQualificationOptions,
  scoringQuestions: defaultScoringQuestions,
};
