import { useMemo, useState } from 'react';

const OrganizationFormPage = ({ initialProfile, onSubmit }) => {
  const today = useMemo(() => new Date().toISOString().slice(0, 10), []);
  const [form, setForm] = useState({
    organizationName: initialProfile?.organizationName ?? '',
    responsibleName: initialProfile?.responsibleName ?? '',
    email: initialProfile?.email ?? '',
    position: initialProfile?.position ?? '',
    date: today,
  });

  const isValid =
    form.organizationName.trim() &&
    form.responsibleName.trim() &&
    form.email.trim() &&
    form.position.trim();

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!isValid) return;

    onSubmit({
      organizationName: form.organizationName.trim(),
      responsibleName: form.responsibleName.trim(),
      email: form.email.trim(),
      position: form.position.trim(),
      date: form.date,
    });
  };

  return (
    <div className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-10">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-700">
          Datos de la organizacion
        </p>
        <h1 className="mt-2 text-3xl font-bold text-slate-950">
          Registro previo a la evaluacion
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
          Esta informacion se asociara al resultado orientativo, al historial y al reporte PDF.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-slate-700">
            Nombre de organizacion
          </span>
          <input
            type="text"
            value={form.organizationName}
            onChange={(event) => handleChange('organizationName', event.target.value)}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-cyan-500 focus:ring-4 focus:ring-cyan-100"
            required
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-slate-700">Responsable</span>
          <input
            type="text"
            value={form.responsibleName}
            onChange={(event) => handleChange('responsibleName', event.target.value)}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-cyan-500 focus:ring-4 focus:ring-cyan-100"
            required
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-slate-700">Correo</span>
          <input
            type="email"
            value={form.email}
            onChange={(event) => handleChange('email', event.target.value)}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-cyan-500 focus:ring-4 focus:ring-cyan-100"
            required
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-slate-700">Cargo</span>
          <input
            type="text"
            value={form.position}
            onChange={(event) => handleChange('position', event.target.value)}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-cyan-500 focus:ring-4 focus:ring-cyan-100"
            required
          />
        </label>

        <label className="block sm:col-span-2">
          <span className="mb-2 block text-sm font-semibold text-slate-700">Fecha</span>
          <input
            type="date"
            value={form.date}
            readOnly
            className="w-full rounded-xl border border-slate-200 bg-slate-100 px-4 py-3 text-sm text-slate-600"
          />
        </label>

        <div className="sm:col-span-2">
          <button
            type="submit"
            disabled={!isValid}
            className="rounded-xl bg-slate-950 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-slate-200 transition hover:bg-cyan-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Continuar evaluacion
          </button>
        </div>
      </form>
    </div>
  );
};

export default OrganizationFormPage;
