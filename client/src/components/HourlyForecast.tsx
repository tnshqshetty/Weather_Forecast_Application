import { motion } from "framer-motion";
import type { HourlyForecast as Hour, TemperatureUnit } from "../types/weather";
import { hourlyTemp, hourLabel, windSpeed } from "../utils/weather";

interface HourlyForecastProps {
  hours: Hour[];
  unit: TemperatureUnit;
}

export function HourlyForecast({ hours, unit }: HourlyForecastProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.12 }}
      className="glass-panel min-w-0 overflow-hidden rounded-lg p-5 sm:p-6"
    >
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="text-lg font-bold text-slate-950 dark:text-white">Next 24 Hours</h2>
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{hours.length} entries</p>
      </div>

      <div className="flex min-w-0 max-w-full gap-3 overflow-x-auto pb-2">
        {hours.map((hour) => (
          <article
            key={hour.time}
            className="min-w-32 rounded-lg border border-white/40 bg-white/45 p-4 text-center dark:border-white/10 dark:bg-white/5"
          >
            <p className="text-sm font-bold text-slate-950 dark:text-white">{hourLabel(hour.time)}</p>
            <img className="mx-auto my-2 h-11 w-11" src={hour.icon} alt={hour.condition} />
            <p className="text-xl font-black text-slate-950 dark:text-white">{hourlyTemp(hour, unit)}</p>
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">Rain {hour.chanceOfRain}%</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{windSpeed(hour.windKph, hour.windMph, unit)}</p>
          </article>
        ))}
      </div>
    </motion.section>
  );
}
