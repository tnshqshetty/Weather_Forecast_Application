import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { TemperatureUnit, ThemeMode, WeatherForecastResponse } from "../types/weather";

interface WeatherState {
  selectedCity: string;
  data: WeatherForecastResponse | null;
  unit: TemperatureUnit;
  theme: ThemeMode;
  loading: boolean;
  error: string | null;
  recentCities: string[];
  favorites: string[];
  setSelectedCity: (city: string) => void;
  setData: (data: WeatherForecastResponse | null) => void;
  setUnit: (unit: TemperatureUnit) => void;
  toggleTheme: () => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  addRecentCity: (city: string) => void;
  toggleFavorite: (city: string) => void;
}

const normalizeCity = (city: string) => city.trim();

export const useWeatherStore = create<WeatherState>()(
  persist(
    (set, get) => ({
      selectedCity: "Mumbai",
      data: null,
      unit: "C",
      theme: "dark",
      loading: false,
      error: null,
      recentCities: [],
      favorites: [],
      setSelectedCity: (city) => set({ selectedCity: city }),
      setData: (data) => set({ data }),
      setUnit: (unit) => set({ unit }),
      toggleTheme: () => set((state) => ({ theme: state.theme === "dark" ? "light" : "dark" })),
      setLoading: (loading) => set({ loading }),
      setError: (error) => set({ error }),
      addRecentCity: (city) => {
        const cleanCity = normalizeCity(city);
        if (!cleanCity) return;

        const recentCities = [
          cleanCity,
          ...get().recentCities.filter((item) => item.toLowerCase() !== cleanCity.toLowerCase())
        ].slice(0, 6);

        set({ recentCities });
      },
      toggleFavorite: (city) => {
        const cleanCity = normalizeCity(city);
        if (!cleanCity) return;

        const exists = get().favorites.some((item) => item.toLowerCase() === cleanCity.toLowerCase());
        set({
          favorites: exists
            ? get().favorites.filter((item) => item.toLowerCase() !== cleanCity.toLowerCase())
            : [cleanCity, ...get().favorites].slice(0, 8)
        });
      }
    }),
    {
      name: "weather-dashboard-state",
      partialize: (state) => ({
        unit: state.unit,
        theme: state.theme,
        recentCities: state.recentCities,
        favorites: state.favorites,
        selectedCity: state.selectedCity
      })
    }
  )
);
