import { motion } from 'framer-motion';
import { lazy, Suspense } from 'react';

const WeatherParticles = lazy(() => import('../animations/WeatherParticles.jsx'));

const WeatherBackground = ({ theme, intensity }) => {
  const effect = theme?.effect ?? 'clouds';

  return (
    <div className="weather-background" aria-hidden="true">
      <Suspense fallback={null}>
        <WeatherParticles theme={theme} intensity={intensity} />
      </Suspense>

      <motion.div
        className={`sky-light sky-light-${theme?.lightSource ?? 'cloud'}`}
        animate={{ scale: [1, 1.05, 1], opacity: [0.62, 0.9, 0.62] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="depth-haze depth-haze-one" />
      <div className="depth-haze depth-haze-two" />
      <div className="cloud-layer cloud-layer-back" />
      {(effect === 'clouds' || effect === 'rain' || effect === 'stormRain' || effect === 'thunderstorm' || effect === 'fog') && (
        <div className="cloud-layer cloud-layer-front" />
      )}
      {(effect === 'rain' || effect === 'stormRain' || effect === 'thunderstorm') && <div className="rain-layer" />}
      {effect === 'snow' && <div className="snow-layer" />}
      {effect === 'fog' && <div className="fog-layer" />}
      {effect === 'stars' && <div className="star-layer" />}
      {effect === 'sun' && <div className="sun-ray-layer" />}
      {(effect === 'thunderstorm' || effect === 'stormRain') && <div className="lightning-layer" />}
      <div className="vignette-layer" />
      <div className="grain-layer" />
    </div>
  );
};

export default WeatherBackground;
