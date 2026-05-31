import { motion } from 'framer-motion';
import { Compass, Navigation } from 'lucide-react';

const directionLabels = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];

const getDirectionLabel = (degrees) =>
  directionLabels[Math.round(((degrees % 360) / 45)) % directionLabels.length];

const WindCard = ({ windSpeed, windGusts, windDirection, unit }) => (
  <motion.section
    className="dashboard-card rounded-[2rem] p-5"
    whileHover={{ y: -4 }}
    transition={{ type: 'spring', stiffness: 230, damping: 23 }}
  >
    <div className="flex items-center justify-between gap-3">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/46">Wind Compass</p>
        <h2 className="mt-2 text-2xl font-semibold text-white">
          {windSpeed} <span className="text-base text-white/52">{unit}</span>
        </h2>
      </div>
      <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white/12 text-white ring-1 ring-white/12">
        <Compass className="h-5 w-5" />
      </span>
    </div>

    <div className="mt-5 grid place-items-center">
      <div className="compass-face relative grid h-40 w-40 place-items-center rounded-full">
        <span className="absolute top-3 text-xs font-bold text-white/46">N</span>
        <span className="absolute bottom-3 text-xs font-bold text-white/46">S</span>
        <span className="absolute left-4 text-xs font-bold text-white/46">W</span>
        <span className="absolute right-4 text-xs font-bold text-white/46">E</span>
        <motion.div
          className="absolute grid h-24 w-24 place-items-center rounded-full"
          animate={{ rotate: windDirection }}
          transition={{ type: 'spring', stiffness: 100, damping: 18 }}
        >
          <Navigation className="h-8 w-8 text-white drop-shadow-lg" fill="currentColor" />
        </motion.div>
        <div className="relative text-center">
          <p className="text-2xl font-semibold text-white">{getDirectionLabel(windDirection)}</p>
          <p className="mt-1 text-xs font-semibold text-white/46">{windDirection}°</p>
        </div>
      </div>
    </div>

    <div className="mt-5 flex items-center justify-between rounded-2xl bg-white/8 px-4 py-3 text-sm font-semibold text-white/62 ring-1 ring-white/10">
      <span>Gusts</span>
      <span className="text-white">
        {windGusts} {unit}
      </span>
    </div>
  </motion.section>
);

export default WindCard;
