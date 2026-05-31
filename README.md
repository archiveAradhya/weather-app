# Atmos OS

An ultra-premium cinematic weather platform built with React, Vite, Tailwind CSS, Framer Motion, React Three Fiber, Three.js, lucide-react, and Open-Meteo.

## Features

- Open-Meteo-only weather, geocoding, and air-quality data
- City search, current-location weather, recent searches, and Celsius/Fahrenheit toggle
- Voice search through the browser SpeechRecognition API
- Dynamic weather themes from `weather_code` and `is_day`
- Rain, storm, sunny, cloudy, clear-night, snowy, and fog/mist atmospheres
- CSS cinematic layers plus lazy-loaded Three.js particle effects
- Startup reveal, dynamic island widget, and floating control dock
- Current weather, 10-hour forecast, 10-day forecast, UV, wind compass, air quality, humidity, pressure, precipitation, sunrise/sunset
- Weather alerts, AI-style local weather assistant, radar visualization, and temperature trend chart
- Procedural ambient soundscapes for rain, thunder, wind, birds, snow, and night ambience
- Responsive glassmorphism dashboard for mobile and desktop

## Tech Stack

- React + Vite
- Tailwind CSS
- Framer Motion
- Three.js + React Three Fiber
- lucide-react
- Open-Meteo Forecast API
- Open-Meteo Geocoding API
- Open-Meteo Air Quality API

## Project Structure

- `src/components` - dashboard UI, cards, dock, radar, charts, assistant
- `src/hooks` - local storage, recent searches, voice search, ambient sound, pointer glow
- `src/services` - Open-Meteo API client
- `src/themes` - weather theme detection and theme objects
- `src/animations` - React Three Fiber particle atmosphere
- `src/utils` - formatters, weather metadata, alerts, assistant logic
- `src/assets` - asset placeholder folder

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## API

This project uses Open-Meteo only and does not require an API key.

- `https://geocoding-api.open-meteo.com/v1/search`
- `https://api.open-meteo.com/v1/forecast`
- `https://air-quality-api.open-meteo.com/v1/air-quality`

The theme system lives in `src/themes/weatherThemes.js` and exports:

- `weatherThemes`
- `getWeatherTheme(weatherCode, isDay)`
- `getWeatherIntensity(weather)`
