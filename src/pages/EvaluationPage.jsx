import { useMemo } from 'react';
import ProgressBar from '../components/ProgressBar';
import QuestionCard from '../components/QuestionCard';
import { MAX_SCORE } from '../data/evaluationData';
import { calculateScore } from '../utils/evaluation';

const EvaluationPage = ({ scoringQuestions, answers, onAnswerChange, onEvaluate }) => {
  const score = useMemo(
    () => calculateScore(answers, scoringQuestions),
    [answers, scoringQuestions],
  );
  const isComplete = scoringQuestions.every((question) => Boolean(answers[question.id]));

  return (
    <div className="mx-auto max-w-6xl space-y-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-10">
      <ProgressBar currentStep={2} totalSteps={3} />
      <section>
        <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-700">
              Evaluacion orientativa
            </p>
            <h2 className="mt-2 text-2xl font-bold text-slate-950">
              Factores de atencion regulatoria
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
              Responde los once criterios de acuerdo con la situacion actual de la organizacion.
            </p>
          </div>
          <div className="rounded-xl bg-slate-950 px-5 py-4 text-white shadow-lg shadow-slate-200">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-200">
              Puntaje orientativo
            </p>
            <p className="mt-1 text-2xl font-black">{score} / {MAX_SCORE}</p>
          </div>
        </div>
        <div className="space-y-4">
          {scoringQuestions.map((question) => (
            <QuestionCard
              key={question.id}
              question={question}
              selectedValue={answers[question.id]}
              onChange={onAnswerChange}
            />
          ))}
        </div>
      </section>
      <div className="flex flex-col items-end gap-2">
        {!isComplete && <p className="text-sm text-slate-500">Completa todos los criterios para continuar.</p>}
        <button
          type="button"
          onClick={onEvaluate}
          disabled={!isComplete}
          className="rounded-xl bg-slate-950 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-slate-200 transition hover:bg-cyan-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Ver resultado orientativo
        </button>
      </div>
    </div>
  );
};

export default EvaluationPage;
