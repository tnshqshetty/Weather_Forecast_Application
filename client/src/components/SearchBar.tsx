import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { FormEvent, useEffect, useState } from "react";
import { useDebounce } from "../hooks/useDebounce";

interface SearchBarProps {
  initialValue: string;
  loading: boolean;
  recentCities: string[];
  favorites: string[];
  onSearch: (city: string) => void;
}

export function SearchBar({ initialValue, loading, recentCities, favorites, onSearch }: SearchBarProps) {
  const [value, setValue] = useState(initialValue);
  const [isFocused, setIsFocused] = useState(false);
  const debouncedValue = useDebounce(value);
  const suggestions = [...favorites, ...recentCities].filter(
    (city, index, all) =>
      all.findIndex((item) => item.toLowerCase() === city.toLowerCase()) === index &&
      city.toLowerCase().includes(debouncedValue.trim().toLowerCase())
  );

  useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);

  function submit(event: FormEvent) {
    event.preventDefault();
    const city = value.trim();
    if (city) onSearch(city);
  }

  return (
    <div className="relative w-full">
      <form onSubmit={submit} className="glass-panel flex items-center gap-3 rounded-lg p-2">
        <Search className="ml-2 h-5 w-5 text-slate-500 dark:text-slate-300" />
        <input
          value={value}
          onBlur={() => window.setTimeout(() => setIsFocused(false), 160)}
          onChange={(event) => setValue(event.target.value)}
          onFocus={() => setIsFocused(true)}
          placeholder="Search city"
          className="min-w-0 flex-1 bg-transparent px-1 py-3 text-base font-medium text-slate-950 placeholder:text-slate-500 focus:outline-none dark:text-white dark:placeholder:text-slate-400"
        />
        {value && (
          <button
            type="button"
            aria-label="Clear search"
            title="Clear search"
            onClick={() => setValue("")}
            className="focus-ring grid h-9 w-9 place-items-center rounded-lg text-slate-500 hover:bg-slate-900/5 dark:text-slate-300 dark:hover:bg-white/10"
          >
            <X className="h-4 w-4" />
          </button>
        )}
        <button
          disabled={loading}
          className="focus-ring min-h-11 rounded-lg bg-slate-950 px-5 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-60 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
        >
          Search
        </button>
      </form>

      <AnimatePresence>
        {isFocused && suggestions.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="glass-panel absolute z-20 mt-2 w-full overflow-hidden rounded-lg"
          >
            {suggestions.slice(0, 6).map((city) => (
              <button
                key={city}
                type="button"
                onClick={() => {
                  setValue(city);
                  onSearch(city);
                }}
                className="block w-full px-4 py-3 text-left text-sm font-medium text-slate-700 transition hover:bg-white/70 dark:text-slate-200 dark:hover:bg-white/10"
              >
                {city}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
