import { Droplets, Gauge, ThermometerSun, Umbrella } from 'lucide-react';
import WeatherStatCard from './WeatherStatCard.jsx';

const MetricDeck = ({ weather }) => (
  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
    <WeatherStatCard
      icon={Droplets}
      label="Humidity"
      value={weather.humidity}
      unit={weather.units.humidity}
      detail="Moisture load"
    />
    <WeatherStatCard
      icon={Gauge}
      label="Pressure"
      value={weather.pressure ?? '--'}
      unit={weather.units.pressure}
      detail="Barometric signal"
    />
    <WeatherStatCard
      icon={ThermometerSun}
      label="Feels"
      value={weather.feelsLike}
      unit={weather.units.temperature}
      detail="Thermal comfort"
    />
    <WeatherStatCard
      icon={Umbrella}
      label="Precip"
      value={weather.precipitationProbability}
      unit="%"
      detail={`${weather.precipitation} ${weather.units.precipitation} now`}
    />
  </div>
);

export default MetricDeck;
