import { motion } from 'framer-motion';
import { Leaf } from 'lucide-react';
import { getAqiLabel } from '../utils/formatters.js';

const AirQualityCard = ({ airQuality }) => {
  const aqi = airQuality.usAqi;
  const percent = aqi == null ? 0 : Math.min((aqi / 300) * 100, 100);

  return (
    <motion.section className="dashboard-card rounded-[2rem] p-5" whileHover={{ y: -4 }}>
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/46">Air Quality</p>
          <h2 className="mt-2 text-3xl font-semibold text-white">{aqi ?? '--'}</h2>
        </div>
        <span className="grid h-11 w-11 place-items-center rounded-2xl bg-emerald-300/14 text-emerald-100 ring-1 ring-emerald-200/16">
          <Leaf className="h-5 w-5" />
        </span>
      </div>
      <p className="mt-2 text-sm font-semibold text-white/58">{getAqiLabel(aqi)}</p>
      <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-emerald-300 via-amber-300 to-rose-500"
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.75 }}
        />
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3 text-sm font-semibold text-white/54">
        <span>PM2.5: <b className="text-white">{airQuality.pm25 ?? '--'}</b></span>
        <span>PM10: <b className="text-white">{airQuality.pm10 ?? '--'}</b></span>
      </div>
    </motion.section>
  );
};

export default AirQualityCard;
