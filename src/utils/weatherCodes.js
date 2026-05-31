import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSnow,
  CloudSun,
  Snowflake,
  Sun,
} from 'lucide-react';

const weatherCodes = {
  0: {
    label: 'Clear sky',
    description: 'Clean air, open sky, and excellent visibility.',
    Icon: Sun,
    accent: 'from-amber-300 to-orange-400',
  },
  1: {
    label: 'Mostly clear',
    description: 'Bright conditions with a light veil of passing cloud.',
    Icon: CloudSun,
    accent: 'from-cyan-300 to-amber-300',
  },
  2: {
    label: 'Partly cloudy',
    description: 'Soft cloud breaks with steady ambient light.',
    Icon: CloudSun,
    accent: 'from-sky-300 to-teal-300',
  },
  3: {
    label: 'Overcast',
    description: 'A full cloud deck with cool muted daylight.',
    Icon: Cloud,
    accent: 'from-slate-300 to-cyan-300',
  },
  45: {
    label: 'Fog',
    description: 'Low cloud is reducing contrast and distance clarity.',
    Icon: CloudFog,
    accent: 'from-slate-300 to-zinc-400',
  },
  48: {
    label: 'Rime fog',
    description: 'Cold fog layers are settling near the surface.',
    Icon: CloudFog,
    accent: 'from-slate-300 to-zinc-400',
  },
  51: {
    label: 'Light drizzle',
    description: 'Fine rain is misting through the lower atmosphere.',
    Icon: CloudDrizzle,
    accent: 'from-teal-300 to-blue-400',
  },
  53: {
    label: 'Drizzle',
    description: 'Persistent drizzle with a wet glass skyline feel.',
    Icon: CloudDrizzle,
    accent: 'from-teal-300 to-blue-400',
  },
  55: {
    label: 'Heavy drizzle',
    description: 'Dense drizzle is keeping surfaces slick and reflective.',
    Icon: CloudDrizzle,
    accent: 'from-teal-300 to-blue-500',
  },
  56: {
    label: 'Freezing drizzle',
    description: 'Cold drizzle may leave icy surfaces exposed.',
    Icon: CloudDrizzle,
    accent: 'from-cyan-200 to-blue-400',
  },
  57: {
    label: 'Freezing drizzle',
    description: 'Cold drizzle may leave icy surfaces exposed.',
    Icon: CloudDrizzle,
    accent: 'from-cyan-200 to-blue-400',
  },
  61: {
    label: 'Light rain',
    description: 'A light rain band is passing through the city.',
    Icon: CloudRain,
    accent: 'from-cyan-300 to-indigo-400',
  },
  63: {
    label: 'Rain',
    description: 'Steady rain with layered clouds and softened visibility.',
    Icon: CloudRain,
    accent: 'from-cyan-300 to-indigo-500',
  },
  65: {
    label: 'Heavy rain',
    description: 'Heavy rain is creating low contrast and wet reflections.',
    Icon: CloudRain,
    accent: 'from-cyan-400 to-indigo-600',
  },
  66: {
    label: 'Freezing rain',
    description: 'Cold rain may freeze on exposed surfaces.',
    Icon: CloudRain,
    accent: 'from-blue-200 to-indigo-500',
  },
  67: {
    label: 'Freezing rain',
    description: 'Cold rain may freeze on exposed surfaces.',
    Icon: CloudRain,
    accent: 'from-blue-200 to-indigo-600',
  },
  71: {
    label: 'Light snow',
    description: 'Light snow is falling through cold blue air.',
    Icon: CloudSnow,
    accent: 'from-cyan-100 to-sky-300',
  },
  73: {
    label: 'Snow',
    description: 'Snowfall is building a calm cold atmosphere.',
    Icon: CloudSnow,
    accent: 'from-cyan-100 to-sky-400',
  },
  75: {
    label: 'Heavy snow',
    description: 'Dense snow is reducing visibility and softening edges.',
    Icon: Snowflake,
    accent: 'from-cyan-100 to-blue-400',
  },
  77: {
    label: 'Snow grains',
    description: 'Fine snow grains are moving through the air.',
    Icon: Snowflake,
    accent: 'from-cyan-100 to-blue-300',
  },
  80: {
    label: 'Rain showers',
    description: 'Showers are moving through in fast wet bands.',
    Icon: CloudRain,
    accent: 'from-teal-300 to-sky-500',
  },
  81: {
    label: 'Rain showers',
    description: 'Showers are moving through in fast wet bands.',
    Icon: CloudRain,
    accent: 'from-teal-300 to-sky-600',
  },
  82: {
    label: 'Violent showers',
    description: 'Intense showers are pushing through with strong texture.',
    Icon: CloudRain,
    accent: 'from-teal-300 to-indigo-600',
  },
  85: {
    label: 'Snow showers',
    description: 'Cold showers are carrying snow through the forecast window.',
    Icon: CloudSnow,
    accent: 'from-cyan-100 to-blue-400',
  },
  86: {
    label: 'Snow showers',
    description: 'Cold showers are carrying snow through the forecast window.',
    Icon: CloudSnow,
    accent: 'from-cyan-100 to-blue-500',
  },
  95: {
    label: 'Thunderstorm',
    description: 'Storm cells are active with unstable light and rain.',
    Icon: CloudLightning,
    accent: 'from-yellow-300 to-fuchsia-500',
  },
  96: {
    label: 'Thunderstorm hail',
    description: 'Storm cells may include hail and sharp lightning bursts.',
    Icon: CloudLightning,
    accent: 'from-yellow-300 to-fuchsia-600',
  },
  99: {
    label: 'Thunderstorm hail',
    description: 'Storm cells may include hail and sharp lightning bursts.',
    Icon: CloudLightning,
    accent: 'from-yellow-300 to-fuchsia-600',
  },
};

export const getWeatherMeta = (code) =>
  weatherCodes[code] ?? {
    label: 'Atmospheric',
    description: 'Weather conditions are shifting across the local sky.',
    Icon: Cloud,
    accent: 'from-teal-300 to-cyan-400',
  };

const toDate = (dateString) => new Date(dateString);

export const formatForecastDay = (dateString) =>
  new Intl.DateTimeFormat('en', { weekday: 'short' }).format(new Date(`${dateString}T12:00:00`));

export const formatForecastDate = (dateString) =>
  new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric' }).format(
    new Date(`${dateString}T12:00:00`),
  );

export const formatForecastHour = (dateString) =>
  new Intl.DateTimeFormat('en', { hour: 'numeric' }).format(toDate(dateString));

export const formatObservedTime = (dateString) =>
  new Intl.DateTimeFormat('en', {
    weekday: 'short',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(dateString));
