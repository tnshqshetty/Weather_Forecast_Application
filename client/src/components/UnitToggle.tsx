import type { TemperatureUnit } from "../types/weather";

interface UnitToggleProps {
  unit: TemperatureUnit;
  onChange: (unit: TemperatureUnit) => void;
}

export function UnitToggle({ unit, onChange }: UnitToggleProps) {
  return (
    <div className="glass-panel flex h-11 rounded-lg p-1" aria-label="Temperature unit">
      {(["C", "F"] as TemperatureUnit[]).map((item) => (
        <button
          key={item}
          type="button"
          onClick={() => onChange(item)}
          className={`focus-ring h-9 min-w-11 rounded-md px-3 text-sm font-bold transition ${
            unit === item
              ? "bg-slate-950 text-white dark:bg-white dark:text-slate-950"
              : "text-slate-600 hover:bg-white/60 dark:text-slate-300 dark:hover:bg-white/10"
          }`}
        >
          °{item}
        </button>
      ))}
    </div>
  );
}
