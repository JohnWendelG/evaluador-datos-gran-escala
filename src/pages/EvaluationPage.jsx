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
    <div className="mx-auto max-w-5xl space-y-8 rounded-2xl bg-white p-6 shadow-lg sm:p-10">

      {/* PROGRESS */}
      <ProgressBar currentStep={2} totalSteps={3} />

      {/* DIRECT QUALIFICATION */}
      <section>
        <h2 className="mb-2 text-xl font-bold text-slate-900">
          ¿Aplica alguna de estas condiciones?
        </h2>

        <p className="mb-4 text-sm text-slate-600">
          Seleccione si su tratamiento cumple alguna de estas características.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {(Array.isArray(directOptions) ? directOptions : []).map((option) => {
            const isSelected = directSelections.includes(option.id);
            console.log("directOptions:", directOptions);
            return (
              <div
                key={option.id}
                onClick={() => onToggleDirect(option.id)}
                className={`rounded-xl border p-4 cursor-pointer transition-all duration-200 ${
                  isSelected
                    ? "border-red-500 bg-red-50 shadow-md"
                    : "border-slate-200 bg-white hover:bg-slate-100"
                }`}
              >
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{option.icon}</span>

                  <div>
                    <p className="text-sm font-semibold text-slate-800">
                      {option.title}
                    </p>

                    <p className="text-xs text-slate-500 mt-1">
                      {option.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SCORING */}
      <section>
        <h2 className="mb-2 text-xl font-bold text-slate-900">
          Evaluación por puntaje
        </h2>

        <p className="mb-4 text-sm text-slate-600">
          Umbral actual: <span className="font-semibold">{SCORE_THRESHOLD}</span> puntos.
        </p>

        <div className="mb-6 rounded-xl bg-blue-50 p-4 text-sm font-semibold text-blue-700 shadow-sm">
          Puntaje actual: {score.toFixed(1)}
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

      {/* BUTTON */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => onEvaluate(score)}
          className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          Ver resultado
        </button>
      </div>
    </div>
  );
};

export default EvaluationPage;
