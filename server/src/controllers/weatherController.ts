import type { Request, Response } from "express";
import {
  getCurrentWeatherByCity,
  getForecastByCity,
  getForecastByLocation
} from "../services/weatherService.js";

export async function currentWeather(req: Request, res: Response) {
  const { city } = req.query as { city: string };
  const weather = await getCurrentWeatherByCity(city);
  res.json(weather);
}

export async function forecastByCity(req: Request, res: Response) {
  const { city } = req.query as { city: string };
  const weather = await getForecastByCity(city);
  res.json(weather);
}

export async function forecastByLocation(req: Request, res: Response) {
  const { lat, lon } = req.query as unknown as { lat: number; lon: number };
  const weather = await getForecastByLocation(lat, lon);
  res.json(weather);
}
