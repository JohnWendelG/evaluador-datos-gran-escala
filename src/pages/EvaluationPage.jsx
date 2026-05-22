import { useMemo } from 'react';
import ProgressBar from '../components/ProgressBar';
import QuestionCard from '../components/QuestionCard';
import { SCORE_THRESHOLD } from '../data/evaluationData';
import { calculateScore } from '../utils/evaluation';

const EvaluationPage = ({
  directOptions,
  scoringQuestions,
  directSelections,
  answers,
  onToggleDirect,
  onAnswerChange,
  onEvaluate,
}) => {
  const score = useMemo(() => calculateScore(answers), [answers]);

  return (
    <div className="mx-auto max-w-6xl space-y-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-10">
      <ProgressBar currentStep={2} totalSteps={3} />

      <section>
        <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-700">
              Criterios directos
            </p>
            <h2 className="mt-2 text-2xl font-bold text-slate-950">
              Condiciones que califican de forma inmediata
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
              Selecciona las condiciones aplicables al tratamiento analizado.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700">
            {directSelections.length} seleccionada(s)
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {(Array.isArray(directOptions) ? directOptions : []).map((option) => {
            const isSelected = directSelections.includes(option.id);

            return (
              <button
                key={option.id}
                type="button"
                onClick={() => onToggleDirect(option.id)}
                className={`rounded-xl border p-4 text-left transition-all duration-200 ${
                  isSelected
                    ? 'border-cyan-500 bg-cyan-50 shadow-md shadow-cyan-900/10'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-950 text-sm font-black text-white">
                    {option.title.slice(0, 2).toUpperCase()}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-slate-900">{option.title}</p>
                    <p className="mt-1 text-xs leading-5 text-slate-500">{option.description}</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section>
        <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-700">
              Evaluacion por puntaje
            </p>
            <h2 className="mt-2 text-2xl font-bold text-slate-950">
              Matriz ponderada de criterios
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Umbral actual: <span className="font-bold text-slate-950">{SCORE_THRESHOLD}</span>{' '}
              puntos.
            </p>
          </div>
          <div className="rounded-xl bg-slate-950 px-5 py-4 text-white shadow-lg shadow-slate-200">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-200">
              Puntaje actual
            </p>
            <p className="mt-1 text-2xl font-black">{score.toFixed(1)}</p>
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

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => onEvaluate(score)}
          className="rounded-xl bg-slate-950 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-slate-200 transition hover:bg-cyan-700"
        >
          Ver resultado
        </button>
      </div>
    </div>
  );
};

export default EvaluationPage;
