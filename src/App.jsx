import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { CloudSun, Loader2 } from 'lucide-react';
import AirQualityCard from './components/AirQualityCard.jsx';
import AssistantPanel from './components/AssistantPanel.jsx';
import ControlDock from './components/ControlDock.jsx';
import CurrentWeatherCard from './components/CurrentWeatherCard.jsx';
import DynamicIsland from './components/DynamicIsland.jsx';
import ErrorMessage from './components/ErrorMessage.jsx';
import ForecastCard from './components/ForecastCard.jsx';
import LoadingSpinner from './components/LoadingSpinner.jsx';
import MetricDeck from './components/MetricDeck.jsx';
import RadarMap from './components/RadarMap.jsx';
import RecentSearches from './components/RecentSearches.jsx';
import StartupIntro from './components/StartupIntro.jsx';
import SunriseSunsetCard from './components/SunriseSunsetCard.jsx';
import TemperatureTrendChart from './components/TemperatureTrendChart.jsx';
import UVIndexCard from './components/UVIndexCard.jsx';
import WeatherAlerts from './components/WeatherAlerts.jsx';
import WeatherBackground from './components/WeatherBackground.jsx';
import WindCard from './components/WindCard.jsx';
import { fetchWeatherByCity, fetchWeatherByCoordinates } from './services/weatherApi.js';
import { useAmbientSound } from './hooks/useAmbientSound.js';
import { useLocalStorage } from './hooks/useLocalStorage.js';
import { useMouseGlow } from './hooks/useMouseGlow.js';
import { useRecentSearches } from './hooks/useRecentSearches.js';
import { useSpeechRecognition } from './hooks/useSpeechRecognition.js';
import { getWeatherIntensity, getWeatherTheme, weatherThemes } from './themes/weatherThemes.js';
import { DEFAULT_CITY } from './utils/constants.js';
import { generateWeatherAlerts } from './utils/smartWeather.js';

const defaultTarget = { type: 'city', value: DEFAULT_CITY };

function App() {
  const [query, setQuery] = useState(DEFAULT_CITY);
  const [target, setTarget] = useState(defaultTarget);
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [showIntro, setShowIntro] = useState(true);
  const [units, setUnits] = useLocalStorage('atmos-units', 'celsius');
  const controllerRef = useRef(null);
  const pointerGlow = useMouseGlow();
  const { recentSearches, addRecentSearch, clearRecentSearches } = useRecentSearches();

  const theme = useMemo(
    () => (weather ? getWeatherTheme(weather.weatherCode, weather.isDay) : weatherThemes.clearNight),
    [weather],
  );
  const intensity = useMemo(() => getWeatherIntensity(weather), [weather]);
  const alerts = useMemo(() => generateWeatherAlerts(weather), [weather]);
  const { enabled: soundEnabled, toggleSound } = useAmbientSound(theme);

  const loadWeather = async (nextTarget, nextUnits = units) => {
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    try {
      setLoading(true);
      setError('');

      const data =
        nextTarget.type === 'coords'
          ? await fetchWeatherByCoordinates(nextTarget.coords, { units: nextUnits }, controller.signal)
          : await fetchWeatherByCity(nextTarget.value, { units: nextUnits }, controller.signal);

      setWeather(data);
      setTarget(nextTarget);

      if (nextTarget.type === 'city') {
        setQuery(nextTarget.value);
        addRecentSearch(data.city);
      } else {
        setQuery('Current Location');
      }
    } catch (currentError) {
      if (currentError.name !== 'AbortError') {
        setError(currentError.message);
      }
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  };

  const { listening, supported: voiceSupported, startListening } = useSpeechRecognition({
    onResult: (transcript) => {
      setQuery(transcript);
      loadWeather({ type: 'city', value: transcript });
    },
  });

  useEffect(() => {
    document.documentElement.classList.add('dark');
    const introTimer = window.setTimeout(() => setShowIntro(false), 1350);
    loadWeather(defaultTarget, units);

    return () => {
      window.clearTimeout(introTimer);
      controllerRef.current?.abort();
    };
    // The default load should run once; unit changes are handled by the dock.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearch = (event) => {
    event.preventDefault();
    const cityName = query.trim();

    if (!cityName) {
      setError('Enter a city name to get the latest forecast.');
      return;
    }

    loadWeather({ type: 'city', value: cityName });
  };

  const handleUseLocation = () => {
    if (!navigator.geolocation) {
      setError('Location is not available in this browser.');
      return;
    }

    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        loadWeather({
          type: 'coords',
          coords: {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          },
        });
      },
      () => {
        setLoading(false);
        setError('Location permission was denied or unavailable.');
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 300000 },
    );
  };

  const handleToggleUnits = () => {
    const nextUnits = units === 'celsius' ? 'fahrenheit' : 'celsius';
    setUnits(nextUnits);
    loadWeather(target, nextUnits);
  };

  const handleRefresh = () => loadWeather(target, units);

  const handleRecentSearch = (cityName) => {
    setQuery(cityName);
    loadWeather({ type: 'city', value: cityName });
  };

  const appStatus = loading
    ? 'Loading atmospheric data'
    : weather
      ? `Weather loaded for ${weather.city.name}`
      : 'Ready to search';

  return (
    <main
      className={`theme-root ${theme.className} relative min-h-screen overflow-x-hidden pb-24 text-white`}
      onMouseMove={pointerGlow}
    >
      <StartupIntro show={showIntro} />
      <WeatherBackground theme={theme} intensity={intensity} />
      <DynamicIsland weather={weather} theme={theme} soundEnabled={soundEnabled} onToggleSound={toggleSound} />
      <ControlDock
        units={units}
        onToggleUnits={handleToggleUnits}
        onUseLocation={handleUseLocation}
        onVoiceSearch={startListening}
        listening={listening}
        soundEnabled={soundEnabled}
        onToggleSound={toggleSound}
        onRefresh={handleRefresh}
      />

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-[104rem] flex-col px-4 pb-8 pt-20 sm:px-6 lg:px-8">
        <header className="mb-5 flex flex-wrap items-center justify-between gap-4 text-white">
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/12 text-white shadow-2xl ring-1 ring-white/15 backdrop-blur-xl">
              <CloudSun className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xl font-semibold leading-tight">Atmos OS</p>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/44">
                cinematic weather platform
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white/60 ring-1 ring-white/12 backdrop-blur-xl">
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            <span>{theme.label}</span>
            <span className="h-1 w-1 rounded-full bg-white/38" />
            <span>{intensity}</span>
          </div>
        </header>

        <div aria-live="polite" className="sr-only">
          {appStatus}
        </div>

        <motion.section
          className="os-shell grid flex-1 gap-4 rounded-[2.35rem] p-3 sm:p-4 xl:grid-cols-[minmax(24rem,0.9fr)_minmax(0,1.45fr)] xl:gap-5 xl:p-5"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="space-y-4">
            {weather ? (
              <CurrentWeatherCard
                weather={weather}
                query={query}
                onQueryChange={setQuery}
                onSearch={handleSearch}
                loading={loading}
                onUseLocation={handleUseLocation}
                onVoiceSearch={startListening}
                listening={listening}
                voiceSupported={voiceSupported}
              />
            ) : (
              <LoadingSpinner />
            )}

            {error && <ErrorMessage message={error} />}
          </div>

          {weather && (
            <div className="grid gap-4">
              <ForecastCard
                title="Hourly Forecast"
                subtitle="Next 10 hours"
                type="hourly"
                items={weather.hourlyForecast}
                temperatureUnit={weather.units.temperature}
              />

              <ForecastCard
                title="10-Day Forecast"
                subtitle="Extended outlook"
                type="daily"
                items={weather.forecast}
                temperatureUnit={weather.units.temperature}
              />

              <MetricDeck weather={weather} />

              <div className="grid gap-4 lg:grid-cols-2 2xl:grid-cols-4">
                <UVIndexCard value={weather.uvIndex} />
                <WindCard
                  windSpeed={weather.windSpeed}
                  windGusts={weather.windGusts}
                  windDirection={weather.windDirection}
                  unit={weather.units.windSpeed}
                />
                <AirQualityCard airQuality={weather.airQuality} />
                <SunriseSunsetCard sunrise={weather.sunrise} sunset={weather.sunset} isDay={weather.isDay} />
              </div>
            </div>
          )}
        </motion.section>

        {weather && (
          <section className="mt-5 grid gap-4 xl:grid-cols-[1.05fr_0.95fr]">
            <div className="grid gap-4">
              <WeatherAlerts alerts={alerts} />
              <RadarMap weather={weather} theme={theme} />
            </div>
            <div className="grid gap-4">
              <TemperatureTrendChart trend={weather.hourlyTrend} unit={weather.units.temperature} />
              <AssistantPanel weather={weather} />
              <RecentSearches
                searches={recentSearches}
                onSelect={handleRecentSearch}
                onClear={clearRecentSearches}
              />
            </div>
          </section>
        )}

        <footer className="mt-6 text-center text-xs font-semibold text-white/40">
          Open-Meteo forecast, air quality, and geocoding. No keys, no paid APIs.
        </footer>
      </div>
    </main>
  );
}

export default App;
