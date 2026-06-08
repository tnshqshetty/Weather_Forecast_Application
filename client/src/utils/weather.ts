import type { CurrentWeather, DailyForecast, HourlyForecast, TemperatureUnit } from "../types/weather";

export function formatTemp(celsius: number, fahrenheit: number, unit: TemperatureUnit) {
  return `${Math.round(unit === "C" ? celsius : fahrenheit)}°${unit}`;
}

export function currentTemp(current: CurrentWeather, unit: TemperatureUnit) {
  return formatTemp(current.tempC, current.tempF, unit);
}

export function feelsLikeTemp(current: CurrentWeather, unit: TemperatureUnit) {
  return formatTemp(current.feelsLikeC, current.feelsLikeF, unit);
}

export function dailyRange(day: DailyForecast, unit: TemperatureUnit) {
  const high = formatTemp(day.maxTempC, day.maxTempF, unit);
  const low = formatTemp(day.minTempC, day.minTempF, unit);
  return `${high} / ${low}`;
}

export function hourlyTemp(hour: HourlyForecast, unit: TemperatureUnit) {
  return formatTemp(hour.tempC, hour.tempF, unit);
}

export function windSpeed(kph: number, mph: number, unit: TemperatureUnit) {
  return unit === "C" ? `${Math.round(kph)} km/h` : `${Math.round(mph)} mph`;
}

export function dayLabel(date: string) {
  return new Intl.DateTimeFormat(undefined, { weekday: "short" }).format(new Date(date));
}

export function hourLabel(time: string) {
  return new Intl.DateTimeFormat(undefined, { hour: "numeric" }).format(new Date(time.replace(" ", "T")));
}

export function backgroundForCondition(condition: string, isDay = true) {
  const text = condition.toLowerCase();

  if (!isDay) {
    return "from-slate-950 via-indigo-950 to-sky-950";
  }

  if (text.includes("rain") || text.includes("drizzle")) {
    return "from-sky-900 via-cyan-700 to-teal-500";
  }

  if (text.includes("snow") || text.includes("sleet")) {
    return "from-slate-200 via-sky-100 to-cyan-300";
  }

  if (text.includes("cloud") || text.includes("overcast")) {
    return "from-slate-700 via-sky-600 to-cyan-400";
  }

  if (text.includes("thunder")) {
    return "from-zinc-950 via-slate-800 to-violet-700";
  }

  if (text.includes("mist") || text.includes("fog")) {
    return "from-slate-500 via-gray-300 to-sky-200";
  }

  return "from-sky-600 via-cyan-400 to-amber-200";
}
