import { useState } from 'react';

const HomePage = ({ onStart }) => {
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  return (
    <div className="mx-auto max-w-6xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
      <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
        <section className="p-6 sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-700">
            Instrumento de evaluacion
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-bold leading-tight text-slate-950 sm:text-4xl">
            Evaluador de Riesgo de Supervision por la SPDP
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-6 text-slate-600">
            Herramienta orientativa para identificar exposicion regulatoria en proteccion de datos
            personales, con evidencia exportable para soporte interno.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              ['01', 'Datos de organizacion'],
              ['02', 'Evaluacion por criterios'],
              ['03', 'Resultado y reporte'],
            ].map(([number, label]) => (
              <div key={number} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-bold text-cyan-700">{number}</p>
                <p className="mt-2 text-sm font-semibold text-slate-900">{label}</p>
              </div>
            ))}
          </div>

          <label className="mt-8 flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 bg-white p-4">
            <input
              type="checkbox"
              checked={acceptedTerms}
              onChange={(event) => setAcceptedTerms(event.target.checked)}
              className="mt-0.5 h-5 w-5 rounded border-slate-300 text-cyan-700"
            />
            <span className="text-sm leading-6 text-slate-700">
              Entiendo que esta herramienta es informativa y no reemplaza asesoria legal
              especializada.
            </span>
          </label>

          <button
            type="button"
            onClick={onStart}
            disabled={!acceptedTerms}
            className="mt-6 rounded-xl bg-slate-950 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-slate-200 transition hover:bg-cyan-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Iniciar evaluacion
          </button>
        </section>

        <aside className="border-t border-slate-200 bg-slate-950 p-6 text-white sm:p-10 lg:border-l lg:border-t-0">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-200">
            Alcance del reporte
          </p>
          <div className="mt-6 space-y-4">
            {[
              'Nivel de riesgo de supervision',
              'Puntaje y descripcion orientativa',
              'Tabla de respuestas seleccionadas',
              'Factores de atencion regulatoria',
            ].map((item) => (
              <div key={item} className="rounded-xl border border-white/10 bg-white/5 p-4">
                <p className="text-sm font-semibold text-slate-100">{item}</p>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
};

export default HomePage;
