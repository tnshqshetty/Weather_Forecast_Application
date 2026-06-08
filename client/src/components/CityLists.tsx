import { Clock, Star } from "lucide-react";

interface CityListsProps {
  recentCities: string[];
  favorites: string[];
  onSelect: (city: string) => void;
}

export function CityLists({ recentCities, favorites, onSelect }: CityListsProps) {
  const sections = [
    { title: "Favorites", icon: Star, cities: favorites },
    { title: "Recent", icon: Clock, cities: recentCities }
  ];

  return (
    <div className="grid min-w-0 gap-4 md:grid-cols-2 xl:grid-cols-1">
      {sections.map((section) => {
        const Icon = section.icon;
        return (
          <section key={section.title} className="glass-panel rounded-lg p-4">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-200">
              <Icon className="h-4 w-4" />
              {section.title}
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {section.cities.length ? (
                section.cities.map((city) => (
                  <button
                    key={city}
                    type="button"
                    onClick={() => onSelect(city)}
                    className="focus-ring rounded-lg bg-white/55 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-white/80 dark:bg-white/10 dark:text-slate-100 dark:hover:bg-white/15"
                  >
                    {city}
                  </button>
                ))
              ) : (
                <p className="text-sm text-slate-500 dark:text-slate-400">No cities yet</p>
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}
