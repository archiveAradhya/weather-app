import { RECENT_SEARCH_LIMIT } from '../utils/constants.js';
import { useLocalStorage } from './useLocalStorage.js';

export const useRecentSearches = () => {
  const [recentSearches, setRecentSearches] = useLocalStorage('atmos-recent-searches', []);

  const addRecentSearch = (city) => {
    if (!city?.name) {
      return;
    }

    const label = [city.name, city.admin1, city.country].filter(Boolean).join(', ');

    setRecentSearches((current) => [
      { label, name: city.name, country: city.country, admin1: city.admin1 },
      ...current.filter((item) => item.label !== label),
    ].slice(0, RECENT_SEARCH_LIMIT));
  };

  return { recentSearches, addRecentSearch, clearRecentSearches: () => setRecentSearches([]) };
};
