import { ShieldAlert } from "lucide-react";
import type { WeatherAlert } from "../types/weather";

interface AlertsPanelProps {
  alerts: WeatherAlert[];
}

export function AlertsPanel({ alerts }: AlertsPanelProps) {
  if (!alerts.length) return null;

  return (
    <section className="rounded-lg border border-amber-300/60 bg-amber-50/85 p-5 text-amber-950 shadow-lg shadow-amber-900/10 dark:border-amber-400/20 dark:bg-amber-950/60 dark:text-amber-50">
      <div className="flex items-center gap-2">
        <ShieldAlert className="h-5 w-5" />
        <h2 className="text-lg font-bold">Weather Alerts</h2>
      </div>
      <div className="mt-4 grid gap-3">
        {alerts.map((alert) => (
          <article key={`${alert.event}-${alert.effective}`} className="rounded-lg bg-white/50 p-4 dark:bg-white/10">
            <p className="font-bold">{alert.headline || alert.event}</p>
            <p className="mt-1 text-sm opacity-85">{alert.areas}</p>
            <p className="mt-2 line-clamp-3 text-sm">{alert.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
