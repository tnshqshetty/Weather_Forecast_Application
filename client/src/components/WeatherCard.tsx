import { motion } from "framer-motion";
import { CloudRain, Droplets, Eye, Gauge, MapPin, Star, Sun, Wind } from "lucide-react";
import type { WeatherForecastResponse, TemperatureUnit } from "../types/weather";
import { currentTemp, feelsLikeTemp, windSpeed } from "../utils/weather";

interface WeatherCardProps {
  weather: WeatherForecastResponse;
  unit: TemperatureUnit;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

export function WeatherCard({ weather, unit, isFavorite, onToggleFavorite }: WeatherCardProps) {
  const { current, location } = weather;

  const metrics = [
    { label: "Humidity", value: `${current.humidity}%`, icon: Droplets },
    { label: "Wind", value: windSpeed(current.windKph, current.windMph, unit), icon: Wind },
    { label: "Pressure", value: `${Math.round(current.pressureMb)} mb`, icon: Gauge },
    { label: "Visibility", value: `${Math.round(current.visibilityKm)} km`, icon: Eye },
    { label: "Rain", value: `${current.precipMm} mm`, icon: CloudRain },
    { label: "UV", value: `${current.uv}`, icon: Sun }
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-panel min-w-0 rounded-lg p-5 sm:p-6"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-600 dark:text-slate-300">
            <MapPin className="h-4 w-4" />
            {location.name}, {location.country}
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Local time {location.localTime}</p>
        </div>
        <button
          type="button"
          aria-label={isFavorite ? "Remove favorite" : "Add favorite"}
          title={isFavorite ? "Remove favorite" : "Add favorite"}
          onClick={onToggleFavorite}
          className="focus-ring grid h-11 w-11 place-items-center rounded-lg border border-white/40 bg-white/55 text-amber-500 transition hover:-translate-y-0.5 dark:border-white/10 dark:bg-slate-900/60"
        >
          <Star className={`h-5 w-5 ${isFavorite ? "fill-current" : ""}`} />
        </button>
      </div>

      <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <img className="h-20 w-20" src={current.icon} alt={current.condition} />
            <p className="text-7xl font-black tracking-normal text-slate-950 dark:text-white">
              {currentTemp(current, unit)}
            </p>
          </div>
          <p className="mt-3 text-xl font-semibold text-slate-800 dark:text-slate-100">{current.condition}</p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Feels like {feelsLikeTemp(current, unit)} · Updated {current.updatedAt}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:w-80">
          {metrics.map((metric) => {
            const Icon = metric.icon;
            return (
              <div key={metric.label} className="rounded-lg border border-white/40 bg-white/45 p-3 dark:border-white/10 dark:bg-white/5">
                <Icon className="h-4 w-4 text-sky-600 dark:text-sky-300" />
                <p className="mt-2 text-xs font-medium text-slate-500 dark:text-slate-400">{metric.label}</p>
                <p className="text-base font-bold text-slate-950 dark:text-white">{metric.value}</p>
              </div>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}
