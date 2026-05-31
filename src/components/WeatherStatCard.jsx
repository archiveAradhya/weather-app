import { motion } from 'framer-motion';

const WeatherStatCard = ({ icon: Icon, label, value, unit, detail }) => (
  <motion.article
    className="weather-stat-card min-h-32 rounded-[1.6rem] p-4"
    whileHover={{ y: -4, scale: 1.015 }}
    transition={{ type: 'spring', stiffness: 260, damping: 22 }}
  >
    <div className="flex items-center justify-between gap-3">
      <span className="grid h-10 w-10 place-items-center rounded-2xl bg-white/12 text-white ring-1 ring-white/12">
        <Icon className="h-5 w-5" />
      </span>
      <span className="text-xs font-semibold uppercase tracking-[0.18em] text-white/48">{label}</span>
    </div>
    <div className="mt-5 flex items-end gap-1 text-white">
      <span className="text-3xl font-semibold leading-none">{value}</span>
      {unit && <span className="pb-1 text-sm font-semibold text-white/56">{unit}</span>}
    </div>
    {detail && <p className="mt-2 text-sm font-medium text-white/52">{detail}</p>}
  </motion.article>
);

export default WeatherStatCard;
