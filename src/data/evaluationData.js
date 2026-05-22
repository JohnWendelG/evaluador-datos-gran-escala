// Configuracion base para evaluacion de gran escala.
export const defaultDirectQualificationOptions = [
  {
    id: 'salud',
    title: 'Datos de salud',
    description: 'Historial medico, diagnosticos o informacion clinica',
  },
  {
    id: 'perfilamiento',
    title: 'Perfilamiento automatizado',
    description: 'Decisiones automatizadas basadas en comportamiento',
  },
  {
    id: 'nuevo',
    title: 'Perfilamiento avanzado',
    description: 'Decisiones automatizadas basadas en comportamiento',
  },
  {
    id: 'video',
    title: 'Videovigilancia',
    description: 'Uso de camaras para monitoreo continuo',
  },
  {
    id: 'biometricos',
    title: 'Biometricos o geolocalizacion',
    description: 'Huella, rostro o ubicacion en tiempo real',
  },
  {
    id: 'menores',
    title: 'Datos de menores',
    description: 'Informacion de ninos o adolescentes',
  },
  {
    id: 'financiero',
    title: 'Informacion financiera',
    description: 'Datos bancarios, creditos o ingresos',
  },
  {
    id: 'transferencias',
    title: 'Transferencias sistematicas',
    description: 'Envio recurrente de datos a terceros',
  },
  {
    id: 'telecom',
    title: 'Telecomunicaciones',
    description: 'Operadores o gestion masiva de comunicaciones',
  },
  {
    id: 'educacion',
    title: 'Instituciones educativas',
    description: 'Tratamiento de datos de estudiantes',
  },
];

export const defaultScoringQuestions = [
  {
    id: 'titulares',
    label: 'Numero de titulares',
    options: [
      { label: '<10k', points: 1 },
      { label: '10k-100k', points: 2 },
      { label: '>100k', points: 4 },
    ],
  },
  {
    id: 'volumen',
    label: 'Volumen de datos',
    options: [
      { label: 'hasta 10', points: 0.5 },
      { label: '11-30', points: 1 },
      { label: '31-100', points: 2 },
      { label: '>100', points: 3 },
    ],
  },
  {
    id: 'categoria',
    label: 'Categoria de datos',
    options: [
      { label: 'basicos', points: 0.5 },
      { label: '1 categoria especial', points: 2 },
      { label: 'multiples', points: 3 },
    ],
  },
  {
    id: 'frecuencia',
    label: 'Frecuencia',
    options: [
      { label: 'puntual', points: 0.5 },
      { label: 'periodica', points: 1 },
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
