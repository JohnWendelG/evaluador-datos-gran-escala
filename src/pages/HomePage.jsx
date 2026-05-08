import { useState } from 'react';

const HomePage = ({ onStart }) => {
  const [step, setStep] = useState(1);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const handleProceed = () => {
    setStep(2);
  };

  const handleConfirm = () => {
    if (acceptedTerms) {
      onStart();
    }
  };

  const handleBack = () => {
    setStep(1);
  };

  return (
    <div className="mx-auto max-w-3xl rounded-2xl bg-white p-6 shadow-lg sm:p-10">
      {step === 1 ? (
        <>
          <h1 className="mb-4 text-3xl font-bold text-slate-900 sm:text-4xl">
            Evaluación de tratamiento de datos personales
          </h1>

          <div className="mb-6 space-y-4">
            <p className="text-slate-700">
              Esta herramienta te ayuda a evaluar si el tratamiento de datos personales en tu organización cumple con los requisitos legales aplicables.
            </p>

            <p className="text-sm text-slate-600">
              A través de un cuestionario estructurado, obtendrás:
            </p>

            <ul className="list-inside space-y-2 text-sm text-slate-600">
              <li>✓ Evaluación de cumplimiento normativo</li>
              <li>✓ Identificación de áreas de mejora</li>
              <li>✓ Reporte descargable en PDF</li>
              <li>✓ Historial de evaluaciones anteriores</li>
            </ul>
          </div>

          <button
            type="button"
            onClick={handleProceed}
            className="rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Siguiente
          </button>
        </>
      ) : (
        <>
          <h2 className="mb-4 text-2xl font-bold text-slate-900">Antes de comenzar</h2>

          <div className="mb-6 space-y-4">
            <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
              <p className="text-sm font-semibold text-amber-900 mb-2">Nota legal importante</p>
              <p className="text-sm text-amber-800">
                Esta herramienta es informativa y no reemplaza asesoría legal especializada.
                Verifica siempre el contexto normativo aplicable en tu jurisdicción.
              </p>
            </div>

            <div className="rounded-lg border border-blue-200 bg-blue-50 p-4">
              <p className="text-sm text-blue-800">
                La evaluación tardará aproximadamente 10-15 minutos. Asegúrate de tener información relevante a mano antes de proceder.
              </p>
            </div>
          </div>

          <label className="mb-6 flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={acceptedTerms}
              onChange={(e) => setAcceptedTerms(e.target.checked)}
              className="h-5 w-5 mt-0.5 rounded border-slate-300"
            />
            <span className="text-sm text-slate-700">
              Entiendo que esta es una herramienta informativa y he leído la nota legal
            </span>
          </label>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={handleBack}
              className="rounded-xl border border-slate-300 px-5 py-3 font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Atrás
            </button>
            <button
              type="button"
              onClick={handleConfirm}
              disabled={!acceptedTerms}
              className="rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Comenzar evaluación
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default HomePage;
