import { MAX_SCORE, RISK_RANGES } from '../data/evaluationData';

const findSelectedOption = (question, answers) =>
  question.options.find((option) => option.id === answers[question.id]);

export const calculateScore = (answers, questions) =>
  questions.reduce(
    (total, question) => total + (findSelectedOption(question, answers)?.points ?? 0),
    0,
  );

export const getRiskAssessment = (score) => {
  const normalizedScore = Math.max(0, Math.min(Number(score) || 0, MAX_SCORE));
  const range = RISK_RANGES.find(
    ({ min, max }) => normalizedScore >= min && normalizedScore <= max,
  ) ?? RISK_RANGES[0];

  return {
    riskLevel: range.level,
    riskLabel: range.label,
    riskDescription: range.description,
  };
};

const FACTOR_RULES = [
  { questionId: 'alcance_tratamiento', minPoints: 9, label: 'Tratamiento masivo de titulares' },
  { questionId: 'impacto_riesgo', minPoints: 8, label: 'Perfilamiento o decisiones automatizadas' },
  { questionId: 'volumen_sensibilidad', minPoints: 20, label: 'Uso de datos sensibles o biometricos' },
  { questionId: 'vulnerabilidad_titulares', minPoints: 8, label: 'Tratamiento de datos de titulares vulnerables' },
  { questionId: 'cantidad_denuncias', minPoints: 8, label: 'Volumen relevante de denuncias o reclamos' },
  { questionId: 'criticidad_denuncias', minPoints: 10, label: 'Denuncias de criticidad relevante' },
  { questionId: 'actualizaciones_regulatorias', minPoints: 8, label: 'Cambios regulatorios sectoriales recientes' },
  { questionId: 'innovacion_tecnologica', minPoints: 8, label: 'Uso de IA, Big Data, biometria o monitoreo intensivo' },
  { questionId: 'procedimientos_control', minPoints: 15, label: 'Controles de proteccion de datos insuficientes' },
  { questionId: 'recursos_disponibles', minPoints: 6, label: 'Recursos de cumplimiento limitados' },
  { questionId: 'vulneraciones_seguridad', minPoints: 12, label: 'Vulneraciones de seguridad relevantes' },
];

export const identifyRiskFactors = (answers, questions) =>
  FACTOR_RULES.flatMap((rule) => {
    const question = questions.find(({ id }) => id === rule.questionId);
    const option = question ? findSelectedOption(question, answers) : null;
    return option && option.points >= rule.minPoints ? [rule.label] : [];
  });

export const buildAnswersSummary = (answers, questions) =>
  questions.map((question) => {
    const option = findSelectedOption(question, answers);
    return {
      questionId: question.id,
      criterion: question.criterion,
      question: question.label,
      optionId: option?.id ?? null,
      optionLabel: option?.label ?? 'Sin respuesta',
      points: option?.points ?? 0,
    };
  });
