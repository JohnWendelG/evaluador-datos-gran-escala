import { useState } from 'react';
import { ADMIN_PASSWORD } from '../config/adminAccess';

const AdminPasswordModal = ({ onCancel, onConfirm }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    if (password === ADMIN_PASSWORD) {
      onConfirm();
      return;
    }

    setError('Contrase\u00f1a incorrecta');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
      >
        <h3 className="text-xl font-bold text-slate-950">Acceso administrador</h3>
        <p className="mt-2 text-sm text-slate-600">
          Ingresa la contrasena para habilitar el historial y el panel administrativo.
        </p>

        <label className="mt-5 block text-sm font-semibold text-slate-700" htmlFor="admin-password">
          Contrasena
        </label>
        <input
          id="admin-password"
          type="password"
          value={password}
          onChange={(event) => {
            setPassword(event.target.value);
            setError('');
          }}
          autoFocus
          className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-950 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
        />

        {error && <p className="mt-3 text-sm font-semibold text-red-600">{error}</p>}

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="rounded-xl bg-indigo-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-800"
          >
            Ingresar
          </button>
        </div>
      </form>
    </div>
  );
};

const RoleSelectionPage = ({ onSelectRole }) => {
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);

  const handleConfirmAdminAccess = () => {
    setIsAdminModalOpen(false);
    onSelectRole('admin');
  };

  return (
    <div className="mx-auto flex min-h-[70vh] w-full max-w-5xl items-center">
      <section className="w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
        <div className="grid md:grid-cols-[0.95fr_1.05fr]">
          <div className="bg-slate-950 p-8 text-white sm:p-10">
            <div className="mb-8 inline-flex h-20 w-44 items-center justify-center rounded-xl bg-white px-3 ring-1 ring-white/20">
              <img
                src="/assets/logo-consulegis.png"
                alt="Consulegis Abogados"
                className="h-16 w-auto object-contain"
                onError={(event) => {
                  event.currentTarget.style.display = 'none';
                  event.currentTarget.nextElementSibling.classList.remove('hidden');
                }}
              />
              <span className="hidden text-lg font-black text-slate-950">LG</span>
            </div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-200">
              Evaluador compliance
            </p>
            <h1 className="text-3xl font-bold leading-tight sm:text-4xl">
              Tratamiento de datos personales a gran escala
            </h1>
            <p className="mt-5 text-sm leading-6 text-slate-300">
              Accede al cuestionario, conserva evidencia y administra criterios de evaluacion segun
              el perfil de trabajo autorizado.
            </p>
          </div>

          <div className="p-6 sm:p-10">
            <h2 className="text-2xl font-bold text-slate-950">Selecciona tu acceso</h2>
            <p className="mt-2 text-sm text-slate-600">
              La navegacion se ajustara automaticamente al rol elegido.
            </p>

            <div className="mt-8 grid gap-4">
              <button
                type="button"
                onClick={() => onSelectRole('user')}
                className="group rounded-xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-cyan-300 hover:shadow-lg"
              >
                <span className="text-sm font-semibold uppercase tracking-[0.16em] text-cyan-700">
                  Usuario normal
                </span>
                <span className="mt-2 block text-lg font-bold text-slate-950">
                  Ingresar como usuario
                </span>
                <span className="mt-2 block text-sm text-slate-600">
                  Realiza evaluaciones, revisa tu resultado activo y exporta evidencia.
                </span>
              </button>

              <button
                type="button"
                onClick={() => setIsAdminModalOpen(true)}
                className="group rounded-xl border border-slate-200 bg-slate-50 p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-300 hover:bg-white hover:shadow-lg"
              >
                <span className="text-sm font-semibold uppercase tracking-[0.16em] text-indigo-700">
                  Administrador
                </span>
                <span className="mt-2 block text-lg font-bold text-slate-950">
                  Ingresar como administrador
                </span>
                <span className="mt-2 block text-sm text-slate-600">
                  Consulta historial y gestiona los criterios del instrumento.
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {isAdminModalOpen && (
        <AdminPasswordModal
          onCancel={() => setIsAdminModalOpen(false)}
          onConfirm={handleConfirmAdminAccess}
        />
      )}
    </div>
  );
};

export default RoleSelectionPage;
