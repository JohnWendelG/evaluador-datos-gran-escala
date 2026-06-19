export default function IntroPage({ role, onContinue }) {
  return (
    <div className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-10">
      <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-700">
            Aviso preliminar
          </p>
          <h1 className="mt-2 text-3xl font-bold text-slate-950">
            Evaluacion orientativa de riesgo de supervision
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-600">
            Esta herramienta organiza factores de atencion regulatoria para apoyar decisiones
            internas de cumplimiento. No predice una fiscalizacion ni constituye opinion legal
            vinculante.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm">
          <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
            Acceso activo
          </span>
          <strong className="mt-1 block text-slate-950">
            {role === 'admin' ? 'Administrador' : 'Usuario normal'}
          </strong>
        </div>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {['LOPDP', 'RGLOPDP', 'Resolucion SPDP-SPD-2026-0005-R'].map((item) => (
          <div key={item} className="rounded-xl border border-cyan-100 bg-cyan-50 p-4">
            <p className="text-sm font-bold text-cyan-950">{item}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-xl border border-amber-200 bg-amber-50 p-5">
        <p className="text-sm font-semibold text-amber-950">Nota legal importante</p>
        <p className="mt-2 text-sm leading-6 text-amber-900">
          Verifica el contexto normativo aplicable y documenta soportes antes de adoptar medidas
          finales de cumplimiento.
        </p>
      </div>

      <button
        type="button"
        onClick={onContinue}
        className="mt-8 rounded-xl bg-slate-950 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-slate-200 transition hover:bg-cyan-700"
      >
        Aceptar y continuar
      </button>
    </div>
  );
}
