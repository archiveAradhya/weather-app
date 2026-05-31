import { useState } from 'react';
import { motion } from 'framer-motion';
import { Map } from 'lucide-react';

const RadarMap = ({ weather, theme }) => {
  const [probe, setProbe] = useState({ x: 50, y: 50 });

  const handlePointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setProbe({
      x: Math.round(((event.clientX - rect.left) / rect.width) * 100),
      y: Math.round(((event.clientY - rect.top) / rect.height) * 100),
    });
  };

  return (
    <section className="dashboard-card rounded-[2rem] p-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/46">Live Radar</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">Atmospheric map</h2>
        </div>
        <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white/12 text-white ring-1 ring-white/12">
          <Map className="h-5 w-5" />
        </span>
      </div>

      <div
        className="radar-map relative h-72 overflow-hidden rounded-[1.7rem] ring-1 ring-white/12"
        onPointerMove={handlePointerMove}
      >
        <div className="radar-grid" />
        <div className="radar-sweep" />
        <motion.div
          className="radar-cell radar-cell-one"
          animate={{ x: [0, 26, -14, 0], y: [0, -18, 18, 0], scale: [1, 1.12, 0.95, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="radar-cell radar-cell-two"
          animate={{ x: [0, -28, 18, 0], y: [0, 16, -10, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div
          className="radar-probe"
          style={{ left: `${probe.x}%`, top: `${probe.y}%`, borderColor: theme.accent }}
        />
        <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-slate-950/36 px-4 py-3 text-xs font-semibold text-white/62 ring-1 ring-white/10 backdrop-blur-xl">
          <span>{weather.city.latitude.toFixed(2)}, {weather.city.longitude.toFixed(2)}</span>
          <span>{weather.precipitationProbability}% precip</span>
          <span>{weather.cloudCover}% clouds</span>
        </div>
      </div>
    </section>
  );
};

export default RadarMap;
