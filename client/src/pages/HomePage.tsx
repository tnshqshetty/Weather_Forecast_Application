import { AnimatePresence, motion } from "framer-motion";
import { LocateFixed, Moon, RefreshCw, Sun } from "lucide-react";
import { useEffect } from "react";
import { AlertsPanel } from "../components/AlertsPanel";
import { CityLists } from "../components/CityLists";
import { ErrorBanner } from "../components/ErrorBanner";
import { ForecastCards } from "../components/ForecastCards";
import { HourlyForecast } from "../components/HourlyForecast";
import { IconButton } from "../components/IconButton";
import { LoadingSkeleton } from "../components/LoadingSkeleton";
import { SearchBar } from "../components/SearchBar";
import { UnitToggle } from "../components/UnitToggle";
import { WeatherCard } from "../components/WeatherCard";
import { getForecastByCity, getForecastByLocation } from "../services/weatherClient";
import { useWeatherStore } from "../store/weatherStore";
import { backgroundForCondition } from "../utils/weather";

export function HomePage() {
  const {
    selectedCity,
    data,
    unit,
    theme,
    loading,
    error,
    recentCities,
    favorites,
    setSelectedCity,
    setData,
    setUnit,
    toggleTheme,
    setLoading,
    setError,
    addRecentCity,
    toggleFavorite
  } = useWeatherStore();

  const background = data
    ? backgroundForCondition(data.current.condition, data.current.isDay)
    : "from-slate-950 via-sky-900 to-cyan-600";

  async function loadCity(city: string) {
    setLoading(true);
    setError(null);

    try {
      const forecast = await getForecastByCity(city);
      setSelectedCity(forecast.location.name);
      setData(forecast);
      addRecentCity(forecast.location.name);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Unable to fetch weather.");
    } finally {
      setLoading(false);
    }
  }

  function loadCurrentLocation() {
    if (!navigator.geolocation) {
      setError("Location detection is not supported by this browser.");
      return;
    }

    setLoading(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const forecast = await getForecastByLocation(position.coords.latitude, position.coords.longitude);
          setSelectedCity(forecast.location.name);
          setData(forecast);
          addRecentCity(forecast.location.name);
        } catch (requestError) {
          setError(requestError instanceof Error ? requestError.message : "Unable to fetch weather for your location.");
        } finally {
          setLoading(false);
        }
      },
      () => {
        setLoading(false);
        setError("Location permission was denied. Search by city instead.");
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
    );
  }

  useEffect(() => {
    if (!data) {
      void loadCity(selectedCity);
    }
  }, []);

  const cityName = data?.location.name ?? selectedCity;
  const isFavorite = favorites.some((city) => city.toLowerCase() === cityName.toLowerCase());

  return (
    <main className={`min-h-screen w-full overflow-x-hidden bg-gradient-to-br ${background} px-4 py-5 text-slate-950 transition-colors duration-700 dark:text-white sm:px-6 lg:px-8`}>
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-5">
        <header className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-normal text-white/70">Weather Forecast</p>
            <h1 className="mt-1 text-3xl font-black text-white sm:text-5xl">Today in {cityName}</h1>
          </div>
          <div className="flex items-center gap-2">
            <UnitToggle unit={unit} onChange={setUnit} />
            <IconButton label="Use current location" onClick={loadCurrentLocation} disabled={loading}>
              <LocateFixed className="h-5 w-5" />
            </IconButton>
            <IconButton label="Refresh weather" onClick={() => loadCity(cityName)} disabled={loading}>
              <RefreshCw className={`h-5 w-5 ${loading ? "animate-spin" : ""}`} />
            </IconButton>
            <IconButton label="Toggle theme" onClick={toggleTheme}>
              {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </IconButton>
          </div>
        </header>

        <SearchBar
          initialValue={selectedCity}
          loading={loading}
          recentCities={recentCities}
          favorites={favorites}
          onSearch={loadCity}
        />

        <AnimatePresence>{error && <ErrorBanner message={error} />}</AnimatePresence>

        {loading && !data ? (
          <LoadingSkeleton />
        ) : (
          data && (
            <motion.div layout className="grid min-w-0 gap-5">
              <WeatherCard
                weather={data}
                unit={unit}
                isFavorite={isFavorite}
                onToggleFavorite={() => toggleFavorite(cityName)}
              />
              <div className="grid min-w-0 gap-5 xl:grid-cols-[minmax(0,0.65fr)_minmax(280px,0.35fr)]">
                <ForecastCards days={data.daily} unit={unit} />
                <CityLists recentCities={recentCities} favorites={favorites} onSelect={loadCity} />
              </div>
              <HourlyForecast hours={data.hourly} unit={unit} />
              <AlertsPanel alerts={data.alerts} />
            </motion.div>
          )
        )}
      </div>
    </main>
  );
}
