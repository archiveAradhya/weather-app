const stormCodes = new Set([95, 96, 99]);
const snowCodes = new Set([71, 73, 75, 77, 85, 86]);
const rainCodes = new Set([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82]);
const fogCodes = new Set([45, 48]);

const getHeatThreshold = (weather) => (weather.units.temperature === '°F' ? 95 : 35);
const getColdThreshold = (weather) => (weather.units.temperature === '°F' ? 32 : 0);

export const generateWeatherAlerts = (weather) => {
  if (!weather) {
    return [];
  }

  const alerts = [];

  if (stormCodes.has(weather.weatherCode)) {
    alerts.push({
      level: 'Severe',
      title: 'Thunderstorm risk',
      detail: 'Lightning and unstable storm cells are active near the forecast area.',
    });
  }

  if (weather.precipitationProbability >= 75 || weather.precipitation >= 8) {
    alerts.push({
      level: 'Watch',
      title: 'Heavy precipitation',
      detail: 'Wet conditions are likely. Plan extra braking distance and carry rain protection.',
    });
  }

  if (snowCodes.has(weather.weatherCode) || weather.snowfall > 0) {
    alerts.push({
      level: 'Advisory',
      title: 'Snow conditions',
      detail: 'Cold precipitation may reduce visibility and create slick surfaces.',
    });
  }

  if (fogCodes.has(weather.weatherCode) || (weather.visibility != null && weather.visibility < 3)) {
    alerts.push({
      level: 'Advisory',
      title: 'Reduced visibility',
      detail: 'Fog or low visibility may make travel slower than usual.',
    });
  }

  if (weather.temperature >= getHeatThreshold(weather)) {
    alerts.push({
      level: 'Heat',
      title: 'Heat stress possible',
      detail: 'Hydrate often and avoid prolonged exposure during peak sun.',
    });
  }

  if (weather.temperature <= getColdThreshold(weather)) {
    alerts.push({
      level: 'Cold',
      title: 'Freezing conditions',
      detail: 'Expect cold surfaces and dress with additional insulation.',
    });
  }

  if (weather.windGusts >= 45) {
    alerts.push({
      level: 'Wind',
      title: 'Strong gusts',
      detail: 'Loose outdoor items and exposed routes may be affected by wind.',
    });
  }

  return alerts.length
    ? alerts
    : [
        {
          level: 'Clear',
          title: 'No active weather warnings',
          detail: 'Conditions look manageable based on the current Open-Meteo signal.',
        },
      ];
};

export const getAssistantSuggestions = (weather) => {
  if (!weather) {
    return [];
  }

  const rainy = rainCodes.has(weather.weatherCode) || weather.precipitationProbability >= 45;
  const stormy = stormCodes.has(weather.weatherCode);
  const snowy = snowCodes.has(weather.weatherCode);
  const highUv = Number(weather.uvIndex) >= 6;
  const windy = weather.windGusts >= 35;

  const suggestions = [];

  suggestions.push(
    rainy
      ? 'Carry an umbrella or a water-resistant shell. Rain probability is elevated.'
      : 'Umbrella is optional right now. Keep an eye on the next-hour trend.',
  );

  if (stormy) {
    suggestions.push('Avoid exposed outdoor areas until storm activity weakens.');
  } else if (snowy) {
    suggestions.push('Use insulated footwear and allow extra travel time for snow conditions.');
  } else if (highUv) {
    suggestions.push('Use sunscreen and aim for shade during peak daylight hours.');
  } else {
    suggestions.push('The next few hours look suitable for a short outdoor window.');
  }

  if (windy) {
    suggestions.push('Expect wind gusts to affect cycling, umbrellas, and exposed walkways.');
  }

  return suggestions;
};

export const answerWeatherQuestion = (weather, question) => {
  const normalized = question.toLowerCase();
  const suggestions = getAssistantSuggestions(weather);

  if (!weather) {
    return 'Load a forecast first and I will analyze it.';
  }

  if (normalized.includes('umbrella') || normalized.includes('rain')) {
    return weather.precipitationProbability >= 45 || rainCodes.has(weather.weatherCode)
      ? `Yes. Rain probability is ${weather.precipitationProbability}%, so carrying one is the practical move.`
      : `Probably not. Rain probability is ${weather.precipitationProbability}%, so a light jacket is enough for most plans.`;
  }

  if (normalized.includes('outside') || normalized.includes('go out') || normalized.includes('best time')) {
    const bestHour = weather.hourlyTrend
      .filter((hour) => hour.precipitationProbability < 40)
      .sort((a, b) => b.temperature - a.temperature)[0];

    if (!bestHour) {
      return 'Outdoor timing is limited right now. Watch for a drier window later in the forecast.';
    }

    return `Best window: ${new Intl.DateTimeFormat('en', { hour: 'numeric' }).format(
      new Date(bestHour.time),
    )}, with ${bestHour.temperature}${weather.units.temperature} and ${bestHour.precipitationProbability}% rain risk.`;
  }

  if (normalized.includes('drive') || normalized.includes('travel')) {
    return weather.visibility != null && weather.visibility < 5
      ? `Travel carefully. Visibility is ${weather.visibility} ${weather.units.visibility}, which may slow routes.`
      : 'Travel conditions look workable, but check wind and precipitation before leaving.';
  }

  return suggestions.join(' ');
};
