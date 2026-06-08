import axios from "axios";
import type { CurrentWeather, WeatherForecastResponse } from "../types/weather";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "",
  timeout: 12000
});

function toErrorMessage(error: unknown) {
  if (axios.isAxiosError(error)) {
    return (
      error.response?.data?.message ??
      error.response?.data?.error ??
      error.message ??
      "Weather request failed."
    );
  }

  return "Weather request failed.";
}

export async function getCurrentWeather(city: string) {
  try {
    const { data } = await api.get<CurrentWeather>("/api/weather/current", {
      params: { city }
    });
    return data;
  } catch (error) {
    throw new Error(toErrorMessage(error));
  }
}

export async function getForecastByCity(city: string) {
  try {
    const { data } = await api.get<WeatherForecastResponse>("/api/weather/forecast", {
      params: { city }
    });
    return data;
  } catch (error) {
    throw new Error(toErrorMessage(error));
  }
}

export async function getForecastByLocation(lat: number, lon: number) {
  try {
    const { data } = await api.get<WeatherForecastResponse>("/api/weather/location", {
      params: { lat, lon }
    });
    return data;
  } catch (error) {
    throw new Error(toErrorMessage(error));
  }
}
