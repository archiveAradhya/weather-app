import { motion } from 'framer-motion';
import { Moon, Sunrise, Sunset } from 'lucide-react';
import { formatTime } from '../utils/formatters.js';

const SunriseSunsetCard = ({ sunrise, sunset, isDay }) => (
  <motion.section className="dashboard-card rounded-[2rem] p-5" whileHover={{ y: -4 }}>
    <div className="flex items-center justify-between">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/46">Solar Cycle</p>
        <h2 className="mt-2 text-2xl font-semibold text-white">{isDay ? 'Daylight' : 'Night phase'}</h2>
      </div>
      <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white/12 text-white ring-1 ring-white/12">
        {isDay ? <Sunrise className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
      </span>
    </div>
    <div className="mt-6 overflow-hidden rounded-3xl bg-white/8 p-4 ring-1 ring-white/10">
      <div className="solar-arc relative h-20">
        <motion.div
          className="absolute bottom-0 left-1/2 h-5 w-5 rounded-full bg-amber-200 shadow-[0_0_34px_rgba(253,224,71,0.8)]"
          animate={{ x: ['-180%', '-50%', '80%'], y: [28, -34, 28] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
    </div>
    <div className="mt-4 grid grid-cols-2 gap-3">
      <div className="rounded-2xl bg-white/8 p-3 ring-1 ring-white/10">
        <Sunrise className="mb-2 h-4 w-4 text-amber-200" />
        <p className="text-sm font-semibold text-white">{formatTime(sunrise)}</p>
      </div>
      <div className="rounded-2xl bg-white/8 p-3 ring-1 ring-white/10">
        <Sunset className="mb-2 h-4 w-4 text-rose-200" />
        <p className="text-sm font-semibold text-white">{formatTime(sunset)}</p>
      </div>
    </div>
  </motion.section>
);

export default SunriseSunsetCard;
