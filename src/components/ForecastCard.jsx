import { motion } from 'framer-motion';
import { formatDate, formatDay, formatHour } from '../utils/formatters.js';
import { getWeatherMeta } from '../utils/weatherCodes.js';

const ForecastItem = ({ item, type, temperatureUnit, index }) => {
  const meta = getWeatherMeta(item.weatherCode);
  const Icon = meta.Icon;

  return (
    <motion.article
      className="forecast-pill shrink-0 rounded-[1.35rem] p-3"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.035 }}
      whileHover={{ y: -5, scale: 1.025 }}
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-white">
            {type === 'hourly'
              ? formatHour(item.time)
              : index === 0
                ? 'Today'
                : formatDay(item.date)}
          </p>
          <p className="mt-1 text-xs font-semibold text-white/42">
            {type === 'hourly' ? `${item.precipitationProbability}% rain` : formatDate(item.date)}
          </p>
        </div>
        <span className={`rounded-2xl bg-gradient-to-br ${meta.accent} p-2 text-white shadow-lg`}>
          <Icon className="h-5 w-5" />
        </span>
      </div>

      <div className="mt-5 flex items-end gap-1 text-white">
        {type === 'hourly' ? (
          <>
            <span className="text-3xl font-semibold leading-none">{item.temperature}</span>
            <span className="pb-1 text-sm font-semibold text-white/50">{temperatureUnit}</span>
          </>
        ) : (
          <>
            <span className="text-3xl font-semibold leading-none">{item.max}</span>
            <span className="pb-1 text-sm font-semibold text-white/50">
              / {item.min}
              {temperatureUnit}
            </span>
          </>
        )}
      </div>

      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-cyan-200 to-blue-400"
          style={{
            width: `${type === 'hourly' ? item.precipitationProbability : item.precipitationProbability}%`,
          }}
        />
      </div>
    </motion.article>
  );
};

const ForecastCard = ({ title, subtitle, items, type, temperatureUnit }) => (
  <motion.section
    className="dashboard-card rounded-[2rem] p-5"
    initial={{ opacity: 0, y: 22 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
  >
    <div className="mb-4 flex items-center justify-between gap-4">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/46">{title}</p>
        <h2 className="mt-2 text-2xl font-semibold text-white">{subtitle}</h2>
      </div>
      <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/54 ring-1 ring-white/10">
        {items.length}
      </span>
    </div>

    <div className="forecast-scroll -mx-1 flex gap-3 overflow-x-auto px-1 pb-1">
      {items.map((item, index) => (
        <ForecastItem
          key={type === 'hourly' ? item.time : item.date}
          item={item}
          type={type}
          temperatureUnit={temperatureUnit}
          index={index}
        />
      ))}
    </div>
  </motion.section>
);

export default ForecastCard;
