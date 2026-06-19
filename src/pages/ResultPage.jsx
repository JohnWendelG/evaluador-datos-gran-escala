import ProgressBar from '../components/ProgressBar';

const RISK_STYLES = {
  low: 'border-emerald-200 bg-emerald-50 text-emerald-950',
  medium: 'border-amber-200 bg-amber-50 text-amber-950',
  high: 'border-orange-200 bg-orange-50 text-orange-950',
  critical: 'border-rose-200 bg-rose-50 text-rose-950',
};

const ResultPage = ({ evaluation, onRestart, onSaveEvidence, onExportPdf }) => {
  const organization = evaluation?.organization ?? {};
  const factors = evaluation?.riskFactors ?? [];

  return (
    <div className="mx-auto max-w-6xl space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-10">
      <ProgressBar currentStep={3} totalSteps={3} />
      <section className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
        <div className={`rounded-2xl border p-6 ${RISK_STYLES[evaluation?.riskLevel] ?? RISK_STYLES.low}`}>
          <p className="text-sm font-semibold uppercase tracking-[0.18em]">Resultado orientativo</p>
          <h2 className="mt-3 text-3xl font-black">{evaluation?.riskLabel}</h2>
          <p className="mt-4 text-sm leading-6">{evaluation?.riskDescription}</p>
          <p className="mt-4 text-sm">
            Puntaje: <strong>{evaluation?.score} de {evaluation?.maxScore}</strong>
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">Organizacion</p>
          <h3 className="mt-2 text-xl font-bold text-slate-950">
            {organization.organizationName ?? 'Sin organizacion registrada'}
          </h3>
          <dl className="mt-4 grid gap-3 text-sm text-slate-600 sm:grid-cols-2">
            <div><dt className="font-semibold text-slate-900">Responsable</dt><dd>{organization.responsibleName ?? '-'}</dd></div>
            <div><dt className="font-semibold text-slate-900">Cargo</dt><dd>{organization.position ?? '-'}</dd></div>
            <div><dt className="font-semibold text-slate-900">Correo</dt><dd>{organization.email ?? '-'}</dd></div>
            <div><dt className="font-semibold text-slate-900">Fecha</dt><dd>{organization.date ?? '-'}</dd></div>
          </dl>
        </div>
      </section>
      <section className="rounded-2xl border border-slate-200 p-5">
        <h3 className="text-lg font-bold text-slate-950">Factores de riesgo identificados</h3>
        {factors.length > 0 ? (
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {factors.map((factor) => (
              <li key={factor} className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm font-semibold text-amber-950">{factor}</li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-sm text-slate-600">No se identificaron factores de atencion elevada conforme a las respuestas registradas.</p>
        )}
      </section>
      <section className="rounded-2xl border border-slate-200 p-5">
        <h3 className="text-lg font-bold text-slate-950">Resumen de respuestas</h3>
        <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-slate-100 text-xs uppercase tracking-[0.12em] text-slate-500">
              <tr><th className="px-4 py-3">Criterio</th><th className="px-4 py-3">Respuesta</th><th className="px-4 py-3 text-right">Puntos</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {(evaluation?.answersSummary ?? []).map((item) => (
                <tr key={item.questionId ?? item.question}>
                  <td className="px-4 py-3 font-semibold text-slate-900">{item.criterion ?? item.question}</td>
                  <td className="px-4 py-3 text-slate-600">{item.optionLabel}</td>
                  <td className="px-4 py-3 text-right font-bold text-slate-900">{item.points}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <p className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-6 text-slate-600">
        Este resultado es orientativo y no implica que la organizacion sera objeto de fiscalizacion. Debe complementarse con analisis juridico y evidencia operativa.
      </p>
      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={onSaveEvidence} className="rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-700">Guardar evaluacion</button>
        <button type="button" onClick={onExportPdf} className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white hover:bg-indigo-700">Exportar PDF</button>
        <button type="button" onClick={onRestart} className="rounded-xl bg-slate-950 px-5 py-3 text-sm font-bold text-white hover:bg-cyan-700">Realizar nueva evaluacion</button>
      </div>
    </div>
  );
};

export default ResultPage;
