import { useLang } from "../../i18n/LanguageContext";

// Diagrama simple del recorrido de los datos: una fila de cajas unidas por flechas
// (en columna en pantallas pequeñas).
export function ArchitectureFlow({ steps, compact = false }) {
  const { tr } = useLang();
  return (
    <ol className={`flex flex-col ${compact ? "lg:flex-col" : "md:flex-row"} items-stretch gap-2`}>
      {steps.map((step, i) => (
        <li key={i} className={`flex ${compact ? "flex-col" : "flex-col md:flex-row"} items-center gap-2 flex-1`}>
          <span className="w-full text-center text-xs md:text-sm font-medium px-3 py-2.5 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 text-neutral-800 dark:text-neutral-200 shadow-sm">
            {tr(step)}
          </span>
          {i < steps.length - 1 && (
            <span aria-hidden className={`text-neutral-400 ${compact ? "" : "md:-rotate-90"}`}>
              ↓
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}
