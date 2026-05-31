import { motion } from 'framer-motion';
import { Activity, Volume2, VolumeX } from 'lucide-react';
import { getWeatherMeta } from '../utils/weatherCodes.js';

const DynamicIsland = ({ weather, theme, soundEnabled, onToggleSound }) => {
  const meta = weather ? getWeatherMeta(weather.weatherCode) : null;
  const Icon = meta?.Icon ?? Activity;

  return (
    <motion.div
      className="dynamic-island fixed left-1/2 top-4 z-40 flex -translate-x-1/2 items-center gap-3 rounded-full px-3 py-2 text-white"
      initial={{ opacity: 0, y: -28, x: '-50%' }}
      animate={{ opacity: 1, y: 0, x: '-50%' }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <span className="grid h-9 w-9 place-items-center rounded-full bg-white/12 ring-1 ring-white/15">
        <Icon className="h-4 w-4" />
      </span>
      <div className="hidden leading-tight sm:block">
        <p className="text-sm font-semibold">
          {weather ? `${weather.temperature}${weather.units.temperature}` : 'Atmos'}
        </p>
        <p className="text-xs font-semibold text-white/45">{theme.label}</p>
      </div>
      <button
        type="button"
        onClick={onToggleSound}
        className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/10 transition hover:bg-white/18"
        aria-label={soundEnabled ? 'Turn ambient sound off' : 'Turn ambient sound on'}
        title={soundEnabled ? 'Turn ambient sound off' : 'Turn ambient sound on'}
      >
        {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
      </button>
    </motion.div>
  );
};

export default DynamicIsland;
