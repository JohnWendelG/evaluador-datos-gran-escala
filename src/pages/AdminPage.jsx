const AdminPage = ({ config, onUpdateQuestionField, onUpdateOptionField, onSave }) => (
  <div className="mx-auto max-w-6xl space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-10">
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-700">
          Panel administrador
        </p>
        <h2 className="mt-2 text-2xl font-bold text-slate-950">Editar matriz de puntaje</h2>
        <p className="mt-2 text-sm text-slate-600">
          Modifica textos y puntajes. Los cambios se guardan en el navegador.
        </p>
        <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm font-semibold text-amber-950">
          Modificar la matriz puede alterar el modelo orientativo de riesgo.
        </p>
      </div>
      <button
        type="button"
        onClick={onSave}
        className="rounded-xl bg-slate-950 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-slate-200 transition hover:bg-indigo-700"
      >
        Guardar configuracion
      </button>
    </div>

    <div className="space-y-4">
      {config.scoringQuestions.map((question, questionIndex) => (
        <section key={question.id} className="rounded-2xl border border-slate-200 p-5">
          <label className="mb-2 block text-sm font-bold text-slate-900">Criterio</label>
          <input
            type="text"
            value={question.criterion}
            onChange={(event) => onUpdateQuestionField(questionIndex, 'criterion', event.target.value)}
            className="mb-4 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
          />
          <label className="mb-2 block text-sm font-bold text-slate-900">Pregunta</label>
          <input
            type="text"
            value={question.label}
            onChange={(event) =>
              onUpdateQuestionField(questionIndex, 'label', event.target.value)
            }
            className="mb-4 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
          />

          <div className="grid gap-3">
            {question.options.map((option, optionIndex) => (
              <div key={`${question.id}-${optionIndex}`} className="grid gap-3 sm:grid-cols-[1fr_160px]">
                <input
                  type="text"
                  value={option.label}
                  onChange={(event) =>
                    onUpdateOptionField(questionIndex, optionIndex, 'label', event.target.value)
                  }
                  className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                />
                <input
                  type="number"
                  step="0.1"
                  value={option.points}
                  onChange={(event) =>
                    onUpdateOptionField(questionIndex, optionIndex, 'points', Number(event.target.value))
                  }
                  className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                />
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  </div>
);

export default AdminPage;
