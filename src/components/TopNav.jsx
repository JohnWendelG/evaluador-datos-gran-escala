const TopNav = ({ onNavigate, activeView, role, hasCurrentResult, onLogoutRole }) => {
  const items = [
    { id: 'home', label: 'Inicio', roles: ['user', 'admin'] },
    { id: 'organization', label: 'Nueva evaluacion', roles: ['user', 'admin'] },
    { id: 'result', label: 'Mi resultado actual', roles: ['user'], disabled: !hasCurrentResult },
    { id: 'history', label: 'Historial', roles: ['admin'] },
    { id: 'admin', label: 'Panel admin', roles: ['admin'] },
  ].filter((item) => item.roles.includes(role));

  return (
    <nav className="mx-auto mb-6 flex w-full max-w-6xl items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white/90 p-2 shadow-sm backdrop-blur">
      <div className="flex items-center gap-3 px-2">
        <div className="flex h-12 w-28 items-center justify-center rounded-xl bg-white px-2 ring-1 ring-slate-200">
          <img
            src="/assets/logo-consulegis.png"
            alt="Consulegis Abogados"
            className="h-10 w-auto object-contain"
            onError={(event) => {
              event.currentTarget.style.display = 'none';
              event.currentTarget.nextElementSibling.classList.remove('hidden');
            }}
          />
          <span className="hidden text-xs font-black text-slate-950">LG</span>
        </div>
        <div className="hidden sm:block">
          <p className="text-sm font-bold text-slate-950">Evaluador de Riesgo SPDP</p>
          <p className="text-xs text-slate-500">
            {role === 'admin' ? 'Administrador' : 'Usuario normal'}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap justify-end gap-2">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            disabled={item.disabled}
            className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
              activeView === item.id
                ? 'bg-slate-950 text-white shadow-md'
                : 'text-slate-700 hover:bg-slate-100'
            } disabled:cursor-not-allowed disabled:opacity-45`}
          >
            {item.label}
          </button>
        ))}
      {role === 'admin' && (
        <button
          type="button"
          onClick={onLogoutRole}
          className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700"
        >
          Salir de administrador
        </button>
      )}
      </div>
    </nav>
  );
};

export default TopNav;
