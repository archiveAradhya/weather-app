import { motion } from 'framer-motion';
import { Activity } from 'lucide-react';
import { formatHour } from '../utils/formatters.js';

const makePoints = (items) => {
  const values = items.map((item) => item.temperature);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;

  return items.map((item, index) => {
    const x = (index / Math.max(items.length - 1, 1)) * 100;
    const y = 82 - ((item.temperature - min) / range) * 58;
    return { x, y, item };
  });
};

const TemperatureTrendChart = ({ trend, unit }) => {
  const points = makePoints(trend);
  const path = points.map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`).join(' ');

  return (
    <section className="dashboard-card rounded-[2rem] p-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/46">Temperature Trend</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">Next 18 hours</h2>
        </div>
        <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white/12 text-white ring-1 ring-white/12">
          <Activity className="h-5 w-5" />
        </span>
      </div>

      <div className="relative h-72 overflow-hidden rounded-[1.7rem] bg-white/7 p-4 ring-1 ring-white/10">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full">
          <defs>
            <linearGradient id="trend-fill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="rgba(125,211,252,0.45)" />
              <stop offset="100%" stopColor="rgba(125,211,252,0)" />
            </linearGradient>
          </defs>
          <path d={`${path} L 100 100 L 0 100 Z`} fill="url(#trend-fill)" />
          <motion.path
            d={path}
            fill="none"
            stroke="rgba(255,255,255,0.9)"
            strokeWidth="1.2"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          />
          {points.map((point) => (
            <circle key={point.item.time} cx={point.x} cy={point.y} r="1.35" fill="white" opacity="0.9" />
          ))}
        </svg>
        <div className="pointer-events-none absolute inset-x-5 bottom-4 flex justify-between text-xs font-semibold text-white/42">
          {trend.filter((_, index) => index % 4 === 0).map((item) => (
            <span key={item.time}>{formatHour(item.time)}</span>
          ))}
        </div>
        <div className="absolute right-5 top-5 rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-white/60 ring-1 ring-white/10">
          {unit}
        </div>
      </div>
    </section>
  );
};

export default TemperatureTrendChart;
