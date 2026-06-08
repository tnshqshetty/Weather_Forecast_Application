import { HomePage } from "./pages/HomePage";
import { useWeatherStore } from "./store/weatherStore";

export default function App() {
  const theme = useWeatherStore((state) => state.theme);

  return (
    <div className={theme === "dark" ? "dark" : ""}>
      <HomePage />
    </div>
  );
}
