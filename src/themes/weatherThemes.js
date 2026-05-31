const rainyCodes = new Set([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82]);
const snowyCodes = new Set([71, 73, 75, 77, 85, 86]);
const thunderstormCodes = new Set([95, 96, 99]);
const fogCodes = new Set([45, 48]);
const cloudyCodes = new Set([1, 2, 3]);

export const weatherThemes = {
  rainyDay: {
    key: 'rainyDay',
    className: 'theme-rainy-day',
    effect: 'rain',
    intensity: 'medium',
    label: 'Rainy Day',
    accent: '#60a5fa',
    glow: '#38bdf8',
    lightSource: 'cloud',
    soundscape: 'rain',
  },
  rainyNight: {
    key: 'rainyNight',
    className: 'theme-rainy-night',
    effect: 'stormRain',
    intensity: 'medium',
    label: 'Rainy Night',
    accent: '#818cf8',
    glow: '#60a5fa',
    lightSource: 'moon',
    soundscape: 'rain',
  },
  sunnyDay: {
    key: 'sunnyDay',
    className: 'theme-sunny-day',
    effect: 'sun',
    intensity: 'light',
    label: 'Solar Clear',
    accent: '#fbbf24',
    glow: '#f97316',
    lightSource: 'sun',
    soundscape: 'birds',
  },
  clearNight: {
    key: 'clearNight',
    className: 'theme-clear-night',
    effect: 'stars',
    intensity: 'light',
    label: 'Clear Night',
    accent: '#a5b4fc',
    glow: '#38bdf8',
    lightSource: 'moon',
    soundscape: 'night',
  },
  cloudyDay: {
    key: 'cloudyDay',
    className: 'theme-cloudy-day',
    effect: 'clouds',
    intensity: 'medium',
    label: 'Cloud Deck',
    accent: '#cbd5e1',
    glow: '#7dd3fc',
    lightSource: 'cloud',
    soundscape: 'wind',
  },
  cloudyNight: {
    key: 'cloudyNight',
    className: 'theme-cloudy-night',
    effect: 'clouds',
    intensity: 'medium',
    label: 'Nocturne Cloud',
    accent: '#94a3b8',
    glow: '#818cf8',
    lightSource: 'moon',
    soundscape: 'wind',
  },
  snowyDay: {
    key: 'snowyDay',
    className: 'theme-snowy-day',
    effect: 'snow',
    intensity: 'medium',
    label: 'Snow Field',
    accent: '#e0f2fe',
    glow: '#67e8f9',
    lightSource: 'cloud',
    soundscape: 'snow',
  },
  snowyNight: {
    key: 'snowyNight',
    className: 'theme-snowy-night',
    effect: 'snow',
    intensity: 'medium',
    label: 'Snow Night',
    accent: '#bfdbfe',
    glow: '#93c5fd',
    lightSource: 'moon',
    soundscape: 'snow',
  },
  thunderstormDay: {
    key: 'thunderstormDay',
    className: 'theme-thunderstorm-day',
    effect: 'thunderstorm',
    intensity: 'heavy',
    label: 'Storm Cell',
    accent: '#facc15',
    glow: '#818cf8',
    lightSource: 'storm',
    soundscape: 'thunder',
  },
  thunderstormNight: {
    key: 'thunderstormNight',
    className: 'theme-thunderstorm-night',
    effect: 'thunderstorm',
    intensity: 'heavy',
    label: 'Night Storm',
    accent: '#c4b5fd',
    glow: '#facc15',
    lightSource: 'storm',
    soundscape: 'thunder',
  },
  fogDay: {
    key: 'fogDay',
    className: 'theme-fog-day',
    effect: 'fog',
    intensity: 'medium',
    label: 'Mist Layer',
    accent: '#dbeafe',
    glow: '#cbd5e1',
    lightSource: 'fog',
    soundscape: 'wind',
  },
  fogNight: {
    key: 'fogNight',
    className: 'theme-fog-night',
    effect: 'fog',
    intensity: 'heavy',
    label: 'Night Fog',
    accent: '#94a3b8',
    glow: '#a5b4fc',
    lightSource: 'fog',
    soundscape: 'wind',
  },
};

export const getWeatherTheme = (weatherCode, isDay) => {
  const daytime = Boolean(isDay);

  if (thunderstormCodes.has(weatherCode)) {
    return daytime ? weatherThemes.thunderstormDay : weatherThemes.thunderstormNight;
  }

  if (snowyCodes.has(weatherCode)) {
    return daytime ? weatherThemes.snowyDay : weatherThemes.snowyNight;
  }

  if (fogCodes.has(weatherCode)) {
    return daytime ? weatherThemes.fogDay : weatherThemes.fogNight;
  }

  if (rainyCodes.has(weatherCode)) {
    return daytime ? weatherThemes.rainyDay : weatherThemes.rainyNight;
  }

  if (weatherCode === 0) {
    return daytime ? weatherThemes.sunnyDay : weatherThemes.clearNight;
  }

  if (cloudyCodes.has(weatherCode)) {
    return daytime ? weatherThemes.cloudyDay : weatherThemes.cloudyNight;
  }

  return daytime ? weatherThemes.cloudyDay : weatherThemes.cloudyNight;
};

export const getWeatherIntensity = (weather) => {
  if (!weather) {
    return 'medium';
  }

  if (thunderstormCodes.has(weather.weatherCode)) {
    return 'heavy';
  }

  if (weather.precipitationProbability >= 75 || weather.precipitation >= 8) {
    return 'heavy';
  }

  if (weather.precipitationProbability >= 35 || weather.cloudCover >= 70) {
    return 'medium';
  }

  return 'light';
};
