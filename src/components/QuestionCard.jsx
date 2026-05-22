const QuestionCard = ({ question, selectedValue, onChange }) => (
  <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
    <h3 className="text-lg font-bold text-slate-950">{question.label}</h3>
    <div className="mt-4 grid gap-3 sm:grid-cols-3">
      {question.options.map((option) => {
        const id = `${question.id}-${option.label}`;
        const selected = selectedValue === option.points;

        return (
          <label
            key={id}
            htmlFor={id}
            className={`flex min-h-24 cursor-pointer flex-col justify-between rounded-xl border p-4 transition ${
              selected
                ? 'border-cyan-500 bg-cyan-50 shadow-md shadow-cyan-900/10'
                : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
            }`}
          >
            <span className="text-sm font-semibold text-slate-900">{option.label}</span>
            <span className="mt-4 flex items-center justify-between gap-3">
              <span className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">
                {option.points} pts
              </span>
              <input
                id={id}
                type="radio"
                name={question.id}
                checked={selected}
                onChange={() => onChange(question.id, option.points)}
                className="h-4 w-4 accent-cyan-700"
              />
            </span>
          </label>
        );
      })}
    </div>
  </section>
);

export default QuestionCard;
