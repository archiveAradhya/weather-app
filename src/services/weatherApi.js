const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';
const AIR_QUALITY_URL = 'https://air-quality-api.open-meteo.com/v1/air-quality';

const unitParams = {
  celsius: {},
  fahrenheit: {
    temperature_unit: 'fahrenheit',
    wind_speed_unit: 'mph',
    precipitation_unit: 'inch',
  },
};

const getJson = async (url, signal) => {
  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error('Weather service is unavailable. Please try again.');
  }

  return response.json();
};

const round = (value, digits = 0) => {
  if (value == null || Number.isNaN(Number(value))) {
    return null;
  }

  const factor = 10 ** digits;
  return Math.round(Number(value) * factor) / factor;
};

const getCurrentHourIndex = (hourlyTimes, currentTime) => {
  const exactIndex = hourlyTimes.findIndex((time) => time === currentTime);

  if (exactIndex >= 0) {
    return exactIndex;
  }

  const currentStamp = new Date(currentTime).getTime();
  const nextIndex = hourlyTimes.findIndex((time) => new Date(time).getTime() >= currentStamp);

  return nextIndex >= 0 ? nextIndex : 0;
};

const makeCity = (location) => ({
  id: location.id ?? `${location.latitude},${location.longitude}`,
  name: location.name ?? 'Current Location',
  country: location.country ?? '',
  admin1: location.admin1 ?? '',
  latitude: location.latitude,
  longitude: location.longitude,
  timezone: location.timezone,
});

const getAirQuality = async (city, signal) => {
  const params = new URLSearchParams({
    latitude: city.latitude,
    longitude: city.longitude,
    current: ['us_aqi', 'pm2_5', 'pm10', 'carbon_monoxide', 'nitrogen_dioxide', 'ozone'].join(','),
    timezone: 'auto',
  });

  try {
    const data = await getJson(`${AIR_QUALITY_URL}?${params.toString()}`, signal);
    const current = data.current ?? {};

    return {
      usAqi: round(current.us_aqi),
      pm25: round(current.pm2_5, 1),
      pm10: round(current.pm10, 1),
      carbonMonoxide: round(current.carbon_monoxide, 1),
      nitrogenDioxide: round(current.nitrogen_dioxide, 1),
      ozone: round(current.ozone, 1),
      units: {
        usAqi: data.current_units?.us_aqi ?? 'AQI',
        pm25: data.current_units?.pm2_5 ?? 'µg/m³',
        pm10: data.current_units?.pm10 ?? 'µg/m³',
      },
    };
  } catch {
    return {
      usAqi: null,
      pm25: null,
      pm10: null,
      carbonMonoxide: null,
      nitrogenDioxide: null,
      ozone: null,
      units: { usAqi: 'AQI', pm25: 'µg/m³', pm10: 'µg/m³' },
    };
  }
};

export const searchCity = async (query, signal) => {
  const params = new URLSearchParams({
    name: query.trim(),
    count: '1',
    language: 'en',
    format: 'json',
  });

  const data = await getJson(`${GEOCODING_URL}?${params.toString()}`, signal);

  if (!data.results?.length) {
    throw new Error(`No city found for "${query}". Try a more specific search.`);
  }

  return makeCity(data.results[0]);
};

export const getWeather = async (location, options = {}, signal) => {
  const city = makeCity(location);
  const units = options.units ?? 'celsius';
  const params = new URLSearchParams({
    latitude: city.latitude,
    longitude: city.longitude,
    current: [
      'temperature_2m',
      'relative_humidity_2m',
      'apparent_temperature',
      'is_day',
      'precipitation',
      'rain',
      'showers',
      'snowfall',
      'weather_code',
      'cloud_cover',
      'pressure_msl',
      'surface_pressure',
      'wind_speed_10m',
      'wind_direction_10m',
      'wind_gusts_10m',
    ].join(','),
    hourly: [
      'temperature_2m',
      'apparent_temperature',
      'relative_humidity_2m',
      'precipitation_probability',
      'precipitation',
      'rain',
      'snowfall',
      'weather_code',
      'visibility',
      'uv_index',
      'pressure_msl',
      'cloud_cover',
      'wind_speed_10m',
      'wind_direction_10m',
    ].join(','),
    daily: [
      'weather_code',
      'temperature_2m_max',
      'temperature_2m_min',
      'precipitation_sum',
      'rain_sum',
      'snowfall_sum',
      'precipitation_probability_max',
      'uv_index_max',
      'sunrise',
      'sunset',
    ].join(','),
    timezone: 'auto',
    forecast_days: '10',
    ...unitParams[units],
  });

  const [forecastData, airQuality] = await Promise.all([
    getJson(`${FORECAST_URL}?${params.toString()}`, signal),
    getAirQuality(city, signal),
  ]);

  const current = forecastData.current;
  const hourly = forecastData.hourly;
  const daily = forecastData.daily;

  if (!current || !hourly || !daily) {
    throw new Error('Weather data is incomplete. Please search again.');
  }

  const currentHourIndex = getCurrentHourIndex(hourly.time, current.time);
  const visibilityKm = hourly.visibility?.[currentHourIndex]
    ? round(hourly.visibility[currentHourIndex] / 1000, 1)
    : null;
  const uvIndex = hourly.uv_index?.[currentHourIndex] ?? daily.uv_index_max?.[0] ?? 0;
  const nextHours = hourly.time.slice(currentHourIndex, currentHourIndex + 24).map((time, index) => {
    const sourceIndex = currentHourIndex + index;

    return {
      time,
      temperature: round(hourly.temperature_2m[sourceIndex]),
      feelsLike: round(hourly.apparent_temperature?.[sourceIndex]),
      humidity: round(hourly.relative_humidity_2m?.[sourceIndex]),
      precipitation: round(hourly.precipitation?.[sourceIndex] ?? 0, 2),
      precipitationProbability: round(hourly.precipitation_probability?.[sourceIndex] ?? 0),
      rain: round(hourly.rain?.[sourceIndex] ?? 0, 2),
      snowfall: round(hourly.snowfall?.[sourceIndex] ?? 0, 2),
      weatherCode: hourly.weather_code[sourceIndex],
      visibility: hourly.visibility?.[sourceIndex]
        ? round(hourly.visibility[sourceIndex] / 1000, 1)
        : null,
      uvIndex: round(hourly.uv_index?.[sourceIndex] ?? 0, 1),
      pressure: round(hourly.pressure_msl?.[sourceIndex]),
      cloudCover: round(hourly.cloud_cover?.[sourceIndex] ?? 0),
      windSpeed: round(hourly.wind_speed_10m?.[sourceIndex] ?? 0),
      windDirection: round(hourly.wind_direction_10m?.[sourceIndex] ?? 0),
    };
  });

  return {
    city,
    timezone: forecastData.timezone,
    timezoneAbbreviation: forecastData.timezone_abbreviation,
    observedAt: current.time,
    unitsMode: units,
    temperature: round(current.temperature_2m),
    feelsLike: round(current.apparent_temperature),
    humidity: round(current.relative_humidity_2m),
    precipitation: round(current.precipitation ?? 0, 2),
    rain: round(current.rain ?? 0, 2),
    showers: round(current.showers ?? 0, 2),
    snowfall: round(current.snowfall ?? 0, 2),
    precipitationProbability: round(hourly.precipitation_probability?.[currentHourIndex] ?? 0),
    visibility: visibilityKm,
    uvIndex: round(uvIndex, 1),
    pressure: round(current.pressure_msl),
    surfacePressure: round(current.surface_pressure),
    windSpeed: round(current.wind_speed_10m),
    windDirection: round(current.wind_direction_10m ?? 0),
    windGusts: round(current.wind_gusts_10m ?? current.wind_speed_10m),
    cloudCover: round(current.cloud_cover ?? 0),
    weatherCode: current.weather_code,
    isDay: Boolean(current.is_day),
    sunrise: daily.sunrise?.[0],
    sunset: daily.sunset?.[0],
    airQuality,
    units: {
      temperature: forecastData.current_units?.temperature_2m ?? (units === 'fahrenheit' ? '°F' : '°C'),
      humidity: forecastData.current_units?.relative_humidity_2m ?? '%',
      precipitation: forecastData.current_units?.precipitation ?? (units === 'fahrenheit' ? 'inch' : 'mm'),
      precipitationProbability: forecastData.hourly_units?.precipitation_probability ?? '%',
      visibility: 'km',
      windSpeed: forecastData.current_units?.wind_speed_10m ?? (units === 'fahrenheit' ? 'mph' : 'km/h'),
      uvIndex: forecastData.hourly_units?.uv_index ?? '',
      pressure: forecastData.current_units?.pressure_msl ?? 'hPa',
    },
    hourlyForecast: nextHours.slice(0, 10),
    hourlyTrend: nextHours.slice(0, 18),
    forecast: daily.time.map((date, index) => ({
      date,
      weatherCode: daily.weather_code[index],
      max: round(daily.temperature_2m_max[index]),
      min: round(daily.temperature_2m_min[index]),
      precipitation: round(daily.precipitation_sum?.[index] ?? 0, 2),
      rain: round(daily.rain_sum?.[index] ?? 0, 2),
      snowfall: round(daily.snowfall_sum?.[index] ?? 0, 2),
      precipitationProbability: round(daily.precipitation_probability_max?.[index] ?? 0),
      uvIndex: round(daily.uv_index_max?.[index] ?? 0, 1),
      sunrise: daily.sunrise?.[index],
      sunset: daily.sunset?.[index],
    })),
  };
};

export const fetchWeatherByCity = async (query, options = {}, signal) => {
  const city = await searchCity(query, signal);
  return getWeather(city, options, signal);
};

export const fetchWeatherByCoordinates = async ({ latitude, longitude }, options = {}, signal) =>
  getWeather(
    {
      name: 'Current Location',
      country: '',
      admin1: '',
      latitude,
      longitude,
    },
    options,
    signal,
  );
