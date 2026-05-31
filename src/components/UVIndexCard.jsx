import { motion } from 'framer-motion';
import { SunMedium } from 'lucide-react';

const getUvLevel = (value) => {
  const uv = Number(value);

  if (uv < 3) return 'Low';
  if (uv < 6) return 'Moderate';
  if (uv < 8) return 'High';
  if (uv < 11) return 'Very high';
  return 'Extreme';
};

const UVIndexCard = ({ value }) => {
  const numericValue = Number(value);
  const markerPosition = `${Math.min((numericValue / 11) * 100, 100)}%`;

  return (
    <motion.section
      className="dashboard-card rounded-[2rem] p-5"
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 230, damping: 23 }}
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/46">UV Index</p>
          <h2 className="mt-2 text-3xl font-semibold text-white">{value}</h2>
        </div>
        <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white/12 text-white ring-1 ring-white/12">
          <SunMedium className="h-5 w-5" />
        </span>
      </div>

      <p className="mt-3 text-sm font-semibold text-white/58">{getUvLevel(value)}</p>

      <div className="relative mt-6 h-3 overflow-hidden rounded-full bg-white/10">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-300 via-amber-300 to-rose-500" />
        <motion.div
          className="absolute top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-slate-950 shadow-lg"
          initial={{ left: '0%' }}
          animate={{ left: markerPosition }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>

      <div className="mt-5 grid grid-cols-3 gap-2 text-center text-xs font-semibold text-white/44">
        <span>0</span>
        <span>5</span>
        <span>11+</span>
      </div>
    </motion.section>
  );
};

export default UVIndexCard;
