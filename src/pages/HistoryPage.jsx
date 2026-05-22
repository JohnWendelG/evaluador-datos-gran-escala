const HistoryPage = ({ history }) => (
  <div className="mx-auto max-w-6xl space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-10">
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-700">
          Administracion
        </p>
        <h2 className="mt-2 text-2xl font-bold text-slate-950">Historial de evaluaciones</h2>
      </div>
      <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold text-slate-700">
        {history.length} evidencia(s)
      </div>
    </div>

    {history.length === 0 ? (
      <p className="rounded-xl bg-slate-100 p-4 text-sm text-slate-600">
        Aun no hay evidencias guardadas.
      </p>
    ) : (
      <div className="grid gap-4">
        {history.map((item) => (
          <article key={item.id} className="rounded-2xl border border-slate-200 p-5 shadow-sm">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                  {new Date(item.createdAt).toLocaleString()}
                </p>
                <h3 className="mt-2 text-lg font-bold text-slate-950">
                  {item.organization?.organizationName ?? 'Organizacion no registrada'}
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Responsable: {item.organization?.responsibleName ?? '-'} -{' '}
                  {item.organization?.position ?? '-'}
                </p>
                
                <p className="mt-1 text-sm text-slate-600">
                  Correo: {item.organization?.email ?? '-'}
                </p>
                
              </div>
              <div className="rounded-xl bg-slate-950 px-4 py-3 text-right text-white">
                <p className="text-xs uppercase tracking-[0.14em] text-cyan-200">Resultado</p>
                <p className="mt-1 font-bold">{item.resultLabel}</p>
                <p className="text-sm text-slate-300">Puntaje: {item.score.toFixed(1)}</p>
              </div>
            </div>
            <p className="mt-4 text-sm text-slate-600">
              Calificacion directa:{' '}
              {item.directSelections.length > 0 ? item.directSelections.join(', ') : 'Ninguna'}
            </p>
          </article>
        ))}
      </div>
    )}
  </div>
);

export default HistoryPage;
