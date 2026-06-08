import { motion } from "framer-motion";
import type { DailyForecast, TemperatureUnit } from "../types/weather";
import { dailyRange, dayLabel, windSpeed } from "../utils/weather";

interface ForecastCardsProps {
  days: DailyForecast[];
  unit: TemperatureUnit;
}

export function ForecastCards({ days, unit }: ForecastCardsProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.08 }}
      className="glass-panel min-w-0 overflow-hidden rounded-lg p-5 sm:p-6"
    >
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="text-lg font-bold text-slate-950 dark:text-white">Daily Forecast</h2>
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{days.length} days</p>
      </div>

      <div className="grid min-w-0 gap-3 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-7">
        {days.map((day) => (
          <article
            key={day.date}
            className="min-w-0 rounded-lg border border-white/40 bg-white/45 p-4 transition hover:-translate-y-1 hover:bg-white/65 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
          >
            <p className="text-sm font-bold text-slate-950 dark:text-white">{dayLabel(day.date)}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{day.date}</p>
            <img className="my-3 h-12 w-12" src={day.icon} alt={day.condition} />
            <p className="min-h-10 text-sm font-semibold text-slate-700 dark:text-slate-200">{day.condition}</p>
            <p className="mt-3 text-lg font-black text-slate-950 dark:text-white">{dailyRange(day, unit)}</p>
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              Rain {day.chanceOfRain}% · Wind {windSpeed(day.maxWindKph, day.maxWindMph, unit)}
            </p>
          </article>
        ))}
      </div>
    </motion.section>
  );
}
