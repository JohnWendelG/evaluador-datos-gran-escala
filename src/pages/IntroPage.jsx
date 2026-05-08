export default function IntroPage({ onContinue }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="bg-white p-6 rounded-xl shadow-md max-w-xl">
        <h2 className="text-xl font-bold mb-4 text-center">
          Antes de Empezar
        </h2>

        <div className="border-l-4 border-yellow-400 bg-yellow-50 p-4 mb-4">
          <p className="text-sm">
            Esta calculadora es una herramienta orientativa y educativa.
            El resultado NO constituye una opinión legal vinculante.
          </p>
        </div>

        <ul className="text-sm mb-6 list-disc pl-5">
          <li>Resolución SPDP-SPD-2026-0005-R</li>
          <li>LOPDP</li>
          <li>Reglamento RGLOPDP</li>
        </ul>

        <button
          onClick={onContinue}
          className="w-full bg-red-600 text-white py-2 rounded-lg"
        >
          Aceptar y Continuar
        </button>
      </div>
    </div>
  );
}
