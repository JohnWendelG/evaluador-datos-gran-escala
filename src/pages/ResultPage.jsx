import ProgressBar from '../components/ProgressBar';

const ResultPage = ({ result, score, evaluation, onRestart, onSaveEvidence, onExportPdf }) => {
  const currentResult = result ?? evaluation?.resultCode;
  const currentScore = evaluation?.score ?? score;
  const isQualified = currentResult === 'qualified';
  const organization = evaluation?.organization;

  return (
    <div className="mx-auto max-w-6xl space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-10">
      <ProgressBar currentStep={3} totalSteps={3} />

      <section className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
        <div
          className={`rounded-2xl border p-6 ${
            isQualified
              ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
              : 'border-rose-200 bg-rose-50 text-rose-950'
          }`}
        >
          <p className="text-sm font-semibold uppercase tracking-[0.18em]">
            Resultado de evaluacion
          </p>
          <h2 className="mt-3 text-3xl font-black">
            {isQualified ? 'Califica como gran escala' : 'No califica'}
          </h2>
          <p className="mt-4 text-sm">
            Puntaje final registrado: <strong>{currentScore.toFixed(1)}</strong>
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
            Organizacion
          </p>
          <h3 className="mt-2 text-xl font-bold text-slate-950">
            {organization?.organizationName ?? 'Sin organizacion registrada'}
          </h3>
          <dl className="mt-4 grid gap-3 text-sm text-slate-600 sm:grid-cols-2">
            <div>
              <dt className="font-semibold text-slate-900">Responsable</dt>
              <dd>{organization?.responsibleName ?? '-'}</dd>
            </div>
            <div>
              <dt className="font-semibold text-slate-900">Cargo</dt>
              <dd>{organization?.position ?? '-'}</dd>
            </div>
            <div>
              <dt className="font-semibold text-slate-900">Correo</dt>
              <dd>{organization?.email ?? '-'}</dd>
            </div>
            <div>
              <dt className="font-semibold text-slate-900">Fecha</dt>
              <dd>{organization?.date ?? '-'}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 p-5">
        <h3 className="text-lg font-bold text-slate-950">Resumen de respuestas</h3>
        <div className="mt-4 overflow-hidden rounded-xl border border-slate-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-100 text-xs uppercase tracking-[0.12em] text-slate-500">
              <tr>
                <th className="px-4 py-3">Criterio</th>
                <th className="px-4 py-3">Respuesta</th>
                <th className="px-4 py-3 text-right">Puntos</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {(evaluation?.answersSummary ?? []).map((item) => (
                <tr key={item.question}>
                  <td className="px-4 py-3 font-semibold text-slate-900">{item.question}</td>
                  <td className="px-4 py-3 text-slate-600">{item.optionLabel}</td>
                  <td className="px-4 py-3 text-right font-bold text-slate-900">
                    {item.points}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={onSaveEvidence}
          className="rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-100 transition hover:bg-emerald-700"
        >
          Guardar evidencia
        </button>

        <button
          type="button"
          onClick={onExportPdf}
          className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-100 transition hover:bg-indigo-700"
        >
          Exportar PDF
        </button>

        <button
          type="button"
          onClick={onRestart}
          className="rounded-xl bg-slate-950 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-slate-200 transition hover:bg-cyan-700"
        >
          Realizar nueva evaluacion
        </button>
      </div>
    </div>
  );
};

export default ResultPage;
