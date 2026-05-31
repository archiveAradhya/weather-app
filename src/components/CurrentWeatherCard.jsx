import { motion } from 'framer-motion';
import { Cloud, Droplets, Eye, Gauge, Sparkles, ThermometerSun } from 'lucide-react';
import SearchBar from './SearchBar.jsx';
import WeatherStatCard from './WeatherStatCard.jsx';
import { formatObserved } from '../utils/formatters.js';
import { getWeatherMeta } from '../utils/weatherCodes.js';

const CurrentWeatherCard = ({
  weather,
  query,
  onQueryChange,
  onSearch,
  loading,
  onUseLocation,
  onVoiceSearch,
  listening,
  voiceSupported,
}) => {
  const meta = getWeatherMeta(weather.weatherCode);
  const Icon = meta.Icon;
  const location = [weather.city.name, weather.city.admin1, weather.city.country]
    .filter(Boolean)
    .join(', ');

  return (
    <motion.section
      className="current-weather-card dashboard-card rounded-[2.25rem] p-4 sm:p-5 lg:p-6"
      initial={{ opacity: 0, y: 28, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <SearchBar
        value={query}
        onChange={onQueryChange}
        onSubmit={onSearch}
        loading={loading}
        onUseLocation={onUseLocation}
        onVoiceSearch={onVoiceSearch}
        listening={listening}
        voiceSupported={voiceSupported}
      />

      <div className="mt-8 grid min-h-[34rem] gap-7 lg:min-h-[42rem] lg:grid-rows-[1fr_auto]">
        <div className="flex flex-col justify-between gap-8">
          <div>
            <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-white/62">
              <span className="h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_18px_rgba(110,231,183,0.95)]" />
              <span>{formatObserved(weather.observedAt)}</span>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/52 ring-1 ring-white/10">
                {weather.timezoneAbbreviation}
              </span>
            </div>

            <h1 className="mt-4 max-w-xl text-3xl font-semibold leading-tight text-white sm:text-5xl xl:text-6xl">
              {location}
            </h1>
            <p className="mt-4 max-w-xl text-base font-medium leading-7 text-white/60">
              {meta.description}
            </p>
          </div>

          <div className="grid items-end gap-7 sm:grid-cols-[1fr_auto]">
            <div>
              <div className="flex items-start text-white">
                <motion.span
                  key={`${weather.temperature}-${weather.units.temperature}`}
                  className="text-8xl font-semibold leading-none sm:text-9xl xl:text-[9.5rem]"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55 }}
                >
                  {weather.temperature}
                </motion.span>
                <span className="mt-4 text-4xl font-semibold">{weather.units.temperature}</span>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <p className="text-2xl font-semibold text-white">{meta.label}</p>
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-white/46 ring-1 ring-white/10">
                  {weather.isDay ? 'Day mode' : 'Night mode'}
                </span>
              </div>
            </div>

            <motion.div
              className="weather-emblem relative grid h-40 w-40 place-items-center rounded-full sm:h-48 sm:w-48"
              animate={{ y: [0, -12, 0], rotate: [0, 2, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className={`weather-emblem-core bg-gradient-to-br ${meta.accent}`} />
              <Icon className="relative h-24 w-24 text-white drop-shadow-2xl" strokeWidth={1.25} />
            </motion.div>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <WeatherStatCard
            icon={ThermometerSun}
            label="Feels"
            value={weather.feelsLike}
            unit={weather.units.temperature}
            detail="Body-level comfort"
          />
          <WeatherStatCard
            icon={Droplets}
            label="Precip"
            value={weather.precipitation}
            unit={weather.units.precipitation}
            detail={`${weather.precipitationProbability}${weather.units.precipitationProbability} probability`}
          />
          <WeatherStatCard
            icon={Eye}
            label="Visibility"
            value={weather.visibility ?? '--'}
            unit={weather.visibility != null ? weather.units.visibility : ''}
            detail="Atmospheric range"
          />
          <WeatherStatCard
            icon={Gauge}
            label="Pressure"
            value={weather.pressure ?? '--'}
            unit={weather.units.pressure}
            detail="Mean sea level"
          />
          <WeatherStatCard
            icon={Cloud}
            label="Clouds"
            value={weather.cloudCover}
            unit="%"
            detail="Sky coverage"
          />
          <WeatherStatCard
            icon={Sparkles}
            label="AQI"
            value={weather.airQuality.usAqi ?? '--'}
            unit={weather.airQuality.usAqi != null ? weather.airQuality.units.usAqi : ''}
            detail="Open-Meteo air quality"
          />
        </div>
      </div>
    </motion.section>
  );
};

export default CurrentWeatherCard;
