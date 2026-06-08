export type TemperatureUnit = "C" | "F";
export type ThemeMode = "light" | "dark";

export interface WeatherLocation {
  name: string;
  region: string;
  country: string;
  lat: number;
  lon: number;
  localTime: string;
}

export interface CurrentWeather {
  tempC: number;
  tempF: number;
  feelsLikeC: number;
  feelsLikeF: number;
  condition: string;
  icon: string;
  humidity: number;
  windKph: number;
  windMph: number;
  pressureMb: number;
  uv: number;
  visibilityKm: number;
  precipMm: number;
  updatedAt: string;
  isDay: boolean;
}

export interface DailyForecast {
  date: string;
  maxTempC: number;
  maxTempF: number;
  minTempC: number;
  minTempF: number;
  avgTempC: number;
  avgTempF: number;
  condition: string;
  icon: string;
  chanceOfRain: number;
  maxWindKph: number;
  maxWindMph: number;
  sunrise: string;
  sunset: string;
}

export interface HourlyForecast {
  time: string;
  tempC: number;
  tempF: number;
  condition: string;
  icon: string;
  chanceOfRain: number;
  windKph: number;
  windMph: number;
  humidity: number;
}

export interface WeatherAlert {
  headline: string;
  severity: string;
  areas: string;
  event: string;
  effective: string;
  expires: string;
  description: string;
}

export interface WeatherForecastResponse {
  location: WeatherLocation;
  current: CurrentWeather;
  daily: DailyForecast[];
  hourly: HourlyForecast[];
  alerts: WeatherAlert[];
}
