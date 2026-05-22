const Toast = ({ message, visible }) => {
  if (!visible) return null;

  return (
    <div className="fixed right-4 top-4 z-50 max-w-sm rounded-2xl border border-emerald-200 bg-white p-4 shadow-2xl shadow-emerald-950/10">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-lg font-black text-emerald-700">
          OK
        </div>
        <div>
          <p className="text-sm font-bold text-slate-950">Notificacion</p>
          <p className="mt-1 text-sm text-slate-600">{message}</p>
        </div>
      </div>
    </div>
  );
};

export default Toast;
