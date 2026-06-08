import axios from "axios";
import { env } from "../config/env.js";
import { AppError } from "../middleware/errorHandler.js";
import type { CurrentWeather, WeatherAlert, WeatherForecastResponse } from "../types/weather.js";
import { weatherCache } from "./cache.js";

interface WeatherApiCondition {
  text: string;
  icon: string;
}

interface WeatherApiResponse {
  location: {
    name: string;
    region: string;
    country: string;
    lat: number;
    lon: number;
    localtime: string;
  };
  current: {
    temp_c: number;
    temp_f: number;
    feelslike_c: number;
    feelslike_f: number;
    condition: WeatherApiCondition;
    humidity: number;
    wind_kph: number;
    wind_mph: number;
    pressure_mb: number;
    uv: number;
    vis_km: number;
    precip_mm: number;
    last_updated: string;
    is_day: number;
  };
  forecast?: {
    forecastday: Array<{
      date: string;
      day: {
        maxtemp_c: number;
        maxtemp_f: number;
        mintemp_c: number;
        mintemp_f: number;
        avgtemp_c: number;
        avgtemp_f: number;
        condition: WeatherApiCondition;
        daily_chance_of_rain: number;
        maxwind_kph: number;
        maxwind_mph: number;
      };
      astro: {
        sunrise: string;
        sunset: string;
      };
      hour: Array<{
        time_epoch: number;
        time: string;
        temp_c: number;
        temp_f: number;
        condition: WeatherApiCondition;
        chance_of_rain: number;
        wind_kph: number;
        wind_mph: number;
        humidity: number;
      }>;
    }>;
  };
  alerts?: {
    alert: Array<{
      headline: string;
      severity: string;
      areas: string;
      event: string;
      effective: string;
      expires: string;
      desc: string;
    }>;
  };
}

const weatherApi = axios.create({
  baseURL: env.weatherApiBaseUrl,
  timeout: 10000
});

function iconUrl(icon: string) {
  return icon.startsWith("//") ? `https:${icon}` : icon;
}

function cacheKey(endpoint: string, query: string) {
  return `${endpoint}:${query.toLowerCase()}`;
}

async function requestWeatherApi(endpoint: "current.json" | "forecast.json", q: string) {
  const key = cacheKey(endpoint, q);
  const cached = weatherCache.get<WeatherApiResponse>(key);
  if (cached) return cached;

  try {
    const { data } = await weatherApi.get<WeatherApiResponse>(`/${endpoint}`, {
      params: {
        key: env.weatherApiKey,
        q,
        days: endpoint === "forecast.json" ? 7 : undefined,
        aqi: "no",
        alerts: endpoint === "forecast.json" ? "yes" : undefined
      }
    });

    weatherCache.set(key, data, env.cacheTtlSeconds);
    return data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const status = error.response?.status;
      const apiMessage = (error.response?.data as { error?: { message?: string } } | undefined)?.error?.message;

      if (status === 400) {
        throw new AppError(apiMessage ?? "City not found. Please check the spelling and try again.", 404);
      }

      if (status === 401 || status === 403) {
        throw new AppError("Weather service authentication failed. Check the server API key.", 502);
      }

      throw new AppError(apiMessage ?? "Weather provider is temporarily unavailable.", 502);
    }

    throw new AppError("Weather provider is temporarily unavailable.", 502);
  }
}

function normalizeCurrent(data: WeatherApiResponse): CurrentWeather {
  return {
    tempC: data.current.temp_c,
    tempF: data.current.temp_f,
    feelsLikeC: data.current.feelslike_c,
    feelsLikeF: data.current.feelslike_f,
    condition: data.current.condition.text,
    icon: iconUrl(data.current.condition.icon),
    humidity: data.current.humidity,
    windKph: data.current.wind_kph,
    windMph: data.current.wind_mph,
    pressureMb: data.current.pressure_mb,
    uv: data.current.uv,
    visibilityKm: data.current.vis_km,
    precipMm: data.current.precip_mm,
    updatedAt: data.current.last_updated,
    isDay: data.current.is_day === 1
  };
}

function normalizeForecast(data: WeatherApiResponse): WeatherForecastResponse {
  const nowEpoch = Math.floor(Date.now() / 1000);
  const days = data.forecast?.forecastday ?? [];
  const hourly = days
    .flatMap((day) => day.hour)
    .filter((hour) => hour.time_epoch >= nowEpoch)
    .slice(0, 24)
    .map((hour) => ({
      time: hour.time,
      tempC: hour.temp_c,
      tempF: hour.temp_f,
      condition: hour.condition.text,
      icon: iconUrl(hour.condition.icon),
      chanceOfRain: hour.chance_of_rain,
      windKph: hour.wind_kph,
      windMph: hour.wind_mph,
      humidity: hour.humidity
    }));

  const alerts: WeatherAlert[] =
    data.alerts?.alert.map((alert) => ({
      headline: alert.headline,
      severity: alert.severity,
      areas: alert.areas,
      event: alert.event,
      effective: alert.effective,
      expires: alert.expires,
      description: alert.desc
    })) ?? [];

  return {
    location: {
      name: data.location.name,
      region: data.location.region,
      country: data.location.country,
      lat: data.location.lat,
      lon: data.location.lon,
      localTime: data.location.localtime
    },
    current: normalizeCurrent(data),
    daily: days.map((day) => ({
      date: day.date,
      maxTempC: day.day.maxtemp_c,
      maxTempF: day.day.maxtemp_f,
      minTempC: day.day.mintemp_c,
      minTempF: day.day.mintemp_f,
      avgTempC: day.day.avgtemp_c,
      avgTempF: day.day.avgtemp_f,
      condition: day.day.condition.text,
      icon: iconUrl(day.day.condition.icon),
      chanceOfRain: day.day.daily_chance_of_rain,
      maxWindKph: day.day.maxwind_kph,
      maxWindMph: day.day.maxwind_mph,
      sunrise: day.astro.sunrise,
      sunset: day.astro.sunset
    })),
    hourly,
    alerts
  };
}

export async function getCurrentWeatherByCity(city: string) {
  const data = await requestWeatherApi("current.json", city);
  return normalizeCurrent(data);
}

export async function getForecastByCity(city: string) {
  const data = await requestWeatherApi("forecast.json", city);
  return normalizeForecast(data);
}

export async function getForecastByLocation(lat: number, lon: number) {
  const data = await requestWeatherApi("forecast.json", `${lat},${lon}`);
  return normalizeForecast(data);
}
